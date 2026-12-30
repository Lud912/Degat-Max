import { Check, Flag, X } from 'lucide-react';
import clsx from 'clsx';
import PmuTargetGlyph from './PmuTargetGlyph';
import {
  PMU_COLORS,
  PMU_SIP_STAKES,
  PMU_SUITS,
  colorMeta,
  formatStake,
  isSameTarget,
  suitMeta,
  targetKey,
  targetLabel,
  type PmuBetTarget,
  type PmuPlacedBet,
  type PmuStake
} from './pmu';

export interface PmuBettingViewProps {
  /** Player currently betting. `null` once every bet is placed. */
  currentPlayerName: string | null;
  progress?: { current: number; total: number };
  target: PmuBetTarget | null;
  onTargetChange: (target: PmuBetTarget) => void;
  stake: PmuStake | null;
  onStakeChange: (stake: PmuStake) => void;
  onValidateBet: () => void;
  placedBets: readonly PmuPlacedBet[];
  canStartRace: boolean;
  onStartRace: () => void;
  onQuit?: () => void;
  onBackToPlayers?: () => void;
}

const ALL_TARGETS: PmuBetTarget[] = [
  ...PMU_SUITS.map((suit) => ({ kind: 'suit', suit }) as const),
  ...PMU_COLORS.map((color) => ({ kind: 'color', color }) as const)
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-amber focus-visible:ring-offset-2 focus-visible:ring-offset-abyss';

interface TargetButtonProps {
  target: PmuBetTarget;
  selected: boolean;
  onSelect: (target: PmuBetTarget) => void;
  hint?: string;
}

function TargetButton({ target, selected, onSelect, hint }: TargetButtonProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={targetLabel(target)}
      onClick={() => onSelect(target)}
      className={clsx(
        'relative flex min-h-[64px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl border px-1 transition-all',
        focusRing,
        selected
          ? 'border-neon-amber/70 bg-zinc-900 shadow-[0_0_24px_-4px_rgba(245,158,11,0.65)]'
          : 'border-white/10 bg-zinc-900/80'
      )}
    >
      <PmuTargetGlyph target={target} className="text-3xl" />
      <span className={clsx('text-xs font-semibold', selected ? 'text-neon-amber' : 'text-zinc-400')}>
        {hint ?? targetLabel(target)}
      </span>
      {selected && (
        <span
          aria-hidden="true"
          className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neon-amber text-abyss"
        >
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
      )}
    </button>
  );
}

interface StakeButtonProps {
  stake: PmuStake;
  selected: boolean;
  onSelect: (stake: PmuStake) => void;
}

function StakeButton({ stake, selected, onSelect }: StakeButtonProps) {
  const isCulSec = stake === 'cul-sec';
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={formatStake(stake)}
      onClick={() => onSelect(stake)}
      className={clsx(
        'flex min-h-[48px] min-w-0 items-center justify-center rounded-2xl border font-display leading-none tracking-wide transition-all',
        focusRing,
        isCulSec ? 'text-base' : 'text-2xl',
        selected
          ? isCulSec
            ? 'border-transparent bg-neon-pink text-abyss shadow-[0_0_24px_-4px_rgba(236,72,153,0.8)]'
            : 'border-transparent bg-neon-amber text-abyss shadow-[0_0_24px_-4px_rgba(245,158,11,0.8)]'
          : isCulSec
            ? 'border-neon-pink/40 bg-zinc-900/80 text-neon-pink'
            : 'border-white/10 bg-zinc-900/80 text-zinc-50'
      )}
    >
      {isCulSec ? 'Cul Sec' : stake}
    </button>
  );
}

interface BetsSummaryProps {
  placedBets: readonly PmuPlacedBet[];
}

function BetsSummary({ placedBets }: BetsSummaryProps) {
  return (
    <section aria-labelledby="pmu-bets-title" className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-zinc-900/80 p-4 backdrop-blur-md">
      <header className="flex items-center justify-between gap-2">
        <h2 id="pmu-bets-title" className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
          Paris validés
        </h2>
        <span className="text-xs font-semibold text-zinc-500">
          {placedBets.length} pari{placedBets.length > 1 ? 's' : ''}
        </span>
      </header>
      <ul className="flex flex-col gap-1.5">
        {ALL_TARGETS.map((target) => {
          const bets = placedBets.filter((bet) => isSameTarget(bet.target, target));
          return (
            <li
              key={targetKey(target)}
              className={clsx(
                'flex items-start gap-3 rounded-2xl px-3 py-2',
                bets.length > 0 ? 'bg-white/5' : 'bg-transparent'
              )}
            >
              <span className="flex w-14 shrink-0 items-center gap-1.5 pt-0.5">
                <PmuTargetGlyph target={target} className="text-lg" />
                <span className="sr-only">{targetLabel(target)}</span>
                {bets.length > 1 && (
                  <span className="rounded-full bg-neon-amber/15 px-1.5 text-[11px] font-bold text-neon-amber">
                    ×{bets.length}
                  </span>
                )}
              </span>
              {bets.length === 0 ? (
                <span className="text-sm italic leading-relaxed text-zinc-600">Aucun parieur</span>
              ) : (
                <span className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                  {bets.map((bet) => (
                    <span
                      key={bet.playerId}
                      className="flex min-w-0 max-w-full items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950 px-2.5 py-1 text-xs"
                    >
                      <span className="truncate font-semibold text-zinc-100">{bet.playerName}</span>
                      <span className={clsx('shrink-0 font-bold', bet.stake === 'cul-sec' ? 'text-neon-pink' : 'text-neon-amber')}>
                        {bet.stake === 'cul-sec' ? 'Cul Sec' : bet.stake}
                      </span>
                    </span>
                  ))}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function PmuBettingView({
  currentPlayerName,
  progress,
  target,
  onTargetChange,
  stake,
  onStakeChange,
  onValidateBet,
  placedBets,
  canStartRace,
  onStartRace,
  onQuit,
  onBackToPlayers
}: PmuBettingViewProps) {
  const isBetting = currentPlayerName !== null;
  const canValidate = target !== null && stake !== null;

  return (
    <section className="flex h-dvh flex-col overflow-hidden bg-abyss text-zinc-50">
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-[calc(env(safe-area-inset-top)+14px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <header className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-neon-amber/60 bg-neon-amber/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neon-amber">
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              Le PMU
            </span>
            {progress && isBetting && (
              <span className="text-xs font-semibold text-zinc-500">
                {progress.current}/{progress.total}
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

        {isBetting ? (
          <>
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">Au tour de</p>
              <h1 className="break-words font-display text-5xl leading-none tracking-wide">{currentPlayerName}</h1>
            </div>

            <div role="radiogroup" aria-label="Choix du pari" className="flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Un signe</p>
                <div className="flex gap-2">
                  {PMU_SUITS.map((suit) => {
                    const option = { kind: 'suit', suit } as const;
                    return (
                      <TargetButton
                        key={suit}
                        target={option}
                        selected={isSameTarget(target, option)}
                        onSelect={onTargetChange}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-white/10" />
                <span className="font-display text-base tracking-widest text-zinc-500">OU</span>
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Une couleur</p>
                <div className="flex gap-2">
                  {PMU_COLORS.map((color) => {
                    const option = { kind: 'color', color } as const;
                    const [first, second] = colorMeta[color].suits;
                    return (
                      <TargetButton
                        key={color}
                        target={option}
                        selected={isSameTarget(target, option)}
                        onSelect={onTargetChange}
                        hint={`${colorMeta[color].label} · ${suitMeta[first].label}/${suitMeta[second].label}`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p id="pmu-stake-label" className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Mise
              </p>
              <div role="radiogroup" aria-labelledby="pmu-stake-label" className="grid grid-cols-5 gap-2">
                {[...PMU_SIP_STAKES, 'cul-sec' as const].map((option) => (
                  <StakeButton key={option} stake={option} selected={stake === option} onSelect={onStakeChange} />
                ))}
              </div>
            </div>
          </>
        ) : placedBets.length === 0 ? (
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neon-pink">Aucun parieur</p>
            <h1 className="font-display text-4xl leading-none tracking-wide">Ajoute des joueurs avant de parier</h1>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neon-amber">Mises closes</p>
            <h1 className="font-display text-5xl leading-none tracking-wide">Tout le monde a parié</h1>
          </div>
        )}

        <BetsSummary placedBets={placedBets} />
      </div>

      <div className="sticky bottom-0 z-30 mt-6 border-t border-white/10 bg-abyss/90 backdrop-blur-xl">
        <div className="mx-auto w-full max-w-[430px] px-4 py-3">
          {isBetting ? (
            <button
              type="button"
              onClick={onValidateBet}
              disabled={!canValidate}
              className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-neon-amber font-display text-2xl tracking-wider text-abyss shadow-[0_0_28px_-6px_rgba(245,158,11,0.8)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-amber focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-[0.98] disabled:opacity-40 disabled:shadow-none"
            >
              <Check className="h-5 w-5" aria-hidden="true" />
              Valider la mise
            </button>
          ) : placedBets.length === 0 && onBackToPlayers ? (
            <button
              type="button"
              onClick={onBackToPlayers}
              className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-neon-pink font-display text-2xl tracking-wider text-abyss"
            >
              Ajouter un joueur
            </button>
          ) : (
            <button
              type="button"
              onClick={onStartRace}
              disabled={!canStartRace}
              className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-neon-amber font-display text-2xl tracking-wider text-abyss shadow-[0_0_28px_-6px_rgba(245,158,11,0.8)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-amber focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-[0.98] disabled:opacity-40 disabled:shadow-none"
            >
              <Flag className="h-5 w-5" aria-hidden="true" />
              Lancer la course
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
