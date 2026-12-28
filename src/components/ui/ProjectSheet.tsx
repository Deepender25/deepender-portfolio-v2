import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, ChevronLeft, Github, Play, Star, Store, X } from 'lucide-react';
import { useScrollLock } from '../../lib/scroll-lock';
import { projectClips } from '../../lib/clips';
import { projectCaseStudy, projectPath, projectPress } from '../../seo/meta';
import { navigate } from '../../utils/navigation';
import ProjectMedia, { type Project } from './ProjectMedia';
import StreamVideo from './StreamVideo';

const pill = 'inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-[scale,background-color] duration-300 hover:scale-[1.04] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70';
const solid = `${pill} bg-white text-black`;
const quiet = `${pill} bg-white/10 text-white hover:bg-white/16`;

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Live star count. */
function Stars({ github }: { github: string }) {
  const [stars, setStars] = useState<number | null>(null);
  useEffect(() => {
    let gone = false;
    fetch(`https://api.github.com/repos/${github.replace(/^https?:\/\/github\.com\//, '').replace(/\/+$/, '')}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => { if (!gone && typeof data?.stargazers_count === 'number') setStars(data.stargazers_count); })
      .catch(() => {});
    return () => { gone = true; };
  }, [github]);
  if (stars === null) return null;
  return <span className="ml-1 inline-flex items-center gap-1 text-white/60"><Star size={13} className="fill-current" />{stars.toLocaleString('en-US')}</span>;
}

/** The video "Watch demo" plays: the full demo if there is one, otherwise the short clip. */
const projectFilm = (project: Project) => project.demo ?? projectClips(project)[0];

export function ProjectPress({ project, className }: { project: Project; className: string }) {
  // One link per outlet, its first article; the case study lists them all
  const press = projectPress(project).filter((item, i, all) => all.findIndex((other) => other.outlet === item.outlet) === i);
  if (!press.length) return null;
  return (
    <p className={`text-sm text-white/60 ${className}`}>
      Covered by{' '}
      {press.map((item, i) => (
        <span key={item.url}>
          {i > 0 && (i === press.length - 1 ? ' and ' : ', ')}
          <a href={item.url} target="_blank" rel="noopener" className="text-white/90 underline decoration-white/30 underline-offset-4 hover:decoration-white">{item.outlet}</a>
        </span>
      ))}
    </p>
  );
}

/** Everything there is to open for a project, the most telling thing first. */
export function ProjectLinks({ project, onPlay, onCaseStudy, className }: { project: Project; onPlay: () => void; onCaseStudy: () => void; className: string }) {
  const film = projectFilm(project), live = project.live !== '#', code = project.github !== '#';
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {film && <button type="button" onClick={onPlay} className={solid}><Play size={14} className="fill-current" />Watch demo</button>}
      {live && <a href={project.live} target="_blank" rel="noreferrer" className={film ? quiet : solid}>Live site<ArrowUpRight size={16} /></a>}
      {projectCaseStudy(project) && (
        <a
          href={projectPath(project)}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            onCaseStudy();
          }}
          className={film || live ? quiet : solid}
        >
          <BookOpen size={15} />Case study
        </a>
      )}
      {code && <a href={project.github} target="_blank" rel="noreferrer" className={quiet}><Github size={15} />{project.githubLabel ?? 'Code'}{project.showStars && <Stars github={project.github} />}</a>}
      {project.msStore && <a href={project.msStore} target="_blank" rel="noreferrer" className={quiet}><Store size={15} />Microsoft Store</a>}
    </div>
  );
}

interface ProjectSheetProps {
  project: Project;
  category: string;
  /** Where the cover was on the page: the picture flies out of there. */
  from: DOMRect;
  onClose: () => void;
  onNext: () => void;
  /** Opens straight on the demo, for a project whose details are already on the page. */
  play?: boolean;
}

/** One project up close. A native modal dialog: the browser handles the focus trap, Escape and giving focus back. */
export default function ProjectSheet({ project, category, from, onClose, onNext, play = false }: ProjectSheetProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pic = useRef<HTMLDivElement>(null);
  const shown = useRef(project.title);
  const [playing, setPlaying] = useState(play);
  useScrollLock(true);

  useLayoutEffect(() => {
    const d = dialog.current!;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);

  useLayoutEffect(() => {
    const el = pic.current!, next = shown.current !== project.title;
    shown.current = project.title;
    if (calm()) return;
    const easing = 'cubic-bezier(0.2, 0.9, 0.2, 1)';
    if (next) {
      el.animate([{ transform: 'scale(0.93) rotate(-2deg)', opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 480, easing });
    } else {
      const to = el.getBoundingClientRect();
      const x = from.left + from.width / 2 - to.left - to.width / 2, y = from.top + from.height / 2 - to.top - to.height / 2;
      el.animate([{ transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})` }, { transform: 'none' }], { duration: 620, easing });
    }
  }, [project.title]);

  const leave = (then?: () => void) => {
    const d = dialog.current!;
    if (d.classList.contains('closing')) return;
    d.classList.add('closing');
    // Closed by hand first, so the focus is back on the cover before anything else opens
    setTimeout(() => { d.close(); onClose(); then?.(); }, calm() ? 0 : 180);
  };

  const film = projectFilm(project);

  return (
    <dialog
      ref={dialog}
      aria-label={project.title}
      data-lenis-prevent
      className="sheet"
      onCancel={(event) => { event.preventDefault(); if (playing && !play) setPlaying(false); else leave(); }}
      onClick={(event) => { if (event.target === event.currentTarget) leave(); }}
    >
      <div className="sheet-pane">
        <div
          className={`max-h-[88svh] overflow-y-auto overscroll-contain rounded-[28px] border border-white/10 bg-[#141416] p-2.5 text-white shadow-[0_40px_120px_rgb(0_0_0/0.6)] ${
            playing ? 'w-[min(94vw,74rem,calc((88svh-5.5rem)*16/9))]' : 'grid w-[min(92vw,82rem)] lg:grid-cols-[1.6fr_1fr]'
          }`}
        >
          <div ref={pic} className={`relative overflow-hidden rounded-[20px] bg-black ${playing ? 'aspect-video' : 'aspect-video lg:aspect-auto lg:min-h-full'}`}>
            {playing && film ? (
              <StreamVideo src={film.src} poster={film.poster} controls autoPlay playsInline className="absolute inset-0 h-full w-full bg-black" />
            ) : (
              <div key={project.title}><ProjectMedia project={project} /></div>
            )}
          </div>

          {playing ? (
            <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-3">
              <button type="button" onClick={() => setPlaying(false)} className={quiet}><ChevronLeft size={17} />Details</button>
              <p className="truncate pr-2 font-display text-lg font-medium">{project.title}</p>
            </div>
          ) : (
            <div className="flex min-w-0 flex-col justify-center px-4 pb-6 pt-7 md:px-8 lg:min-h-[min(27.5rem,33vw)] lg:py-6">
              <p className="text-[15px] text-white/60">{category}</p>
              <h2 className="mt-2 text-balance font-display text-[2.2rem] font-medium leading-none tracking-[-0.03em] md:text-[2.6rem]">{project.title}</h2>
              <p className="mt-5 text-pretty text-base leading-relaxed text-white/80">{project.description}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/50">{project.tech.join(', ')}</p>
              <ProjectPress project={project} className="mt-4" />
              <ProjectLinks project={project} onPlay={() => setPlaying(true)} onCaseStudy={() => leave(() => navigate(projectPath(project)))} className="mt-7" />

              <button type="button" onClick={onNext} className="group mt-7 inline-flex items-center gap-2 self-start rounded-full text-[15px] font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70">
                Next project<ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </div>
      </div>
      <button type="button" aria-label="Close" onClick={() => leave()} className="fixed right-4 top-4 grid size-11 place-items-center rounded-full bg-white text-black transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:right-8 md:top-6">
        <X size={18} />
      </button>
    </dialog>
  );
}
