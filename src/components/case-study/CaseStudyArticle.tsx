import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Github, Lock, Play, Store } from 'lucide-react';
import type { CaseStudy, CaseStudySection } from '../../data/case-studies';
import { cn } from '../../lib/utils';
import StreamVideo from '../ui/StreamVideo';
import ProjectCover from '../ui/ProjectCover';
import { projectClips, type Clip } from '../../lib/clips';
import { projectPress } from '../../seo/meta';
import { Diagram } from './diagrams';

interface ProjectLike {
  title: string;
  category?: string;
  tech: string[];
  github: string;
  /** Button text for the GitHub link when the repo is not plain source code */
  githubLabel?: string;
  live: string;
  msStore?: string;
  icon?: string;
  clip?: string;
  poster?: string;
  clips?: Clip[];
  demo?: { src: string; poster?: string };
}

const isLink = (value?: string) => Boolean(value && value !== '#');

interface CaseStudyArticleProps {
  project: ProjectLike;
  study: CaseStudy;
  /** Position in the project list, for the eyebrow */
  index: number;
  /** The overlay's scroll container: reveals and the contents list watch it, not the window */
  scrollRoot: RefObject<HTMLElement | null>;
}

const pad = (value: number) => String(value).padStart(2, '0');

/**
 * The cover title fills its column without ever widening it: sized from the
 * longest unbreakable part of the name (titles wrap at spaces and hyphens),
 * relative to the column's own width.
 */
const titleSize = (title: string) => {
  const longest = Math.max(...title.split(/[\s-]+/).map((part, i, all) => part.length + (i < all.length - 1 && /-/.test(title) ? 1 : 0)));
  return `min(9.5rem, 30cqw, ${(100 / (Math.max(longest, 4) * 0.62)).toFixed(2)}cqw)`;
};
const timecode = (seconds: number) => `${Math.floor(seconds / 60)}:${pad(Math.floor(seconds % 60))}`;
const eyebrowClass = 'font-mono text-[11px] uppercase tracking-[0.25em] text-white/40';
const primaryPill =
  'flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-all duration-300 hover:scale-[1.03] hover:bg-white/90 active:scale-95';
const ghostPill =
  'flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-95';

/** Fades a block in once it scrolls into view inside the overlay */
function Reveal({ children, root, className }: { children: ReactNode; root: RefObject<HTMLElement | null>; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, root, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ArticleSection({ section, root }: { section: CaseStudySection; root: RefObject<HTMLElement | null> }) {
  const caption = section.diagram?.caption;
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-10">
      <Reveal root={root}>
        <p className={cn(eyebrowClass, 'flex items-center gap-3')}>
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          {section.eyebrow}
        </p>
        <h2
          id={`${section.id}-title`}
          className="mt-4 max-w-3xl font-display text-[clamp(1.9rem,4vw,3.3rem)] font-medium leading-[1.04] tracking-[-0.03em] text-white"
        >
          {section.title}
        </h2>
        {section.paragraphs && (
          <div className="mt-6 max-w-3xl space-y-5 text-base font-light leading-relaxed text-white/60 md:text-lg">
            {section.paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>
        )}
      </Reveal>

      {section.diagram && (
        <Reveal root={root} className="mt-10">
          <figure>
            <Diagram diagram={section.diagram} />
            {caption && <figcaption className="sr-only">{caption}</figcaption>}
          </figure>
        </Reveal>
      )}

      {section.points && (
        <Reveal root={root}>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {section.points.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-white/65 md:text-[15px]">
                <Check size={15} aria-hidden className="mt-1 shrink-0 text-[var(--accent)]" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {section.stats && (
        <Reveal root={root}>
          <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {section.stats.map((stat, i) => (
              <div key={i} className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 md:p-6">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-[clamp(2rem,3.4vw,2.8rem)] font-medium leading-none tracking-[-0.03em] text-white">
                  {stat.value}
                </dd>
                <dd className="mt-3 text-sm leading-relaxed text-white/55">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {section.stack && (
        <Reveal root={root}>
          <div className="mt-10 grid gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-5">
            {section.stack.map((group) => (
              <div key={group.group}>
                <p className={eyebrowClass}>{group.group}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/60">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      )}

      {section.note && <p className="mt-8 max-w-3xl font-mono text-[11px] leading-relaxed tracking-wide text-white/40">{section.note}</p>}
    </section>
  );
}

/**
 * Long-form case study inside the /work/:slug overlay: cover, the full demo
 * with chapter jumps, then the story in sections with diagrams.
 */
export default function CaseStudyArticle({ project, study, index, scrollRoot }: CaseStudyArticleProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);
  const [portrait, setPortrait] = useState(false);
  /* Width / height of the main video, so vertical footage gets a tall frame instead of letterboxing */
  const [mainRatio, setMainRatio] = useState<number | null>(null);
  const [clipAt, setClipAt] = useState(0);
  const [stillPortrait, setStillPortrait] = useState(false);
  const [active, setActive] = useState(study.sections[0]?.id ?? '');
  const category = project.category ?? project.tech[0];
  const press = projectPress(project);

  /* Highlight the section being read in the contents list */
  useEffect(() => {
    const root = scrollRoot.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { root, rootMargin: '-25% 0px -65% 0px' },
    );
    study.sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [scrollRoot, study]);

  const playFrom = (seconds?: number) => {
    const video = videoRef.current;
    if (!video) return;
    if (typeof seconds === 'number') video.currentTime = seconds;
    video.play().catch(() => {});
    video.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  /*
   * Media: a project with a full demo shows its short clip as a looping cover
   * and the demo as the main video. A project with only short clips shows a
   * still thumbnail as the cover and the clips as the main video, so the same
   * footage is never on screen twice.
   */
  const video = project.demo ? study.video : undefined;
  const clips = projectClips(project);
  const main: { src: string; poster?: string } | null =
    project.demo && video ? project.demo : clips.length ? clips[clipAt % clips.length] : null;
  const coverLoop = Boolean(project.demo && project.clip);
  const still = project.poster ?? clips[0]?.poster;
  const chapters = video?.chapters ?? [];
  const current = chapters.reduce((at, chapter, i) => (time >= chapter.at ? i : at), 0);

  return (
    <article className="mx-auto w-full max-w-7xl px-6 pb-28 md:px-12" style={{ '--accent': study.accent } as CSSProperties}>
      {/* ── Cover ───────────────────────────────────────────────────── */}
      <header className="grid items-center gap-10 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 [container-type:inline-size] lg:col-span-6">
          <p className={eyebrowClass}>
            Project {pad(index + 1)} - {category} · Case study
          </p>
          <h1
            className="mt-5 font-display font-medium uppercase leading-[0.88] tracking-[-0.05em] text-gradient"
            style={{ fontSize: titleSize(project.title) }}
          >
            {project.title}
          </h1>
          <p className="mt-7 max-w-xl text-[clamp(1.3rem,2.3vw,1.9rem)] font-light leading-snug text-white/85">{study.tagline}</p>
          <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-white/55 md:text-base">{study.summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {main && (
              <button type="button" onClick={() => playFrom()} className={primaryPill}>
                <Play size={14} className="fill-current" />
                Watch the demo
                {video && <span className="font-mono text-[11px] text-black/50">{video.length}</span>}
              </button>
            )}
            {isLink(project.live) && (
              <a href={project.live} target="_blank" rel="noreferrer" className={main ? ghostPill : primaryPill}>
                Live site
                <ArrowUpRight size={14} />
              </a>
            )}
            {isLink(project.msStore) && (
              <a href={project.msStore} target="_blank" rel="noreferrer" className={ghostPill}>
                <Store size={14} />
                Microsoft Store
              </a>
            )}
            {isLink(project.github) && (
              <a href={project.github} target="_blank" rel="noreferrer" className={ghostPill}>
                <Github size={14} />
                {project.githubLabel ?? 'Source code'}
              </a>
            )}
            {study.sourceNote && (
              <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-white/50">
                <Lock size={12} />
                {study.sourceNote}
              </span>
            )}
          </div>
        </div>

        {/* Cover: a looping clip next to a full demo, otherwise a still thumbnail or a drawn cover */}
        <div className="lg:col-span-6">
          <div
            className="relative aspect-video overflow-hidden rounded-3xl border border-white/[0.08] bg-black shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
            style={study.coverBackground ? { backgroundColor: study.coverBackground } : undefined}
          >
            {coverLoop && project.clip ? (
              <>
                {/* Vertical footage: a blurred copy fills the frame behind the uncropped clip */}
                {portrait && (
                  <video
                    src={project.clip}
                    autoPlay
                    muted
                    loop
                    playsInline
                    disablePictureInPicture
                    aria-hidden
                    tabIndex={-1}
                    className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl brightness-[0.55]"
                  />
                )}
                <video
                  src={project.clip}
                  poster={project.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  disablePictureInPicture
                  aria-hidden
                  tabIndex={-1}
                  onLoadedMetadata={(event) => setPortrait(event.currentTarget.videoHeight > event.currentTarget.videoWidth)}
                  className={cn('absolute inset-0 h-full w-full', portrait ? 'object-contain' : 'object-cover')}
                />
              </>
            ) : still ? (
              <>
                {stillPortrait && (
                  <img src={still} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl brightness-[0.55]" />
                )}
                <img
                  src={still}
                  alt={`${project.title} preview`}
                  onLoad={(event) => setStillPortrait(event.currentTarget.naturalHeight > event.currentTarget.naturalWidth)}
                  className={cn('absolute inset-0 h-full w-full', stillPortrait ? 'object-contain' : 'object-cover')}
                />
              </>
            ) : (
              <ProjectCover size="large" title={project.title} category={project.category} tech={project.tech} github={project.github} icon={project.icon} />
            )}
          </div>
        </div>
      </header>

      <dl className="mt-12 grid grid-cols-2 gap-x-6 border-y border-white/[0.08] md:grid-cols-4">
        {study.facts.map((fact) => (
          <div key={fact.label} className="py-5">
            <dt className={eyebrowClass}>{fact.label}</dt>
            <dd className="mt-2 font-display text-base font-medium text-white md:text-lg">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {/* ── The demo ────────────────────────────────────────────────── */}
      {main && (
        <section id="demo" aria-labelledby="demo-title" className="mt-16 scroll-mt-10 md:mt-24">
          <p className={cn(eyebrowClass, 'flex items-center gap-3')}>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            The demo
          </p>
          <h2 id="demo-title" className="mt-4 max-w-3xl font-display text-[clamp(1.9rem,4vw,3.3rem)] font-medium leading-[1.04] tracking-[-0.03em] text-white">
            {video?.heading ?? 'See it in action.'}
          </h2>

          <figure className="mt-8">
            <div
              className={cn(
                'relative overflow-hidden rounded-3xl border border-white/[0.08] bg-black shadow-[0_32px_90px_rgba(0,0,0,0.55)]',
                mainRatio && mainRatio < 1 ? 'mx-auto max-w-full' : 'aspect-video w-full',
              )}
              style={mainRatio && mainRatio < 1 ? { aspectRatio: String(mainRatio), height: 'min(78vh, 760px)' } : undefined}
            >
              <StreamVideo
                key={main.src}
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
                  if (el.videoWidth && el.videoHeight) setMainRatio(el.videoWidth / el.videoHeight);
                }}
                onEnded={!video && clips.length > 1 ? () => setClipAt((at) => (at + 1) % clips.length) : undefined}
                onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
                className="absolute inset-0 h-full w-full bg-black"
              />
            </div>

            {video && (
            <figcaption className="mt-6 grid gap-8 lg:grid-cols-12">
              <p className="text-sm font-light leading-relaxed text-white/55 lg:col-span-4">{video.caption}</p>
              {chapters.length > 0 && (
              <div className="lg:col-span-8">
                <p className={eyebrowClass}>Jump to a moment</p>
                <ol className="mt-3 grid gap-1 sm:grid-cols-2">
                  {chapters.map((chapter, i) => (
                    <li key={chapter.at}>
                      <button
                        type="button"
                        onClick={() => playFrom(chapter.at)}
                        aria-current={time > 0 && i === current ? 'true' : undefined}
                        className={cn(
                          'group flex w-full items-baseline gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors duration-200 hover:bg-white/[0.05]',
                          time > 0 && i === current ? 'bg-white/[0.06] text-white' : 'text-white/60',
                        )}
                      >
                        <span className={cn('w-10 shrink-0 font-mono text-[11px] tabular-nums', time > 0 && i === current ? 'text-[var(--accent)]' : 'text-white/35 group-hover:text-white/60')}>
                          {timecode(chapter.at)}
                        </span>
                        {chapter.label}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
              )}
            </figcaption>
            )}
          </figure>
        </section>
      )}

      {/* ── Outside coverage ────────────────────────────────────────── */}
      {press.length > 0 && (
        <section aria-labelledby="press-title" className="mt-16 md:mt-24">
          <h2 id="press-title" className={cn(eyebrowClass, 'flex items-center gap-3')}>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            In the press
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {press.map((item) => (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener"
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05] md:p-7"
                >
                  <span className="flex items-center justify-between gap-4 font-display text-lg font-medium text-white">
                    {item.outlet}
                    <ArrowUpRight size={16} aria-hidden className="shrink-0 text-white/40 transition-colors group-hover:text-white" />
                  </span>
                  <span className="mt-4 text-base font-light leading-relaxed text-white/75">
                    {item.quote ? `“…${item.quote}.”` : item.title}
                  </span>
                  <span className="mt-auto pt-5 font-mono text-[11px] tracking-wide text-white/40">
                    {item.author && `${item.author}, `}
                    <time dateTime={item.date}>
                      {new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
                    </time>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── The story ───────────────────────────────────────────────── */}
      <div className="mt-20 grid gap-12 md:mt-28 xl:grid-cols-[190px_minmax(0,1fr)] xl:gap-16">
        <nav aria-label="Contents" className="hidden xl:block">
          <div className="sticky top-10">
            <p className={eyebrowClass}>Contents</p>
            <ol className="mt-4 space-y-1 border-l border-white/[0.08]">
              {study.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(section.id);
                    }}
                    aria-current={active === section.id ? 'true' : undefined}
                    className={cn(
                      '-ml-px block border-l py-1.5 pl-4 text-[13px] transition-colors duration-200',
                      active === section.id ? 'border-[var(--accent)] text-white' : 'border-transparent text-white/45 hover:text-white/80',
                    )}
                  >
                    {section.nav}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0 space-y-24 md:space-y-32">
          {study.sections.map((section) => (
            <Fragment key={section.id}>
              <ArticleSection section={section} root={scrollRoot} />
            </Fragment>
          ))}
        </div>
      </div>
    </article>
  );
}
