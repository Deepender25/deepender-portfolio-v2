/**
 * A glass scene: a word as a sheet of clear jelly with stickers around it. The canvas itself is see-through; the dark satin
 * belongs to the page behind it, and the same piece of it is drawn here only for the glass to bend.
 * Everything is measured from the top left corner of the canvas, which scrolls with the page.
 */
import { trackSticker } from '../lib/track';
import gsap from 'gsap';
import { PAD, sampleU, type Balloon } from './inflate';
import { Jelly, NX, NY } from './jelly';
import type { Lettering } from './lettering';
import { Bar } from './bars';
import * as S from './shaders';
import { frameTime } from '../lib/frame-time';

export type StickerSpec = {
  src: string;
  /** centre as a fraction of the frame, and width in px at 1440 (phone: 390) */
  x: number; y: number; size: number;
  mx: number; my: number; msize: number;
  rot: number;
  /** cursor parallax depth */
  depth: number;
  /** decoration only: no dragging */
  still?: boolean;
  /** a contact link: `x` is its place in the sticker row, which also sets its size and height, and it stays put as the page scrolls */
  link?: boolean;
};

export type StageOptions = {
  word: Lettering;
  /** the same word, already inflated */
  balloon: Balloon;
  /** stickers fall in from above and knock the word, instead of popping up in place */
  drop?: boolean;
  /** how much of the height goes soft at the top and at the bottom, 0..1 */
  fade: [number, number];
  /** reduced motion: full and still from the first frame */
  calm: boolean;
  /** the hairline frame the stickers are placed in, in window coordinates */
  frame: () => DOMRect | undefined;
  /** a smaller place for the word, when it does not have the whole canvas */
  wordBox?: () => DOMRect | undefined;
  /** page elements that get a bar of glass under them */
  bars?: HTMLElement[];
  /** the small mark in the navbar the word flies to as the page scrolls */
  dock?: () => SVGSVGElement | null;
  onReady: () => void;
  /** drawing turned out to be impossible here; the scene has stopped */
  onFail: (error: unknown) => void;
  onCursor: (c: string) => void;
};

type Body = StickerSpec & {
  tex: WebGLTexture | null;
  hx: number; hy: number; px: number;       // home and size in px
  X: number; Y: number; vx: number; vy: number;
  a: number; va: number; cx: number; cy: number; // angle, spin, curl
  held: boolean; drop: boolean; free: number; show: number; lift: number; seed: number;
};

type Word = {
  balloon: Balloon; jelly: Jelly; pen: number;
  mid: [number, number]; span: [number, number];
  vao: WebGLVertexArrayObject; buf: WebGLBuffer; field: WebGLTexture; soft: WebGLTexture; count: number;
  x: number; y: number; unit: number; rot: number;
  /** place and size before it flies to the navbar */
  home: { x: number; unit: number };
  /** 0 = clear, 1 = filled with white */
  milk: number;
  /** 0 = flat, 1 = full of air */
  air: number;
};

type Target = { tex: WebGLTexture; fb: WebGLFramebuffer; w: number; h: number };
type Uniforms = Record<string, WebGLUniformLocation | null>;

/** Clear glass, and the shadow it throws on the satin. */
const PAL = {
  tint: [0.95, 0.955, 0.965], deep: [0.1, 0.1, 0.108], glow: [0.93, 0.94, 0.96], shade: [0, 0, 0],
};

const context = (canvas: HTMLCanvasElement) => canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' });

type Programs = Record<string, { p: WebGLProgram; u: Uniforms | null }>;
const made = new WeakMap<WebGL2RenderingContext, Programs>();
/** Hands the shaders to the graphics card, which works on them in the background. Asked again, it gives the same ones. */
function compile(gl: WebGL2RenderingContext, bars: boolean) {
  const known = made.get(gl);
  if (known) return known;
  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return { p, u: null };
  };
  const progs: Programs = {
    silk: program(S.QUAD_VS, S.SILK_FS), copy: program(S.QUAD_VS, S.COPY_FS), fade: program(S.QUAD_VS, S.FADE_FS),
    stick: program(S.STICKER_VS, S.STICKER_FS),
    shadow: program(S.WORD_VS, S.WORD_SHADOW_FS), word: program(S.WORD_VS, S.WORD_FS),
    ...(bars ? { bar: program(S.BAR_VS, S.BAR_FS) } : {}),
  };
  made.set(gl, progs);
  return progs;
}
/** Starts on the shaders while the letters are still being blown up. */
export function ahead(canvas: HTMLCanvasElement, bars: boolean) { const gl = context(canvas); if (gl) compile(gl, bars); }

/** the word leans up to the right a little */
const ROT = -0.092;
const DOCK_ROT = -0.06;

const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

export class Stage {
  private gl: WebGL2RenderingContext;
  private last = 0; private t = 0; private born = 0;
  private W = 1; private H = 1; private dpr = 1; private maxDpr = 1.75;
  private word: Word;
  private bodies: Body[] = [];
  private bars: Bar[];
  private progs: Record<string, { p: WebGLProgram; u: Uniforms | null }> = {};
  /** the browser compiles shaders in the background; drawing waits until they are ready */
  private compiling: { COMPLETION_STATUS_KHR: number } | null = null;
  private silk!: Target; private scene!: Target;
  private stickVao!: WebGLVertexArrayObject; private stickCount = 0;
  private empty!: WebGLVertexArrayObject;
  private ptr = { x: 0.5, y: 0.5, sx: 0.5, sy: 0.5, px: 0, py: 0, vx: 0, vy: 0, inside: false, t: 0 };
  private hold: { body: Body; ox: number; oy: number } | null = null;
  private grabbed = false;
  private hover: Body | null = null;
  /** how far the page has scrolled past the canvas */
  private rel = 0;
  /** how far down the page the canvas starts; the satin is drawn again when it changes */
  private top = -1; private stale = true;
  /** the word sits in the navbar, so it is not drawn here */
  private docked = false; private blank = false;
  private slow = 0; private frames = 0; private age = 0;
  paused = false;
  /** everything has been drawn once out of sight, so nothing has to be prepared while the page scrolls */
  private warm = false; private loaded = false;
  /** seconds since anything but the slow sway happened; `owed` is time not drawn yet */
  private rest = 0; private owed = 0;
  /** the entrance waits for this */
  started = true;

  private canvas: HTMLCanvasElement;
  private opts: StageOptions;

  constructor(canvas: HTMLCanvasElement, opts: StageOptions) {
    this.canvas = canvas; this.opts = opts;
    this.bars = (opts.bars ?? []).map((el, i) => new Bar(el, i));
    const gl = context(canvas);
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) throw new Error('WebGL2 is not available');
    this.gl = gl;
    this.setup();
    this.word = this.makeWord(opts.word);
    this.rel = -canvas.getBoundingClientRect().top;
    this.resize();
    // The page's own clock: it moves the scroll first, so the scene is always drawn where the page is now
    gsap.ticker.add(this.tick);
  }

  // ------------------------------------------------------------------ setup
  private setup() {
    const gl = this.gl;
    this.compiling = gl.getExtension('KHR_parallel_shader_compile');
    this.progs = compile(gl, this.bars.length > 0);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    this.silk = this.target(); this.scene = this.target();
    this.empty = gl.createVertexArray()!;

    this.stickVao = gl.createVertexArray()!; gl.bindVertexArray(this.stickVao);
    const n = 15, c = new Float32Array(n * n * 2);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) c.set([i / (n - 1), j / (n - 1)], (j * n + i) * 2);
    this.buffer(c); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.stickCount = this.indices(n, n);
    gl.bindVertexArray(null);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  private makeWord(l: Lettering): Word {
    const gl = this.gl, b = this.opts.balloon, jelly = new Jelly(b);
    jelly.step(0.01, 0, 0);
    const field = this.texture(gl.LINEAR_MIPMAP_LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, b.tw, b.th, 0, gl.RGBA, gl.HALF_FLOAT, b.field);
    gl.generateMipmap(gl.TEXTURE_2D);
    const soft = this.texture(gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, b.tw, b.th, 0, gl.RG, gl.UNSIGNED_BYTE, b.soft);
    // A grid whose corners the jelly moves.
    const vao = gl.createVertexArray()!; gl.bindVertexArray(vao);
    const uv = new Float32Array(NX * NY * 2);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) uv.set([i / (NX - 1), j / (NY - 1)], (j * NX + i) * 2);
    this.buffer(uv); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const buf = this.buffer(jelly.out, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 0);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 28, 12);
    const count = this.indices(NX, NY);
    gl.bindVertexArray(null);
    return {
      balloon: b, jelly, pen: l.pen, field, soft, vao, buf, count,
      mid: [b.x0 + b.w / 2, b.y0 + (b.h + b.head) / 2], span: [b.w - PAD * 2, b.h - b.head - PAD * 2],
      x: 0, y: 0, unit: 1, rot: ROT, home: { x: 0, unit: 1 }, milk: 0, air: 0,
    };
  }

  /** Asking about a shader too early would hold up the page until it is compiled. */
  private compiled() {
    const ask = this.compiling; if (!ask) return true;
    if (!Object.values(this.progs).every(({ p }) => this.gl.getProgramParameter(p, ask.COMPLETION_STATUS_KHR))) return false;
    this.compiling = null; return true;
  }
  private uniforms(p: WebGLProgram) {
    const gl = this.gl, u: Uniforms = {};
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p) ?? 'shader');
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i)!.name; u[n] = gl.getUniformLocation(p, n); }
    return u;
  }
  private buffer(data: Float32Array, usage: number = this.gl.STATIC_DRAW) {
    const gl = this.gl, b = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, usage); return b;
  }
  private indices(nx: number, ny: number) {
    const gl = this.gl, ix: number[] = [];
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; ix.push(a, a + 1, a + nx, a + 1, a + nx + 1, a + nx); }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    return ix.length;
  }
  private texture(min: number) {
    const gl = this.gl, t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  private target(): Target { return { tex: this.texture(this.gl.LINEAR), fb: this.gl.createFramebuffer()!, w: 0, h: 0 }; }
  private size(t: Target, w: number, h: number) {
    if (t.w === w && t.h === h) return;
    const gl = this.gl; t.w = w; t.h = h;
    gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0);
  }

  // ------------------------------------------------------------------ stickers
  async addStickers(list: StickerSpec[]) {
    const gl = this.gl;
    this.bodies = list.map((s, i) => ({ ...s, tex: null, hx: 0, hy: 0, px: 0, X: 0, Y: 0, vx: 0, vy: 0, a: s.rot, va: 0, cx: 0, cy: 0, held: false, drop: false, free: 0, show: 0, lift: 0, seed: i * 1.7 }));
    this.layout(true);
    const all = this.bodies.slice();
    await Promise.all([...new Set(all.map((b) => b.src))].map(async (src, i) => {
      // Unpacked in the background, then handed over one per frame
      let img: ImageBitmap;
      try { img = await createImageBitmap(await (await fetch(src)).blob(), { premultiplyAlpha: 'premultiply' }); } catch { return; }
      for (let wait = i % 12; wait >= 0; wait--) await new Promise(requestAnimationFrame);
      if (gl.isContextLost()) return;
      const tex = this.texture(gl.LINEAR_MIPMAP_LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); img.close();
      gl.generateMipmap(gl.TEXTURE_2D);
      for (const b of all) if (b.src === src) b.tex = tex;
    }));
    this.loaded = true;
  }

  resize = () => {
    this.W = this.canvas.clientWidth; this.H = this.canvas.clientHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    const w = Math.max(1, Math.round(this.W * this.dpr)), h = Math.max(1, Math.round(this.H * this.dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    this.size(this.scene, w, h);
    this.size(this.silk, Math.max(1, Math.ceil(this.W * 0.6)), Math.max(1, Math.ceil(this.H * 0.6)));
    this.stale = true; this.blank = false;
    this.layout(false);
  };

  private layout(jump: boolean) {
    const f = this.opts.frame(); if (!f) return;
    const c = this.canvas.getBoundingClientRect(), left = f.left - c.left, top = f.top - c.top;
    const phone = this.W < 768, k = phone ? this.W / 390 : clamp(Math.min(this.W / 1440, this.H / 820), 0.62, 1.4);
    for (const b of this.bodies) {
      const ox = b.hx, oy = b.hy;
      b.hx = left + f.width * (phone ? b.mx : b.x); b.hy = top + f.height * (phone ? b.my : b.y);
      b.px = (phone ? b.msize : b.size) * k;
      if (b.link) { b.hx = left + f.width * b.x; b.hy = top + f.height * 0.4; b.px = Math.min(f.width * 0.215, f.height * 0.8); }
      if (jump) { b.X = b.hx; b.Y = b.hy; } else { b.X += b.hx - ox; b.Y += b.hy - oy; }
    }
    const w = this.word;
    w.unit = Math.min((this.W * (phone ? 0.88 : 0.8)) / w.span[0], (this.H * 0.56) / w.span[1]);
    w.x = this.W / 2; w.y = top + f.height / 2;
    const a = this.opts.wordBox?.();
    if (a) {
      w.unit = Math.min((a.width * 0.92) / w.span[0], (a.height * 0.8) / w.span[1]);
      w.x = a.left - c.left + a.width / 2; w.y = a.top - c.top + a.height / 2;
    }
    w.home = { x: w.x, unit: w.unit };
    this.fly(c);
  }

  /**
   * Scrolling carries the word up by itself; on the way it shrinks, slides to the navbar's mark and fills with white,
   * so it is exactly there when their heights meet. The mark takes over from that point.
   */
  private fly(box: DOMRect) {
    const mark = this.opts.calm ? null : this.opts.dock?.(), w = this.word;
    if (!mark) return;
    const r = mark.getBoundingClientRect(), v = mark.viewBox.baseVal, x = r.left + r.width / 2 - box.left, y = r.top + r.height / 2;
    const p = clamp(-box.top / Math.max(w.y - y, 1)), e = ease(p), unit = mark.clientWidth / v.width;
    const a = w.mid[0] - v.x - v.width / 2;
    w.unit = w.home.unit * (unit / w.home.unit) ** e;
    w.x = mix(w.home.x, x + a * unit, e); w.rot = mix(ROT, DOCK_ROT, e);
    w.milk = ease(clamp(p * 2 - 1)); this.docked = p >= 1;
  }

  // ------------------------------------------------------------------ pointer (canvas coordinates)
  /** Canvas point to lettering units. */
  private local(x: number, y: number): [number, number] {
    const w = this.word, dx = (x - w.x) / w.unit, dy = (y - w.y) / w.unit, c = Math.cos(-w.rot), s = Math.sin(-w.rot);
    return [dx * c - dy * s + w.mid[0], dx * s + dy * c + w.mid[1]];
  }
  private onWord(x: number, y: number) {
    const [a, b] = this.local(x, y), r = this.word.pen * 0.3;
    return [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([i, j]) => sampleU(this.word.balloon, a + i, b + j) > 0.02);
  }
  /** Stickers lag behind the page as it scrolls away, the near ones less than the far ones. */
  private drawY(b: Body) { return b.link ? b.Y : b.Y + this.rel * (0.5 - b.depth * 0.3); }
  private stickerAt(x: number, y: number) {
    for (let i = this.bodies.length - 1; i >= 0; i--) {
      const b = this.bodies[i];
      if (!b.still && (b.link || this.rel < this.H * 0.3) && b.show > 0.5 && Math.hypot(x - b.X, y - this.drawY(b)) < b.px * 0.46) return b;
    }
    return null;
  }
  move(x: number, y: number) {
    this.rest = 0;
    const p = this.ptr, now = performance.now(), dt = Math.max((now - p.t) / 1000, 1 / 240);
    if (p.inside && dt < 0.12) { p.vx = mix(p.vx, (x - p.px) / dt, 0.5); p.vy = mix(p.vy, (y - p.py) / dt, 0.5); } else { p.vx = p.vy = 0; }
    p.t = now; p.inside = true;
    if (!this.opts.calm && !this.hold && !this.grabbed) {
      const [a, b] = this.local(x, y), u = this.word.unit, sp = Math.hypot(p.vx, p.vy), lim = sp > 1600 ? 1600 / sp : 1;
      if (sp > 8) this.word.jelly.push(a, b, (p.vx / u) * 0.1 * lim, (p.vy / u) * 0.1 * lim, 105);
    }
    if (!this.opts.calm) for (const b of this.bars) {
      if (!b.has(x, y, 6)) continue;
      b.push(x, clamp(p.vy, -1500, 1500) * 0.035, 0); b.swing(clamp(p.vx, -1500, 1500) * 0.006);
    }
    p.px = x; p.py = y; p.x = x / this.W; p.y = y / this.H;
    this.hover = this.stickerAt(x, y);
    if (this.hold || this.grabbed) this.opts.onCursor('grabbing');
    else this.opts.onCursor(this.hover || this.onWord(x, y) ? 'grab' : '');
  }
  leave() { this.rest = 0; this.hover = null; this.ptr.inside = false; this.ptr.x = this.ptr.y = 0.5; }
  /** Returns true when the press landed on something that can be dragged. */
  down(x: number, y: number, touch: boolean) {
    const b = this.stickerAt(x, y), p = this.ptr;
    this.rest = 0;
    p.px = x; p.py = y; p.vx = p.vy = 0; p.t = performance.now();
    if (b) {
      this.hold = { body: b, ox: b.X - x, oy: b.Y - y }; b.held = true; b.drop = false;
      this.bodies.splice(this.bodies.indexOf(b), 1); this.bodies.push(b);
      if (!b.link) trackSticker(b.src);
      this.opts.onCursor('grabbing'); return true;
    }
    if (this.opts.calm) return false;
    const { jelly } = this.word, [a, c] = this.local(x, y);
    if (!this.onWord(x, y)) { jelly.poke(a, c, 14, 170); return false; }
    jelly.poke(a, c, 30);
    // A touch only pokes the word, so the page still scrolls.
    if (touch) return false;
    this.grabbed = true; jelly.grab = { x: a, y: c, tx: 0, ty: 0 }; this.opts.onCursor('grabbing');
    return true;
  }
  up() {
    this.rest = 0;
    if (this.hold) {
      const b = this.hold.body, stale = performance.now() - this.ptr.t > 90;
      b.held = false; b.free = 1.15;
      b.vx = stale ? 0 : clamp(this.ptr.vx, -2600, 2600); b.vy = stale ? 0 : clamp(this.ptr.vy, -2600, 2600); b.va += b.vx * 0.0022;
      this.hold = null;
    }
    this.word.jelly.grab = null; this.grabbed = false; this.opts.onCursor('');
  }

  /** A bar was pressed, focused or typed in. `x` is a window coordinate. */
  touch(el: Element, kind: 'press' | 'focus' | 'type', x?: number) {
    const b = this.bars.find((bar) => bar.el === el);
    if (!b || this.opts.calm) return;
    this.rest = 0;
    const at = x === undefined ? b.x : x - this.canvas.getBoundingClientRect().left;
    if (kind === 'press') { b.push(at, 30, -150, 60); b.push(b.x, 0, 45, b.hw); }
    else if (kind === 'focus') b.push(b.x, 0, 55, b.hw);
    else b.push(at, 16, 26, 44);
  }

  /** Coming back to a scene that has already made its entrance: everything is in place and just wobbles. `dir` is 1 when the page moves up. */
  greet(dir: number) {
    if (this.opts.calm || this.age < 1) return;
    this.rest = 0;
    this.word.jelly.shove(0, dir * 520);
    this.bodies.forEach((b, i) => { b.vy += dir * (230 + i * 45); b.va += i % 2 ? 2.2 : -2.2; });
    for (const b of this.bars) b.push(b.x, dir * 34, 40, b.hw);
  }

  // ------------------------------------------------------------------ frame
  private tick = () => {
    const now = frameTime();
    const raw = (now - this.last) / 1000; this.last = now;
    if (document.hidden || (this.paused && (this.warm || !this.opts.drop)) || !this.compiled()) return;
    if (this.paused) { if (this.loaded) this.prepare(); return; }
    // With only the slow sway left, every second frame of a fast screen is plenty, which leaves the other one to the rest of the page
    this.rest += raw; this.owed += raw;
    if (this.rest > 2.5 && this.age > 5 && this.owed < 0.0145 && !this.stale && Math.abs(this.canvas.getBoundingClientRect().top + this.rel) < 0.5) return;
    const dt = clamp(this.owed, 0.001, 0.05); this.owed = 0;
    // Drop resolution on slow machines, but never below one pixel per pixel: coarser than that the edges turn jagged. A single hiccup does not count.
    if (raw < 0.08 && ++this.frames > 90) { this.slow = mix(this.slow, raw, 0.03); if (this.slow > 0.024 && this.dpr > 1) { this.maxDpr = Math.max(this.dpr * 0.8, 1); this.slow = 0.012; this.frames = 0; this.resize(); } }
    try { this.update(dt); this.draw(); } catch (error) { this.destroy(); this.opts.onFail(error); return; }
    if (!this.born) { this.born = now; this.opts.onReady(); }
  };

  /** Draws all of it once while it is out of sight: the graphics card builds its programs and takes in the pictures at the first drawing, which can take several frames. */
  private prepare() {
    this.warm = true;
    const { word, bodies, age } = this, rel = this.rel, box = this.canvas.getBoundingClientRect();
    this.top = box.top + window.scrollY; this.rel = 0; this.age = 99; word.air = 1;
    for (const b of this.bars) b.measure(box);
    for (const b of bodies) b.show = 1;
    try { this.draw(); } catch (error) { this.destroy(); this.opts.onFail(error); return; }
    this.gl.clearColor(0, 0, 0, 0); this.gl.clear(this.gl.COLOR_BUFFER_BIT);
    this.age = age; this.rel = rel; word.air = 0;
    for (const b of bodies) b.show = 0;
  }

  private update(dt: number) {
    const { calm } = this.opts, p = this.ptr, w = this.word;
    if (!calm) this.t += dt;
    if (this.born && this.started) this.age += dt;
    const k = 1 - Math.exp(-dt * 5);
    p.sx += (p.x - p.sx) * k; p.sy += (p.y - p.sy) * k;
    w.air = calm ? 1 : clamp(this.age / 1.05);

    const box = this.canvas.getBoundingClientRect();
    const rel = Math.max(0, -box.top), ds = rel - this.rel; this.rel = rel;
    if (Math.abs(ds) > 0.2) this.rest = 0;
    const top = box.top + window.scrollY;
    if (Math.abs(top - this.top) > 0.5) { this.top = top; this.stale = true; }
    this.fly(box);
    if (!calm) {
      if (Math.abs(ds) > 0.2 && Math.abs(ds) < 400) w.jelly.shove(0, clamp(ds, -60, 60) * -5.5);
      const g = w.jelly.grab;
      if (g) {
        const [a, b] = this.local(p.px, p.py), dx = a - g.x, dy = b - g.y, l = Math.hypot(dx, dy), s = l > 1 ? (210 * (1 - Math.exp(-l / 210))) / l : 1;
        g.tx = dx * s; g.ty = dy * s;
      }
      w.jelly.step(dt, this.t, 0.9);
    }
    for (const b of this.bars) {
      b.measure(box);
      b.focus += ((!b.milk && b.el.matches(':focus-within') ? 1 : 0) - b.focus) * (1 - Math.exp(-dt * 10));
      if (!calm) { if (Math.abs(ds) > 0.2 && Math.abs(ds) < 400) b.push(b.x, clamp(ds, -60, 60) * -0.25, 0, b.hw); b.step(dt, this.t); }
    }
    this.stickers(dt);
  }

  private stickers(dt: number) {
    const { calm } = this.opts, p = this.ptr, w = this.word;
    this.bodies.forEach((b) => {
      // Order of appearance follows the original list, not the stacking.
      const i = Math.round(b.seed / 1.7), at = this.opts.drop ? 0.15 + i * 0.05 : 0.3 + i * 0.045;
      const want = b.tex && (calm || this.age > at) ? 1 : 0;
      if (this.opts.drop && want && !b.show && !calm && !b.still) {
        b.X = b.hx + (i % 2 ? 50 : -50); b.Y = b.hy - 120;
        b.vx = 0; b.vy = 420; b.va = i % 2 ? 5 : -5; b.drop = true;
      }
      if (b.drop && Math.hypot(b.vx, b.vy) < 40 && Math.abs(b.Y - b.hy) < 20) b.drop = false;
      b.show += (want - b.show) * (calm ? 1 : 1 - Math.exp(-dt * 9));
      if (b.held && this.hold) {
        const tx = p.px + this.hold.ox, ty = p.py + this.hold.oy;
        b.vx += ((tx - b.X) * 520 - b.vx * 34) * dt; b.vy += ((ty - b.Y) * 520 - b.vy * 34) * dt;
        b.va += (clamp(b.vx * 0.0005, -0.5, 0.5) + b.rot - b.a) * 90 * dt - b.va * 9 * dt;
      } else if (b.free > 0) {
        // Thrown: slides, spins and bounces off the edges, then heads home.
        b.free -= dt; b.vx *= Math.exp(-dt * 1.7); b.vy *= Math.exp(-dt * 1.7); b.va *= Math.exp(-dt * 1.4);
        const r = b.px * 0.42, bot = this.H - r;
        if (b.X < r && b.vx < 0) { b.X = r; b.vx *= -0.7; b.va *= -0.8; } if (b.X > this.W - r && b.vx > 0) { b.X = this.W - r; b.vx *= -0.7; b.va *= -0.8; }
        if (b.Y < r && b.vy < 0) { b.Y = r; b.vy *= -0.7; } if (b.Y > bot && b.vy > 0) { b.Y = bot; b.vy *= -0.7; }
      } else {
        const bob = calm ? 0 : Math.sin(this.t * 0.8 + b.seed) * 5, away = calm ? 0 : b.depth;
        const hx = b.hx + (0.5 - p.sx) * 60 * away, hy = b.hy + (0.5 - p.sy) * 40 * away + bob;
        b.vx += ((hx - b.X) * 46 - b.vx * 8.2) * dt; b.vy += ((hy - b.Y) * 46 - b.vy * 8.2) * dt;
        const rest = b.rot + (calm ? 0 : Math.sin(this.t * 0.6 + b.seed * 2) * 0.045);
        b.a = ((b.a - rest + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI + rest;
        b.va += ((rest - b.a) * 40 - b.va * 7) * dt;
      }
      b.X += b.vx * dt; b.Y += b.vy * dt; b.a += b.va * dt;
      const ck = 1 - Math.exp(-dt * 14), loose = b.held || b.free > 0 || b.drop, amt = loose ? 1 : 0.4;
      b.cx += (clamp(b.vx / 1500, -1, 1) * amt - b.cx) * ck; b.cy += (clamp(b.vy / 1500, -1, 1) * amt - b.cy) * ck;
      b.lift += ((b.held ? 1 : b.link && b === this.hover ? 0.9 : 0) - b.lift) * ck;
      // A moving sticker shoulders the jelly out of its way.
      if (!calm && !b.still && loose && Math.hypot(b.vx, b.vy) > 60) {
        const [a, c] = this.local(b.X, this.drawY(b));
        w.jelly.push(a, c, (b.vx / w.unit) * dt * 7, (b.vy / w.unit) * dt * 7, 75 + (b.px / w.unit) * 0.35);
      }
    });
  }

  private use(n: string) { const p = this.progs[n]; this.gl.useProgram(p.p); return (p.u ??= this.uniforms(p.p)); }
  private bind(unit: number, tex: WebGLTexture, loc: WebGLUniformLocation | null) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(loc, unit); }

  private draw() {
    const gl = this.gl, p = this.ptr;
    const tx = this.opts.calm ? 0 : p.sx - 0.5, ty = this.opts.calm ? 0 : p.sy - 0.5;

    const left = clamp(this.rel / (this.H * 0.55));
    // The word is in the navbar and the stickers have gone: clear the canvas once and rest.
    if (this.docked && left >= 1) {
      if (!this.blank) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); this.blank = true; }
      return;
    }
    this.blank = false;

    gl.disable(gl.BLEND);
    gl.bindVertexArray(this.empty);
    let u: Uniforms;
    if (this.stale) {
      this.stale = false;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.silk.fb); gl.viewport(0, 0, this.silk.w, this.silk.h);
      u = this.use('silk');
      gl.uniform2f(u.uRes, this.W, this.H); gl.uniform1f(u.uTop, this.top);
      gl.uniform3fv(u.uA, S.SATIN.a); gl.uniform3fv(u.uB, S.SATIN.b); gl.uniform3fv(u.uC, S.SATIN.c);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // What lies behind the glass, for it to bend: satin and stickers.
    // Only the part near the glass, and without stickers the satin alone will do.
    if (this.bodies.length && this.nearGlass()) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.scene.fb); gl.viewport(0, 0, this.scene.w, this.scene.h);
      u = this.use('copy'); this.bind(0, this.silk.tex, u.uTex); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND);
      this.drawStickers(tx, ty, left);
      gl.disable(gl.SCISSOR_TEST);
    }
    gl.enable(gl.BLEND);

    // What is seen: only the things themselves and their shadows, over the page's own satin.
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    this.drawStickers(tx, ty, left);
    if (this.word.air > 0 && !this.docked) this.drawWord(tx, ty);
    if (this.bars.length) this.drawBars(tx, ty);
    const [head, foot] = this.opts.fade;
    if (head || foot) {
      const { width, height } = this.canvas;
      gl.bindVertexArray(this.empty); gl.enable(gl.SCISSOR_TEST); gl.blendFunc(gl.ZERO, gl.SRC_ALPHA);
      u = this.use('fade'); gl.uniform2f(u.uFade, head, foot);
      if (head) { const h = Math.ceil(head * height); gl.scissor(0, height - h, width, h); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      if (foot) { gl.scissor(0, 0, width, Math.ceil(foot * height)); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      gl.disable(gl.SCISSOR_TEST); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    }
    gl.bindVertexArray(null);
  }

  /** What the glass can show of its surroundings. */
  private get behind() { return this.bodies.length ? this.scene.tex : this.silk.tex; }
  /** Limits drawing to the surroundings of the word and the bars; false when there is no glass to be seen. */
  private nearGlass() {
    const gl = this.gl, w = this.word, wordy = this.word.air > 0 && !this.docked;
    if (!wordy && !this.bars.length) return false;
    let l = this.W, r = 0, t = this.H, b = 0;
    if (wordy) {
      const hw = (w.span[0] / 2) * w.unit, hh = (w.span[1] / 2) * w.unit, more = 130 + w.pen * 1.5 * w.unit;
      l = w.x - hw - hh * 0.1 - more; r = w.x + hw + hh * 0.1 + more; t = w.y - hh - hw * 0.1 - more; b = w.y + hh + hw * 0.1 + more;
      if (this.grabbed) { l = t = 0; r = this.W; b = this.H; }
    }
    for (const { x, y, hw, hh } of this.bars) { l = Math.min(l, x - hw - 100); r = Math.max(r, x + hw + 100); t = Math.min(t, y - hh - 100); b = Math.max(b, y + hh + 100); }
    l = Math.max(l, 0); r = Math.min(r, this.W); t = Math.max(t, 0); b = Math.min(b, this.H);
    if (r <= l || b <= t) return false;
    const d = this.canvas.width / this.W;
    gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.floor(l * d), Math.floor((this.H - b) * d), Math.ceil((r - l) * d) + 1, Math.ceil((b - t) * d) + 1);
    return true;
  }

  /** Each sticker with its own shadow. `left` is how far they have faded as the page scrolled on. */
  private drawStickers(tx: number, ty: number, left: number) {
    const gl = this.gl, u = this.use('stick');
    gl.bindVertexArray(this.stickVao);
    gl.uniform2f(u.uView, this.W, this.H); gl.uniform3fv(u.uShade, PAL.shade); gl.uniform2f(u.uLight, tx, ty);
    for (const b of this.bodies) {
      const gone = b.link ? 0 : left;
      if (!b.tex || b.show < 0.01 || gone >= 1) continue;
      this.bind(0, b.tex, u.uTex);
      const pop = this.opts.calm ? 1 : b.show * (1 + Math.sin(b.show * Math.PI) * 0.18);
      gl.uniform2f(u.uPos, b.X, this.drawY(b));
      gl.uniform2f(u.uCurl, b.cx, b.cy); gl.uniform1f(u.uSize, b.px); gl.uniform1f(u.uAngle, b.a + gone * 0.25 * Math.sign(b.x - 0.5));
      gl.uniform1f(u.uScale, pop * (1 + b.lift * 0.09)); gl.uniform1f(u.uAlpha, clamp(b.show * 1.4) * (1 - ease(gone)));
      if (!b.still) { gl.uniform1f(u.uSoft, 2.4 + b.lift * 1.2); gl.uniform1f(u.uShadow, 1); gl.drawElements(gl.TRIANGLES, this.stickCount, gl.UNSIGNED_SHORT, 0); }
      gl.uniform1f(u.uShadow, 0); gl.drawElements(gl.TRIANGLES, this.stickCount, gl.UNSIGNED_SHORT, 0);
    }
  }

  private drawWord(tx: number, ty: number) {
    const gl = this.gl, w = this.word;
    gl.bindVertexArray(w.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, w.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, w.jelly.out);
    const sweep = mix(1.02, -0.62, 1 - (1 - w.air) * (1 - w.air));
    const place = (u: Uniforms, sx: number, sy: number) => {
      gl.uniform2f(u.uView, this.W, this.H); gl.uniform2f(u.uCentre, w.x, w.y); gl.uniform2f(u.uOrigin, w.mid[0], w.mid[1]);
      gl.uniform2f(u.uShift, sx, sy); gl.uniform2f(u.uTilt, tx * 0.34, ty * 0.3);
      gl.uniform1f(u.uUnit, w.unit); gl.uniform1f(u.uRot, w.rot); gl.uniform2f(u.uGrow, sweep, 0.6);
    };
    // The shadow falls on the wall only: glass this clear lets the light through its own body.
    let u = this.use('shadow'); this.bind(0, w.soft, u.uSoft); gl.uniform3fv(u.uShade, PAL.shade);
    const R = (w.pen / 2) * w.unit;
    place(u, R * 0.75 - tx * 16, R * 1.5 - ty * 10); gl.uniform1f(u.uWide, 1); gl.uniform1f(u.uAlpha, 0.42);
    gl.drawElements(gl.TRIANGLES, w.count, gl.UNSIGNED_SHORT, 0);
    place(u, R * 0.3 - tx * 6, R * 0.62 - ty * 4); gl.uniform1f(u.uWide, 0); gl.uniform1f(u.uAlpha, 0.4);
    gl.drawElements(gl.TRIANGLES, w.count, gl.UNSIGNED_SHORT, 0);
    u = this.use('word'); place(u, 0, 0);
    this.bind(0, w.field, u.uField); this.bind(1, this.behind, u.uScene);
    gl.uniform1f(u.uRadius, R); gl.uniform1f(u.uTime, this.t);
    gl.uniform1f(u.uMilk, w.milk);
    gl.uniform3fv(u.uTint, PAL.tint); gl.uniform3fv(u.uDeep, PAL.deep); gl.uniform3fv(u.uGlow, PAL.glow);
    gl.drawElements(gl.TRIANGLES, w.count, gl.UNSIGNED_SHORT, 0);
  }

  private drawBars(tx: number, ty: number) {
    const gl = this.gl, u = this.use('bar');
    gl.bindVertexArray(this.empty);
    this.bind(0, this.behind, u.uScene);
    gl.uniform2f(u.uView, this.W, this.H); gl.uniform2f(u.uTilt, tx * 0.34, ty * 0.3); gl.uniform2f(u.uLean, -tx, -ty);
    gl.uniform1f(u.uPlain, 1); gl.uniform1f(u.uTime, this.t); gl.uniform3fv(u.uShade, PAL.shade);
    gl.uniform3fv(u.uTint, PAL.tint); gl.uniform3fv(u.uDeep, PAL.deep); gl.uniform3fv(u.uGlow, PAL.glow);
    this.bars.forEach((b, i) => {
      const air = this.opts.calm ? 1 : clamp((this.age - 0.1 - i * 0.07) / 0.85);
      if (air <= 0) return;
      gl.uniform1f(u.uRadius, 27);
      gl.uniform4f(u.uBox, b.x + b.sway, b.y, b.hw, b.hh);
      gl.uniform2f(u.uGrow, mix(1.02, -0.62, 1 - (1 - air) * (1 - air)), 0.6);
      gl.uniform1f(u.uMilk, b.milk ? 1 : 0); gl.uniform1f(u.uFocus, b.focus);
      gl.uniform1fv(u['uBend[0]'], b.d); gl.uniform1fv(u['uFill[0]'], b.s);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
  }

  destroy() {
    gsap.ticker.remove(this.tick);
  }
}
