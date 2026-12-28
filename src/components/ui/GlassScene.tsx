import { useEffect, useRef, useState, type ReactNode } from 'react';
import { balloon, blowAhead } from '../../gl/balloon';
import { walk, walkSpark, type Lettering } from '../../gl/lettering';
import type { Stage, StickerSpec } from '../../gl/stage';

/** One sticker: its place and size on a wide screen, then on a phone. */
export const sticker = (name: string, x: number, y: number, size: number, mx: number, my: number, msize: number, rot: number, depth: number, still = false): StickerSpec =>
  ({ src: `/images/stickers/${name}.webp`, x, y, size, mx, my, msize, rot, depth, still });

const desktop = () => window.matchMedia('(min-width: 1024px) and (hover: hover)').matches;
/** Scenes further down that still have to be built, in page order. */
const queue: { build: () => void; covered: { current: boolean } }[] = [];
let working = 0;
/** On a computer they are built one by one while the page lies still, so scrolling to them later costs nothing. */
function workAhead() {
  if (working || !desktop()) return;
  let y = window.scrollY;
  working = window.setInterval(() => {
    const still = Math.abs(window.scrollY - y) < 2;
    y = window.scrollY;
    if (still && !document.hidden && !queue[0]?.covered.current) queue.shift()?.build();
    if (!queue.length) { window.clearInterval(working); working = 0; }
  }, 300);
}

type Box = { current: HTMLElement | null };

interface GlassSceneProps {
  word: Lettering;
  /** viewBox for the flat fallback lettering */
  box: string;
  stickers: StickerSpec[];
  /** Rests the scene while an overlay covers the page. */
  paused?: boolean;
  /** For a scene further down the page: it is built when it comes near, makes its full entrance once, and only wobbles on later visits. */
  drop?: boolean;
  /** How much of the scene's height goes soft at the top and at the bottom, 0..1, so nothing is cut off sharply there. */
  fade: [number, number];
  /** Height and layout of the screen; one window tall by default. */
  className?: string;
  frameClass?: string;
  /** Height of the scene itself, when the content runs on below it. */
  canvasClass?: string;
  /** Elements laid over the scene that mark where the word and the stickers go, instead of the whole frame. */
  wordBox?: Box;
  stickerBox?: Box;
  /** The word flies to the navbar's mark as the page scrolls. */
  dock?: boolean;
  children?: ReactNode;
}

/** A clear jelly word and stickers over the page's silk. Children are laid over it. */
export default function GlassScene({ word, box: viewBox, stickers, paused = false, drop = false, fade, className = 'h-svh min-h-[560px]', frameClass = '', canvasClass = 'h-full', wordBox, stickerBox, dock = false, children }: GlassSceneProps) {
  const screen = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const inView = useRef(true);
  const covered = useRef(paused);
  const [near, setNear] = useState(!drop && !paused);
  const [ready, setReady] = useState(false);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    covered.current = paused;
    if (stage.current) stage.current.paused = paused || !inView.current;
  }, [paused]);

  useEffect(() => {
    // Nothing is built behind a page that covers this one
    if (near || paused) return;
    if (!drop) { setNear(true); return; }
    const io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) setNear(true); }, { rootMargin: '150% 0px' });
    // The hero's own entrance comes first: nothing further down is made until it is over or the page moves
    const watch = () => { window.removeEventListener('scroll', watch); if (screen.current) io.observe(screen.current); };
    const wait = window.setTimeout(watch, 2200);
    window.addEventListener('scroll', watch, { passive: true });
    if (window.scrollY > 0) watch();
    const job = { build: () => setNear(true), covered };
    queue.push(job);
    const timer = window.setTimeout(workAhead, 2200);
    // The letters are made in the background, so they can be ready even sooner
    const letters = window.setTimeout(() => { if (!covered.current && desktop()) blowAhead(word); }, 1300);
    return () => { io.disconnect(); window.removeEventListener('scroll', watch); window.clearTimeout(wait); window.clearTimeout(timer); window.clearTimeout(letters); const at = queue.indexOf(job); if (at >= 0) queue.splice(at, 1); };
  }, [near, paused]);

  useEffect(() => {
    if (!near) return;
    const box = screen.current!, el = canvas.current!;
    let cancelled = false;
    let stop = () => {};

    // Building the letters is real work, so the scene loads after the page itself
    const scene = import('../../gl/stage').then((module) => { if (!cancelled) module.ahead(el, !!box.querySelector('[data-glass]')); return module; });
    Promise.all([scene, balloon(word)]).then(([{ Stage }, inflated]) => {
      if (cancelled) return;
      const s = new Stage(el, {
        word, balloon: inflated, drop, fade,
        calm: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        frame: () => (stickerBox ?? frame).current?.getBoundingClientRect(),
        wordBox: wordBox && (() => wordBox.current?.getBoundingClientRect()),
        bars: [...box.querySelectorAll<HTMLElement>('[data-glass]')],
        dock: dock ? () => document.querySelector<SVGSVGElement>('#nav-mark') : undefined,
        onReady: () => setReady(true),
        onFail: (error) => { console.warn(error); if (!cancelled) setFlat(true); },
        onCursor: (c) => { box.style.cursor = c; },
      });
      stage.current = s;
      s.paused = covered.current || !inView.current;
      s.started = !drop;
      void s.addStickers(stickers);

      let dragging = false, moved = false, from = [0, 0];
      const at = (e: PointerEvent): [number, number] => {
        const r = el.getBoundingClientRect();
        return [e.clientX - r.left, e.clientY - r.top];
      };
      const over = (e: PointerEvent) => { if (!dragging && e.pointerType !== 'touch') s.move(...at(e)); };
      const drag = (e: PointerEvent) => {
        if (!dragging) return;
        moved ||= Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 6;
        s.move(...at(e));
      };
      const down = (e: PointerEvent) => {
        moved = false; from = [e.clientX, e.clientY];
        const bar = (e.target as Element).closest('[data-glass]');
        if (bar) s.touch(bar, 'press', e.clientX);
        const touch = e.pointerType === 'touch', control = (e.target as Element).closest('a, button, form');
        // A sticker link can be dragged with a mouse; a finger only taps it.
        if (e.button === 0 && (!control || (control.matches('[data-sticker]') && !touch))) dragging = s.down(...at(e), touch);
      };
      const focus = (e: FocusEvent) => { const bar = (e.target as Element).closest('[data-glass]'); if (bar) s.touch(bar, 'focus'); };
      // Every keystroke knocks the bar about where the text ends
      const type = (e: Event) => {
        const field = e.target as HTMLInputElement, bar = field.closest('[data-glass]');
        if (!bar) return;
        const r = bar.getBoundingClientRect(), line = field.value.split('\n').pop()!.length;
        s.touch(bar, 'type', Math.min(r.left + 28 + line * 7.6, r.right - 28));
      };
      // Letting go of a dragged sticker is not a click on its link.
      const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
      const up = () => { if (dragging) { dragging = false; s.up(); } };
      const leave = () => { if (!dragging) s.leave(); };
      // Only a press on a sticker or the word holds the page still
      const hold = (e: Event) => { if (dragging && e.cancelable) e.preventDefault(); };
      const lost = (e: Event) => { e.preventDefault(); s.destroy(); setFlat(true); };

      box.addEventListener('pointermove', over);
      box.addEventListener('pointerdown', down);
      box.addEventListener('pointerleave', leave);
      box.addEventListener('click', click, true);
      box.addEventListener('focusin', focus);
      box.addEventListener('input', type);
      box.addEventListener('touchstart', hold, { passive: false });
      box.addEventListener('touchmove', hold, { passive: false });
      window.addEventListener('pointermove', drag);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
      window.addEventListener('selectstart', hold);
      el.addEventListener('webglcontextlost', lost);
      const ro = new ResizeObserver(s.resize);
      ro.observe(el);
      let away = false, lastY = window.scrollY;
      const scrolled = () => { if (Math.abs(window.scrollY - lastY) > 40) lastY += (window.scrollY - lastY) * 0.5; };
      window.addEventListener('scroll', scrolled, { passive: true });
      const io = new IntersectionObserver((entries) => {
        // While the page is busy several changes arrive at once; only the last one is still true
        const entry = entries[entries.length - 1];
        inView.current = entry.isIntersecting;
        s.paused = covered.current || !entry.isIntersecting;
        if (!drop) return;
        if (!entry.isIntersecting) { s.up(); dragging = false; away = s.started; }
        else if (away) {
          if (entry.intersectionRatio < 0.2) return;
          away = false; s.greet(window.scrollY > lastY ? 1 : -1);
        }
        // On a phone the section can be taller than the window, so filling half the window counts too
        else if (entry.intersectionRatio >= 0.2 || entry.intersectionRect.height >= window.innerHeight * 0.25) s.started = true;
      }, { threshold: [0, 0.1, 0.2, 0.3, 0.4] });
      io.observe(el);

      stop = () => {
        s.destroy(); ro.disconnect(); io.disconnect(); stage.current = null;
        box.removeEventListener('pointermove', over);
        box.removeEventListener('pointerdown', down);
        box.removeEventListener('pointerleave', leave);
        box.removeEventListener('click', click, true);
        box.removeEventListener('focusin', focus);
        box.removeEventListener('input', type);
        box.removeEventListener('touchstart', hold);
        box.removeEventListener('touchmove', hold);
        window.removeEventListener('pointermove', drag);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        window.removeEventListener('selectstart', hold);
        window.removeEventListener('scroll', scrolled);
        el.removeEventListener('webglcontextlost', lost);
      };
    }).catch((error) => {
      console.warn(error);
      if (!cancelled) setFlat(true);
    });

    return () => { cancelled = true; stop(); };
  }, [near]);

  return (
    <div ref={screen} data-flat={flat} className={`group/scene relative select-none overflow-x-clip ${className}`}>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 w-full ${canvasClass} transition-opacity duration-300 ${ready && !flat ? 'opacity-100' : 'opacity-0'}`}
      />
      {flat && !wordBox && (
        <FlatWord word={word} box={viewBox} className="absolute left-1/2 top-1/2 w-[86vw] -translate-x-1/2 -translate-y-1/2 -rotate-5 md:w-[74vw]" />
      )}
      <Frame innerRef={frame} className={frameClass} />
      {children}
    </div>
  );
}

/** A hairline frame with a small cross on every corner. */
function Frame({ innerRef, className }: { innerRef: { current: HTMLDivElement | null }; className: string }) {
  return (
    <div
      ref={innerRef}
      data-frame
      className={`pointer-events-none absolute inset-x-4 top-[100px] border border-white/15 text-white/60 md:inset-x-[3.6vw] md:bottom-[104px] md:top-[108px] lg:inset-x-[5vw] ${className}`}
    >
      {['-left-[7px] -top-[7px]', '-right-[7px] -top-[7px]', '-bottom-[7px] -left-[7px]', '-bottom-[7px] -right-[7px]'].map((corner) => (
        <svg key={corner} width="13" height="13" viewBox="0 0 13 13" className={`absolute ${corner}`} aria-hidden="true">
          <path d="M6.5 0v13M0 6.5h13" stroke="currentColor" />
        </svg>
      ))}
    </div>
  );
}

/** Without WebGL2 the same lettering is a plain rounded line. */
export function FlatWord({ word, box, className }: { word: Lettering; box: string; className: string }) {
  const d = word.strokes.map((stroke) => {
    let path = '';
    walk(stroke, 6, (x, y) => { path += `${path ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; });
    return path;
  }).join('');
  const sparks: [number, number, number][] = [];
  for (const spark of word.sparks ?? []) walkSpark(spark, 3, (x, y, r) => sparks.push([x, y, r]));
  return (
    <svg viewBox={box} aria-hidden="true" className={className}>
      <path d={d} fill="none" stroke="#5a5a60" strokeWidth={word.pen} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#e9e9ec" strokeWidth={word.pen - 12} strokeLinecap="round" strokeLinejoin="round" />
      <path d={sparks.map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`).join('')} fill="#e9e9ec" />
    </svg>
  );
}
