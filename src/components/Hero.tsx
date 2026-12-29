import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Globe } from 'lucide-react';
import portfolioData from '../data/portfolio.json';
import site from '../../site.config.json';
import { scrollToTarget } from '../utils/navigation';
import { WORD } from '../gl/lettering';
import { blowAhead } from '../gl/balloon';
import type { StickerSpec } from '../gl/stage';
import GlassScene, { sticker } from './ui/GlassScene';
import Hanger from './ui/Hanger';
import { LooseMe, MeNow } from './ui/Me';
import StickerPile from './ui/StickerPile';
import { SocialPreviewDock } from './ui/SocialPreviewDock';

// The name is the first thing to see, so its scene is fetched and made while the page itself is still starting
if (typeof window !== 'undefined' && !/^\/(work|resume)/.test(window.location.pathname)) { blowAhead(WORD); void import('../gl/stage'); }

/** Places are fractions of the hero frame, sizes are px at 1440 wide (then 390 wide). Later ones lie on top. */
const STICKERS: StickerSpec[] = [
  sticker('spark-white', 0.95, 0.5, 40, 0.07, 0.29, 20, 0.1, 0.3, true),
  sticker('spark-white', 0.4, 0.93, 40, 0.93, 0.93, 20, -0.1, 0.5, true),
  // Small accents: the tools behind the work.
  sticker('sticker-gemini', 0.41, 0.17, 82, 0.57, 0.07, 44, 0.12, 0.4),
  sticker('sticker-github', 0.5, 0.325, 80, 0.36, 0.28, 42, -0.08, 0.35),
  sticker('sticker-react', 0.59, 0.14, 78, 0.65, 0.26, 44, 0.1, 0.45),
  sticker('sticker-voice', 0.672, 0.285, 80, 0.9, 0.29, 46, 0.1, 0.4),
  sticker('sticker-database', 0.3, 0.84, 84, 0.46, 0.93, 46, -0.1, 0.4),
  sticker('sticker-python', 0.49, 0.87, 86, 0.68, 0.91, 48, 0.08, 0.45),
  sticker('sticker-huggingface', 0.635, 0.74, 86, 0.5, 0.7, 48, 0.08, 0.5),
  // The four that lead: code, ChatGPT, Claude and agents.
  sticker('sticker-terminal', 0.215, 0.18, 200, 0.2, 0.2, 100, -0.13, 0.8),
  sticker('sticker-openai', 0.885, 0.2, 188, 0.82, 0.15, 106, 0.13, 0.85),
  sticker('sticker-claude', 0.075, 0.62, 168, 0.15, 0.69, 92, 0.1, 0.9),
  sticker('sticker-agents', 0.835, 0.745, 190, 0.8, 0.75, 106, -0.1, 1),
  // Me, from my GitHub profile picture.
  sticker('avatar', 0.15, 0.855, 204, 0.2, 0.865, 118, -0.07, 1),
];

/** `paused` rests the scene while an overlay covers the page. */
export default function Hero({ paused }: { paused: boolean }) {
  return (
    <section id="hero" className="relative">
      <GlassScene
        word={WORD}
        box="-90 -360 1420 560"
        stickers={STICKERS}
        paused={paused}
        dock
        fade={[0, 0.14]}
        frameClass="bottom-24"
      >
        <h1 className="sr-only">{site.name}, {site.jobTitle}</h1>

        <Hanger paused={paused} />

        <div className="pointer-events-none absolute inset-x-4 bottom-0 grid h-24 grid-cols-[1fr_auto_1fr] items-center text-[13px] text-white/90 md:inset-x-[3.6vw] md:h-[104px] md:text-base lg:inset-x-[5vw]">
          <p className="font-display font-medium leading-tight tracking-tight">
            AI/ML engineer<br />&amp; full-stack developer
          </p>
          <button
            type="button"
            aria-label="Scroll to explore"
            onClick={() => scrollToTarget('intro')}
            className="group pointer-events-auto flex cursor-pointer items-center gap-3 text-[15px] text-white/80 transition-colors hover:text-white"
          >
            <span className="grid size-9 place-items-center rounded-full border border-white/40 transition-colors duration-300 group-hover:bg-white group-hover:text-black">
              <ArrowDown size={16} />
            </span>
            <span className="hidden md:inline">Scroll to explore</span>
          </button>
          <Clock />
        </div>
      </GlassScene>

      {/* The introduction, on its own once the glass has scrolled away */}
      <div id="intro" className="relative mx-4 scroll-mt-28 px-4 pb-10 pt-16 md:mx-[3.6vw] md:px-8 md:pb-16 md:pt-24 lg:mx-[5vw] lg:px-10">
        {/* Floats from one side to the other and back. The track is as long as the way it goes, the sticker sits at its right end */}
        <div className="pointer-events-none absolute inset-x-2 -bottom-[5.25rem] [--me:104px] md:inset-x-8 md:bottom-auto md:top-[calc(100%-1.5rem)] md:[--me:150px] xl:inset-x-14 xl:[--me:176px]">
          <div className="drift relative w-[calc(100%-var(--me))]">
            <div className="levitate absolute bottom-0 left-full w-(--me) md:bottom-auto md:top-0"><StickerPile className="pointer-events-auto"><LooseMe name="meditating" rot={0} /></StickerPile></div>
          </div>
        </div>
        <p className="max-w-[20ch] text-balance font-display text-[2.3rem] font-medium leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl md:max-w-[24ch] md:text-6xl xl:text-[4.6rem]">
          {portfolioData.hero.description1}
        </p>
        <div className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between md:gap-16">
          <p className="max-w-[36rem] text-pretty text-lg leading-relaxed text-white/80 md:text-xl md:leading-relaxed">
            {portfolioData.hero.description2}
          </p>
          <div className="relative z-10 shrink-0">
            <SocialPreviewDock
              email={portfolioData.contact.email}
              profile={{
                username: 'Deepender25',
                name: 'Deepender Yadav',
                headline: 'AI/ML Engineer & Full-Stack Developer',
                subheadline: 'B.Tech CSE (AI/ML) @ Gurugram University',
                location: 'Gurugram, India',
                bio: portfolioData.hero.description1,
                avatarUrl: '/images/deepender-avatar.jpg',
                links: {
                  github: portfolioData.hero.social.github,
                  linkedin: portfolioData.hero.social.linkedin,
                  email: portfolioData.hero.social.email,
                },
              }}
              bannerColors={{
                linkedin: ['#0a66c2', '#004182', '#032147'],
                github: ['#27272a', '#18181b', '#09090b'],
                email: ['#064e3b', '#022c22', '#09090b'],
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Clock() {
  const read = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format();
  const [now, setNow] = useState(read);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(read()), 5000);
    return () => window.clearInterval(timer);
  }, []);
  const [open, setOpen] = useState(false);
  // A finger has no "leave", so after a tap it hides again by itself
  const tapped = useRef(false);
  useEffect(() => {
    if (!open || !tapped.current) return;
    const timer = window.setTimeout(() => setOpen(false), 2800);
    return () => window.clearTimeout(timer);
  }, [open]);
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      onPointerEnter={(event) => { tapped.current = event.pointerType === 'touch'; setOpen(true); }}
      onPointerLeave={(event) => { if (event.pointerType !== 'touch') setOpen(false); }}
      onBlur={() => setOpen(false)}
      className="pointer-events-auto relative flex flex-col items-end gap-0.5 justify-self-end rounded-lg outline-offset-4 focus-visible:outline-2 focus-visible:outline-white/70 md:flex-row md:items-center md:gap-2 md:text-[15px]"
    >
      <Globe size={16} className="hidden md:block" />
      Gurugram, IN
      <time className="font-mono text-xs text-white/70 md:ml-1.5">{now}</time>
      <MeNow hour={Number(now.slice(0, 2)) % 24} open={open} />
    </button>
  );
}
