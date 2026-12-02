import { Fragment, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Store } from 'lucide-react';
import portfolioData from '../data/portfolio.json';
import { navigate } from '../utils/navigation';
import { useFocusTrap } from '../lib/focus-trap';
import { useScrollLock } from '../lib/scroll-lock';
import { projectPath, projectSlug } from '../seo/meta';
import { canFallBack, projectClips } from '../lib/clips';
import ProjectCover from './ui/ProjectCover';
import CaseStudyArticle from './case-study/CaseStudyArticle';
import { findCaseStudy } from '../data/case-studies';

const pad = (value: number) => String(value).padStart(2, '0');

interface WorkPageProps {
  slug: string;
  onClose: () => void;
}

const ghostPill =
  'flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-95';

/**
 * Full-screen case-study view rendered as an overlay route (/work/:slug).
 * Desktop shows the entire project in one viewport: identity on the left,
 * media on the right, navigation pinned to the bottom rail.
 */
export default function WorkPage({ slug, onClose }: WorkPageProps) {
  const projects = portfolioData.projects;
  const index = Math.max(0, projects.findIndex((p) => projectSlug(p.title) === slug));
  const project = projects[index];
  const trapRef = useFocusTrap<HTMLDivElement>(Boolean(project));

  /* Lock the page behind the overlay + close on Escape */
  useScrollLock(true);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  /* Vertical footage is letterboxed instead of cropped — detected from the clip itself.
     Stored as the clip URL so a stale result can never apply to another project. */
  const [portraitClip, setPortraitClip] = useState<string | null>(null);

  /* Playlist position, and whether remote clips failed (use the local clip) */
  const [clipAt, setClipAt] = useState(0);
  const [fallback, setFallback] = useState(false);

  /* Reset inner scroll and the playlist when hopping between case studies */
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
    setClipAt(0);
    setFallback(false);
  }, [slug]);

  if (!project) return null;

  // Projects with a long-form write-up get the scrolling article instead of the one-screen view
  const study = findCaseStudy(slug);

  const clips = projectClips(project, fallback);
  const isPlaylist = clips.length > 1;
  // Modulo keeps the index valid for the one render before the slug reset lands
  const current = clips.length ? clips[clipAt % clips.length] : null;

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <motion.div
      ref={trapRef}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[90] flex h-[100dvh] flex-col bg-[#030303] text-white"
    >
      {/* ── Top bar ─────────────────────────────────────────────────── */}
      <header className="shrink-0 border-b border-white/[0.08]">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-white/70 transition-all duration-300 hover:bg-white hover:text-black active:scale-95"
          >
            <ArrowLeft size={13} />
            All work
          </button>
          <p className="font-mono text-xs tracking-widest text-white/40" aria-live="polite">
            {pad(index + 1)} / {pad(projects.length)}
          </p>
        </div>
      </header>

      {study ? (
        <main ref={mainRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {/* Keyed by project, so stepping to the next case study starts with fresh video state */}
          <Fragment key={slug}>
            <CaseStudyArticle project={project} study={study} index={index} scrollRoot={mainRef} />
          </Fragment>
        </main>
      ) : (
      /* ── Main — single viewport on desktop, scrollable on mobile ── */
      <main ref={mainRef} className="min-h-0 flex-1 overflow-y-auto md:overflow-hidden">
        <div className="mx-auto grid h-full w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 py-8 md:grid-cols-12 md:gap-10 md:px-12 md:py-4">
          {/* Identity */}
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
              Project {pad(index + 1)} - {project.category ?? project.tech[0]}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,4.4rem)] font-medium uppercase leading-[0.98] tracking-tight text-gradient">
              {project.title}
            </h1>
            <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-white/60 md:text-base lg:line-clamp-5">
              {project.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.github !== '#' && (
                <a href={project.github} target="_blank" rel="noreferrer" className={ghostPill}>
                  <Github size={14} />
                  {(project as { githubLabel?: string }).githubLabel ?? 'Source Code'}
                </a>
              )}
              {project.live !== '#' && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-black transition-all duration-300 hover:bg-white/90 active:scale-95"
                >
                  Live Site
                  <ExternalLink size={13} />
                </a>
              )}
              {project.msStore && project.msStore !== '#' && (
                <a href={project.msStore} target="_blank" rel="noreferrer" className={ghostPill}>
                  <Store size={14} />
                  Microsoft Store
                </a>
              )}
            </div>
          </div>

          {/* Media + stack */}
          <div className="md:col-span-7">
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-black shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
              {current ? (
                <video
                  key={current.src}
                  src={current.src}
                  poster={current.poster || project.poster}
                  controls
                  autoPlay
                  muted
                  loop={!isPlaylist}
                  onEnded={isPlaylist ? () => setClipAt((at) => (at + 1) % clips.length) : undefined}
                  onError={() => canFallBack(project) && setFallback(true)}
                  playsInline
                  onLoadedMetadata={(event) => {
                    const el = event.currentTarget;
                    setPortraitClip(el.videoHeight > el.videoWidth ? current.src : null);
                  }}
                  className={`absolute inset-0 h-full w-full ${
                    portraitClip === current.src ? 'object-contain' : 'object-cover'
                  }`}
                />
              ) : (
                /* No recorded demo yet: a locally drawn cover instead of GitHub's flaky preview image */
                <ProjectCover
                  size="large"
                  title={project.title}
                  category={project.category}
                  tech={project.tech}
                  github={project.github}
                  icon={project.icon}
                />
              )}
            </div>

            {/* Stack chips ride along under the media */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">
                Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      )}

      {/* ── Bottom rail — previous / next ───────────────────────────── */}
      <footer className="shrink-0 border-t border-white/[0.08]">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 divide-x divide-white/[0.08] px-6 md:px-12">
          <button
            type="button"
            onClick={() => navigate(projectPath(prev))}
            className="group flex items-center gap-3 py-4 pr-4 text-left"
          >
            <ArrowLeft size={15} className="shrink-0 text-white/35 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:text-white" />
            <span className="min-w-0">
              <span className="block font-mono text-[9px] uppercase tracking-[0.25em] text-white/35">
                Previous
              </span>
              <span className="block truncate font-display text-sm font-medium uppercase tracking-tight text-white/75 transition-colors group-hover:text-white">
                {prev.title}
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => navigate(projectPath(next))}
            className="group flex items-center justify-end gap-3 py-4 pl-4 text-right"
          >
            <span className="min-w-0">
              <span className="block font-mono text-[9px] uppercase tracking-[0.25em] text-white/35">
                Next
              </span>
              <span className="block truncate font-display text-sm font-medium uppercase tracking-tight text-white/75 transition-colors group-hover:text-white">
                {next.title}
              </span>
            </span>
            <ArrowRight size={15} className="shrink-0 text-white/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-white" />
          </button>
        </div>
      </footer>
    </motion.div>
  );
}
