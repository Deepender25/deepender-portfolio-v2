import { useId, type ReactNode } from 'react';
import type { Project } from '../ui/ProjectMedia';

/* The pieces the case studies share with the landing page: its buttons, its frame, its stickers, and the cord the diagrams hang on. */

const pill = 'inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-[scale,background-color] duration-300 hover:scale-[1.04] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70';
export const solid = `${pill} bg-white text-black`;
export const quiet = `${pill} bg-white/12 text-white hover:bg-white/20`;

/** The page's side margins, the same as on the landing page */
export const gutter = 'mx-4 md:mx-[3.6vw] lg:mx-[5vw]';

/** The projects' own logos. The ones left out have none. */
const LOGOS: Record<string, string> = {
  'Edge Drop': 'edge-drop', RareSites: 'raresites', Wicky: 'wicky', Clara: 'clara', 'Campus Connect AI': 'campus', 'Voice Tutor': 'tutor',
  'Readme Architect AI': 'readme', Buddy: 'buddy', 'Attend-Sight': 'attend', Presenta: 'presenta',
};
export const logoOf = (title: string) => LOGOS[title] && `/images/stickers/logo-${LOGOS[title]}.webp`;

export const toolSrc = (tool: string) => `/images/stickers/sticker-${tool}.webp`;

/** Tools there is a sticker of, by how their names are written. Only names count, so a sticker never claims more than the words. */
const TOOLS: [RegExp, string][] = [
  [/Claude/, 'claude'], [/Gemini/, 'gemini'], [/ElevenLabs/, 'elevenlabs'], [/OpenAI(?!-)/, 'openai'], [/Hugging Face/, 'huggingface'],
  [/Electron\b/, 'electron'], [/Next\.js/, 'nextjs'], [/React\b/, 'react'], [/Astro\b/, 'astro'], [/Three\.js/, 'three'], [/Kotlin/, 'kotlin'],
  [/FastAPI/, 'fastapi'], [/Python/, 'python'], [/Supabase/, 'supabase'], [/Postgre(s|SQL)\b/, 'postgres'], [/Tailwind/, 'tailwind'],
  [/TypeScript/, 'typescript'], [/GitHub/, 'github'],
];
/** The tools named in a piece of text, in the order above */
export const toolsIn = (text: string) => TOOLS.filter(([name]) => name.test(text)).map(([, tool]) => tool);

/** "DESKTOP APP" reads as "Desktop app"; short names keep their capitals. */
export const kindOf = ({ category, tech }: Pick<Project, 'category' | 'tech'>) => {
  if (!category) return tech[0];
  const text = category.toLowerCase().replace(/\b(ai|hci)\b/g, (short) => short.toUpperCase()).replace('saas', 'SaaS');
  return text[0].toUpperCase() + text.slice(1);
};

/** A sticker lying still, slapped onto whatever holds it. */
export const Slapped = ({ src, className = '' }: { src: string; className?: string }) => (
  <img src={src} width={360} height={360} alt="" loading="lazy" decoding="async" draggable={false} className={`pointer-events-none h-auto drop-shadow-[0_2px_3px_rgb(0_0_0/0.45)] ${className}`} />
);

/** The landing page's hairline frame with a small cross on every corner. */
export const Frame = ({ className }: { className: string }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute border border-white/15 text-white/60 ${className}`}>
    {['-left-[7px] -top-[7px]', '-right-[7px] -top-[7px]', '-bottom-[7px] -left-[7px]', '-bottom-[7px] -right-[7px]'].map((corner) => (
      <svg key={corner} width="13" height="13" viewBox="0 0 13 13" className={`absolute ${corner}`}><path d="M6.5 0v13M0 6.5h13" stroke="currentColor" /></svg>
    ))}
  </div>
);

/** A piece of twine. Its path is drawn in a 100 by 100 box that stretches to any shape; the thread keeps its thickness. */
export const Cord = ({ d, className = '', style }: { d: string; className?: string; style?: Record<string, string | number> }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none absolute overflow-visible ${className}`} style={style}>
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#000" strokeOpacity=".4" strokeWidth="6" vectorEffect="non-scaling-stroke" />
      <path d={d} stroke="#cfcabd" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      <path d={d} stroke="#8f897b" strokeWidth="3" strokeLinecap="butt" strokeDasharray="1.5 4" vectorEffect="non-scaling-stroke" />
    </g>
  </svg>
);

/** The chrome head of the landing page's hooks, holding a cord to the wall. Its middle is the point it is placed at. */
export function Knob({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 overflow-visible ${className}`}>
      <defs>
        <radialGradient id={id} cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="#cfd0d6" /><stop offset="1" stopColor="#3e3f45" /></radialGradient>
      </defs>
      <circle cx="13.5" cy="15" r="12" fill="#000" fillOpacity=".4" />
      <circle cx="12" cy="12" r="11" fill={`url(#${id})`} />
      <circle cx="12" cy="12" r="7.4" fill="#8d8e95" fillOpacity=".55" stroke="#fff" strokeOpacity=".45" />
    </svg>
  );
}

export const Ring = ({ className = '' }: { className?: string }) => (
  <img src="/images/stickers/ring.webp" width={83} height={83} alt="" loading="lazy" decoding="async" draggable={false} className={`pointer-events-none absolute z-10 h-auto w-[24px] max-w-none drop-shadow-[0_1px_2px_rgb(0_0_0/0.5)] ${className}`} />
);

/** A die-cut vinyl label with a white edge. The key one in a diagram is cut from white paper. */
export const Label = ({ paper = false, className = '', children }: { paper?: boolean; className?: string; children: ReactNode }) => (
  <div className={`relative rounded-[14px] border-[3px] border-white shadow-[0_2px_4px_rgb(0_0_0/0.45),0_12px_20px_rgb(0_0_0/0.35)] ${paper ? 'bg-[#f4f4f3] text-[#0b0b0c]' : 'bg-[linear-gradient(160deg,#26272b,#151619_60%)] text-white'} ${className}`}>
    {children}
  </div>
);
