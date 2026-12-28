import { useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import ProjectMedia, { type Project } from './ProjectMedia';

const WIDTH = 340, HEIGHT = 232, GAP = 26, EDGE = 14;

/**
 * A small preview that trails the cursor over a list of projects. Every line marks itself with `data-peek`, its place in
 * `projects`. It is only for a mouse: a finger opens the project itself.
 */
export default function ProjectPeek({ list, projects, paused }: { list: RefObject<HTMLElement | null>; projects: Project[]; paused: boolean }) {
  const card = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const root = list.current;
    if (!root || paused) { setShown(false); return; }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0, y = 0, tx = 0, ty = 0, turn = 0, raf = 0, last = 0, visible = false;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const k = calm ? 1 : 1 - Math.exp(-dt * 11), dx = (tx - x) * k;
      x += dx; y += (ty - y) * k;
      // It leans into the direction it is pulled
      turn += ((calm ? 0 : Math.max(-9, Math.min(9, (dx / Math.max(dt, 0.001)) * 0.011))) - turn) * (1 - Math.exp(-dt * 9));
      if (card.current) card.current.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(turn - 1.5).toFixed(2)}deg)`;
      raf = visible || Math.abs(tx - x) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const hide = () => { visible = false; setShown(false); };
    const move = (event: PointerEvent) => {
      const line = event.pointerType === 'mouse' ? (event.target as Element).closest<HTMLElement>('[data-peek]') : null;
      if (!line) { hide(); return; }
      const w = document.documentElement.clientWidth, h = window.innerHeight;
      // Beside the cursor, on whichever side has room
      tx = event.clientX + GAP + WIDTH + EDGE < w ? event.clientX + GAP : event.clientX - GAP - WIDTH;
      ty = Math.max(84, Math.min(event.clientY - HEIGHT * 0.62, h - HEIGHT - EDGE));
      if (!visible) { visible = true; x = tx; y = ty + 18; turn = 0; }
      setAt(Number(line.dataset.peek)); setShown(true);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', hide);
    return () => { cancelAnimationFrame(raf); root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', hide); };
  }, [paused]);

  if (at === null) return null;
  return createPortal(
    <div ref={card} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[45] will-change-transform" style={{ width: WIDTH }}>
      <div className={`overflow-hidden rounded-[20px] bg-[#f7f7f6] p-[7px] shadow-[0_3px_6px_rgb(0_0_0/0.4),0_28px_50px_rgb(0_0_0/0.6)] transition-[opacity,scale] duration-300 ease-out ${shown ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-black">
          <div key={projects[at].title}><ProjectMedia project={projects[at]} paused={!shown} /></div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
