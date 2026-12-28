import type { Balloon } from './inflate';
import type { Lettering } from './lettering';

let worker: Worker | null = null, broken = false, last = 0;
const waiting = new Map<number, { word: Lettering; done: (b: Balloon) => void }>();

const here = async (word: Lettering) => (await import('./inflate')).inflate(word);

const early = new Map<Lettering, Promise<Balloon>>();
/** Starts on a word before the scene that shows it is there. */
export const blowAhead = (word: Lettering) => { early.set(word, balloon(word)); };

/** The inflated word, made in the background; on the page itself only where workers are not available. */
export function balloon(word: Lettering): Promise<Balloon> {
  const begun = early.get(word);
  if (begun) { early.delete(word); return begun; }
  if (broken || typeof Worker === 'undefined') return here(word);
  return new Promise((done) => {
    if (!worker) {
      worker = new Worker(new URL('./inflate.worker.ts', import.meta.url), { type: 'module' });
      worker.onmessage = ({ data }: MessageEvent<{ id: number; balloon: Balloon }>) => { waiting.get(data.id)?.done(data.balloon); waiting.delete(data.id); };
      worker.onerror = () => {
        broken = true; worker?.terminate();
        for (const job of waiting.values()) void here(job.word).then(job.done);
        waiting.clear();
      };
    }
    waiting.set(++last, { word, done });
    worker.postMessage({ id: last, word });
  });
}
