import { Fragment, type ReactNode } from 'react';
import { ChevronDown, ChevronRight, Sparkles, type LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { CaseStudyDiagram, DiagramItem, FlowBox, IconName } from '../../data/case-studies';
import { ICONS } from './icons';

/*
 * Data-driven diagrams for the case studies, drawn with plain markup so they
 * stay sharp, readable on phones, themeable and searchable. The accent colour
 * comes from the article's --accent variable.
 */

const card = 'rounded-2xl border border-white/[0.08] bg-white/[0.025]';
const mono = 'font-mono text-[10px] uppercase tracking-[0.25em] text-white/40';

const iconFor = (name?: IconName): LucideIcon => (name && ICONS[name]) || Sparkles;

function IconChip({ name, accent = false }: { name?: IconName; accent?: boolean }) {
  const Icon = iconFor(name);
  return (
    <span
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border',
        accent ? 'border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)]' : 'border-white/[0.1] bg-white/[0.04] text-white/75',
      )}
    >
      <Icon size={16} strokeWidth={1.6} />
    </span>
  );
}

/* ── Timeline: ordered stages, alternating sides on wide screens ───────── */

function Timeline({ steps }: { steps: DiagramItem[] }) {
  return (
    <ol className="relative">
      <span aria-hidden className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-white/5 via-white/20 to-white/5 md:left-1/2" />
      {steps.map((step, i) => {
        const left = i % 2 === 0;
        return (
          <li
            key={`${i}-${step.title}`}
            className="relative grid grid-cols-[40px_minmax(0,1fr)] items-start gap-x-4 pb-5 last:pb-0 md:grid-cols-[minmax(0,1fr)_72px_minmax(0,1fr)] md:gap-x-0 md:pb-0 md:[&:not(:first-child)]:-mt-6"
          >
            <span
              aria-hidden
              className="relative z-10 col-start-1 row-start-1 flex h-10 w-10 items-center justify-center justify-self-center rounded-full border border-[var(--accent)]/40 bg-[#0a0a0a] font-mono text-xs text-[var(--accent)] md:col-start-2"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className={cn('col-start-2 row-start-1', left ? 'md:col-start-1 md:pr-6' : 'md:col-start-3 md:pl-6')}>
              <div className={cn(card, 'p-5 md:p-6')}>
                <div className="flex items-center gap-3">
                  <IconChip name={step.icon} accent={step.accent} />
                  {step.phase && <span className={mono}>{step.phase}</span>}
                </div>
                <h3 className="mt-4 font-display text-lg font-medium tracking-tight text-white md:text-xl">
                  <span className="sr-only">Stage {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{step.text}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ── Grid: capability or feature cards ─────────────────────────────────── */

const GRID_COLUMNS = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
} as const;

function Grid({ items, columns }: { items: DiagramItem[]; columns?: 2 | 3 | 4 }) {
  const cols = columns ?? (items.length % 4 === 0 && items.length > 4 ? 4 : items.length === 4 || items.length === 2 ? 2 : 3);
  const compact = cols === 4;
  return (
    <ul className={cn('grid gap-3', GRID_COLUMNS[cols])}>
      {items.map((item, i) => (
        <li key={`${i}-${item.title}`} className={cn(card, compact ? 'p-5' : 'flex flex-col gap-4 p-5 md:p-6')}>
          <IconChip name={item.icon} accent={item.accent} />
          <div className={compact ? 'mt-4' : undefined}>
            {item.phase && <p className={cn(mono, 'mb-2')}>{item.phase}</p>}
            <h3 className={cn('font-display font-medium leading-snug tracking-tight text-white', compact ? 'text-base' : 'text-base md:text-lg')}>{item.title}</h3>
            <p className={cn('text-sm leading-relaxed text-white/55', compact ? 'mt-1.5' : 'mt-2')}>{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ── Flow: a vertical flow chart with optional parallel branches ───────── */

function Box({ box, compact = false, className }: { box: FlowBox; compact?: boolean; className?: string }) {
  const accent = box.tone === 'accent';
  return (
    <div
      className={cn(
        'w-full rounded-2xl border py-3 text-center',
        compact ? 'border-white/[0.08] bg-white/[0.02] px-2.5 sm:px-4' : 'px-4',
        !compact && (accent ? 'border-[var(--accent)]/45 bg-[var(--accent)]/[0.08]' : 'border-white/[0.12] bg-white/[0.035]'),
        className,
      )}
    >
      <p className={cn('text-sm font-medium leading-snug', accent ? 'text-[var(--accent)]' : 'text-white')}>{box.title}</p>
      {box.sub && <p className="mt-1 text-xs leading-snug text-white/50">{box.sub}</p>}
    </div>
  );
}

/** Vertical connector with an arrowhead */
function Down({ label }: { label?: string }) {
  return (
    <div aria-hidden className="flex flex-col items-center py-1">
      <span className="h-5 w-px bg-white/25" />
      {label && <span className="my-1 font-mono text-[9px] uppercase tracking-[0.25em] text-white/35">{label}</span>}
      <ChevronDown size={14} className="-mt-1.5 text-white/40" />
    </div>
  );
}

function Fan({ boxes, label, last }: { boxes: FlowBox[]; label?: string; last: boolean }) {
  const inset = `${50 / boxes.length}%`;
  return (
    <div className="w-full">
      <div className="relative grid gap-2 sm:gap-3" style={{ gridTemplateColumns: `repeat(${boxes.length}, minmax(0, 1fr))` }}>
        <span aria-hidden className="absolute top-0 h-px bg-white/25" style={{ left: inset, right: inset }} />
        {!last && <span aria-hidden className="absolute bottom-0 h-px bg-white/25" style={{ left: inset, right: inset }} />}
        {boxes.map((box, i) => (
          <div key={`${i}-${box.title}`} className="flex flex-col items-center">
            <span aria-hidden className="h-4 w-px bg-white/25" />
            <Box box={box} compact className="h-full" />
            {!last && <span aria-hidden className="h-4 w-px bg-white/25" />}
          </div>
        ))}
      </div>
      {!last && <Down label={label} />}
    </div>
  );
}

function Flow({ rows }: { rows: Extract<CaseStudyDiagram, { type: 'flow' }>['rows'] }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center">
      {rows.map((row, i) => {
        const last = i === rows.length - 1;
        const nextIsFan = !last && 'fan' in rows[i + 1];
        if ('fan' in row) {
          return (
            <Fragment key={i}>
              <Fan boxes={row.fan} label={row.label} last={last} />
            </Fragment>
          );
        }
        return (
          <div key={i} className="flex w-full flex-col items-center">
            <Box box={row} className={row.tone === 'accent' ? 'max-w-md' : 'max-w-sm'} />
            {/* Into a fan: a plain stem; the fan draws its own split line */}
            {!last && (nextIsFan ? <span aria-hidden className="h-5 w-px bg-white/25" /> : <Down />)}
          </div>
        );
      })}
    </div>
  );
}

/* ── Loop: a repeating cycle with optional side branches ───────────────── */

function Loop({ steps, returnLabel, branches }: { steps: DiagramItem[]; returnLabel?: string; branches?: DiagramItem[] }) {
  const cols = steps.length >= 5 ? 'md:grid-cols-5' : steps.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3';
  const inset = `${50 / steps.length}%`;
  return (
    <div>
      <ol className={cn('grid gap-3 md:gap-5', cols)}>
        {steps.map((step, i) => (
          <li key={`${i}-${step.title}`} className="relative">
            <div className={cn(card, 'h-full p-5')}>
              <div className="flex items-center justify-between">
                <IconChip name={step.icon} accent={step.accent} />
                <span className="font-mono text-[10px] text-white/30">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-medium tracking-tight text-white">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{step.text}</p>
            </div>
            {i < steps.length - 1 && (
              <>
                <ChevronRight aria-hidden size={16} className="absolute -right-[15px] top-1/2 hidden -translate-y-1/2 text-white/35 md:block" />
                <ChevronDown aria-hidden size={16} className="mx-auto -mb-1 mt-1 text-white/35 md:hidden" />
              </>
            )}
          </li>
        ))}
      </ol>

      {returnLabel && (
        <>
          <div aria-hidden className="relative hidden h-9 rounded-b-2xl border-x border-b border-dashed border-white/20 md:block" style={{ marginLeft: inset, marginRight: inset }}>
            <span className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#030303] px-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              {returnLabel}
            </span>
          </div>
          <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 md:hidden">{returnLabel}</p>
        </>
      )}

      {branches && branches.length > 0 && (
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {branches.map((branch, i) => {
            const Icon = iconFor(branch.icon);
            return (
              <div key={`${i}-${branch.title}`} className="flex items-start gap-3 rounded-2xl border border-dashed border-white/15 px-5 py-4">
                <Icon size={16} className="mt-0.5 shrink-0 text-white/50" />
                <p className="text-sm leading-relaxed text-white/60">
                  <span className="text-white">{branch.title}</span> {branch.text}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── Layers: architecture from the people who use it to its foundations ─ */

function Layers({ layers }: { layers: Extract<CaseStudyDiagram, { type: 'layers' }>['layers'] }) {
  return (
    <div>
      {layers.map((layer, i) => (
        <div key={layer.label}>
          {i > 0 && (
            <div aria-hidden className="flex justify-center">
              <span className="h-7 w-px bg-gradient-to-b from-white/30 to-white/10" />
            </div>
          )}
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.015] p-3 sm:p-4">
            <p className={cn(mono, 'px-2 pb-3 pt-1')}>{layer.label}</p>
            <div className={cn('grid gap-2 sm:gap-3', layer.parts.length === 2 ? 'sm:grid-cols-2' : layer.parts.length >= 3 ? 'sm:grid-cols-3' : '')}>
              {layer.parts.map((part, i) => (
                <div
                  key={`${i}-${part.title}`}
                  className={cn(
                    'flex items-start gap-3 rounded-2xl border p-4',
                    part.accent ? 'border-[var(--accent)]/35 bg-[var(--accent)]/[0.06]' : 'border-white/[0.08] bg-white/[0.03]',
                  )}
                >
                  <IconChip name={part.icon} accent={part.accent} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white">{part.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/50">{part.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Diagram({ diagram }: { diagram: CaseStudyDiagram }): ReactNode {
  switch (diagram.type) {
    case 'timeline':
      return <Timeline steps={diagram.steps} />;
    case 'grid':
      return <Grid items={diagram.items} columns={diagram.columns} />;
    case 'flow':
      return <Flow rows={diagram.rows} />;
    case 'loop':
      return <Loop steps={diagram.steps} returnLabel={diagram.returnLabel} branches={diagram.branches} />;
    case 'layers':
      return <Layers layers={diagram.layers} />;
  }
}
