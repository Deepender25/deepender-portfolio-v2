import type { ReactNode } from 'react';

const INK = '#141417';

/** A die-cut sticker: the same white edge the photographed ones have, then the drawing. */
const Cut = ({ edge, box, children }: { edge: ReactNode; box: string; children: ReactNode }) => (
  <svg viewBox={box} aria-hidden="true" className="h-full w-full overflow-visible">
    <g fill="#fff" stroke="#fff" strokeWidth="17" strokeLinejoin="round" strokeLinecap="round">{edge}</g>
    <g stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" fill="none">{children}</g>
  </svg>
);

const paper = 'M16 14H150V132a14 14 0 0 1-14 14H30a14 14 0 0 1-14-14Z', fold = 'M150 44h22v88a14 14 0 0 1-14 14h-22a14 14 0 0 0 14-14Z';
const phone = <rect x="78" y="6" width="80" height="140" rx="15" />;
const wide = <rect x="10" y="36" width="216" height="86" rx="12" />;

/** What each project makes, drawn as a sticker */
const DRAWN: Record<string, { art: ReactNode; tool: string }> = {
  'AI-news-Automation': {
    tool: 'gemini',
    art: (
      <Cut box="0 0 188 160" edge={<><path d={paper} /><path d={fold} /></>}>
        <path d={fold} fill="#c9c5b8" />
        <path d={paper} fill="#f3efe2" />
        <path d="M31 30h104v20H31Z" fill="#e2382f" stroke="none" />
        <path d="M41 40h84" stroke="#fff" strokeWidth="6" />
        <rect x="32" y="64" width="46" height="38" rx="5" fill="#ffb91c" />
        <path d="m36 98 13-17 10 11 6-6 10 12" strokeWidth="4" />
        <path d="M91 67h43M91 83h43M91 99h30M32 118h102M32 131h70" strokeWidth="5.5" />
      </Cut>
    ),
  },
  'Video-to-Shorts': {
    tool: 'react',
    art: (
      <Cut box="0 0 236 152" edge={<>{wide}{phone}</>}>
        <g fill="#3b3d45">{wide}</g>
        <path d="M27 50v0M27 69v0M27 88v0M27 107v0M209 50v0M209 69v0M209 88v0M209 107v0" stroke="#fff" strokeWidth="9" />
        <path d="M45 38v82M191 38v82" strokeWidth="4" />
        <g fill="#ff4d3d">{phone}</g>
        <path d="M107 53v44l36-22Z" fill="#fff" />
        <path d="M108 18h20" strokeWidth="6" />
        <path d="M94 130h48" stroke="#fff" strokeOpacity=".5" strokeWidth="6" />
        <path d="M94 130h20" stroke="#fff" strokeWidth="6" />
      </Cut>
    ),
  },
  'Sub-Gen': {
    tool: 'python',
    art: (
      <Cut box="0 0 212 160" edge={<><rect x="12" y="10" width="188" height="122" rx="18" /><path d="M78 152h56" /></>}>
        <path d="M106 132v18M78 152h56" strokeWidth="9" />
        <rect x="12" y="10" width="188" height="122" rx="18" fill="#5b8cff" />
        <circle cx="66" cy="48" r="13" fill="#ffd23c" stroke="none" />
        <path d="M15 98 58 68l28 20 42-40 69 48v18a16 16 0 0 1-16 16H31a16 16 0 0 1-16-16Z" fill="#2f4fb8" stroke="none" />
        <rect x="12" y="10" width="188" height="122" rx="18" />
        <rect x="34" y="88" width="144" height="31" rx="8" fill={INK} stroke="none" />
        <path d="M50 103.500h40M104 103.500h22M140 103.500h22" stroke="#fff" strokeWidth="7" />
      </Cut>
    ),
  },
};

/**
 * The cover of a project that was never filmed: a sticker of what it makes on a dark sheet, with one of its tools beside it.
 * It scales with its positioned parent, from the small line in the list to the case study's board. Decorative.
 */
export default function ProjectCover({ title }: { title: string }) {
  const drawn = DRAWN[title];
  return (
    <span aria-hidden="true" className="absolute inset-0 flex select-none items-center justify-center overflow-hidden bg-[linear-gradient(125deg,#1b1c1f,#47484d_38%,#232427_62%,#111113)] [container-type:inline-size]">
      {drawn && (
        <span className="relative block h-[40cqw] w-[56cqw] -rotate-[5deg] drop-shadow-[0_1.4cqw_1.8cqw_rgb(0_0_0/0.5)]">
          {drawn.art}
          <img src={`/images/stickers/sticker-${drawn.tool}.webp`} width={360} height={360} alt="" loading="lazy" decoding="async" draggable={false} className="absolute -bottom-[5cqw] -right-[7cqw] h-auto w-[18cqw] rotate-[14deg]" />
        </span>
      )}
    </span>
  );
}
