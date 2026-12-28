import { frameTime } from '../../lib/frame-time';
import { trackSticker } from '../../lib/track';
import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';

type Body = {
  el: HTMLElement; sheen: HTMLElement;
  x: number; y: number; vx: number; vy: number;
  a: number; va: number;
  /** squash: positive is wide and short */
  q: number; vq: number;
  held: boolean; free: number; in: boolean; delay: number;
  /** seconds since it came in, for fading in */
  age: number;
  /** hangs from a hook: it only turns around this point */
  pivot: HTMLElement | null; falling: boolean;
  /** how easily it is set swinging: a big board less than a sticker */
  ease: number;
  lit: boolean;
};

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);

/**
 * Everything inside may hold loose stickers, also as links. With a mouse they can be dragged, thrown and nudged, and they
 * wobble like the glass lettering; a finger just taps them. They drop in when the pile comes into view.
 */
export default function StickerPile({ className, children }: { className?: string; children: ReactNode }) {
  const pile = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pile.current!;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bodies: Body[] = [...root.querySelectorAll<HTMLElement>('[data-body]')].map((el, i) => ({
      el, sheen: el.querySelector<HTMLElement>('[data-sheen]')!,
      x: i % 2 ? 26 : -26, y: -110, vx: 0, vy: 0, a: i % 2 ? 24 : -24, va: 0, q: 0, vq: 0,
      pivot: el.closest('[data-hung]')?.querySelector<HTMLElement>('[data-pivot]') ?? null, falling: true,
      ease: Number(el.dataset.body) || 1,
      held: false, free: 0, in: false, lit: false, age: 0, delay: 0.03 + i * 0.055,
    }));
    for (const b of bodies) if (b.pivot) { b.x = 0; b.y = -64; b.a = -10 * b.ease; }
    let raf = 0, last = 0, seen = false, top = 1;
    let hold: { b: Body; ox: number; oy: number; x: number; y: number; t: number; vx: number; vy: number; far: boolean; pivot?: { x: number; y: number; from: number; a: number } } | null = null;
    let blockClick = false;

    /** The light on the vinyl: `at` 0..100 is how far it has slid across. */
    const shine = (b: Body, at: number) => { b.sheen.style.transform = `translateX(${(clamp(at, 0, 100) * -0.6154).toFixed(2)}%)`; };
    /** Its light is a layer of its own only while it moves: a masked layer costs time in every frame, also when it stands still. */
    const lit = (b: Body, on: boolean) => { if (b.lit !== on) { b.lit = on; b.sheen.style.willChange = on ? 'transform' : 'auto'; } };
    const draw = (b: Body) => {
      b.el.style.opacity = b.in ? Math.min(b.age / 0.2, 1).toFixed(3) : '0';
      if (b.pivot) {
        b.el.style.transform = `translate3d(0,${b.y.toFixed(2)}px,0) rotate(${b.a.toFixed(3)}deg)`;
        shine(b, 50 - b.a * 3);
        return;
      }
      const speed = Math.hypot(b.vx, b.vy), stretch = Math.min(speed / 9000, 0.13), dir = Math.atan2(b.vy, b.vx);
      const lift = b.held ? 1.05 : 1;
      b.el.style.transform =
        `translate3d(${b.x.toFixed(2)}px,${b.y.toFixed(2)}px,0) rotate(${dir.toFixed(3)}rad) scale(${(1 + stretch).toFixed(4)},${(1 - stretch * 0.8).toFixed(4)}) rotate(${(-dir).toFixed(3)}rad) ` +
        `rotate(${b.a.toFixed(2)}deg) skewX(${clamp(b.va * 0.018, -7, 7).toFixed(2)}deg) scale(${(lift * (1 + b.q)).toFixed(4)},${(lift * (1 - b.q)).toFixed(4)})`;
      shine(b, 50 + b.x * 0.12 - b.a * 2.2 - b.q * 260);
    };

    /** A pendulum: drops onto its hook once, then swings until it hangs still. */
    const swing = (b: Body, dt: number) => {
      if (b.held && hold?.pivot) {
        const p = hold.pivot;
        const turn = ((Math.atan2(hold.y - p.y, hold.x - p.x) - p.from) * 180 / Math.PI + 540) % 360 - 180;
        b.va += ((clamp(p.a + turn, -70, 70) - b.a) * 260 - b.va * 24) * dt;
      } else if (b.falling) {
        b.vy += 3000 * dt; b.y += b.vy * dt;
        if (b.y >= 0) {
          b.y = 0; b.va += b.vy * 0.13 * b.ease;
          if (b.vy < 260) { b.vy = 0; b.falling = false; } else b.vy *= -0.2;
        }
      } else b.va += (-b.a * 38 - b.va * 3.4) * dt;
      b.va = clamp(b.va, -420, 420);
      b.a += b.va * dt;
    };

    const step = (b: Body, dt: number) => {
      if (b.pivot) { swing(b, dt); return; }
      if (b.held && hold) {
        b.vx += ((hold.x - hold.ox - b.x) * 520 - b.vx * 34) * dt;
        b.vy += ((hold.y - hold.oy - b.y) * 520 - b.vy * 34) * dt;
        b.va += ((clamp(b.vx * 0.022, -26, 26) - b.a) * 90 - b.va * 9) * dt;
      } else if (b.free > 0) {
        // Thrown: slides and bounces off the edges of the section, then heads home
        b.free -= dt; b.vx *= Math.exp(-dt * 1.9); b.vy *= Math.exp(-dt * 1.9); b.va *= Math.exp(-dt * 1.4);
        const [l, r, t, m] = bounds;
        const { hx, hy } = home.get(b)!;
        if (hx + b.x < l && b.vx < 0) { b.vx *= -0.7; b.va *= -0.8; b.vq -= Math.abs(b.vx) * 0.0016; }
        if (hx + b.x > r && b.vx > 0) { b.vx *= -0.7; b.va *= -0.8; b.vq -= Math.abs(b.vx) * 0.0016; }
        if (hy + b.y < t && b.vy < 0) { b.vy *= -0.7; b.vq += Math.abs(b.vy) * 0.0016; }
        if (hy + b.y > m && b.vy > 0) { b.vy *= -0.7; b.vq += Math.abs(b.vy) * 0.0016; }
      } else {
        b.vx += (-b.x * 58 - b.vx * 7.4) * dt; b.vy += (-b.y * 58 - b.vy * 7.4) * dt;
        b.va += (-b.a * 62 - b.va * 5.2) * dt;
      }
      b.vq += (-b.q * 330 - b.vq * 5.5) * dt;
      b.q = clamp(b.q + b.vq * dt, -0.12, 0.12);
      b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt;
    };

    let bounds = [0, 0, 0, 0];
    const home = new Map<Body, { hx: number; hy: number }>();
    /** Where each sticker rests, and how far a thrown one may go, in window coordinates. */
    const measure = () => {
      const s = (root.closest('section') ?? root).getBoundingClientRect();
      bounds = [70, document.documentElement.clientWidth - 70, s.top + 40, s.bottom - 40];
      for (const b of bodies) {
        const r = b.el.parentElement!.getBoundingClientRect();
        home.set(b, { hx: r.left + r.width / 2, hy: r.top + r.height / 2 });
      }
    };

    const tick = (now: number) => {
      const dt = clamp((now - last) / 1000, 0, 0.04); last = now;
      let busy = false;
      for (const b of bodies) {
        if (!b.in) {
          b.delay -= dt; busy = true;
          if (b.delay > 0) continue;
          b.in = true;
          if (!b.pivot) { b.vy = 260; b.va = b.a > 0 ? -60 : 60; }
        }
        b.age += dt;
        for (let i = 0; i < 4; i++) step(b, dt / 4);
        const moving = b.age < 0.2 || b.held || b.free > 0 || Math.abs(b.x) + Math.abs(b.y) > 0.08 || Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.va) > 0.6 || Math.abs(b.a) > 0.03 || Math.abs(b.q) + Math.abs(b.vq) * 0.05 > 0.0006;
        lit(b, moving);
        if (moving) busy = true;
        else { b.x = b.y = b.vx = b.vy = b.a = b.va = b.q = b.vq = 0; }
        draw(b);
      }
      raf = busy && seen ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf && seen) { last = frameTime(); raf = requestAnimationFrame(tick); } };

    const bodyOf = (target: EventTarget | null) => {
      const el = (target as Element | null)?.closest?.('[data-body]');
      return bodies.find((b) => b.el === el);
    };
    const enter = (e: PointerEvent) => {
      const b = bodyOf(e.target);
      if (!b || hold || e.pointerType === 'touch') return;
      if (bodyOf(e.relatedTarget) === b) return;
      if (b.pivot) { b.va -= (clamp(e.movementX, -14, 14) * 4 + (e.movementX < 0 ? -14 : 14)) * b.ease; wake(); return; }
      b.vq += 1.1; b.va += clamp(e.movementX, -14, 14) * 5 + (e.movementX < 0 ? -22 : 22); b.vx += clamp(e.movementX, -20, 20) * 7; b.vy += clamp(e.movementY, -20, 20) * 7;
      wake();
    };
    const down = (e: PointerEvent) => {
      blockClick = false;
      const b = bodyOf(e.target);
      if (!b || e.button !== 0) return;
      b.vq -= 1.6;
      trackSticker(b.el.querySelector('img')?.src);
      if (e.pointerType !== 'touch') {
        measure();
        hold = { b, ox: e.clientX - b.x, oy: e.clientY - b.y, x: e.clientX, y: e.clientY, t: performance.now(), vx: 0, vy: 0, far: false };
        if (b.pivot) {
          const r = b.pivot.getBoundingClientRect();
          hold.pivot = { x: r.left, y: r.top, from: Math.atan2(e.clientY - r.top, e.clientX - r.left), a: b.a };
        }
        b.held = true; b.free = 0; (b.el.closest<HTMLElement>('[data-hung]') ?? b.el.parentElement!).style.zIndex = String(++top);
      }
      wake();
    };
    const move = (e: PointerEvent) => {
      if (!hold) return;
      const now = performance.now(), dt = Math.max((now - hold.t) / 1000, 1 / 240);
      hold.vx += ((e.clientX - hold.x) / dt - hold.vx) * 0.5; hold.vy += ((e.clientY - hold.y) / dt - hold.vy) * 0.5;
      hold.x = e.clientX; hold.y = e.clientY; hold.t = now;
      if (Math.hypot(hold.x - hold.ox - hold.b.x, hold.y - hold.oy - hold.b.y) > 6) { hold.far = true; document.body.style.cursor = 'grabbing'; }
      wake();
    };
    const up = () => {
      if (!hold) return;
      const { b, far, vx, vy, t } = hold, stale = performance.now() - t > 90;
      b.held = false; blockClick = far; document.body.style.cursor = '';
      if (far && !b.pivot) {
        b.free = 1; b.vx = stale ? 0 : clamp(vx, -2400, 2400); b.vy = stale ? 0 : clamp(vy, -2400, 2400); b.va += b.vx * 0.09; b.vq += 1.4;
      }
      hold = null;
    };
    // Letting go of a dragged sticker is not a click on its link
    const click = (e: MouseEvent) => { if (blockClick) { e.preventDefault(); e.stopPropagation(); blockClick = false; } };
    const select = (e: Event) => { if (hold) e.preventDefault(); };

    // The page's own movement shakes them a little
    let lastY = window.scrollY;
    const scroll = () => {
      const ds = clamp(window.scrollY - lastY, -60, 60); lastY = window.scrollY;
      if (!seen || Math.abs(ds) < 2) return;
      bodies.forEach((b, i) => { if (b.in && !b.held && b.pivot) b.va -= ds * (0.07 + (i % 3) * 0.02) * b.ease; else if (b.in && !b.held) { b.vy -= ds * 0.6; b.va += ds * (i % 2 ? 0.16 : -0.16); b.vq += ds * 0.003; } });
      wake();
    };

    const io = new IntersectionObserver((entries) => {
      // While the page is busy several changes arrive at once; only the last one is still true
      const entry = entries[entries.length - 1];
      // They wait out of sight until a good part of the pile shows, then stay
      if (!entry.isIntersecting) { seen = false; return; }
      if (seen || (entry.intersectionRatio < 0.12 && !bodies[0].in)) return;
      seen = true;
      // Coming back, they are already in place and just wobble
      bodies.forEach((b, i) => { if (b.in && !b.held && b.pivot) b.va += (20 + (i % 3) * 5) * b.ease; else if (b.in && !b.held) { b.vy += 110; b.va += i % 2 ? 34 : -34; b.vq += 0.5; } });
      wake();
    }, { threshold: [0, 0.12] });
    io.observe(root);
    bodies.forEach(draw);

    root.addEventListener('pointerover', enter);
    root.addEventListener('pointerdown', down);
    root.addEventListener('click', click, true);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('selectstart', select);
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      io.disconnect(); cancelAnimationFrame(raf); document.body.style.cursor = '';
      root.removeEventListener('pointerover', enter);
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('click', click, true);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('selectstart', select);
      window.removeEventListener('scroll', scroll);
    };
  }, []);

  return <div ref={pile} className={className}>{children}</div>;
}

const Sheen = ({ mask }: { mask: string }) => (
  <span className="pointer-events-none absolute inset-0 overflow-hidden" style={{ maskImage: mask, WebkitMaskImage: mask, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }}>
    {/* Slides as a layer of its own, so nothing is painted again while it moves */}
    <span data-sheen className="absolute inset-y-0 left-0 w-[260%] [transform:translateX(-30.77%)] bg-[linear-gradient(115deg,transparent_38%,rgb(255_255_255/0.34)_47%,transparent_54%,rgb(255_255_255/0.2)_58%,transparent_62%)]" />
  </span>
);

/** The polished hook. Its back half goes behind the paper, its tip comes out through the ring; 0,0 is the middle of the ring. */
export function Hook({ front = false, style }: { front?: boolean; style: CSSProperties }) {
  const id = useId();
  const d = front ? 'M0 -24C0 -5 22 -5 22 -24V-60' : 'M0 -150V-18';
  return (
    <svg viewBox="-60 -200 120 210" aria-hidden="true" className="pointer-events-none absolute overflow-visible" style={style}>
      <defs>
        <linearGradient id={`${id}m`} gradientUnits="userSpaceOnUse" x1="-9" x2="9" y1="0" y2="0" spreadMethod="reflect">
          <stop offset="0" stopColor="#55565c" /><stop offset=".32" stopColor="#fdfdff" /><stop offset=".6" stopColor="#b4b5bc" /><stop offset="1" stopColor="#4a4b51" />
        </linearGradient>
        <radialGradient id={`${id}b`} cx=".36" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="#cfd0d6" /><stop offset="1" stopColor="#3e3f45" />
        </radialGradient>
      </defs>
      <path d={d} transform="translate(5 8)" fill="none" stroke="#000" strokeOpacity=".32" strokeWidth="17" strokeLinecap="round" />
      {!front && (
        <>
          <circle cx="5" cy="-143" r="37" fill="#000" fillOpacity=".4" />
          <circle cy="-152" r="36" fill={`url(#${id}b)`} />
          <circle cy="-152" r="25" fill="#8d8e95" fillOpacity=".55" stroke="#fff" strokeOpacity=".45" strokeWidth="2.5" />
        </>
      )}
      <path d={d} fill="none" stroke="#2c2d31" strokeWidth="19" strokeLinecap="round" />
      <path d={d} fill="none" stroke={front ? '#b9bac1' : `url(#${id}m)`} strokeWidth="15.5" strokeLinecap="round" />
      {front && <path d={d} transform="translate(-2.5 -1.5)" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="5" strokeLinecap="round" />}
      {front && <circle cx="22" cy="-64" r="15" fill={`url(#${id}b)`} stroke="#2c2d31" strokeWidth="2" />}
    </svg>
  );
}

/** A sticker with a brass ring, hanging from a hook. `ring` is the middle of the hole in the picture. */
export function HungSticker({ src, w, h, rot, ring: [x, y], className = '' }: { src: string; w: number; h: number; rot: number; ring: number[]; className?: string }) {
  const px = `${(x / w) * 100}%`, py = `${(y / h) * 100}%`, origin = `${px} ${py}`;
  const hook = { left: `${((x - 60) / w) * 100}%`, top: `${((y - 200) / h) * 100}%`, width: `${(120 / w) * 100}%` };
  return (
    <span data-hung className={`relative block shrink-0 ${className}`}>
      <Hook style={hook} />
      <span className="relative block" style={{ rotate: `${rot}deg`, transformOrigin: origin }}>
        <span data-body className="relative block cursor-grab will-change-transform active:cursor-grabbing" style={{ transformOrigin: origin }}>
          <img src={src} width={w} height={h} alt="" draggable={false} className="block h-auto w-full drop-shadow-[0_14px_18px_rgb(0_0_0/0.5)]" />
          <Sheen mask={`url(${src})`} />
        </span>
      </span>
      <Hook front style={hook} />
      <span data-pivot className="pointer-events-none absolute" style={{ left: px, top: py }} />
    </span>
  );
}

/**
 * A big sticker with moving footage as its print. `board.webp` lies over the footage: the white cut edge, the light on the
 * paper and the brass ring in its own lobe on the corner, 1262x758, with the ring's hole at 80,80 and a 16:9 opening for the print.
 */
export function HungBoard({ rot, stuck, children }: { rot: number; /** a sticker slapped onto the board, swinging along with it */ stuck?: ReactNode; children: ReactNode }) {
  const [w, h, x, y, k] = [1262, 758, 80, 80, 0.8];
  const px = `${(x / w) * 100}%`, py = `${(y / h) * 100}%`, origin = `${px} ${py}`;
  const hook = { left: `${((x - 60 * k) / w) * 100}%`, top: `${((y - 200 * k) / h) * 100}%`, width: `${((120 * k) / w) * 100}%` };
  return (
    <span data-hung className="relative block">
      <Hook style={hook} />
      <span className="relative block" style={{ rotate: `${rot}deg`, transformOrigin: origin }}>
        <span data-body="0.32" className="relative block aspect-[1262/758] cursor-grab will-change-transform active:cursor-grabbing" style={{ transformOrigin: origin }}>
          {/* A tight shadow where the sheet nearly touches the wall, a wide one where it stands off */}
          <span className="absolute bottom-[1%] left-[5.3%] right-[0.7%] top-[8.7%] rounded-[3.4%/5.8%] shadow-[0_3px_5px_rgb(0_0_0/0.45),0_22px_34px_rgb(0_0_0/0.5)]" />
          <span className="absolute left-[2.1%] top-[3.5%] aspect-square w-[8.4%] rounded-full shadow-[0_3px_5px_rgb(0_0_0/0.45),0_16px_22px_rgb(0_0_0/0.4)]" />
          <span className="absolute bottom-[2.7%] left-[6.2%] right-[1.6%] top-[10.3%] overflow-hidden rounded-[2%/3.5%] bg-black">
            {children}
            <span className="pointer-events-none absolute inset-0 opacity-60"><Sheen mask="none" /></span>
          </span>
          <img src="/images/stickers/board.webp" width={w} height={h} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full" />
          {stuck}
        </span>
      </span>
      <Hook front style={hook} />
      <span data-pivot className="pointer-events-none absolute" style={{ left: px, top: py }} />
    </span>
  );
}

/** One loose sticker. Its slot keeps the place in the layout; only the picture inside it moves. */
export function LooseSticker({ src, w, h, rot, className = '', shadow = true }: { src: string; w: number; h: number; rot: number; className?: string; shadow?: boolean }) {
  return (
    <span className={`relative block shrink-0 ${className}`} style={{ rotate: `${rot}deg` }}>
      <span data-body className="relative block cursor-grab will-change-transform active:cursor-grabbing">
        <img src={src} width={w} height={h} alt="" draggable={false} className={`block h-auto w-full ${shadow ? 'drop-shadow-[0_14px_18px_rgb(0_0_0/0.5)]' : 'drop-shadow-[0_4px_5px_rgb(0_0_0/0.45)]'}`} />
        <Sheen mask={`url(${src})`} />
      </span>
    </span>
  );
}
