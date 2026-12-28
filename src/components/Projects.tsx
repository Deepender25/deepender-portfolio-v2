import { useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import portfolioData from '../data/portfolio.json';
import { WORK } from '../gl/lettering';
import { projectPath } from '../seo/meta';
import { navigate } from '../utils/navigation';
import GlassScene, { FlatWord } from './ui/GlassScene';
import { track } from '../lib/track';
import ProjectCover from './ui/ProjectCover';
import ProjectMedia, { type Project } from './ui/ProjectMedia';
import ProjectPeek from './ui/ProjectPeek';
import ProjectSheet, { ProjectLinks, ProjectPress } from './ui/ProjectSheet';
import { StuckMe, type MeName } from './ui/Me';
import StickerPile, { HungBoard, LooseSticker } from './ui/StickerPile';

const projects: Project[] = portfolioData.projects;

/** Projects shown in full; the rest are listed in brief under them */
const FEATURED = 6;

/** No two boards hang quite alike */
const TILT = [3.2, 2.2, 2.8, 3.5, 2.4, 3];

/** The projects' own logos, as stickers */
const LOGOS: Record<string, string> = {
  'Edge Drop': 'edge-drop', RareSites: 'raresites', Wicky: 'wicky', Clara: 'clara', 'Campus Connect AI': 'campus', 'Voice Tutor': 'tutor',
  'Readme Architect AI': 'readme', Buddy: 'buddy', 'Attend-Sight': 'attend', Presenta: 'presenta',
};
const logo = (project: Project) => LOGOS[project.title] && `/images/stickers/logo-${LOGOS[project.title]}.webp`;

/** Two of the tools each project is built with, stuck beside its name */
const STUCK = [
  ['electron', 'react'], ['astro', 'three'], ['claude', 'postgres'],
  ['elevenlabs', 'gemini'], ['supabase', 'python'], ['nextjs', 'fastapi'],
];

/** Me, slapped onto the corner of some boards */
const SLAPPED: Record<number, [MeName, string]> = {
  0: ['rocket', '-bottom-[7%] -right-[2.5%] w-[17%] rotate-[8deg]'],
  3: ['campfire', '-bottom-[8%] -left-[0.5%] w-[19%] -rotate-[9deg]'],
  5: ['idea', '-right-[2%] -top-[2%] w-[16%] rotate-[10deg]'],
};

const BOX = '-60 -390 1090 560';

/** "DESKTOP APP" reads as "Desktop app"; short names keep their capitals. */
const kind = ({ category, tech }: Project) => {
  if (!category) return tech[0];
  const text = category.toLowerCase().replace(/\b(ai|hci)\b/g, (short) => short.toUpperCase()).replace('saas', 'SaaS');
  return text[0].toUpperCase() + text.slice(1);
};

type Open = (index: number, event: MouseEvent<HTMLAnchorElement>) => void;

/** One project in full: its footage on a board that hangs from a hook, and what it is beside it. */
function Feature({ index, watch, paused }: { index: number; watch: (index: number, from: DOMRect) => void; paused: boolean }) {
  const project = projects[index];
  const board = useRef<HTMLButtonElement>(null);
  const right = index % 2 === 1, mark = logo(project);
  const play = () => watch(index, board.current!.querySelector('[data-body]')!.getBoundingClientRect());
  return (
    <StickerPile className="grid items-center gap-x-[4.4vw] gap-y-7 lg:grid-cols-2">
      <button
        ref={board}
        type="button"
        onClick={play}
        data-cursor="Watch demo"
        aria-label={`Watch the ${project.title} demo`}
        className={`mt-[7%] block w-full rounded-[24px] outline-offset-8 focus-visible:outline-2 focus-visible:outline-white/70 max-lg:mx-auto max-lg:max-w-[600px] ${right ? 'lg:order-2' : ''}`}
      >
        <HungBoard rot={TILT[index % TILT.length]} stuck={SLAPPED[index] && <StuckMe name={SLAPPED[index][0]} className={`absolute ${SLAPPED[index][1]}`} />}><ProjectMedia project={project} paused={paused} /></HungBoard>
      </button>
      <div className="min-w-0 max-lg:mx-auto max-lg:w-full max-lg:max-w-[600px] lg:pt-[7%]">
        <div className="flex items-center justify-between gap-5">
          <div className="min-w-0">
            <p className="text-[15px] text-white/60">{kind(project)}</p>
            <h3 className="mt-1.5 text-balance font-display text-[1.9rem] font-medium leading-none tracking-[-0.03em] text-white md:text-[2.5rem]">{project.title}</h3>
          </div>
          {/* Its logo, with the tools tucked in beside it */}
          <div aria-hidden="true" className="flex shrink-0 items-end pr-1 xl:pr-4">
            {STUCK[index].map((name, i) => (
              <div key={name} className={mark ? `max-md:hidden lg:max-xl:hidden ${i ? '-ml-2 mb-3' : ''}` : i ? '-ml-2 -mb-3' : ''}>
                <LooseSticker src={`/images/stickers/sticker-${name}.webp`} w={360} h={360} rot={i ? 9 : -10} shadow={false} className={mark ? 'w-[50px]' : 'w-[52px] md:w-[62px]'} />
              </div>
            ))}
            {mark && <LooseSticker src={mark} w={360} h={360} rot={index % 2 ? -6 : 7} shadow={false} className={`relative z-10 md:-ml-1.5 ${project.title === 'Wicky' ? 'w-[104px] md:w-[124px]' : 'w-[78px] md:w-[92px]'}`} />}
          </div>
        </div>
        <p className="mt-4 max-w-[34rem] text-pretty text-base leading-relaxed text-white/80 xl:text-[17px]">{project.description}</p>
        <p className="mt-3 max-w-[34rem] text-sm leading-relaxed text-white/60">{project.tech.join(', ')}</p>
        <ProjectPress project={project} className="mt-3" />
        <ProjectLinks project={project} onPlay={play} onCaseStudy={() => navigate(projectPath(project))} className="mt-6" />
      </div>
    </StickerPile>
  );
}

/** Where the rest of the code lives. */
function GitHubPanel() {
  const url = portfolioData.hero.social.github;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      draggable={false}
      className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#f4f4f3] p-7 text-[#0b0b0c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 md:min-h-[320px] md:p-9 lg:min-h-0"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="mb-auto w-[104px] shrink-0 fill-current transition-transform duration-700 ease-out group-hover:-rotate-6 group-hover:scale-105 md:w-[136px] lg:max-xl:w-[104px]">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
      <img src="/images/stickers/avatar.webp" width={512} height={512} alt="" loading="lazy" decoding="async" draggable={false} className="absolute right-5 top-5 w-[124px] rotate-6 drop-shadow-[0_8px_12px_rgb(0_0_0/0.35)] transition-transform duration-700 ease-out group-hover:rotate-0 group-hover:scale-105 md:right-7 md:top-6 md:w-[156px] lg:max-xl:right-4 lg:max-xl:w-[112px]" />
      <span role="heading" aria-level={3} className="mt-8 block font-display text-[1.9rem] font-medium leading-none tracking-[-0.03em] md:text-[2.3rem]">More on GitHub</span>
      <span className="mt-3 block max-w-[26rem] text-pretty text-base leading-relaxed text-black/70">Most of these projects are open source. Read the code, see how each one is built, and find the smaller experiments that are not on this page.</span>
      <span className="mt-6 flex items-center gap-2 text-base font-medium">
        @{url.split('/').filter(Boolean).pop()}
        <ArrowUpRight size={19} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

/** A small line in the list of the other projects. */
function Row({ index, open }: { index: number; open: Open }) {
  const project = projects[index];
  const mark = logo(project);
  return (
    <a href={projectPath(project)} onClick={(event) => open(index, event)} data-peek={index} draggable={false} className="group flex items-center gap-4 rounded-2xl py-3 focus-visible:outline-2 focus-visible:outline-white/70 md:gap-5">
      <span data-cover className="relative block w-[104px] shrink-0 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-110 md:w-[128px] lg:max-xl:w-[92px]">
        <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-white/[0.07]">
        {project.poster ? <img src={project.poster} alt="" loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" /> : <ProjectCover title={project.title} />}
        </span>
        {mark && <img src={mark} width={360} height={360} alt="" loading="lazy" decoding="async" draggable={false} className="absolute -bottom-2.5 -right-3 w-[48px] rotate-6 drop-shadow-[0_3px_5px_rgb(0_0_0/0.5)] md:w-[54px]" />}
      </span>
      <span className="min-w-0 flex-1 transition-transform duration-500 group-hover:translate-x-1.5">
        <span role="heading" aria-level={3} className="block font-display text-lg font-medium leading-tight tracking-tight text-white md:text-xl lg:max-xl:text-lg">{project.title}</span>
        <span className="mt-1 block text-sm text-white/60">{kind(project)}</span>
      </span>
      <ArrowUpRight size={19} aria-hidden="true" className="shrink-0 text-white/50 lg:max-xl:hidden transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
    </a>
  );
}

/** `paused` rests the scene and the footage while an overlay covers the page. */
export default function Projects({ paused }: { paused: boolean }) {
  const wordBox = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [opened, setOpened] = useState<{ at: number; from: DOMRect; play?: boolean } | null>(null);
  const resting = paused || !!opened;

  // Every line is a real link to its case study; a plain click opens the project here instead
  const open: Open = (at, event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    track('project_opened', { project: projects[at].title, how: 'list' });
    setOpened({ at, from: event.currentTarget.querySelector('[data-cover]')!.getBoundingClientRect() });
  };

  return (
    <section id="projects" style={{ scrollMarginTop: 0 }}>
      <GlassScene
        drop
        word={WORK}
        box={BOX}
        stickers={[]}
        paused={resting}
        wordBox={wordBox}
        className=""
        canvasClass="h-svh"
        frameClass="bottom-[56px]"
        fade={[0.14, 0.3]}
      >
        <div className="relative mx-4 px-4 pb-[92px] pt-[116px] md:pb-[146px] md:mx-[3.6vw] md:px-8 md:pt-[128px] lg:mx-[5vw] lg:px-10">
          <h2 className="sr-only">My work</h2>
          <div ref={wordBox} className="grid h-[170px] place-items-center md:h-[250px] lg:h-[clamp(230px,21vw,360px)]">
            <FlatWord word={WORK} box={BOX} className="hidden h-[84%] -rotate-5 group-data-[flat=true]/scene:block" />
          </div>

          <div className="mt-6 space-y-20 md:mt-8 lg:space-y-12">
            {projects.slice(0, FEATURED).map((project, i) => (
              <div key={project.title}><Feature index={i} watch={(at, from) => setOpened({ at, from, play: true })} paused={resting} /></div>
            ))}
          </div>

          {/* The rest in brief */}
          <div className="mt-20 grid gap-x-10 gap-y-8 border-t border-white/15 pt-8 lg:mt-24 lg:grid-cols-[1.75fr_1fr] lg:pt-10">
          <ul ref={list} className="grid content-start gap-x-8 gap-y-1 md:grid-cols-2 md:gap-y-4">
            {projects.slice(FEATURED).map((project, i) => <li key={project.title}><Row index={FEATURED + i} open={open} /></li>)}
          </ul>
            {/* Someone hides behind the card, and comes up when it is hovered */}
            <div className="group/card relative grid max-lg:mt-16">
              <StuckMe name="peeking" className="absolute -top-[62px] left-[12%] w-[130px] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-focus-within/card:-translate-y-[20px] group-hover/card:-translate-y-[20px] md:-top-[66px] md:w-[140px]" />
              <GitHubPanel />
            </div>
          </div>
        </div>
      </GlassScene>

      <ProjectPeek list={list} projects={projects} paused={resting} />

      {opened && (
        <ProjectSheet
          project={projects[opened.at]}
          category={kind(projects[opened.at])}
          from={opened.from}
          play={opened.play}
          onClose={() => setOpened(null)}
          onNext={() => {
            const at = (opened.at + 1) % projects.length;
            track('project_opened', { project: projects[at].title, how: 'next button' });
            setOpened({ ...opened, at });
          }}
        />
      )}
    </section>
  );
}
