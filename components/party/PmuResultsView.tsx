import { Beer, LogOut, Minus, RotateCcw, Send, Trophy } from 'lucide-react';
import clsx from 'clsx';
import type { LucideIcon } from 'lucide-react';
import PmuTargetGlyph from './PmuTargetGlyph';
import {
  colorTextClass,
  colorTokenClass,
  formatQuantity,
  formatStake,
  suitMeta,
  targetLabel,
  type PmuBetTarget,
  type PmuQuantity,
  type PmuStake,
  type PmuSuit
} from './pmu';

export type PmuOutcomeKind = 'give' | 'drink';

export interface PmuOutcomeLine {
  kind: PmuOutcomeKind;
  quantity: PmuQuantity;
  /** Explication du gain ou de la pénalité appliquée. */
  reason: string;
}

export interface PmuPlayerResult {
  playerId: string;
  playerName: string;
  target: PmuBetTarget;
  stake: PmuStake;
  /** Empty when the player neither gives nor drinks. */
  outcomes: readonly PmuOutcomeLine[];
}

export interface PmuResultsViewProps {
  hardcore: boolean;
  /** Horses in arrival order. With hardcore OFF, only the first one is highlighted. */
  ranking: readonly PmuSuit[];
  results: readonly PmuPlayerResult[];
  onReplay: () => void;
  onQuit: () => void;
}


const outcomeStyles: Record<PmuOutcomeKind | 'none', { icon: LucideIcon; className: string; verb: string }> = {
  give: { icon: Send, className: 'bg-neon-cyan/15 text-neon-cyan', verb: 'Distribue' },
  drink: { icon: Beer, className: 'bg-neon-pink/15 text-neon-pink', verb: 'Boit' },
  none: { icon: Minus, className: 'bg-white/5 text-zinc-400', verb: 'Rien' }
};

function rankLabel(index: number, rankingSize: number) {
  if (index === rankingSize - 1) return 'Dernier';
  if (index === rankingSize - 2) return 'Avant-dernier';
  return `${index + 1}e`;
}

function WinnerHero({ suit }: { suit: PmuSuit }) {
  const meta = suitMeta[suit];
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-neon-amber/60 bg-zinc-900 p-4 shadow-[0_0_32px_-8px_rgba(245,158,11,0.8)]">
      <span
        aria-hidden="true"
        className={clsx('flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-4xl', colorTokenClass[meta.color])}
      >
        {meta.symbol}
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-neon-amber">
          <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
          1er arrivé
        </span>
        <span className="font-display text-4xl leading-none tracking-wide">{meta.label}</span>
      </span>
    </div>
  );
}

function RankingView({ ranking, hardcore }: { ranking: readonly PmuSuit[]; hardcore: boolean }) {
  return (
    <ol aria-label="Classement final" className="flex flex-col gap-2">
      {ranking.map((suit, index) => {
        const meta = suitMeta[suit];
        const isFirst = index === 0;
        return (
          <li
            key={suit}
            className={clsx(
              'flex items-center gap-3 rounded-2xl border px-3 py-2',
              isFirst
                ? 'border-neon-amber/60 bg-zinc-900 shadow-[0_0_24px_-6px_rgba(245,158,11,0.75)]'
                : 'border-white/10 bg-zinc-900/80'
            )}
          >
            <span className={clsx('w-10 shrink-0 font-display text-2xl leading-none', isFirst ? 'text-neon-amber' : 'text-zinc-400')}>
              {rankLabel(index, ranking.length)}
            </span>
            <span className={clsx('text-2xl leading-none', colorTextClass[meta.color])} aria-hidden="true">
              {meta.symbol}
            </span>
            <span className="min-w-0 flex-1 truncate font-semibold">{meta.label}</span>
            <span className="shrink-0 text-xs font-semibold text-zinc-500">
              {!hardcore
                ? 'Rien'
                : index === ranking.length - 1
                  ? 'Boit 2×'
                  : index === ranking.length - 2
                    ? 'Boit 1×'
                    : 'Rien'}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function PlayerResultCard({ result }: { result: PmuPlayerResult }) {
  const lines = result.outcomes.length > 0 ? result.outcomes : null;
  return (
    <li className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-zinc-900/80 p-3">
      <div className="flex items-center gap-2">
        <span className="min-w-0 flex-1 truncate font-display text-2xl leading-none tracking-wide">{result.playerName}</span>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-xs text-zinc-400">
          <PmuTargetGlyph target={result.target} className="text-sm" />
          <span className="sr-only">{targetLabel(result.target)}</span>
          <span className={clsx('font-bold', result.stake === 'cul-sec' ? 'text-neon-pink' : 'text-zinc-200')}>
            {formatStake(result.stake)}
          </span>
        </span>
      </div>
      <ul className="flex flex-col gap-1.5">
        {lines ? (
          lines.map((line, index) => {
            const style = outcomeStyles[line.kind];
            const Icon = style.icon;
            return (
              <li key={index} className="flex items-center gap-3">
                <span className={clsx('flex h-8 w-8 shrink-0 items-center justify-center rounded-xl', style.className)}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-semibold leading-snug">
                    {style.verb}{' '}
                    <span className={line.kind === 'give' ? 'text-neon-cyan' : 'text-neon-pink'}>
                      {formatQuantity(line.quantity)}
                    </span>
                  </span>
                  <span className="text-xs leading-relaxed text-zinc-500">{line.reason}</span>
                </span>
              </li>
            );
          })
        ) : (
          <li className="flex items-center gap-3">
            <span className={clsx('flex h-8 w-8 shrink-0 items-center justify-center rounded-xl', outcomeStyles.none.className)}>
              <Minus className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-sm text-zinc-400">S’en sort sans rien</span>
          </li>
        )}
      </ul>
    </li>
  );
}

export default function PmuResultsView({ hardcore, ranking, results, onReplay, onQuit }: PmuResultsViewProps) {
  const winner = ranking[0];

  return (
    <section className="flex h-dvh flex-col overflow-hidden bg-abyss text-zinc-50">
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-[calc(env(safe-area-inset-top)+14px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <header className="flex flex-col gap-2">
          <span className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-neon-amber/60 bg-neon-amber/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neon-amber">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              Résultats
            </span>
            <span
              className={clsx(
                'rounded-full border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider',
                hardcore ? 'border-neon-pink/50 text-neon-pink' : 'border-neon-cyan/50 text-neon-cyan'
              )}
            >
              {hardcore ? 'Hardcore' : 'Normal'}
            </span>
          </span>
          <h1 className="font-display text-5xl leading-none tracking-wide">Arrivée</h1>
        </header>

        {hardcore ? <RankingView ranking={ranking} hardcore={hardcore} /> : winner && <WinnerHero suit={winner} />}

        <section aria-labelledby="pmu-results-title" className="flex flex-col gap-3">
          <h2 id="pmu-results-title" className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
            Qui distribue, qui boit
          </h2>
          <ul className="flex flex-col gap-2">
            {results.map((result) => (
              <PlayerResultCard key={result.playerId} result={result} />
            ))}
          </ul>
        </section>

        <div className="mt-auto flex flex-col gap-2">
          <button
            type="button"
            onClick={onReplay}
            className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-neon-amber font-display text-2xl tracking-wider text-abyss shadow-[0_0_28px_-6px_rgba(245,158,11,0.8)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-amber focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-[0.98]"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
            Rejouer
          </button>
          <button
            type="button"
            onClick={onQuit}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-zinc-900/80 text-sm font-semibold text-zinc-300 transition-colors hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Quitter le PMU
          </button>
        </div>
      </div>
    </section>
  );
}
