import { Fragment, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import portfolioData from '../data/portfolio.json';
import { WORD, walk } from '../gl/lettering';
import { navigate } from '../utils/navigation';
import { useFocusTrap } from '../lib/focus-trap';
import { useScrollLock } from '../lib/scroll-lock';
import { projectPath, projectSlug } from '../seo/meta';
import type { Project } from './ui/ProjectMedia';
import SatinBackdrop from './ui/SatinBackdrop';
import CaseStudyArticle from './case-study/CaseStudyArticle';
import { gutter, logoOf } from './case-study/kit';
import { findCaseStudy } from '../data/case-studies';

interface WorkPageProps {
  slug: string;
  onClose: () => void;
}

const projects: Project[] = portfolioData.projects;

/** The name in the landing page's bar, as a plain line */
const NAME = WORD.strokes.map((stroke) => {
  let path = '';
  walk(stroke, 8, (x, y) => { path += `${path ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; });
  return path;
}).join('');

/** One way along the bottom bar: the neighbour's logo and name */
function Step({ to, back = false }: { to: Project; back?: boolean }) {
  const mark = logoOf(to.title), Arrow = back ? ArrowLeft : ArrowRight;
  return (
    <a
      href={projectPath(to)}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(projectPath(to));
      }}
      className={`group flex h-full min-w-0 items-center gap-2.5 rounded-xl outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-white/70 md:gap-3.5 ${back ? 'justify-self-start' : 'flex-row-reverse justify-self-end text-right'}`}
    >
      <Arrow size={18} aria-hidden="true" className={`shrink-0 text-white/60 transition-[transform,color] duration-300 group-hover:text-white ${back ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
      {mark && <img src={mark} width={360} height={360} alt="" draggable={false} className={`w-[42px] shrink-0 transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110 max-[420px]:hidden ${back ? '-rotate-6' : 'rotate-6'}`} />}
      <span className="min-w-0 truncate font-display text-base font-medium tracking-tight text-white/85 transition-colors group-hover:text-white md:text-lg">
        <span className="sr-only">{back ? 'Previous project: ' : 'Next project: '}</span>{to.title}
      </span>
    </a>
  );
}

/** A project's page, laid over the landing page as a route of its own (/work/:slug) on the same satin cloth. */
export default function WorkPage({ slug, onClose }: WorkPageProps) {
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

  /* Every project is read from its top */
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => { mainRef.current?.scrollTo({ top: 0 }); }, [slug]);

  if (!project) return null;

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
      {/* The landing page's bar. It fades the page out under it instead of blurring it, which would cost a lot on every scrolled frame */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-6 top-0 bg-[linear-gradient(to_bottom,rgb(10_10_11/0.97)_48%,rgb(10_10_11/0.8)_68%,transparent)]" />
        <div className={`relative flex h-[64px] items-center justify-between md:h-[72px] ${gutter}`}>
          <a href="/" onClick={(event) => { event.preventDefault(); onClose(); }} aria-label="Deepender, back to the main page" className="rounded-lg outline-offset-8 focus-visible:outline-2 focus-visible:outline-white/70">
            <svg viewBox="-60 -350 1400 540" aria-hidden="true" className="block w-[112px] overflow-visible md:w-[132px]">
              <path d={NAME} transform="rotate(-3.44 640 -80)" fill="none" stroke="#fff" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <button type="button" onClick={onClose} className="inline-flex h-11 items-center gap-2 rounded-full bg-[#2b2b2e] px-5 text-[15px] font-semibold text-white transition-[scale,background-color] duration-300 hover:scale-[1.06] hover:bg-[#3a3a3e] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70">
            <ArrowLeft size={17} aria-hidden="true" />All work
          </button>
        </div>
      </header>

      <main ref={mainRef} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
        <div className="relative min-h-full">
          <SatinBackdrop />
          <div className="relative">
            {/* Keyed by project, so the next one starts with fresh stickers and video */}
            <Fragment key={slug}>
              <CaseStudyArticle project={project} study={findCaseStudy(slug)} scrollRoot={mainRef} />
            </Fragment>
          </div>
        </div>
      </main>

      {/* Previous and next, always at hand */}
      <footer className="relative z-10 shrink-0 border-t border-white/15 bg-[#0b0b0c]">
        <nav aria-label="Projects" className={`grid h-[60px] grid-cols-2 items-center gap-6 md:h-[68px] ${gutter}`}>
          <Step to={projects[(index - 1 + projects.length) % projects.length]} back />
          <Step to={projects[(index + 1) % projects.length]} />
        </nav>
      </footer>
    </motion.div>
  );
}
