import { type CSSProperties, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useScrollLock } from '../lib/scroll-lock';
import resume from '../data/resume.json';
import { StuckMe } from './ui/Me';
import { Hook } from './ui/StickerPile';

const PDF = `/resume.pdf?v=${resume.version}`;
/** Named after the day it is saved, like Deepender_Resume_29-Dec-2026.pdf: scripts/resume-numbers.py keeps its numbers current. */
const fileName = () => {
  const today = new Date();
  const month = today.toLocaleDateString('en-US', { month: 'short' });
  return `Deepender_Resume_${String(today.getDate()).padStart(2, '0')}-${month}-${today.getFullYear()}.pdf`;
};
const pill = 'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-[scale,background-color] duration-300 hover:scale-[1.04] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70';
/** On large screens the whole sheet fits the window: what is left under the hook (58px), the strip with the ring (34px) and a gap below (20px). */
const FIT = { '--fit': `calc((100svh - 112px) * ${resume.width / resume.height})` } as CSSProperties;
const quiet = `${pill} bg-white/12 text-white hover:bg-white/20`;

export default function ResumeModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return isOpen ? <Resume onClose={onClose} /> : null;
}

/** The resume as a sheet of paper on a hook. A native modal dialog: the browser handles the focus trap and giving focus back. */
function Resume({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  useScrollLock(true);

  useLayoutEffect(() => {
    const d = dialog.current!;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);

  const leave = () => {
    const d = dialog.current!;
    if (d.classList.contains('closing')) return;
    d.classList.add('closing');
    setTimeout(() => { d.close(); onClose(); }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180);
  };

  return (
    <dialog ref={dialog} aria-label="Resume" data-lenis-prevent className="sheet" onCancel={(event) => { event.preventDefault(); leave(); }}>
      <div data-lenis-prevent className="sheet-scroll fixed inset-0 overflow-y-auto overflow-x-hidden overscroll-contain text-white">
        <div
          className="mx-auto grid min-h-full max-w-[1240px] gap-x-16 gap-y-8 px-4 pb-16 pt-20 md:px-8 lg:pb-0 lg:grid-cols-[minmax(13.5rem,1fr)_minmax(0,820px)] lg:max-xl:gap-x-12 lg:pt-0"
          onClick={(event) => { if (event.target === event.currentTarget) leave(); }}
        >
          <div className="max-lg:mx-auto max-lg:w-full max-lg:max-w-[820px] lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:self-start">
            <h2 className="font-display text-[3rem] font-medium leading-none tracking-[-0.04em] md:text-[4.2rem]">Resume</h2>
            <p className="mt-4 max-w-[19rem] text-pretty text-lg leading-relaxed text-white/75">My work, projects and studies on one page. The links on the paper open too.</p>
            <div className="mt-7 flex flex-wrap gap-2.5 lg:flex-col lg:items-start">
              <a href={PDF} download={fileName()} className={`${pill} bg-white text-black`}><Download size={18} aria-hidden="true" />Download PDF</a>
              <a href={PDF} target="_blank" rel="noreferrer" className={quiet}>Open PDF<ArrowUpRight size={18} aria-hidden="true" /></a>
              <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)} className={`${quiet} md:max-lg:hidden`}>
                {zoomed ? <ZoomOut size={18} aria-hidden="true" /> : <ZoomIn size={18} aria-hidden="true" />}{zoomed ? 'Fit to screen' : 'Zoom in'}
              </button>
            </div>
          </div>

          <div className={`mx-auto w-full max-w-[820px] pt-[76px] lg:pt-[58px] ${zoomed ? 'max-md:-mx-4 max-md:w-screen max-md:overflow-x-auto max-md:overscroll-x-contain max-md:px-4 lg:pb-16' : 'lg:pb-5'}`}>
            <div className={`relative mx-auto motion-safe:lg:transition-[width] motion-safe:lg:duration-300 ${zoomed ? 'max-md:w-[820px] lg:w-full' : 'lg:w-[min(100%,var(--fit))]'}`} style={FIT}>
              <Hook style={HOOK} />
              <div className="hang relative rounded-[14px] bg-white pt-[52px] text-black lg:pt-[34px] shadow-[0_3px_5px_rgb(0_0_0/0.45),0_40px_90px_rgb(0_0_0/0.6)]" style={{ transformOrigin: '50% 30px' }}>
                <span aria-hidden="true" className="absolute left-1/2 top-[30px] z-[1] size-[24px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0c0c0d]" />
                <img src="/images/stickers/ring.webp" width={83} height={83} alt="" className="absolute left-1/2 top-[30px] z-[1] w-[36px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_1px_2px_rgb(0_0_0/0.3)]" />
                <StuckMe name="sunglasses" className={`absolute -right-2 -top-5 z-10 w-[72px] rotate-[9deg] md:-right-3 md:-top-4 md:w-[92px] ${zoomed ? 'xl:-right-7 xl:-top-9 xl:w-[116px]' : 'lg:-right-8 lg:-top-10 lg:w-[84px]'}`} />
                <div className="relative overflow-hidden rounded-b-[14px]">
                  <img src={`/images/resume.webp?v=${resume.version}`} width={resume.width} height={resume.height} alt="The resume of Deepender Yadav. The PDF has the same page as readable text." onClick={() => setZoomed(!zoomed)} className={`block h-auto w-full ${zoomed ? 'max-md:cursor-zoom-out lg:cursor-zoom-out' : 'max-md:cursor-zoom-in lg:cursor-zoom-in'}`} />
                  {resume.links.map(({ url, box: [left, top, width, height] }, i) => (
                    <a
                      key={i}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={url.replace(/^https?:\/\/(www\.)?|\/$/g, '')}
                      className="absolute rounded-[3px] transition-colors hover:bg-[#0a66c2]/12 focus-visible:outline-2 focus-visible:outline-[#0a66c2]"
                      style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
              <Hook front style={HOOK} />
            </div>
          </div>
        </div>
      </div>
      <button type="button" aria-label="Close resume" onClick={leave} className="fixed right-4 top-4 grid size-11 place-items-center rounded-full bg-white text-black transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:right-8 md:top-6">
        <X size={18} />
      </button>
    </dialog>
  );
}

/** The hook's own middle is at 60,200 of its 120x210 drawing: that point goes into the ring, 30px down the sheet. */
const HOOK = { left: 'calc(50% - 25px)', top: '-53px', width: '50px' };
