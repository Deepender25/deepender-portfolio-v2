import { AppWindow, Code2, Newspaper, Scissors, Subtitles, type LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

/* Named imports only, so the bundle carries these icons and not all of lucide */
const ICONS: Record<string, LucideIcon> = { AppWindow, Newspaper, Scissors, Subtitles };

interface ProjectCoverProps {
  title: string;
  category?: string;
  tech: string[];
  github: string;
  icon?: string;
  /** "card" for the project list, "large" for the case-study frame */
  size?: 'card' | 'large';
  className?: string;
}

/**
 * Self-contained cover for projects without a recorded demo. Drawn locally,
 * so it always renders, unlike GitHub's on-demand preview images.
 * Decorative: the title and links sit next to it in real markup.
 */
export function ProjectCover({ title, category, tech, github, icon, size = 'card', className }: ProjectCoverProps) {
  const Icon = (icon && ICONS[icon]) || Code2;
  const repo = github.replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '');
  const large = size === 'large';

  return (
    <div aria-hidden className={cn('absolute inset-0 overflow-hidden bg-[#070707] text-left select-none', className)}>
      {/* Faint grid, fading out from the top-right */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: large ? '48px 48px' : '32px 32px',
          maskImage: 'radial-gradient(ellipse at 85% 10%, black 0%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 85% 10%, black 0%, transparent 75%)',
        }}
      />
      {/* Soft light behind the icon */}
      <div className="absolute -right-[10%] -top-[30%] h-[90%] w-[60%] rounded-full bg-white/[0.07] blur-3xl" />

      {/* Oversized ghost icon */}
      <Icon
        strokeWidth={1}
        className={cn(
          'absolute text-white/[0.06]',
          large ? '-bottom-[12%] -right-[4%] h-[75%] w-auto' : '-bottom-[14%] -right-[6%] h-[80%] w-auto',
        )}
      />

      <div className={cn('relative flex h-full flex-col justify-between', large ? 'p-8 md:p-10' : 'p-5 sm:p-6')}>
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'flex shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-white/80',
              large ? 'h-12 w-12' : 'h-9 w-9',
            )}
          >
            <Icon size={large ? 22 : 17} strokeWidth={1.5} />
          </span>
          {category && (
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">{category}</span>
          )}
        </div>

        <div className="min-w-0">
          <span
            className={cn(
              'block break-words font-display font-medium uppercase leading-[0.95] tracking-[-0.03em] text-white/90',
              large ? 'text-[clamp(2rem,4vw,3.6rem)]' : 'text-[clamp(1.35rem,4.6vw,2rem)] md:text-[clamp(1.2rem,2.1vw,1.9rem)]',
            )}
          >
            {title}
          </span>
          <span className={cn('mt-3 flex flex-wrap gap-1.5', large ? 'max-w-[85%]' : 'max-w-[90%]')}>
            {tech.slice(0, large ? 6 : 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/55"
              >
                {tag}
              </span>
            ))}
          </span>
          <span className="mt-3 block truncate font-mono text-[10px] tracking-wider text-white/30">{repo}</span>
        </div>
      </div>
    </div>
  );
}

export default ProjectCover;
