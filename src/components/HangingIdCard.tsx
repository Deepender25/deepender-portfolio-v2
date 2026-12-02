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
/** Card height incl. clip hardware, as a multiple of card width (clip 14cqw + card 150cqw) */
const HANGER_RATIO = 1.64;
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
    const cardWidth = 270 * scale;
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
        setFlipped((prev) => !prev);
        buffer = [];
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
    if (wasClick) setFlipped((prev) => !prev);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    setFlipped((prev) => !prev);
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
        className="absolute left-0 top-0 overflow-hidden rounded-b-[3px] will-change-transform"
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
        {/* Metal crimp closing the strap end */}
        <span
          className="absolute inset-x-0 bottom-0 rounded-b-[3px] bg-gradient-to-r from-[#6f6f6f] via-[#ededed] to-[#6f6f6f] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_1px_2px_rgba(0,0,0,0.6)]"
          style={{ height: strapWidth * 0.7 }}
        />
      </div>

      {/* ── Clip + card, pivoting on the clip ───────────────────────────── */}
      <div
        ref={hangerRef}
        className="absolute left-0 top-0 will-change-transform [container-type:inline-size]"
        style={{ width: cardWidth, transformOrigin: '0 0', visibility: cardWidth ? 'visible' : 'hidden' }}
      >
        {/* Padding, not a margin on the pass: a margin would collapse through and drag the clip down */}
        <div className="relative -translate-x-1/2 pt-[14cqw]">
          {/* The pass */}
          <div
            role="button"
            tabIndex={0}
            aria-label={flipped ? 'ID pass, back side. Press Enter to flip to the front.' : 'ID pass for Deepender Yadav. Press Enter to flip it.'}
            aria-pressed={flipped}
            data-cursor="Drag me"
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
                <PaperFinish />
                <p className="mt-[10cqw] text-center font-display text-[8.6cqw] font-medium leading-none tracking-[-0.03em] text-[#111]">
                  {site.name}
                </p>
                <div className="relative mx-auto mt-[5cqw] aspect-[4/5] w-[60cqw] overflow-hidden rounded-[2cqw] bg-[#ddd]">
                  <img
                    src="/images/deepender-avatar.jpg"
                    alt="Portrait of Deepender Yadav"
                    draggable={false}
                    decoding="async"
                    className="h-full w-full object-cover object-top contrast-[1.15] grayscale"
                  />
                  {/* Print halftone */}
                  <span
                    aria-hidden
                    className="absolute inset-0 opacity-40 mix-blend-multiply"
                    style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.55) 0.7px, transparent 0.9px)', backgroundSize: '3px 3px' }}
                  />
                </div>
                <p className="mt-[5cqw] text-center font-display text-[11.5cqw] font-semibold leading-[0.9] tracking-[-0.04em] text-[#111]">
                  AI/ML
                  <br />
                  Engineer
                </p>
                <p className="mt-[3.5cqw] text-center font-mono text-[2.8cqw] uppercase tracking-[0.3em] text-black/45">
                  {site.location.city}, India
                </p>
              </div>

              {/* Back */}
              <div aria-hidden={!flipped} className={cn(faceClass, '[transform:rotateY(180deg)]')}>
                <PaperFinish />
                <div className="flex h-full flex-col px-[8cqw] pb-[7cqw] pt-[10cqw] text-[#111]">
                  <div className="flex items-baseline justify-between border-b border-black/10 pb-[4cqw]">
                    <span className="font-display text-[10cqw] font-bold leading-none tracking-[-0.05em]">DY.</span>
                    <span className="font-mono text-[2.6cqw] uppercase tracking-[0.25em] text-black/45">Pass / 2026</span>
                  </div>

                  <p className="mt-[5cqw] flex items-center gap-[2cqw] font-display text-[4.6cqw] font-medium">
                    <span className="h-[2.2cqw] w-[2.2cqw] rounded-full bg-emerald-600 shadow-[0_0_0_1cqw_rgba(5,150,105,0.15)]" />
                    Open to opportunities
                  </p>

                  <dl className="mt-[5cqw] flex flex-col gap-[3.6cqw]">
                    {[
                      ['Focus', 'LLM agents, RAG pipelines, full-stack web apps'],
                      ['Education', `${about.education.degree}, ${about.education.university}`],
                      ['Based in', `${site.location.city}, India`],
                      ['Contact', contact.email],
                      ['GitHub', `github.com/${site.alternateName}`],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="font-mono text-[2.5cqw] uppercase tracking-[0.25em] text-black/40">{label}</dt>
                        <dd className="mt-[0.8cqw] break-words text-[3.7cqw] leading-snug text-black/80">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-auto flex items-end justify-between gap-[4cqw]">
                    <div aria-hidden className="flex h-[9cqw] items-stretch gap-[0.7cqw]">
                      {BARCODE.map((w, i) => (
                        <span key={i} className="bg-black/80" style={{ width: `${w * 0.45}cqw` }} />
                      ))}
                    </div>
                    <span className="font-mono text-[2.6cqw] tracking-[0.2em] text-black/45">ID DY-2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hardware after the pass and on its own layer, so the card's 3D faces can never paint over it:
              a ring through the strap's crimp, a short link, and a bulldog clamp biting the card's top edge */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 [transform:translateZ(0)]">
            <span className="absolute left-1/2 top-[-3cqw] h-[7.5cqw] w-[7.5cqw] -translate-x-1/2 rounded-full border-[1.3cqw] border-[#d4d4d4] shadow-[inset_0_0_0_0.3cqw_rgba(0,0,0,0.2),0_1px_2px_rgba(0,0,0,0.6)]" />
            <span className="absolute left-1/2 top-[3.5cqw] h-[6.5cqw] w-[2.6cqw] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#7a7a7a] via-[#f0f0f0] to-[#7a7a7a]" />
            <span className="absolute left-1/2 top-[9cqw] h-[11cqw] w-[24cqw] -translate-x-1/2 rounded-[1.8cqw] bg-gradient-to-b from-[#f4f4f4] via-[#c6c6c6] to-[#9a9a9a] shadow-[inset_0_0.4cqw_0_rgba(255,255,255,0.85),inset_0_-0.4cqw_0_rgba(0,0,0,0.2),0_1cqw_1.8cqw_rgba(0,0,0,0.4)]">
              {/* Rivet */}
              <span className="absolute left-1/2 top-[1.4cqw] h-[2.6cqw] w-[2.6cqw] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#8e8e8e] to-[#e8e8e8] shadow-[inset_0_0.3cqw_0.5cqw_rgba(0,0,0,0.35)]" />
              {/* Jaw seam, level with the card's top edge */}
              <span className="absolute inset-x-[1.2cqw] top-[5cqw] h-[0.5cqw] rounded-full bg-black/35 shadow-[0_0.3cqw_0_rgba(255,255,255,0.5)]" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const faceClass =
  'absolute inset-0 overflow-hidden rounded-[5cqw] bg-[#f3f2ee] [backface-visibility:hidden] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.75),0_12px_24px_-8px_rgba(0,0,0,0.5)]';

/** Paper grain and a moving sheen that follows the swing (--sheen is set per frame) */
function PaperFinish() {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[url('/textures/noise.png')] opacity-[0.18] mix-blend-multiply" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.55) 48%, transparent 60%)',
          backgroundSize: '260% 100%',
          backgroundPosition: 'var(--sheen, 50%) 0',
        }}
      />
    </>
  );
}
