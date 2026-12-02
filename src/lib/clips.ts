/** One demo video in a project's playlist. */
export interface Clip {
  src: string;
  poster?: string;
}

interface ClipSource {
  clip?: string;
  poster?: string;
  clips?: Clip[];
}

/**
 * A project's demo playlist: its `clips` when it has them, otherwise its single
 * local `clip`. `fallback` switches to the local clip — used when a remote
 * clip fails to load (e.g. the source site renamed its files).
 */
export function projectClips(project: ClipSource, fallback = false): Clip[] {
  const local = project.clip ? [{ src: project.clip, poster: project.poster }] : [];
  if (fallback || !project.clips?.length) return local;
  return project.clips;
}

/** True when a load error on this project's clips can fall back to its local clip. */
export const canFallBack = (project: ClipSource) => Boolean(project.clips?.length && project.clip);
