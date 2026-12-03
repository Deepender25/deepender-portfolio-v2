import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import site from '../../site.config.json';
import portfolioData from '../data/portfolio.json';
import { cn, isTypingTarget } from '../lib/utils';
import {
  isSettled,
  lanyardParams,
  restState,
  stepDriven,
  stepFree,
  type LanyardParams,
  type LanyardState,
} from '../lib/lanyard-physics';

/** Strap anchor sits this far above the layer's top edge, so the strap runs off-screen */
const ANCHOR_ABOVE = 30;
/** Card height incl. the strap loop above it, as a multiple of card width (loop 7cqw + card 150cqw) */
const HANGER_RATIO = 1.57;
const STRAP_PRINT = Array.from({ length: 14 }, () => 'Deepender Yadav ✦ ').join('');
/* Fixed bar widths for the barcode, so it renders the same every time */
const BARCODE = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 1, 2, 1, 3, 1, 2, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 1, 2, 3, 1];

interface Geometry {
  anchorX: number;
  anchorY: number;
  cardWidth: number;
  restLen: number;
}

/**
 * Desktop: the layer is the whole hero, the pass hangs in the right-hand space.
 * Mobile: the layer is a block above the hero text, the pass hangs inside it.
 */
function measure(width: number, height: number, desktop: boolean): Geometry {
  if (desktop) {
    const scale = Math.min(1.1, Math.max(0.8, Math.min(height, 1000) / 900));
    const cardWidth = 250 * scale;
    const clipY = 100 * scale;
    // Right edge lines up with the hero's text panel (48px side padding), clear of the name
    return { anchorX: width - 48 - cardWidth / 2, anchorY: -ANCHOR_ABOVE, cardWidth, restLen: clipY + ANCHOR_ABOVE };
  }
  const clipY = Math.max(84, height * 0.24);
  const cardWidth = Math.max(120, Math.min(220, (height - clipY - 16) / HANGER_RATIO, width * 0.56));
  const anchorX = Math.min(width * 0.6, width - 12 - cardWidth / 2);
  return { anchorX, anchorY: -ANCHOR_ABOVE, cardWidth, restLen: clipY + ANCHOR_ABOVE };
}

/** Long enough to reach past the anchor at full stretch, so its top end is never seen */
const strapLengthFor = (g: Geometry) => g.restLen * 1.45 + ANCHOR_ABOVE + 80;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The hero's ID pass: hangs from a printed lanyard, swings when dragged
 * (a small pendulum simulation) and flips over on click, tap, Enter or Space.
 * Fills its parent; the parent decides where that is on each breakpoint.
 */
export default function HangingIdCard({ className }: { className?: string }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<HTMLDivElement>(null);
  const hangerRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [cardWidth, setCardWidth] = useState(0);
  const [reduced, setReduced] = useState(false);

  /* Simulation state lives in refs: it changes every frame and never re-renders React */
  const geo = useRef<Geometry>({ anchorX: 0, anchorY: -ANCHOR_ABOVE, cardWidth: 0, restLen: 200 });
  const params = useRef<LanyardParams>(lanyardParams(200));
  const sim = useRef<LanyardState>(restState(200));
  const raf = useRef(0);
  const lastFrame = useRef(0);
  const drag = useRef({ active: false, pointerId: -1, offsetX: 0, offsetY: 0, startX: 0, startY: 0, startTime: 0, moved: 0, theta: 0, len: 0, pressed: false });

  const clipPoint = (s: LanyardState) => ({
    x: geo.current.anchorX + s.len * Math.sin(s.theta),
    y: geo.current.anchorY + s.len * Math.cos(s.theta),
  });

  /* Paint one pose. Transforms only: the strap's bottom end is pinned to the clip */
  const paint = useCallback((s: LanyardState) => {
    const strap = strapRef.current;
    const hanger = hangerRef.current;
    if (!strap || !hanger) return;
    const { x, y } = clipPoint(s);
    const strapWidth = geo.current.cardWidth * 0.11;
    strap.style.transform = `translate(${x - strapWidth / 2}px, ${y - strapLengthFor(geo.current)}px) rotate(${-s.theta}rad)`;
    hanger.style.transform = `translate(${x}px, ${y}px) rotate(${-(s.theta + s.tilt)}rad)`;
    hanger.style.setProperty('--sheen', `${50 + (s.theta + s.tilt) * 90}%`);
  }, []);

  const tick = useCallback((now: number) => {
    const frame = lastFrame.current ? (now - lastFrame.current) / 1000 : 1 / 60;
    lastFrame.current = now;
    const d = drag.current;
    sim.current = d.active
      ? stepDriven(sim.current, params.current, frame, d.theta, d.len)
      : stepFree(sim.current, params.current, frame);
    paint(sim.current);

    if (!d.active && isSettled(sim.current, params.current)) {
      sim.current = restState(params.current.restLen);
      paint(sim.current);
      raf.current = 0;
      lastFrame.current = 0;
      return;
    }
    raf.current = requestAnimationFrame(tick);
  }, [paint]);

  const wake = useCallback(() => {
    if (raf.current || prefersReducedMotion()) return;
    lastFrame.current = 0;
    raf.current = requestAnimationFrame(tick);
  }, [tick]);

  /* Flip the pass, with a small swing as if turned by hand */
  const flip = useCallback(() => {
    setFlipped((prev) => !prev);
    if (prefersReducedMotion()) return;
    sim.current = { ...sim.current, tiltVel: sim.current.tiltVel + 2.4, omega: sim.current.omega + 0.5 };
    wake();
  }, [wake]);

  /* Size to the layer, paint the rest pose, then swing in on the first frame */
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const desktopQuery = window.matchMedia('(min-width: 1280px)');
    setReduced(prefersReducedMotion());

    const relayout = () => {
      const next = measure(layer.clientWidth, layer.clientHeight, desktopQuery.matches);
      geo.current = next;
      params.current = lanyardParams(next.restLen);
      if (!raf.current) sim.current = restState(next.restLen);
      setCardWidth(next.cardWidth);
      paint(sim.current);
    };
    relayout();

    const observer = new ResizeObserver(relayout);
    observer.observe(layer);
    desktopQuery.addEventListener('change', relayout);

    let entrance = 0;
    if (!prefersReducedMotion()) {
      entrance = requestAnimationFrame(() => {
        // A gentler kick on phones, where the pass hangs close to the screen edges
        sim.current = { ...sim.current, omega: desktopQuery.matches ? -2.6 : -1.0, lenVel: 120 };
        wake();
      });
    }

    return () => {
      observer.disconnect();
      desktopQuery.removeEventListener('change', relayout);
      cancelAnimationFrame(entrance);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [paint, wake]);

  /* The strap/hanger depend on the card width, so repaint once React has applied it */
  useEffect(() => {
    paint(sim.current);
  }, [cardWidth, paint]);

  /* Konami code still flips the pass */
  useEffect(() => {
    const sequence = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
    let buffer: string[] = [];
    const onKeyDown = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return;
      buffer = [...buffer, event.key.toLowerCase()].slice(-sequence.length);
      if (buffer.join('|') === sequence.join('|')) {
        flip();
        buffer = [];
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flip]);

  /* ── Pointer: drag to swing, a short press without movement flips ───── */
  const pointerInLayer = (event: ReactPointerEvent) => {
    const rect = layerRef.current!.getBoundingClientRect(); // re-read: the page may scroll mid-drag
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const d = drag.current;
    const point = pointerInLayer(event);
    const clip = clipPoint(sim.current);
    Object.assign(d, {
      pressed: true,
      active: !prefersReducedMotion(),
      pointerId: event.pointerId,
      offsetX: point.x - clip.x,
      offsetY: point.y - clip.y,
      startX: event.clientX,
      startY: event.clientY,
      startTime: performance.now(),
      moved: 0,
      theta: sim.current.theta,
      len: sim.current.len,
    });
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* synthetic events have no capturable pointer */
    }
    wake();
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.pressed || event.pointerId !== d.pointerId) return;
    d.moved = Math.max(d.moved, Math.hypot(event.clientX - d.startX, event.clientY - d.startY));
    if (!d.active) return;
    const point = pointerInLayer(event);
    const { anchorX, anchorY, restLen, cardWidth } = geo.current;
    // Keep the clip far enough from the screen edges that the whole pass stays visible
    const layerLeft = layerRef.current!.getBoundingClientRect().left;
    const margin = cardWidth * 0.6;
    const clipX = Math.min(window.innerWidth - layerLeft - margin, Math.max(margin - layerLeft, point.x - d.offsetX));
    const dx = clipX - anchorX;
    const dy = Math.max(point.y - d.offsetY - anchorY, restLen * 0.5);
    d.theta = Math.atan2(dx, dy);
    d.len = Math.min(restLen * 1.45, Math.max(restLen * 0.7, Math.hypot(dx, dy)));
  };

  const release = (event: ReactPointerEvent<HTMLDivElement>, canFlip: boolean) => {
    const d = drag.current;
    if (!d.pressed || event.pointerId !== d.pointerId) return;
    const wasClick = canFlip && d.moved < 6 && performance.now() - d.startTime < 450;
    d.pressed = false;
    d.active = false;
    wake();
    if (wasClick) flip();
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    flip();
  };

  const strapWidth = cardWidth * 0.11;
  const strapLength = strapLengthFor(geo.current);
  const { about, contact } = portfolioData;

  return (
    <div ref={layerRef} className={cn('pointer-events-none', className)}>
      {/* ── Lanyard strap: woven band with a repeated print ─────────────── */}
      <div
        ref={strapRef}
        aria-hidden
        className="absolute left-0 top-0 overflow-hidden will-change-transform"
        style={{
          width: strapWidth,
          height: strapLength,
          transformOrigin: '50% 100%',
          backgroundColor: '#151515',
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 3px), linear-gradient(90deg, rgba(0,0,0,0.5), transparent 25%, transparent 75%, rgba(0,0,0,0.5))',
          boxShadow: 'inset 1.5px 0 0 rgba(255,255,255,0.12), inset -1.5px 0 0 rgba(255,255,255,0.12), 0 10px 30px rgba(0,0,0,0.5)',
          visibility: cardWidth ? 'visible' : 'hidden',
        }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-mono uppercase text-white/40"
          style={{ writingMode: 'vertical-rl', fontSize: strapWidth * 0.38, letterSpacing: '0.3em' }}
        >
          {STRAP_PRINT}
        </div>
      </div>

      {/* ── Clip + card, pivoting on the clip ───────────────────────────── */}
      <div
        ref={hangerRef}
        className="absolute left-0 top-0 will-change-transform [container-type:inline-size]"
        style={{ width: cardWidth, transformOrigin: '0 0', visibility: cardWidth ? 'visible' : 'hidden' }}
      >
        {/* Padding, not a margin on the pass: a margin would collapse through and drag the clip down */}
        <div className="relative -translate-x-1/2 pt-[7cqw]">
          {/* The pass */}
          <div
            role="button"
            tabIndex={0}
            aria-label={flipped ? 'ID pass, back side. Press Enter to flip to the front.' : 'ID pass for Deepender Yadav. Press Enter to flip it.'}
            aria-pressed={flipped}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={(event) => release(event, true)}
            onPointerCancel={(event) => release(event, false)}
            onKeyDown={onKeyDown}
            className="pointer-events-auto relative isolate aspect-[2/3] w-full cursor-grab select-none rounded-[5cqw] outline-none [perspective:1400px] [touch-action:pan-y] focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-4 focus-visible:ring-offset-black active:cursor-grabbing"
          >
            <div
              className="absolute inset-0 [transform-style:preserve-3d]"
              style={{
                transform: `rotateY(${flipped ? 180 : 0}deg)`,
                transition: reduced ? 'none' : 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Front */}
              <div aria-hidden={flipped} className={faceClass}>
                <GlassFinish />
                <div className="relative flex h-full flex-col px-[7cqw] pb-[6.5cqw] pt-[11cqw]">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-[6.4cqw] font-semibold leading-none tracking-[-0.05em] text-white">DY.</span>
                    <span className="font-mono text-[2.5cqw] uppercase tracking-[0.25em] text-white/40">Pass / 2026</span>
                  </div>

                  <div className="relative mt-[4.5cqw] aspect-square w-full overflow-hidden rounded-[3.5cqw] border border-white/[0.1] bg-white/[0.03]">
                    <img
                      src="/images/deepender-avatar.jpg"
                      alt="Portrait of Deepender Yadav"
                      draggable={false}
                      decoding="async"
                      className="h-full w-full object-cover object-top contrast-[1.1] grayscale"
                    />
                    {/* Soft fade into the card at the bottom of the photo */}
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
                  </div>

                  <p className="mt-[5cqw] font-display text-[8.2cqw] font-medium leading-[1.02] tracking-[-0.03em] text-white">
                    {site.name}
                  </p>
                  <p className="mt-[1.6cqw] text-[3.9cqw] font-light text-white/60">AI/ML Engineer</p>

                  <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-[3.5cqw]">
                    <span className="font-mono text-[2.4cqw] uppercase tracking-[0.25em] text-white/40">
                      {site.location.city}, India
                    </span>
                    <span className="flex items-center gap-[1.4cqw] font-mono text-[2.4cqw] uppercase tracking-[0.2em] text-white/50">
                      <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-emerald-400 shadow-[0_0_0_0.8cqw_rgba(52,211,153,0.15)]" />
                      Available
                    </span>
                  </div>
                </div>
              </div>

              {/* Back */}
              <div aria-hidden={!flipped} className={cn(faceClass, '[transform:rotateY(180deg)]')}>
                <GlassFinish />
                <div className="relative flex h-full flex-col px-[7cqw] pb-[6.5cqw] pt-[11cqw] text-white">
                  <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-[3.5cqw]">
                    <span className="font-display text-[6.4cqw] font-semibold leading-none tracking-[-0.05em]">DY.</span>
                    <span className="font-mono text-[2.5cqw] uppercase tracking-[0.25em] text-white/40">Pass / 2026</span>
                  </div>

                  <p className="mt-[4.5cqw] flex items-center gap-[2cqw] font-display text-[4.4cqw] font-medium">
                    <span className="h-[2cqw] w-[2cqw] rounded-full bg-emerald-400 shadow-[0_0_0_1cqw_rgba(52,211,153,0.15)]" />
                    Open to opportunities
                  </p>

                  <dl className="mt-[4.5cqw] flex flex-col gap-[3.2cqw]">
                    {[
                      ['Focus', 'LLM agents, RAG pipelines, full-stack web apps'],
                      ['Education', `${about.education.degree}, ${about.education.university}`],
                      ['Based in', `${site.location.city}, India`],
                      ['Contact', contact.email],
                      ['GitHub', `github.com/${site.alternateName}`],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="font-mono text-[2.4cqw] uppercase tracking-[0.25em] text-white/35">{label}</dt>
                        <dd className="mt-[0.8cqw] break-words text-[3.6cqw] leading-snug text-white/80">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-auto flex items-end justify-between gap-[4cqw] border-t border-white/[0.08] pt-[3.5cqw]">
                    <div aria-hidden className="flex h-[7cqw] items-stretch gap-[0.7cqw]">
                      {BARCODE.map((w, i) => (
                        <span key={i} className="bg-white/60" style={{ width: `${w * 0.4}cqw` }} />
                      ))}
                    </div>
                    <span className="font-mono text-[2.4cqw] tracking-[0.2em] text-white/40">ID DY-2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The strap loops through a slot punched in the card. Drawn after the pass, on its own
              layer, so the card's 3D faces can never paint over it. */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 [perspective:1400px] [transform:translateZ(0)]">
            {/* Turns with the card, so the loop twists edge-on halfway through a flip */}
            <div
              className="absolute inset-x-0 top-0"
              style={{
                transform: `rotateY(${flipped ? 180 : 0}deg)`,
                transition: reduced ? 'none' : 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
            {/* Slot: a pill-shaped hole showing the dark behind the card */}
            <span className="absolute left-1/2 top-[10cqw] h-[3cqw] w-[16cqw] -translate-x-1/2 rounded-full bg-[#030303] shadow-[inset_0_0.5cqw_0.8cqw_rgba(0,0,0,0.9),0_0.3cqw_0_rgba(255,255,255,0.08)]" />
            {/* The strap end, folded through the slot and stitched */}
            <span
              className="absolute left-1/2 top-[-3cqw] h-[15cqw] w-[11cqw] -translate-x-1/2 overflow-hidden rounded-b-[5.5cqw] shadow-[0_0.8cqw_1.6cqw_rgba(0,0,0,0.55)]"
              style={{
                backgroundColor: '#151515',
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 3px), linear-gradient(90deg, rgba(0,0,0,0.5), transparent 25%, transparent 75%, rgba(0,0,0,0.5))',
                boxShadow: 'inset 1.5px 0 0 rgba(255,255,255,0.12), inset -1.5px 0 0 rgba(255,255,255,0.12), 0 0.8cqw 1.6cqw rgba(0,0,0,0.55)',
              }}
            >
              {/* Fold, then a line of stitches holding it */}
              <span className="absolute inset-x-0 top-[3cqw] h-[1.4cqw] bg-gradient-to-b from-black/60 to-transparent" />
              <span className="absolute inset-x-[1.6cqw] top-[6cqw] border-t border-dashed border-white/35" />
            </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const faceClass =
  'absolute inset-0 overflow-hidden rounded-[5cqw] border border-white/[0.14] bg-[#0c0c0c] [backface-visibility:hidden] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.85),0_12px_24px_-8px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.18),inset_0_-1px_2px_rgba(0,0,0,0.3)]';

/** The site's glass look on an opaque card: a soft top light, fine grain and a sheen that follows the swing */
function GlassFinish() {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.08] via-white/[0.025] to-transparent" />
      <span aria-hidden className="pointer-events-none absolute -top-1/4 left-1/2 h-1/2 w-[120%] -translate-x-1/2 rounded-full bg-white/[0.05] blur-2xl" />
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[url('/textures/noise.png')] opacity-[0.07] mix-blend-overlay" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(115deg, transparent 38%, rgba(255,255,255,0.07) 48%, transparent 58%)',
          backgroundSize: '260% 100%',
          backgroundPosition: 'var(--sheen, 50%) 0',
        }}
      />
    </>
  );
}
