import { Flag, Layers, X } from 'lucide-react';
import clsx from 'clsx';
import { colorTextClass, colorTokenClass, suitMeta, type PmuSuit } from './pmu';

export interface PmuHorse {
  suit: PmuSuit;
  /** Current square, from 0 (start) to `finishLine`. */
  position: number;
  /** Arrival rank (1-based) once the horse has finished. */
  arrivalRank?: number;
}

export interface PmuTrap {
  /** Level the trap guards, from 1 to 5. */
  level: number;
  /** Suit printed on the card, shown once revealed. That horse goes back one square. */
  revealedSuit: PmuSuit | null;
}

export interface PmuDrawnCard {
  suit: PmuSuit;
  /** Card rank shown in the corner, e.g. "7", "R". */
  rank?: string;
}

export interface PmuTrackViewProps {
  horses: readonly PmuHorse[];
  traps: readonly PmuTrap[];
  deckCount: number;
  lastCard: PmuDrawnCard | null;
  onDraw: () => void;
  drawDisabled?: boolean;
  drawLabel?: string;
  hardcore?: boolean;
  /** Last square of the track. Defaults to 6. */
  finishLine?: number;
  onQuit?: () => void;
}

const gridCols = 'grid grid-cols-[2.25rem_repeat(7,minmax(0,1fr))] gap-1';

function rankLabel(rank: number) {
  return rank === 1 ? '1er' : `${rank}e`;
}

interface TrapCardProps {
  trap: PmuTrap | undefined;
}

function TrapCard({ trap }: TrapCardProps) {
  if (!trap) return <span aria-hidden="true" />;

  if (!trap.revealedSuit) {
    return (
      <span
        role="img"
        aria-label={`Palier ${trap.level} : carte face cachée`}
        className="flex aspect-[3/4] items-center justify-center rounded-lg border border-neon-violet/40 bg-[repeating-linear-gradient(135deg,rgba(168,85,247,0.25)_0_3px,transparent_3px_7px)] bg-zinc-900"
      >
        <span className="font-display text-xs text-neon-violet/80">{trap.level}</span>
      </span>
    );
  }

  const meta = suitMeta[trap.revealedSuit];
  return (
    <span
      role="img"
      aria-label={`Palier ${trap.level} révélé : ${meta.label} recule d’une case`}
      className="flex aspect-[3/4] flex-col items-center justify-center rounded-lg border border-neon-pink bg-zinc-950 shadow-[0_0_16px_-2px_rgba(236,72,153,0.85)]"
    >
      <span className={clsx('text-base leading-none', colorTextClass[meta.color])}>{meta.symbol}</span>
      <span className="font-display text-xs leading-none text-neon-pink">-1</span>
    </span>
  );
}

export default function PmuTrackView({
  horses,
  traps,
  deckCount,
  lastCard,
  onDraw,
  drawDisabled = false,
  drawLabel = 'Tirer',
  hardcore = false,
  finishLine = 6,
  onQuit
}: PmuTrackViewProps) {
  const squares = Array.from({ length: finishLine + 1 }, (_, index) => index);
  const lastMeta = lastCard ? suitMeta[lastCard.suit] : null;

  return (
    <section className="flex h-dvh flex-col overflow-hidden bg-abyss text-zinc-50">
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-3 overflow-y-auto px-4 pb-4 pt-[calc(env(safe-area-inset-top)+14px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <header className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-neon-amber/60 bg-neon-amber/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neon-amber">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              Course
            </span>
            {hardcore && (
              <span className="rounded-full border border-neon-pink/50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-neon-pink">
                Hardcore
              </span>
            )}
          </span>
          {onQuit && (
            <button
              type="button"
              onClick={onQuit}
              className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-2xl border border-white/10 bg-zinc-900/80 px-3 text-sm font-semibold text-zinc-400 transition-colors hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Quitter
            </button>
          )}
        </header>

        <div className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-zinc-900/80 p-3 backdrop-blur-md">
          <div className={clsx(gridCols, 'items-end')} aria-hidden="true">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Pièges</span>
            {squares.map((square) => (
              <TrapCard key={square} trap={traps.find((trap) => trap.level === square)} />
            ))}
          </div>

          <ol aria-label="Pistes" className="flex flex-col gap-1">
            {horses.map((horse) => {
              const meta = suitMeta[horse.suit];
              return (
                <li
                  key={horse.suit}
                  aria-label={`${meta.label} : case ${horse.position}${horse.arrivalRank ? `, arrivé ${rankLabel(horse.arrivalRank)}` : ''}`}
                  className={gridCols}
                >
                  <span className={clsx('flex items-center justify-center text-2xl', colorTextClass[meta.color])} aria-hidden="true">
                    {meta.symbol}
                  </span>
                  {squares.map((square) => {
                    const isHere = horse.position === square;
                    const isFinish = square === finishLine;
                    return (
                      <span
                        key={square}
                        aria-hidden="true"
                        className={clsx(
                          'relative flex aspect-square items-center justify-center rounded-lg border',
                          isFinish
                            ? 'border-neon-amber/40 bg-neon-amber/10'
                            : square === 0
                              ? 'border-white/10 bg-zinc-950'
                              : 'border-white/5 bg-white/[0.03]'
                        )}
                      >
                        {isHere && (
                          <span
                            className={clsx(
                              'flex h-full w-full items-center justify-center rounded-lg text-lg font-bold leading-none',
                              colorTokenClass[meta.color],
                              horse.arrivalRank === 1 && 'shadow-[0_0_18px_-2px_rgba(245,158,11,0.9)] ring-2 ring-neon-amber'
                            )}
                          >
                            {meta.symbol}
                          </span>
                        )}
                        {isHere && horse.arrivalRank && (
                          <span className="absolute -top-1.5 right-0 rounded-full bg-neon-amber px-1 text-[9px] font-bold leading-tight text-abyss">
                            {rankLabel(horse.arrivalRank)}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </li>
              );
            })}
          </ol>

          <div className={gridCols} aria-hidden="true">
            <span />
            {squares.map((square) => (
              <span key={square} className="text-center font-display text-xs text-zinc-600">
                {square === finishLine ? <Flag className="mx-auto h-3 w-3 text-neon-amber" /> : square}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-stretch gap-3">
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 rounded-3xl border border-white/10 bg-zinc-900/80 p-4">
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Paquet
            </span>
            <span className="font-display text-4xl leading-none tracking-wide">
              {deckCount}
              <span className="ml-1 font-sans text-sm font-medium text-zinc-500">carte{deckCount > 1 ? 's' : ''}</span>
            </span>
          </div>

          <div
            aria-live="polite"
            className="flex min-w-0 flex-1 items-center gap-3 rounded-3xl border border-white/10 bg-zinc-900/80 p-3"
          >
            {lastMeta && lastCard ? (
              <>
                <span
                  className="relative flex h-16 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-100 shadow-[0_0_20px_-4px_rgba(255,255,255,0.4)]"
                  aria-hidden="true"
                >
                  {lastCard.rank && (
                    <span className={clsx('absolute left-1 top-0.5 text-xs font-bold', lastMeta.color === 'red' ? 'text-neon-pink' : 'text-abyss')}>
                      {lastCard.rank}
                    </span>
                  )}
                  <span className={clsx('text-3xl leading-none', lastMeta.color === 'red' ? 'text-neon-pink' : 'text-abyss')}>
                    {lastMeta.symbol}
                  </span>
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Tirée</span>
                  <span className="truncate text-sm font-semibold">{lastMeta.label}</span>
                </span>
              </>
            ) : (
              <span className="text-sm leading-relaxed text-zinc-500">Aucune carte tirée</span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onDraw}
          disabled={drawDisabled}
          className="mt-auto flex min-h-[64px] w-full items-center justify-center gap-2 rounded-2xl bg-neon-amber font-display text-3xl tracking-wider text-abyss shadow-[0_0_32px_-6px_rgba(245,158,11,0.85)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-amber focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-[0.98] disabled:opacity-40 disabled:shadow-none"
        >
          <Layers className="h-6 w-6" aria-hidden="true" />
          {drawLabel}
        </button>
      </div>
    </section>
  );
}
