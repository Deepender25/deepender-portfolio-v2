import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import portfolioData from '../data/portfolio.json';
import { EXPERIENCE } from '../gl/lettering';
import GlassScene, { FlatWord } from './ui/GlassScene';
import { HungMe } from './ui/Me';
import StickerPile, { HungSticker } from './ui/StickerPile';

const BOX = '-60 -350 1360 520';

/** `paused` rests the scene while an overlay covers the page. */
export default function Experience({ paused }: { paused: boolean }) {
  const wordBox = useRef<HTMLDivElement>(null);

  return (
    <section id="experience" style={{ scrollMarginTop: 0 }}>
      <GlassScene
        drop
        word={EXPERIENCE}
        box={BOX}
        stickers={[]}
        paused={paused}
        wordBox={wordBox}
        className="min-h-svh"
        frameClass="bottom-[56px] md:bottom-[56px]"
        fade={[0.14, 0.12]}
      >
        <StickerPile className="relative mx-4 grid min-h-svh grid-cols-1 gap-10 px-4 pb-[96px] pt-[116px] md:mx-[3.6vw] md:px-8 md:pt-[132px] lg:mx-[5vw] lg:grid-cols-[1fr_1.3fr] lg:gap-12 lg:px-10 lg:[@media(max-height:820px)]:pb-[104px] lg:[@media(max-height:820px)]:pt-[104px]">
          <div className="flex min-w-0 flex-col justify-center">
            <h2 className="sr-only">Experience</h2>
            <div ref={wordBox} className="grid h-[170px] place-items-center md:h-[290px] lg:[@media(max-height:820px)]:h-[230px]">
              <FlatWord word={EXPERIENCE} box={BOX} className="hidden w-[92%] -rotate-5 group-data-[flat=true]/scene:block" />
            </div>
            <p className="mt-4 text-balance font-display text-[1.6rem] font-medium leading-[1.42] tracking-tight text-white/95 md:text-[1.8rem] xl:text-[2rem] lg:[@media(max-height:820px)]:text-[1.6rem]">
              I build AI agents and tools at RationalGo, and lead data collection for my university&rsquo;s placement&nbsp;office.
            </p>
          </div>

          <ul className="flex min-w-0 flex-col justify-center gap-12 lg:gap-10 lg:[@media(max-height:820px)]:gap-6">
            {portfolioData.experience.map((job, i) => {
              const s = job.sticker;
              return (
                <li key={job.company} className="relative grid grid-cols-[104px_1fr] items-start gap-x-5 gap-y-5 md:grid-cols-[150px_1fr] md:gap-x-9 lg:[@media(max-height:820px)]:grid-cols-[118px_1fr] lg:[@media(max-height:820px)]:gap-x-7 lg:[@media(max-height:820px)]:gap-y-3">
                  <a href={job.link} target="_blank" rel="noreferrer" draggable={false} aria-label={`${job.company} on LinkedIn`} className="mt-7 block rounded-2xl outline-offset-8 focus-visible:outline-2 focus-visible:outline-white/70 md:row-span-2 md:mt-8 lg:[@media(max-height:820px)]:mt-7">
                    <HungSticker src={s.src} w={s.w} h={s.h} rot={s.rot} ring={s.ring} className="w-full" />
                  </a>
                  <div className="min-w-0 self-center md:self-end md:pt-3">
                    <h3 className="font-display text-[1.35rem] font-medium leading-tight tracking-tight text-white md:text-[1.7rem] lg:[@media(max-height:820px)]:text-[1.45rem]">{job.role}</h3>
                    <a href={job.link} target="_blank" rel="noreferrer" className="group mt-1.5 inline-block text-[14px] leading-snug text-white/80 transition-colors hover:text-white md:text-base">
                      {job.company.replace(/\S+$/, '')}
                      <span className="whitespace-nowrap">{job.company.match(/\S+$/)}<ArrowUpRight size={15} aria-hidden="true" className="ml-1 inline-block text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                    </a>
                    <p className="mt-1 text-[13px] text-white/60 md:text-sm">{job.period}</p>
                  </div>
                  {/* On a coffee break, on a hook of my own */}
                  {i === 0 && <div aria-hidden="true" className="absolute -top-5 right-0 hidden w-[84px] md:block lg:hidden xl:block"><HungMe rot={-4} /></div>}
                  <ul className="col-span-2 space-y-2 md:col-span-1 md:col-start-2 lg:[@media(max-height:820px)]:space-y-1">
                    {job.description.map((line) => (
                      <li key={line} className="relative pl-4 text-[15px] leading-relaxed text-pretty lg:[@media(max-height:820px)]:text-[14px] lg:[@media(max-height:820px)]:leading-normal text-white/75 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-white/50">{line}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </StickerPile>
      </GlassScene>
    </section>
  );
}
