import { Check, Gavel, X } from 'lucide-react';
import clsx from 'clsx';
import { accentStyles, type NeonAccent } from './accents';

export interface SentenceChoice {
  id: string;
  label: string;
  description?: string;
}

export interface SentenceJudgeViewProps {
  judgeName: string;
  prompt: string;
  choices: readonly [SentenceChoice, SentenceChoice];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onValidate: () => void;
  onQuit?: () => void;
  badgeLabel?: string;
  validateLabel?: string;
}

const CHOICE_ACCENTS: readonly [NeonAccent, NeonAccent] = ['pink', 'cyan'];

interface ChoiceButtonProps {
  choice: SentenceChoice;
  accent: NeonAccent;
  selected: boolean;
  dimmed: boolean;
  onSelect: (id: string) => void;
}

function ChoiceButton({ choice, accent, selected, dimmed, onSelect }: ChoiceButtonProps) {
  const styles = accentStyles[accent];

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(choice.id)}
      className={clsx(
        'flex min-h-[88px] w-full items-center gap-4 rounded-3xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-abyss',
        styles.ring,
        selected
          ? clsx('bg-zinc-900', styles.border, styles.glow)
          : 'border-white/10 bg-zinc-900/80',
        dimmed && 'opacity-50'
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={clsx(
            'break-words font-display text-3xl leading-none tracking-wide',
            selected ? styles.text : 'text-zinc-50'
          )}
        >
          {choice.label}
        </span>
        {choice.description && (
          <span className="text-sm leading-relaxed text-zinc-400">{choice.description}</span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={clsx(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
          selected ? clsx(styles.dot, 'border-transparent text-abyss') : 'border-zinc-600'
        )}
      >
        {selected && <Check className="h-4 w-4" strokeWidth={3} />}
      </span>
    </button>
  );
}

export default function SentenceJudgeView({
  judgeName,
  prompt,
  choices,
  selectedId,
  onSelect,
  onValidate,
  onQuit,
  badgeLabel = 'Sentence',
  validateLabel = 'Rendre la sentence'
}: SentenceJudgeViewProps) {
  return (
    <section className="flex h-dvh flex-col overflow-hidden bg-abyss text-zinc-50">
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-[calc(env(safe-area-inset-top)+14px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <header className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 rounded-full border border-neon-pink/60 bg-neon-pink/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neon-pink">
            <Gavel className="h-3.5 w-3.5" aria-hidden="true" />
            {badgeLabel}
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

        <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-zinc-900/80 p-4 backdrop-blur-md">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-neon-pink/15 text-neon-pink shadow-[0_0_24px_-4px_rgba(236,72,153,0.65)]">
            <Gavel className="h-7 w-7" aria-hidden="true" />
          </span>
          <div className="flex min-w-0 flex-col">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">Le juge</p>
            <p className="truncate font-display text-3xl leading-none tracking-wide">{judgeName}</p>
          </div>
        </div>

        <h1 id="sentence-prompt" className="text-pretty break-words text-2xl font-semibold leading-snug">
          {prompt}
        </h1>

        <div role="radiogroup" aria-labelledby="sentence-prompt" className="flex flex-col items-stretch gap-2">
          <ChoiceButton
            choice={choices[0]}
            accent={CHOICE_ACCENTS[0]}
            selected={selectedId === choices[0].id}
            dimmed={selectedId !== null && selectedId !== choices[0].id}
            onSelect={onSelect}
          />
          <span
            aria-hidden="true"
            className="self-center rounded-full border border-white/10 bg-zinc-900 px-3 py-1 font-display text-lg tracking-widest text-zinc-400"
          >
            VS
          </span>
          <ChoiceButton
            choice={choices[1]}
            accent={CHOICE_ACCENTS[1]}
            selected={selectedId === choices[1].id}
            dimmed={selectedId !== null && selectedId !== choices[1].id}
            onSelect={onSelect}
          />
        </div>

        <button
          type="button"
          onClick={onValidate}
          disabled={selectedId === null}
          className="mt-auto flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-neon-pink font-display text-2xl tracking-wider text-abyss shadow-[0_0_28px_-6px_rgba(236,72,153,0.8)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-pink focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-[0.98] disabled:opacity-40 disabled:shadow-none"
        >
          <Gavel className="h-5 w-5" aria-hidden="true" />
          {validateLabel}
        </button>
      </div>
    </section>
  );
}
