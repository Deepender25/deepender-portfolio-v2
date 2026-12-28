import { inflate } from './inflate';
import type { Lettering } from './lettering';

/** Blows a word up away from the page's own thread, which would stand still for half a second otherwise. */
self.onmessage = ({ data }: MessageEvent<{ id: number; word: Lettering }>) => {
  const balloon = inflate(data.word);
  (self as unknown as Worker).postMessage({ id: data.id, balloon }, [balloon.field.buffer, balloon.soft.buffer, balloon.u.buffer]);
};
