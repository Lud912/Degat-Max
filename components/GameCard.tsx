import Link from 'next/link';
import clsx from 'clsx';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import { accentStyles, type NeonAccent } from '@/components/party/accents';

interface GameCardProps {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: NeonAccent;
  className?: string;
}

const hoverStyles: Record<NeonAccent, { card: string; arrow: string; pillBorder: string }> = {
  violet: {
    card: 'hover:border-neon-violet/50 hover:shadow-[0_0_32px_-8px_rgba(168,85,247,0.55)] focus-visible:ring-neon-violet',
    arrow: 'group-hover:text-neon-violet group-focus-visible:text-neon-violet',
    pillBorder: 'border-neon-violet/25'
  },
  pink: {
    card: 'hover:border-neon-pink/50 hover:shadow-[0_0_32px_-8px_rgba(236,72,153,0.55)] focus-visible:ring-neon-pink',
    arrow: 'group-hover:text-neon-pink group-focus-visible:text-neon-pink',
    pillBorder: 'border-neon-pink/25'
  },
  cyan: {
    card: 'hover:border-neon-cyan/50 hover:shadow-[0_0_32px_-8px_rgba(6,182,212,0.55)] focus-visible:ring-neon-cyan',
    arrow: 'group-hover:text-neon-cyan group-focus-visible:text-neon-cyan',
    pillBorder: 'border-neon-cyan/25'
  },
  amber: {
    card: 'hover:border-neon-amber/50 hover:shadow-[0_0_32px_-8px_rgba(245,158,11,0.55)] focus-visible:ring-neon-amber',
    arrow: 'group-hover:text-neon-amber group-focus-visible:text-neon-amber',
    pillBorder: 'border-neon-amber/25'
  }
};

export default function GameCard({ id, title, subtitle, icon: Icon, accent, className }: GameCardProps) {
  const style = accentStyles[accent];
  const hover = hoverStyles[accent];

  return (
    <Link
      href={`/jeu/${id}`}
      className={clsx(
        'group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition duration-200 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 sm:p-5',
        hover.card,
        className
      )}
    >
      <span
        className={clsx(
          'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border',
          style.softBg,
          style.text,
          hover.pillBorder
        )}
        aria-hidden="true"
      >
        <Icon className="h-6 w-6" strokeWidth={2} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-display text-2xl leading-tight tracking-wide text-zinc-50 text-balance">{title}</span>
        <span className="text-sm leading-relaxed text-zinc-400 text-pretty">{subtitle}</span>
      </span>
      <ArrowRight
        className={clsx(
          'h-5 w-5 shrink-0 text-zinc-600 transition duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1',
          hover.arrow
        )}
        aria-hidden="true"
      />
    </Link>
  );
}
