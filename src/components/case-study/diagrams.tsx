import { Fragment, type ReactNode } from 'react';
import type { CaseStudyDiagram, DiagramItem, FlowBox } from '../../data/case-studies';
import { Hook } from '../ui/StickerPile';
import { Cord, Knob, Label, Ring, Slapped, toolSrc, toolsIn } from './kit';

/*
 * The case studies' diagrams, all from the same few things: die-cut labels, brass rings and a cord that joins them in order.
 * They are plain markup, so they stay sharp, can be read aloud and stack on a phone. Nothing in them moves.
 */

/** No two labels hang quite alike */
const TILT = [1.6, 0.9, 1.9, 1.1, 1.5, 0.8, 1.7, 1.2];

/** One tool sticker for each part that names a tool, never the same one twice in a diagram. */
const stickersFor = (items: { title: string; text?: string }[]) => {
  const used = new Set<string>();
  return items.map(({ title, text }) => {
    const tool = [...toolsIn(title), ...toolsIn(text ?? '').filter((name) => name !== 'github')].find((name) => !used.has(name));
    if (tool) used.add(tool);
    return tool;
  });
};

/* ── Steps on a line: the timeline and the loop ────────────────────────── */

const COLUMNS: Record<number, string> = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' };

/** Where the ring of a label sits, from the label's left edge */
const RING = 23;

function Line({ steps }: { steps: DiagramItem[] }) {
  const cols = steps.length === 4 || steps.length > 6 ? 4 : steps.length === 2 ? 2 : 3;
  const tools = stickersFor(steps);
  return (
    <ol className={`grid gap-x-7 gap-y-9 pt-3 lg:gap-y-14 ${COLUMNS[cols]}`}>
      {steps.map((step, i) => {
        const last = i === steps.length - 1, rowEnd = last || i % cols === cols - 1;
        // The last label of a row lets the cord run on to the end of the row
        const rest = cols - 1 - (i % cols);
        return (
          <li key={`${i}-${step.title}`} className="relative">
            {/* On a wide screen a washing line from hook to hook, on a phone one cord from the first label down to the last */}
            {!last && <Cord d="M50 0V100" className="left-[22px] top-0 h-[calc(100%+36px)] w-[2px] lg:hidden" />}
            <Cord
              d={rowEnd ? 'M0 0Q60 90 100 0' : 'M0 0Q50 100 100 0'}
              className="top-0 h-[34px] max-lg:hidden"
              style={{ left: RING, width: rowEnd ? `calc(${rest + 1} * 100% + ${rest * 28}px - ${RING + 8}px)` : 'calc(100% + 28px)' }}
            />
            {i % cols === 0 && <><Cord d="M0 0Q50 60 100 0" className="-left-[22px] top-0 h-[8px] w-[45px] max-lg:hidden" /><Knob className="-left-[22px] top-0 max-lg:hidden" /></>}
            {rowEnd && <span aria-hidden="true" className="absolute top-0 max-lg:hidden" style={{ left: `calc(${rest + 1} * 100% + ${rest * 28}px - 8px)` }}><Knob /></span>}

            <div className="relative w-fit max-w-full lg:max-w-[calc(100%-26px)]" style={{ rotate: `${TILT[i % TILT.length]}deg`, transformOrigin: `${RING}px 0` }}>
              <Ring className="-top-[12px] left-[11px]" />
              <Label paper={step.accent} className="px-4 pb-3 pt-4">
                {step.phase && <p className={`text-sm leading-snug ${step.accent ? 'text-black/65' : 'text-white/65'}`}>{step.phase}</p>}
                <h3 className="text-balance font-display text-[1.15rem] font-medium leading-tight tracking-tight md:text-[1.25rem]"><span className="sr-only">Step {i + 1}: </span>{step.title}</h3>
                {tools[i] && <Slapped src={toolSrc(tools[i]!)} className="absolute -right-5 -top-6 w-[46px] rotate-[9deg]" />}
              </Label>
            </div>
            <p className="mt-4 max-w-[34rem] text-pretty text-[15px] leading-relaxed text-white/80 max-lg:pl-[46px] lg:pl-1.5 lg:pr-2">{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}

function Loop({ steps, returnLabel, branches }: { steps: DiagramItem[]; returnLabel?: string; branches?: DiagramItem[] }) {
  return (
    <div>
      <Line steps={steps} />
      {/* The cord goes back under the row to the first label, or on a phone just turns around */}
      {returnLabel && (
        <div className="relative mb-6 mt-5 flex h-[52px] items-end" style={{ paddingLeft: RING }}>
          <span className="relative h-[40px] w-10 shrink-0 lg:w-auto lg:flex-1">
            <Cord d="M0 8C0 75 25 100 100 100" className="inset-0 h-full w-full" />
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" className="absolute -left-[10px] -top-[4px] overflow-visible"><path d="M3 12L10 2L17 12" fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><path d="M3 12L10 2L17 12" fill="none" stroke="#cfcabd" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <p className="translate-y-1/2 px-4 font-display text-base font-medium tracking-tight text-white md:text-lg">{returnLabel}</p>
          <span className="relative h-[40px] flex-1 max-lg:hidden" style={{ marginRight: `calc(${100 / steps.length}% - ${RING}px)` }}><Cord d="M0 100C75 100 100 75 100 0" className="inset-0 h-full w-full" /></span>
        </div>
      )}
      {branches && branches.length > 0 && (
        <ul className="mt-10 grid gap-x-10 border-b border-white/15 md:grid-cols-2">
          {branches.map((branch, i) => (
            <li key={`${i}-${branch.title}`} className="border-t border-white/15 py-4 text-base leading-relaxed text-white/75"><strong className="font-medium text-white">{branch.title}</strong> {branch.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ── Grid: not a diagram but a list, set as one ────────────────────────── */

function Grid({ items }: { items: DiagramItem[] }) {
  // Few things read as lines of a table, many as two columns
  if (items.length < 7) {
    return (
      <ul className="border-b border-white/15">
        {items.map((item, i) => (
          <li key={`${i}-${item.title}`} className="grid gap-x-10 gap-y-1.5 border-t border-white/15 py-4 md:grid-cols-[1fr_1.55fr]">
            <h3 className="font-display text-[1.25rem] font-medium leading-tight tracking-tight text-white md:text-[1.4rem]">{item.phase && <span className="mb-1 block font-sans text-sm font-normal tracking-normal text-white/60">{item.phase}</span>}{item.title}</h3>
            <p className="text-pretty text-base leading-relaxed text-white/75 md:self-center">{item.text}</p>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className={`grid gap-x-12 md:grid-cols-2 ${items.length % 3 ? '' : 'xl:grid-cols-3 xl:gap-x-9'}`}>
      {items.map((item, i) => (
        <li key={`${i}-${item.title}`} className="border-t border-white/15 pb-7 pt-5">
          <h3 className="font-display text-[1.35rem] font-medium leading-tight tracking-[-0.02em] text-white md:text-[1.5rem]">{item.title}</h3>
          <p className="mt-2 text-pretty text-base leading-relaxed text-white/75">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* ── Flow: from an input down to an outcome, with paths side by side ───── */

type Row = Extract<CaseStudyDiagram, { type: 'flow' }>['rows'][number];

function Box({ box, tilt, tool, mark, branch = false }: { box: FlowBox; tilt: number; tool?: string; mark?: string; branch?: boolean }) {
  const key = box.tone === 'accent';
  return (
    <div className="relative w-fit max-w-full max-md:!origin-[23px_0] md:mx-auto" style={{ rotate: `${tilt}deg`, transformOrigin: '50% 0' }}>
      <Ring className="-top-[12px] left-[11px] md:left-1/2 md:-translate-x-1/2" />
      <Label paper={key} className={`px-5 pb-3 pt-4 md:text-center ${branch ? '' : 'md:min-w-[250px]'}`}>
        <p className="text-balance font-display text-[1.1rem] font-medium leading-tight tracking-tight md:text-[1.2rem]">{box.title}</p>
        {box.sub && <p className={`mt-1 text-balance text-sm leading-snug ${key ? 'text-black/65' : 'text-white/70'}`}>{box.sub}</p>}
        {(key && mark) || tool ? <Slapped src={key && mark ? mark : toolSrc(tool!)} className={`absolute -right-6 -top-6 rotate-[9deg] ${key && mark ? 'w-[62px]' : 'w-[46px]'}`} /> : null}
      </Label>
    </div>
  );
}

/** Some words belong where the paths split, some where they meet again */
const joins = (label?: string) => Boolean(label && /^(Combined|Both|In parallel)/.test(label));

const Trunk = ({ label, first }: { label?: string; first?: boolean }) => (
  <div className={`relative ${label ? 'h-[52px]' : first ? 'h-[26px]' : 'h-[34px]'}`}>
    <Cord d="M50 0V100" className="left-[22px] top-0 h-full w-[2px] md:left-[calc(50%-1px)]" />
    {label && <p className="absolute left-[46px] top-1/2 -translate-y-1/2 text-[15px] text-white/75 md:left-[calc(50%+22px)]">{label}</p>}
  </div>
);

function Flow({ rows, mark }: { rows: Row[]; mark?: string }) {
  const tools = stickersFor(rows.flatMap((row) => ('fan' in row ? row.fan : [row])).map(({ title, sub }) => ({ title, text: sub })));
  let at = 0;
  return (
    <div className="mx-auto max-w-[860px] pr-5 pt-3 md:pr-0">
      {rows.map((row, i) => {
        const last = i === rows.length - 1, start = at, fan = 'fan' in row ? row.fan : null;
        at += fan ? fan.length : 1;
        if (!fan) {
          const box = row as FlowBox, next = rows[i + 1];
          return (
            <Fragment key={i}>
              <Box box={box} tilt={i % 2 ? -0.7 : 0.8} tool={tools[start]} mark={mark} />
              {!last && !('fan' in next) && <Trunk />}
            </Fragment>
          );
        }
        const label = (row as { label?: string }).label, after = joins(label);
        const middle = (n: number) => ((n + 0.5) / fan.length) * 100;
        return (
          <div key={i}>
            {i > 0 && <Trunk first label={after ? undefined : label} />}
            <div className="relative">
              {/* On a phone the paths branch off the cord that runs down beside them */}
              {!last && <Cord d="M50 0V100" className="left-[22px] top-0 h-full w-[2px] md:hidden" />}
              {i > 0 && fan.map((box, n) => <Fragment key={box.title}><Cord d={`M50 0C50 60 ${middle(n)} 35 ${middle(n)} 100`} className="inset-x-0 top-0 h-[44px] w-full max-md:hidden" /></Fragment>)}
              <div className={`${i > 0 ? 'md:pt-[44px]' : ''} ${last ? '' : 'md:pb-[44px]'}`}>
                <div className="flex flex-col gap-6 max-md:pt-2 md:flex-row md:gap-0">
                  {fan.map((box, n) => (
                    <div key={box.title} className="relative max-md:pl-[44px] md:flex md:flex-1 md:basis-0 md:flex-col md:px-2.5">
                      <Cord d="M0 0C0 70 40 100 100 100" className="-top-[10px] left-[23px] h-[10px] w-[44px] md:hidden" />
                      {last && n < fan.length - 1 && <Cord d="M50 0V100" className="-top-[10px] left-[22px] h-[calc(100%+24px)] w-[2px] md:hidden" />}
                      <Box box={box} branch tilt={[0.9, -0.7, 0.6][n]} tool={tools[start + n]} />
                      {/* A short box still reaches the point where the paths meet */}
                      {!last && <span className="relative min-h-0 flex-1 max-md:hidden"><Cord d="M50 0V100" className="left-[calc(50%-1px)] top-0 h-full w-[2px]" /></span>}
                    </div>
                  ))}
                </div>
              </div>
              {!last && fan.map((box, n) => <Fragment key={box.title}><Cord d={`M${middle(n)} 0C${middle(n)} 65 50 40 50 100`} className="inset-x-0 bottom-0 h-[44px] w-full max-md:hidden" /></Fragment>)}
            </div>
            {!last && !('fan' in rows[i + 1]) && <Trunk first label={after ? label : undefined} />}
            {!last && 'fan' in rows[i + 1] && after && <Trunk first label={label} />}
          </div>
        );
      })}
    </div>
  );
}

/* ── Layers: a sign of several boards, hung one under the other ────────── */

function Layers({ layers }: { layers: Extract<CaseStudyDiagram, { type: 'layers' }>['layers'] }) {
  const tools = stickersFor(layers.flatMap((layer) => layer.parts));
  let at = 0;
  return (
    <div className="relative pt-[92px]">
      {/* One hook holds the whole sign */}
      <Hook style={{ left: 'calc(50% - 24px)', top: '-58px', width: '48px' }} />
      <Cord d="M50 0L0 100M50 0L100 100" className="left-[40px] right-[40px] top-[22px] h-[70px] w-[calc(100%-80px)]" />
      <Hook front style={{ left: 'calc(50% - 24px)', top: '-58px', width: '48px' }} />
      {layers.map((layer, i) => {
        const start = at;
        at += layer.parts.length;
        return (
          <div key={layer.label}>
            {i > 0 && <div className="relative h-[38px]"><Cord d="M50 0V100" className="-top-3 left-[39px] h-[62px] w-[2px]" /><Cord d="M50 0V100" className="-top-3 right-[39px] h-[62px] w-[2px]" /></div>}
            <div className="relative">
              <Ring className="-top-[2px] left-[28px]" /><Ring className="-top-[2px] right-[28px]" />
              {i < layers.length - 1 && <><Ring className="-bottom-[2px] left-[28px]" /><Ring className="-bottom-[2px] right-[28px]" /></>}
              <Label className="grid gap-x-10 gap-y-5 px-6 py-9 md:px-9 lg:grid-cols-[150px_1fr]">
                <h3 className="text-balance font-display text-[1.4rem] font-medium leading-tight tracking-[-0.02em]">{layer.label}</h3>
                <ul className={`grid gap-x-9 gap-y-5 ${layer.parts.length > 2 ? 'sm:grid-cols-3' : layer.parts.length === 2 ? 'sm:grid-cols-2' : ''}`}>
                  {layer.parts.map((part, n) => {
                    const tool = tools[start + n];
                    return (
                      <li key={part.title} className="relative min-w-0">
                        <p className="flex items-center gap-2 font-display text-lg font-medium leading-tight tracking-tight">
                          {part.accent ? <span className="-my-1 rounded-lg bg-[#f4f4f3] px-2.5 py-1 text-[#0b0b0c]">{part.title}</span> : part.title}
                          {tool && <Slapped src={toolSrc(tool)} className="-my-3 w-[42px] rotate-6" />}
                        </p>
                        <p className="mt-2 text-[15px] leading-relaxed text-white/75">{part.text}</p>
                      </li>
                    );
                  })}
                </ul>
              </Label>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** `mark` is the project's logo sticker, for the outcome of a flow. */
export function Diagram({ diagram, mark }: { diagram: CaseStudyDiagram; mark?: string }): ReactNode {
  switch (diagram.type) {
    case 'timeline':
      return <Line steps={diagram.steps} />;
    case 'grid':
      return <Grid items={diagram.items} />;
    case 'flow':
      return <Flow rows={diagram.rows} mark={mark} />;
    case 'loop':
      return <Loop steps={diagram.steps} returnLabel={diagram.returnLabel} branches={diagram.branches} />;
    case 'layers':
      return <Layers layers={diagram.layers} />;
  }
}
