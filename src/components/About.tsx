import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import portfolioData from '../data/portfolio.json';
import { ABOUT } from '../gl/lettering';
import GlassScene, { FlatWord } from './ui/GlassScene';
import { LooseMe } from './ui/Me';
import StickerPile, { HungSticker, LooseSticker } from './ui/StickerPile';

const { education, certifications } = portfolioData.about;

const BOX = '-60 -370 1200 440';

/** A word of the sentence with its sticker, which never part at the end of a line. */
const Inline = ({ name, rot, children }: { name: string; rot: number; children: string }) => (
  <span className="whitespace-nowrap">
    <span className="-my-[0.5em] mr-[0.22em] inline-block w-[1.5em] align-middle">
      <LooseSticker src={`/images/stickers/sticker-${name}.webp`} w={720} h={720} rot={rot} shadow={false} />
    </span>
    {children}
  </span>
);

/** `paused` rests the scene while an overlay covers the page. */
export default function About({ paused }: { paused: boolean }) {
  const wordBox = useRef<HTMLDivElement>(null);

  return (
    <section id="about" style={{ scrollMarginTop: 0 }}>
      <GlassScene
        drop
        word={ABOUT}
        box={BOX}
        stickers={[]}
        paused={paused}
        wordBox={wordBox}
        className="min-h-svh"
        frameClass="bottom-[104px]"
        fade={[0.14, 0.12]}
      >
        <StickerPile className="relative mx-4 grid min-h-svh grid-cols-1 gap-10 px-4 pb-[136px] pt-[116px] md:mx-[3.6vw] md:px-8 md:pt-[132px] lg:mx-[5vw] lg:grid-cols-[1fr_1.12fr] lg:gap-12 lg:px-10">
          <div className="flex min-w-0 flex-col justify-center">
            <h2 className="sr-only">About me</h2>
            <div ref={wordBox} className="grid h-[170px] place-items-center md:h-[290px]">
              <FlatWord word={ABOUT} box={BOX} className="hidden w-[92%] -rotate-5 group-data-[flat=true]/scene:block" />
            </div>
            {/* Same words as `about.paragraphs`, which search engines read */}
            <p className="mt-4 text-balance font-display text-[1.6rem] font-medium leading-[1.42] tracking-tight text-white/95 md:text-[1.8rem] xl:text-[2rem]">
              I build AI agents that hold real <Inline name="voice" rot={9}>conversations,</Inline> answer from real sources and ship as <Inline name="terminal" rot={7}>products</Inline> <span className="whitespace-nowrap">people use.
                {/* Every bug is first explained to the duck */}
                <span aria-hidden="true" className="relative top-[0.75em] -my-[1.2em] ml-[0.45em] inline-block w-[2.7em] align-middle"><LooseMe name="rubber-duck" rot={6} /></span>
              </span>
            </p>
          </div>

          <div className="flex min-w-0 flex-col justify-center">
            <h3 className="sr-only">Certificates</h3>
            {/* Every certificate reads the same way: the paper, who gave it, what for */}
            <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:gap-x-6 md:gap-y-5">
              {certifications.map(({ link, sticker: s }) => (
                <li key={link} className="pt-5 md:pt-8">
                  <a href={link} target="_blank" rel="noreferrer" draggable={false} className="group flex flex-col items-center rounded-2xl text-center outline-offset-8 focus-visible:outline-2 focus-visible:outline-white/70">
                    {/* All slots are one size, so the names line up; the round badge is as tall as the papers */}
                    <span className="grid aspect-[932/726] w-full place-items-center md:max-w-[300px] lg:max-w-[clamp(180px,27.5vh,300px)]">
                      <HungSticker src={s.src} w={s.w} h={s.h} rot={s.rot} ring={s.ring} className={s.w > s.h * 1.1 ? 'w-full' : 'w-[79%]'} />
                    </span>
                    <span className="mt-6 block font-display text-[1.05rem] md:mt-7 font-medium leading-tight tracking-tight text-white md:text-[1.4rem]">{s.by}</span>
                    <span className="mt-1 block text-balance text-[13px] leading-snug text-white/70 transition-colors group-hover:text-white md:text-[15px]">
                      {s.label}
                      <ArrowUpRight size={15} aria-hidden="true" className="ml-1 inline-block text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </StickerPile>

        <div className="absolute inset-x-4 bottom-0 flex h-[104px] flex-col items-center justify-center gap-1 text-center text-white/90 md:inset-x-[3.6vw] md:flex-row md:justify-between lg:inset-x-[5vw]">
          <p className="font-display text-base font-medium tracking-tight lg:text-xl">{education.degree}</p>
          <p className="text-sm text-white/70">{education.university}, {education.duration}, {education.grade}</p>
        </div>
      </GlassScene>
    </section>
  );
}
