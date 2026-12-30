import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import clsx from 'clsx';
import { accentStyles, type NeonAccent } from './accents';

export interface GameCardViewProps {
  badgeLabel: string;
  accent?: NeonAccent;
  cardLabel?: string;
  text: ReactNode;
  footnote?: ReactNode;
  progress?: { current: number; total: number };
  onQuit: () => void;
  onPrevious?: () => void;
  onNext: () => void;
  canGoPrevious?: boolean;
  previousLabel?: string;
  nextLabel?: string;
  quitLabel?: string;
}

export default function GameCardView({
  badgeLabel,
  accent = 'violet',
  cardLabel,
  text,
  footnote,
  progress,
  onQuit,
  onPrevious,
  onNext,
  canGoPrevious = true,
  previousLabel = 'Précédent',
  nextLabel = 'Suivant',
  quitLabel = 'Quitter'
}: GameCardViewProps) {
  const styles = accentStyles[accent];
  const previousDisabled = !onPrevious || !canGoPrevious;

  return (
    <section className="flex h-dvh flex-col overflow-hidden bg-abyss text-zinc-50">
      <div className="mx-auto flex h-dvh w-full max-w-[430px] flex-col">
        <header className="flex shrink-0 items-center justify-between gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={clsx(
                'truncate rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider',
                styles.border,
                styles.softBg,
                styles.text
              )}
            >
              {badgeLabel}
            </span>
            {progress && (
              <span className="shrink-0 text-xs font-medium tabular-nums text-zinc-500">
                {progress.current}/{progress.total}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onQuit}
            className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-2xl border border-white/10 bg-zinc-900/80 px-3 text-sm font-semibold text-zinc-400 transition-colors hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            {quitLabel}
          </button>
        </header>

        <main className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <article
            aria-live="polite"
            className={clsx(
              'flex min-h-[240px] flex-col gap-4 rounded-2xl border bg-zinc-900/80 p-5',
              styles.border
            )}
          >
            {cardLabel && (
              <p className={clsx('text-xs font-semibold uppercase tracking-[0.3em]', styles.text)}>{cardLabel}</p>
            )}
            <p className="flex-1 text-pretty break-words text-2xl font-semibold leading-snug text-zinc-50">{text}</p>
            {footnote && <p className="text-sm leading-relaxed text-zinc-400">{footnote}</p>}
          </article>
        </main>

        <nav
          aria-label="Navigation des cartes"
          className="flex shrink-0 gap-3 border-t border-white/10 bg-abyss px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"
        >
          <button
            type="button"
            onClick={onPrevious}
            disabled={previousDisabled}
            className="flex min-h-[56px] flex-1 items-center justify-center gap-1 rounded-2xl border border-white/10 bg-zinc-900/80 text-base font-semibold text-zinc-300 transition-colors hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            {previousLabel}
          </button>
          <button
            type="button"
            onClick={onNext}
            className={clsx(
              'flex min-h-[56px] flex-[1.6] items-center justify-center gap-1 rounded-2xl font-display text-2xl tracking-wider transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-[0.98]',
              styles.solid,
              styles.ring,
              styles.glow
            )}
          >
            {nextLabel}
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </section>
  );
}
