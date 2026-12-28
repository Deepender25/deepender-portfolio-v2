import { useEffect, useState } from 'react';
import { HungSticker, LooseSticker } from './StickerPile';

/** The little mascot versions of me, made by `scripts/me-stickers.py`. Pixel sizes of the pictures. */
const ME = {
  meditating: [489, 520], rocket: [257, 320], campfire: [288, 320], idea: [277, 320], 'cat-hat': [283, 360], peeking: [311, 340],
  'rubber-duck': [315, 320], waving: [207, 400], celebrating: [283, 420], sunglasses: [308, 320],
  asleep: [300, 265], headphones: [296, 300], laptop: [233, 300], noodles: [276, 300], blanket: [294, 300], coffee: [560, 700],
} as const;
export type MeName = keyof typeof ME;
const src = (name: MeName) => `/images/stickers/me/${name}.webp`;

/** Loose: it can be dragged and thrown. Lives inside a StickerPile. */
export const LooseMe = ({ name, rot, className }: { name: MeName; rot: number; className?: string }) => (
  <LooseSticker src={src(name)} w={ME[name][0]} h={ME[name][1]} rot={rot} className={className} shadow={false} />
);

/** On a hook. Lives inside a StickerPile. */
export const HungMe = ({ rot, className }: { rot: number; className?: string }) => (
  <HungSticker src={src('coffee')} w={ME.coffee[0]} h={ME.coffee[1]} rot={rot} ring={[263, 64]} className={className} />
);

/** Slapped flat onto something, so it moves with whatever it is stuck to. */
export const StuckMe = ({ name, className = '' }: { name: MeName; className?: string }) => (
  <img src={src(name)} width={ME[name][0]} height={ME[name][1]} alt="" loading="lazy" decoding="async" draggable={false} className={`pointer-events-none h-auto drop-shadow-[0_3px_4px_rgb(0_0_0/0.45)] ${className}`} />
);

/** What I am probably doing at this hour in Gurugram */
const doing = (hour: number): [MeName, string] =>
  hour < 7 ? ['asleep', 'Probably asleep'] : hour < 11 ? ['headphones', 'Headphones on'] : hour < 18 ? ['laptop', 'Building something'] : hour < 21 ? ['noodles', 'Dinner first'] : ['blanket', 'One last commit'];

/** Hidden behind the clock: hover or press it and I pop up. */
export function MeNow({ hour, open }: { hour: number; open: boolean }) {
  const [name, line] = doing(hour);
  const [wanted, setWanted] = useState(false);
  useEffect(() => { if (open) setWanted(true); }, [open]);
  if (!wanted) return null;
  return (
    <span className={`pointer-events-none absolute bottom-full right-0 mb-3 flex w-[150px] origin-bottom-right flex-col items-center gap-2 md:w-[180px] ${open ? 'me-pop' : 'me-gone'}`}>
      <span className="rounded-full bg-white px-3 py-1 font-sans text-[13px] font-medium text-black">{line}</span>
      <StuckMe name={name} className="w-[112px] rotate-3 md:w-[138px]" />
    </span>
  );
}
