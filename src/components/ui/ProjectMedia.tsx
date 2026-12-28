import { useEffect, useRef, useState } from 'react';
import { canFallBack, projectClips, type Clip } from '../../lib/clips';
import ProjectCover from './ProjectCover';

export interface Project {
  title: string;
  category?: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  clip?: string;
  poster?: string;
  clips?: Clip[];
  msStore?: string;
  showStars?: boolean;
  icon?: string;
  /** Full-length demo: the cover plays its short clip, the window opens this */
  demo?: Clip;
  /** Text for the GitHub link when the repo is not plain source code */
  githubLabel?: string;
}

/**
 * A project's moving cover: its picture first, then its footage, loaded when the cover comes near and
 * played only while it is on screen. Fills its positioned parent. Without footage it is a drawn cover.
 */
export default function ProjectMedia({ project, paused = false }: { project: Project; paused?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);
  const [portrait, setPortrait] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [at, setAt] = useState(0);

  const clips = projectClips(project, fallback);
  const clip = clips[at % Math.max(clips.length, 1)];

  useEffect(() => {
    const el = root.current!;
    const load = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setNear(true); load.disconnect(); }
    }, { rootMargin: '700px 0px' });
    const look = new IntersectionObserver((entries) => setSeen(entries[entries.length - 1].isIntersecting));
    load.observe(el); look.observe(el);
    return () => { load.disconnect(); look.disconnect(); };
  }, []);

  // Only footage on screen is decoded; with reduced motion the picture stands still
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.current!.querySelectorAll<HTMLVideoElement>('video').forEach((video) => {
      if (seen && !paused && !calm) video.play().catch(() => {});
      else video.pause();
    });
  }, [seen, paused, near, portrait, at, fallback]);

  if (!clip && !project.poster) {
    return (
      <div ref={root} className="absolute inset-0">
        <ProjectCover title={project.title} />
      </div>
    );
  }

  const footage = {
    src: clip?.src,
    poster: clip?.poster || project.poster,
    muted: true,
    playsInline: true,
    preload: 'auto',
    disablePictureInPicture: true,
    tabIndex: -1,
  };

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0 bg-[#0b0b0c]">
      {project.poster && (
        <img src={project.poster} alt="" loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      )}
      {near && clip && (
        <>
          {/* Phone footage stands whole in front of its blurred picture. A still one: blurring a moving copy costs far too much */}
          {portrait && <span className="absolute inset-0 bg-[#0b0b0c]"><img src={footage.poster} alt="" className="h-full w-full scale-125 object-cover blur-2xl brightness-[0.55]" /></span>}
          <video
            {...footage}
            loop={clips.length < 2}
            onEnded={() => setAt((n) => (n + 1) % clips.length)}
            onError={() => { if (!fallback && canFallBack(project)) { setFallback(true); setAt(0); } }}
            onLoadedMetadata={(event) => setPortrait(event.currentTarget.videoHeight > event.currentTarget.videoWidth)}
            className={`absolute inset-0 h-full w-full ${portrait ? 'object-contain' : 'object-cover'}`}
          />
        </>
      )}
    </div>
  );
}
