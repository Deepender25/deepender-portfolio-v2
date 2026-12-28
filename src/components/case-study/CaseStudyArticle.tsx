import { Fragment, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Play, Store } from 'lucide-react';
import type { CaseStudy, CaseStudySection } from '../../data/case-studies';
import { cn } from '../../lib/utils';
import StreamVideo from '../ui/StreamVideo';
import ProjectMedia, { type Project } from '../ui/ProjectMedia';
import StickerPile, { HungBoard, LooseSticker } from '../ui/StickerPile';
import { StuckMe } from '../ui/Me';
import { track } from '../../lib/track';
import { canFallBack, projectClips } from '../../lib/clips';
import { projectPress, projectSlug } from '../../seo/meta';
import { Diagram } from './diagrams';
import { Frame, gutter, kindOf, logoOf, quiet, Slapped, solid, toolSrc, toolsIn } from './kit';

const isLink = (value?: string) => Boolean(value && value !== '#');

interface CaseStudyArticleProps {
  project: Project;
  /** Without a write-up the page is the cover and the demo */
  study: CaseStudy | null;
  /** The overlay's scroll container: reveals and the contents list watch it, not the window */
  scrollRoot: RefObject<HTMLElement | null>;
}

const timecode = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
const heading = 'text-balance font-display text-[2rem] font-medium leading-[1.06] tracking-[-0.035em] text-white md:text-[2.7rem] xl:text-[3.1rem]';
const text = 'text-pretty text-[17px] leading-relaxed text-white/80 md:text-lg md:leading-relaxed';

/** The name is as big as its longest word allows, so it never runs out of its column. */
const titleSize = (title: string) => {
  const longest = Math.max(...title.split(/[\s-]+/).map((part) => part.length + (title.includes('-') ? 1 : 0)));
  /* Two lines of a name are set smaller, so the buttons stay on the first screen */
  return `min(${/[\s-]/.test(title) && title.length > 10 ? 4.3 : 5.4}rem, ${(100 / (Math.max(longest, 5) * 0.6)).toFixed(1)}cqw)`;
};

/** Comes up once when it scrolls into view inside the overlay */
function Reveal({ children, root, className }: { children: ReactNode; root: RefObject<HTMLElement | null>; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, root, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Cover ─────────────────────────────────────────────────────────────── */

function Cover({ project, study, length, onPlay }: { project: Project; study: CaseStudy | null; length?: string; onPlay?: () => void }) {
  const mark = logoOf(project.title);
  const tools = toolsIn(project.tech.join(', ')).slice(0, mark ? 3 : 4);
  /* A project with a full demo shows its short clip here, any other a still: the same footage is never on the page twice */
  const cover = { ...project, clips: undefined, clip: project.demo ? project.clip : undefined };
  const board = (
    <HungBoard rot={2.6}><ProjectMedia project={cover} /></HungBoard>
  );
  return (
    <header>
      <div className="relative">
        <Frame className="inset-x-0 bottom-0 top-[76px] md:top-[88px]" />
        <StickerPile className="relative grid items-center gap-x-[4.4vw] gap-y-9 px-4 pb-12 pt-[108px] md:px-8 md:pt-[112px] lg:min-h-[max(560px,calc(100dvh-72px-104px))] lg:grid-cols-2 lg:px-10">
          <div className="min-w-0 [container-type:inline-size]">
            {(mark || tools.length > 0) && (
              <div aria-hidden="true" className="mb-4 flex items-end">
                {mark && <LooseSticker src={mark} w={360} h={360} rot={-6} shadow={false} className={`relative z-10 ${project.title === 'Wicky' ? 'w-[100px]' : 'w-[80px] md:w-[84px]'}`} />}
                {tools.map((tool, i) => (
                  <Fragment key={tool}><LooseSticker src={toolSrc(tool)} w={360} h={360} rot={i % 2 ? -8 : 9} shadow={false} className={`w-[48px] md:w-[52px] ${mark || i ? '-ml-2' : ''} ${i % 2 ? 'mb-3' : ''}`} /></Fragment>
                ))}
              </div>
            )}
            <p className="text-[15px] text-white/70 md:text-base">{kindOf(project)}</p>
            <h1 className="mt-2 text-balance font-display font-medium leading-[0.96] tracking-[-0.05em] text-white" style={{ fontSize: titleSize(project.title) }}>{project.title}</h1>
            {study && <p className="mt-5 max-w-[36rem] text-balance font-display text-[1.4rem] font-medium leading-[1.25] tracking-tight text-white/95 md:text-[1.5rem]">{study.tagline}</p>}
            <p className="mt-3.5 max-w-[36rem] text-pretty text-base leading-relaxed text-white/80">{study?.summary ?? project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {onPlay && <button type="button" onClick={onPlay} className={solid}><Play size={14} className="fill-current" />Watch demo{length && <span className="tabular-nums text-black/60">{length}</span>}</button>}
              {isLink(project.live) && <a href={project.live} target="_blank" rel="noreferrer" className={onPlay ? quiet : solid}>Live site<ArrowUpRight size={16} /></a>}
              {isLink(project.msStore) && <a href={project.msStore} target="_blank" rel="noreferrer" className={quiet}><Store size={15} />Microsoft Store</a>}
              {isLink(project.github) && <a href={project.github} target="_blank" rel="noreferrer" className={onPlay || isLink(project.live) ? quiet : solid}><Github size={15} />{project.githubLabel ?? 'Code'}</a>}
            </div>
            {study?.sourceNote && <p className="mt-4 text-sm text-white/60">{study.sourceNote}</p>}
          </div>

          <div className="min-w-0 pt-[7%] max-lg:mx-auto max-lg:w-full max-lg:max-w-[600px]">
            {onPlay ? (
              <button type="button" onClick={onPlay} data-cursor="Watch demo" aria-label={`Watch the ${project.title} demo`} className="block w-full rounded-[24px] outline-offset-8 focus-visible:outline-2 focus-visible:outline-white/70">{board}</button>
            ) : board}
          </div>
        </StickerPile>
      </div>

      {/* Under the frame, like the line under the landing page's own */}
      {study ? (
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 pb-2 pt-7 md:grid-cols-4 lg:min-h-[104px]">
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-white/60">{fact.label}</dt>
              <dd className="mt-0.5 text-balance font-display text-base font-medium leading-snug tracking-tight text-white md:text-lg md:leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="pb-2 pt-7 text-base text-white/75 lg:min-h-[104px]">Built with {project.tech.join(', ')}</p>
      )}
    </header>
  );
}

/* ── The demo ──────────────────────────────────────────────────────────── */

function Demo({ project, study, videoRef, playFrom }: { project: Project; study: CaseStudy | null; videoRef: RefObject<HTMLVideoElement | null>; playFrom: (seconds?: number) => void }) {
  const [current, setCurrent] = useState(-1);
  /* Width / height of the video, so vertical footage gets a tall frame instead of black bars */
  const [ratio, setRatio] = useState<number | null>(null);
  const [clipAt, setClipAt] = useState(0);
  const [fallback, setFallback] = useState(false);
  const strip = useRef<HTMLOListElement>(null);

  const video = project.demo ? study?.video : undefined;
  const clips = projectClips(project, fallback);
  const main = project.demo ?? clips[clipAt % Math.max(clips.length, 1)];
  const chapters = video?.chapters ?? [];
  const tall = ratio !== null && ratio < 1;

  // The strip follows the film
  useEffect(() => {
    const item = strip.current?.children[current] as HTMLElement | undefined;
    if (item) strip.current!.scrollTo({ left: item.offsetLeft - 40, behavior: 'smooth' });
  }, [current]);

  if (!main) return null;
  return (
    <section id="demo" aria-labelledby="demo-title" className="mt-20 scroll-mt-24 md:mt-28">
      <div className="grid items-end gap-x-12 gap-y-4 lg:grid-cols-[1.1fr_1fr]">
        <h2 id="demo-title" className={heading}>{video?.heading ?? 'See it in action.'}</h2>
        {video && <p className="max-w-[38rem] text-pretty text-base leading-relaxed text-white/75">{video.caption}</p>}
      </div>

      {/* A flat print with a white edge: this one is for watching, so it does not swing */}
      <div className={cn('mx-auto mt-8 rounded-[20px] bg-white p-[5px] shadow-[0_3px_5px_rgb(0_0_0/0.45),0_30px_60px_rgb(0_0_0/0.5)] md:rounded-[28px] md:p-2', tall ? 'w-fit max-w-full' : 'max-w-[max(34rem,calc((100dvh-190px)*16/9))]')}>
        <div className={cn('relative overflow-hidden rounded-[15px] bg-black md:rounded-[21px]', tall ? 'max-w-full' : 'aspect-video w-full')} style={tall ? { aspectRatio: String(ratio), height: 'min(76vh, 760px)' } : undefined}>
          {/* Keyed by what it plays, so a new clip starts from a clean player */}
          <Fragment key={main.src}>
            <StreamVideo
              ref={videoRef}
              src={main.src}
              poster={main.poster ?? project.poster}
              controls
              playsInline
              autoPlay={clipAt > 0 && !video}
              preload={video ? 'none' : 'metadata'}
              aria-label={video?.title ?? `${project.title} demo`}
              onLoadedMetadata={(event) => {
                const el = event.currentTarget;
                if (el.videoWidth && el.videoHeight) setRatio(el.videoWidth / el.videoHeight);
              }}
              onError={() => { if (!project.demo && !fallback && canFallBack(project)) { setFallback(true); setClipAt(0); } }}
              onEnded={!project.demo && clips.length > 1 ? () => setClipAt((at) => (at + 1) % clips.length) : undefined}
              onTimeUpdate={chapters.length ? (event) => {
                const time = event.currentTarget.currentTime;
                setCurrent(time > 0 ? chapters.reduce((at, chapter, i) => (time >= chapter.at ? i : at), 0) : -1);
              } : undefined}
              className="absolute inset-0 h-full w-full bg-black"
            />
          </Fragment>
        </div>
      </div>

      {chapters.length > 0 && (
        <>
          <h3 className="sr-only">Jump to a moment</h3>
          <ol ref={strip} className="hide-scrollbar relative -mx-4 mt-7 flex snap-x gap-4 overflow-x-auto px-4 pb-2 pt-1 md:-mx-[3.6vw] md:px-[3.6vw] lg:-mx-[5vw] lg:gap-5 lg:px-[5vw]">
            {chapters.map((chapter, i) => (
              <li key={chapter.at} className="w-[164px] shrink-0 snap-start scroll-ml-4 md:w-[196px] md:scroll-ml-[3.6vw] lg:scroll-ml-[5vw]">
                <button type="button" onClick={() => { track('demo_moment_clicked', { project: project.title, moment: chapter.label }); playFrom(chapter.at); }} aria-current={i === current ? 'true' : undefined} className="group block w-full rounded-xl text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-white/70">
                  <span className={cn('block rounded-[12px] p-[3px] shadow-[0_8px_16px_rgb(0_0_0/0.4)] transition-[transform,background-color] duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-1', i === current ? 'bg-white' : 'bg-white/25 group-hover:bg-white')}>
                    <img src={`/images/case-study/${projectSlug(project.title)}-${chapter.at}.webp`} width={480} height={270} alt="" loading="lazy" decoding="async" draggable={false} className="aspect-video h-auto w-full rounded-[9px] object-cover" />
                  </span>
                  <span className={cn('mt-3 flex gap-2.5 text-[15px] leading-snug transition-colors group-hover:text-white', i === current ? 'text-white' : 'text-white/75')}>
                    <span className="tabular-nums text-white/55">{timecode(chapter.at)}</span><span className="text-balance">{chapter.label}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}

/* ── Outside coverage ──────────────────────────────────────────────────── */

function Press({ project, root }: { project: Project; root: RefObject<HTMLElement | null> }) {
  const press = projectPress(project);
  if (!press.length) return null;
  return (
    <section aria-labelledby="press-title" className="mt-24 md:mt-32">
      <Reveal root={root}>
        <h2 id="press-title" className={heading}>In the press.</h2>
        <ul className="mt-8 border-b border-white/15">
          {press.map((item) => (
            <li key={item.url} className="border-t border-white/15">
              <a href={item.url} target="_blank" rel="noopener" className="group grid gap-x-10 gap-y-2 py-5 outline-offset-4 focus-visible:outline-2 focus-visible:outline-white/70 md:grid-cols-[210px_1fr_auto] md:items-baseline md:py-6">
                <span className="text-base text-white/75 transition-colors group-hover:text-white">
                  {item.outlet}<ArrowUpRight size={16} aria-hidden="true" className="ml-1 inline-block text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span className="max-w-[44rem] text-pretty font-display text-[1.25rem] font-medium leading-snug tracking-tight text-white md:text-[1.5rem] md:leading-snug">{item.quote ? `“…${item.quote}.”` : item.title}</span>
                <span className="text-sm text-white/60">
                  {item.author && <>{item.author}<span className="md:hidden">, </span><br className="max-md:hidden" /></>}
                  <time dateTime={item.date}>{new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ── The story ─────────────────────────────────────────────────────────── */

function ArticleSection({ section, root, mark }: { section: CaseStudySection; root: RefObject<HTMLElement | null>; mark?: string }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
      <Reveal root={root}>
        <h2 id={`${section.id}-title`} className={`max-w-[21em] ${heading}`}>{section.title}</h2>
        {section.paragraphs && (
          <div className={`mt-6 max-w-[44rem] space-y-5 ${text}`}>
            {section.paragraphs.map((words, i) => <p key={i}>{words}</p>)}
          </div>
        )}
      </Reveal>

      {section.diagram && (
        <Reveal root={root} className={section.diagram.type === 'grid' ? 'mt-9' : section.diagram.type === 'layers' ? 'mt-20' : 'mt-14'}>
          <figure>
            <Diagram diagram={section.diagram} mark={mark} />
            <figcaption className="sr-only">{section.diagram.caption}</figcaption>
          </figure>
        </Reveal>
      )}

      {section.points && (
        <Reveal root={root}>
          <ul className={cn('grid gap-x-12', section.diagram?.type === 'grid' ? 'mt-14' : 'mt-9', section.points.length > 3 ? 'lg:grid-cols-2' : 'max-w-[52rem]')}>
            {section.points.map((point, i) => <li key={i} className="text-pretty border-t border-white/15 py-3.5 text-base leading-relaxed text-white/80 md:text-[17px]">{point}</li>)}
          </ul>
        </Reveal>
      )}

      {section.stats && (
        <Reveal root={root}>
          <dl className={cn('mt-12 grid gap-x-7 gap-y-9 sm:grid-cols-2', section.stats.length === 4 ? '2xl:grid-cols-4' : 'lg:grid-cols-3')}>
            {section.stats.map((stat, i) => (
              <div key={i} className="flex flex-col-reverse justify-end">
                <dt className="mt-3 max-w-[13.5rem] text-pretty text-base leading-snug text-white/75">{stat.label}</dt>
                <dd className="whitespace-nowrap font-display text-[3.2rem] font-medium leading-none tracking-[-0.05em] text-white md:text-[3.4rem]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {section.stack && (
        <Reveal root={root}>
          <dl className="mt-14 border-b border-white/15">
            {section.stack.map((group) => (
              <div key={group.group} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-t border-white/15 py-4 md:grid-cols-[180px_1fr_auto]">
                <dt className="text-base text-white/60 max-md:col-span-2">{group.group}</dt>
                <dd className="text-pretty font-display text-lg font-medium leading-snug tracking-tight text-white">{group.items.join(', ')}</dd>
                <dd aria-hidden="true" className="flex">{toolsIn(group.items.join(', ')).map((tool, i) => <Fragment key={tool}><Slapped src={toolSrc(tool)} className={cn('-my-2 w-[42px]', i > 0 && '-ml-1.5', i % 2 ? '-rotate-6' : 'rotate-[7deg]')} /></Fragment>)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {section.note && <p className="mt-6 max-w-[44rem] text-pretty text-sm leading-relaxed text-white/60">{section.note}</p>}
    </section>
  );
}

function Contents({ sections, root }: { sections: CaseStudySection[]; root: RefObject<HTMLElement | null> }) {
  const [active, setActive] = useState(sections[0]?.id ?? '');
  /* Marks the section being read */
  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length) setActive(visible[0].target.id);
    }, { root: root.current, rootMargin: '-25% 0px -65% 0px' });
    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [root, sections]);

  return (
    <nav aria-label="Contents" className="hidden xl:block">
      <ol className="sticky top-[112px] space-y-0.5">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(section.id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
              }}
              aria-current={active === section.id ? 'true' : undefined}
              className={cn('block rounded-lg py-1.5 text-[15px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white/70', active === section.id ? 'font-medium text-white' : 'text-white/55 hover:text-white')}
            >
              {section.nav}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * A project's page inside the /work/:slug overlay, made of the same things as the landing page: the name with its stickers and
 * the footage on a hook, the full demo with its moments, then the story in sections.
 */
export default function CaseStudyArticle({ project, study, scrollRoot }: CaseStudyArticleProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasVideo = Boolean(project.demo || projectClips(project).length);

  const playFrom = (seconds?: number) => {
    const video = videoRef.current;
    if (!video) return;
    if (typeof seconds === 'number') video.currentTime = seconds;
    video.play().catch(() => {});
    video.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  };

  return (
    <article className={gutter}>
      <Cover project={project} study={study} length={project.demo && study?.video?.length} onPlay={hasVideo ? () => playFrom() : undefined} />
      <div className="md:px-8 lg:px-10">
        {hasVideo && <Demo project={project} study={study} videoRef={videoRef} playFrom={playFrom} />}
        <Press project={project} root={scrollRoot} />
        {study && (
          <div className="mt-24 grid gap-12 md:mt-32 xl:grid-cols-[160px_minmax(0,1fr)] xl:gap-[5vw]">
            <Contents sections={study.sections} root={scrollRoot} />
            <div className="min-w-0 space-y-24 md:space-y-28">
              {study.sections.map((section) => (
                <Fragment key={section.id}><ArticleSection section={section} root={scrollRoot} mark={logoOf(project.title)} /></Fragment>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* A small reward for reading to the end, looking up from behind the bar */}
      <div aria-hidden="true" className="mt-24 flex justify-center overflow-hidden pt-2"><StuckMe name="cat-hat" className="-mb-2 w-[132px] md:w-[160px]" /></div>
    </article>
  );
}
