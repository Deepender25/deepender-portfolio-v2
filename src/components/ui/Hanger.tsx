import { useEffect, useRef } from 'react';
import { trackSticker } from '../../lib/track';
import { frameTime } from '../../lib/frame-time';

/** Me with my white cut edge, and my two fists again without it. The bar runs between the two, so the fingers close around it. Made by `scripts/me-stickers.py`. */
const BODY = '/images/stickers/me/hanging.webp', FISTS = '/images/stickers/me/hanging-hands.webp';
/** Pixels of the picture, and where in it the middle of the bar runs. */
const W = 331, H = 700, GRIP = 46;

const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const smooth = (t: number) => { const c = clamp(t); return c * c * (3 - 2 * c); };

/**
 * Me on a polished bar, level with the navbar. My hands stay on the bar; the body swings from the arms and the legs come after it.
 * A passing cursor pushes me, and I can be pulled. Scrolling draws the bar out to the left, which makes room for the name; scrolling back returns it.
 */
export default function Hanger({ paused }: { paused: boolean }) {
  const covered = useRef(paused);
  covered.current = paused;
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const grab = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!, cv = canvas.current!, hit = grab.current!, c = cv.getContext('2d')!;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stop = false, raf = 0, last = 0;
    let body: HTMLImageElement, fists: HTMLImageElement;
    const shade = document.createElement('canvas'), dim = shade.getContext('2d')!;

    // ---- sizes in CSS px. The bar starts left of the window, so it never shows its end when it overshoots
    const SPARE = 90, BLUR = 1 / 5;
    let k = 0, x0 = 0, barY = 0, thick = 0, end = 0, width = 0, height = 0, ratio = 0;
    const layout = () => {
      const vw = document.documentElement.clientWidth, wide = vw >= 768, dpr = Math.min(window.devicePixelRatio || 1, 2);
      const figure = wide ? clamp(vw * 0.082, 84, 148) : 62;
      k = figure / W;
      x0 = SPARE + (wide ? vw * 0.07 : 24) + figure / 2;
      barY = wide ? 30 : 23; thick = Math.max(24 * k, 5.5);
      end = x0 + figure * 0.5 + (wide ? 46 : 24);
      width = Math.ceil(end + 80); height = Math.ceil(barY + H * k * 1.03 + 34);
      if (cv.width !== Math.ceil(width * dpr) || cv.height !== Math.ceil(height * dpr)) { cv.width = Math.ceil(width * dpr); cv.height = Math.ceil(height * dpr); }
      ratio = dpr;
      cv.style.width = `${width}px`; cv.style.height = `${height}px`; cv.style.left = `${-SPARE}px`;
      Object.assign(hit.style, { left: `${x0 - SPARE - figure / 2}px`, top: `${barY - GRIP * k}px`, width: `${figure}px`, height: `${H * k}px` });
      shade.width = Math.ceil(width * BLUR); shade.height = Math.ceil(height * BLUR);
    };

    // ---- how things are now: a = lean of the body, b = of the legs, sag = how far the bar gives, away = where the entrance has got to
    let a = 0, va = 0, b = 0, vb = 0, sag = 0, vs = 0, away = calm ? 0 : -1, vw = 0, pull = 0, shift = 0, speed = 0;
    let held: { x: number; y: number; from: number; px: number; py: number } | null = null;

    const scrolled = () => {
      const out = Math.max(window.scrollY, 0) / (window.innerHeight * 0.4);
      pull = -clamp(out) * (end - SPARE + 26);
      el.style.visibility = out >= 1 ? 'hidden' : '';
      if (calm) { shift = pull; el.style.transform = `translate3d(${shift.toFixed(1)}px,0,0)`; } else wake();
    };

    const step = (dt: number) => {
      const long = H * k * 0.6;
      if (held) {
        // The body follows the hand that holds it, softly at the ends of its reach
        const deep = Math.max(held.y - barY, long * 0.45), want = 0.62 * Math.tanh((Math.atan2(held.px - held.x, deep) + held.from) / 0.62);
        va += ((want - a) * 210 - va * 21) * dt;
        vs += ((clamp((held.py - held.y) * 0.05, -2, 6) - sag) * 420 - vs * 16) * dt;
      } else {
        va += (-Math.sin(a) * 23 - va * 1.7) * dt;
        vs += (-sag * 420 - vs * 11) * dt;
      }
      vb += ((a - b) * 62 - (vb - va) * 3.2 - Math.sin(b) * 13 - vb * 0.6) * dt;
      a = clamp(a + va * dt, -0.72, 0.72); b = clamp(b + vb * dt, -0.95, 0.95); sag = clamp(sag + vs * dt, -5, 9);
    };

    const tick = (now: number) => {
      const dt = clamp((now - last) / 1000, 0.001, 0.034); last = now;
      vw += (-away * 46 - vw * 10.5) * dt; away += vw * dt;
      if (Math.abs(away) + Math.abs(vw) < 0.0006) { away = 0; vw = 0; }
      const at = pull + away * (end - SPARE + 26), v = clamp((at - shift) / dt, -2600, 2600);
      // The bar moves and I am left behind for a moment
      const jolt = clamp((v - speed) / (H * k * 0.75), -3, 3) * 0.4;
      va -= jolt; vb -= jolt * 0.4;
      speed = v; shift = at;
      for (let i = 0; i < 4; i++) step(dt / 4);
      const still = !held && !away && Math.abs(v) < 0.5 && Math.abs(a) + Math.abs(b) < 0.0025 && Math.abs(va) + Math.abs(vb) < 0.012 && Math.abs(sag) < 0.03 && Math.abs(vs) < 0.4;
      if (still) a = b = va = vb = sag = vs = speed = 0;
      el.style.transform = `translate3d(${shift.toFixed(2)}px,0,0)`;
      const gone = el.style.visibility === 'hidden';
      if (!gone) draw();
      raf = still || (gone && !away) ? 0 : requestAnimationFrame(tick);
    };
    function wake() { if (!raf && !stop && body) { last = frameTime(); raf = requestAnimationFrame(tick); } }

    // ---- drawing
    /** The bar as a curve: fixed far off on the left, giving more the further out. */
    const line = (dy: number, from: number, to: number) => {
      const y = (x: number) => barY + dy + sag * (x / x0) ** 2;
      c.beginPath(); c.moveTo(from, y(from));
      c.quadraticCurveTo((from + to) / 2, barY + dy + (sag * from * to) / (x0 * x0), to, y(to));
    };
    const tube = (from: number, to: number, t: number, tones: [number, number, string | CanvasGradient][]) => {
      c.lineCap = 'butt';
      for (const [dy, w, tone] of tones) { line(dy * t, from, to); c.lineWidth = w * t; c.strokeStyle = tone; c.stroke(); }
    };
    const bar = () => {
      const t = thick, tip = barY + sag * (end / x0) ** 2;
      // What a polished tube mirrors of the room changes along its length
      const run = (stops: [number, string][]) => { const g = c.createLinearGradient(SPARE, 0, end, 0); for (const [at, tone] of stops) g.addColorStop(at, tone); return g; };
      tube(-4, end, t, [
        [0, 1.16, '#141517'], [0, 1, '#3a3b41'],
        [-0.03, 0.8, run([[0, '#7b7c84'], [0.3, '#9c9da5'], [0.55, '#74757d'], [0.8, '#a6a7af'], [1, '#7d7e86']])],
        [-0.13, 0.5, run([[0, '#b9bac2'], [0.22, '#e9eaee'], [0.5, '#a5a6ae'], [0.72, '#eeeff3'], [1, '#c2c3ca']])],
        [-0.21, 0.2, run([[0, 'rgb(255 255 255 / .65)'], [0.24, '#fff'], [0.48, 'rgb(255 255 255 / .55)'], [0.74, '#fff'], [1, 'rgb(255 255 255 / .8)']])],
        [0.17, 0.12, 'rgb(20 21 24 / .5)'], [0.35, 0.11, 'rgb(205 207 216 / .55)'],
      ]);
      // A brass sleeve, like the rings the other stickers hang by, then the knob
      tube(end - t * 2.5, end - t * 0.75, t * 1.36, [[0, 1.1, '#2b1c05'], [0, 1, '#7a5418'], [-0.05, 0.78, '#b98431'], [-0.15, 0.46, '#e6bb66'], [-0.23, 0.17, '#fff3cf'], [0.34, 0.1, 'rgb(255 214 140 / .55)']]);
      const r = t * 1.02, g = c.createRadialGradient(end - r * 0.3, tip - r * 0.42, r * 0.06, end, tip, r * 1.05);
      for (const [at, tone] of [[0, '#fff'], [0.24, '#e8e9ee'], [0.52, '#8f9099'], [0.8, '#3b3c43'], [0.93, '#6d6e77'], [1, '#26272b']] as const) g.addColorStop(at, tone);
      c.beginPath(); c.arc(end, tip, r, 0, 7); c.fillStyle = g; c.fill(); c.lineWidth = Math.max(t * 0.08, 0.6); c.strokeStyle = '#141517'; c.stroke();
    };

    /** Draws me strip by strip along the line my body makes. */
    const figure = (g: CanvasRenderingContext2D) => {
      const high = H * k, top = GRIP * k, q = 1 / k, wide = W * k;
      if (!a && !b) { g.drawImage(body, -wide / 2, -top, wide, high); return; }
      // Above the bar nothing bends
      g.drawImage(body, 0, 0, W, (top + 0.6) * q, -wide / 2, -top, wide, top + 0.6);
      const n = Math.round((high - top) / 2.4), h = (high - top) / n;
      let x = 0, y = 0;
      for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) * h) / high, lean = a * smooth(u / 0.2) + (b - a) * smooth((u - 0.5) / 0.36);
        // Two arms side by side keep the shoulders nearly level, so the body moves across more than it turns
        const turn = -lean * 0.5 * smooth(u / 0.34), from = (top + i * h) * q, tall = Math.min((h + 0.9) * q, H - from);
        g.save(); g.translate(x, y); g.rotate(turn);
        g.drawImage(body, 0, from, W, tall, -wide / 2, 0, wide, tall * k);
        g.restore();
        x += Math.sin(lean) * h; y += Math.cos(lean) * h;
      }
    };

    const draw = () => {
      c.setTransform(ratio, 0, 0, ratio, 0, 0); c.clearRect(0, 0, width, height);
      c.imageSmoothingQuality = 'high';
      const slope = Math.atan((2 * sag) / x0), y = barY + sag;
      for (const [w, tone] of [[1.9, 0.1], [1.4, 0.13], [0.9, 0.16]]) { line(thick * 1.15 + 2, -4, end + thick * 0.6); c.lineCap = 'round'; c.lineWidth = thick * w; c.strokeStyle = `rgb(0 0 0 / ${tone})`; c.stroke(); }
      // My shadow: drawn very small in black, and soft from being enlarged again
      dim.setTransform(1, 0, 0, 1, 0, 0); dim.globalCompositeOperation = 'source-over'; dim.clearRect(0, 0, shade.width, shade.height);
      dim.setTransform(BLUR, 0, 0, BLUR, 0, 0); dim.translate(x0, y); dim.rotate(slope); figure(dim);
      dim.setTransform(1, 0, 0, 1, 0, 0); dim.globalCompositeOperation = 'source-in'; dim.fillStyle = '#000'; dim.fillRect(0, 0, shade.width, shade.height);
      c.globalAlpha = 0.13;
      for (const [sx, sy] of [[3, 3], [-1, 8], [7, 8], [3, 8], [0, 12], [6, 12], [3, 16]]) c.drawImage(shade, sx, sy, shade.width / BLUR, shade.height / BLUR);
      c.globalAlpha = 1;
      c.save(); c.translate(x0, y); c.rotate(slope); figure(c); c.restore();
      bar();
      // The fists throw a little shade on the bar beside them
      c.save(); c.translate(x0, y); c.rotate(slope);
      for (const [at, side] of [[-158, -1], [-88, 1], [88, -1], [158, 1]]) {
        const g = c.createLinearGradient(at * k, 0, at * k + side * thick * 0.9, 0);
        g.addColorStop(0, 'rgb(0 0 0 / .5)'); g.addColorStop(1, 'rgb(0 0 0 / 0)');
        c.fillStyle = g; c.fillRect(Math.min(at * k, at * k + side * thick * 0.9), -thick / 2, thick * 0.9, thick);
      }
      c.drawImage(fists, (-W / 2) * k, -GRIP * k, W * k, fists.naturalHeight * k);
      c.restore();
    };

    // ---- the cursor
    let mx = 0, my = 0, mt = 0, inside = false;
    const move = (e: PointerEvent) => {
      const now = performance.now(), dt = clamp((now - mt) / 1000, 0.004, 0.1), vx = (e.clientX - mx) / dt;
      mx = e.clientX; my = e.clientY; mt = now;
      if (covered.current) { inside = false; return; }
      if (held) { held.px = mx; held.py = my; wake(); return; }
      if (e.pointerType === 'touch' || el.style.visibility === 'hidden' || my > height) { inside = false; return; }
      const deep = my - barY, half = (W * k) / 2, mid = x0 - SPARE + shift + Math.sin(a) * Math.max(deep, 0);
      const over = Math.abs(mx - mid) < half * 0.8 && deep > -4 && deep < H * k;
      if (over) {
        // Pushed along by the cursor: harder when it is fast, and further when it is low
        const reach = clamp(deep / (H * k * 0.62), 0.25, 1.2), push = clamp(vx / (H * k * 0.7), -5.5, 5.5) * reach;
        va += (push - va) * (inside ? 0.16 : 0.42);
        if (deep > H * k * 0.55) vb += (push * 1.3 - vb) * 0.22;
        wake();
      }
      inside = over;
    };
    const down = (e: PointerEvent) => {
      e.stopPropagation();
      if (e.button !== 0) return;
      trackSticker(BODY);
      if (e.pointerType === 'touch') { va += e.clientX < x0 - SPARE + shift ? 1.7 : -1.7; vs += 40; wake(); return; }
      const x = x0 - SPARE + shift;
      held = { x, y: e.clientY, px: e.clientX, py: e.clientY, from: a - Math.atan2(e.clientX - x, Math.max(e.clientY - barY, H * k * 0.27)) };
      document.body.style.cursor = 'grabbing'; e.preventDefault(); wake();
    };
    const up = () => { if (held) { held = null; document.body.style.cursor = ''; wake(); } };
    const resized = () => { layout(); scrolled(); if (body) draw(); };

    layout(); scrolled();
    const picture = async (src: string) => { const img = new Image(); img.src = src; await img.decode(); return img; };
    Promise.all([picture(BODY), picture(FISTS)]).then(([one, two]) => {
      if (stop) return;
      body = one; fists = two;
      shift = calm ? pull : pull + away * (end - SPARE + 26);
      el.style.transform = `translate3d(${shift.toFixed(1)}px,0,0)`;
      draw(); cv.style.opacity = '1';
      if (!calm) wake();
    }).catch(() => {});

    window.addEventListener('scroll', scrolled, { passive: true });
    window.addEventListener('resize', resized);
    if (!calm) {
      hit.addEventListener('pointerdown', down);
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    }
    return () => {
      stop = true; cancelAnimationFrame(raf); up();
      window.removeEventListener('scroll', scrolled);
      window.removeEventListener('resize', resized);
      hit.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-10 will-change-transform">
      <canvas ref={canvas} className="absolute top-0 max-w-none opacity-0" />
      <div ref={grab} className="pointer-events-auto absolute cursor-grab active:cursor-grabbing motion-reduce:cursor-auto" />
    </div>
  );
}
