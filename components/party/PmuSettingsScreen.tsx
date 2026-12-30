import { ArrowLeft, Beer, Flame, Minus, Send } from 'lucide-react';
import clsx from 'clsx';
import type { LucideIcon } from 'lucide-react';

type Outcome = 'give' | 'neutral' | 'drink';

interface PmuRule {
  rank: string;
  label: string;
  outcome: Outcome;
}

const WINNER_RULE: PmuRule = { rank: 'Gagnant', label: 'Distribue 2× sa mise', outcome: 'give' };
const PMU_HARDCORE_RULES: PmuRule[] = [
  { rank: 'Dernier', label: 'Boit 2× la mise', outcome: 'drink' },
  { rank: 'Avant-dernier', label: 'Boit 1× la mise', outcome: 'drink' }
];

const outcomeStyles: Record<Outcome, { icon: LucideIcon; className: string }> = {
  give: { icon: Send, className: 'bg-neon-cyan/15 text-neon-cyan' },
  neutral: { icon: Minus, className: 'bg-white/5 text-zinc-400' },
  drink: { icon: Beer, className: 'bg-neon-pink/15 text-neon-pink' }
};

export interface HardcoreSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function HardcoreSwitch({ checked, onCheckedChange }: HardcoreSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby="hardcore-label"
      aria-describedby="hardcore-desc"
      onClick={() => onCheckedChange(!checked)}
      className={clsx(
        'flex min-h-[72px] w-full items-center gap-4 rounded-3xl border p-4 text-left backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-amber focus-visible:ring-offset-2 focus-visible:ring-offset-abyss',
        checked
          ? 'border-neon-amber/60 bg-zinc-900 shadow-[0_0_28px_-6px_rgba(245,158,11,0.7)]'
          : 'border-white/10 bg-zinc-900/80'
      )}
    >
      <span
        className={clsx(
          'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors',
          checked ? 'bg-neon-amber/15 text-neon-amber' : 'bg-white/5 text-zinc-500'
        )}
      >
        <Flame className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span id="hardcore-label" className="font-display text-2xl leading-none tracking-wide text-zinc-50">
          Hardcore
        </span>
        <span id="hardcore-desc" className="text-sm leading-relaxed text-zinc-400">
          {checked ? 'Malus dernier & avant-dernier actif' : 'Standard : aucune pénalité aux derniers'}
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-2">
        <span
          aria-hidden="true"
          className={clsx('w-8 text-right text-xs font-bold tracking-wider', checked ? 'text-neon-amber' : 'text-zinc-500')}
        >
          {checked ? 'ON' : 'OFF'}
        </span>
        <span
          aria-hidden="true"
          className={clsx(
            'relative h-8 w-14 rounded-full transition-colors',
            checked ? 'bg-neon-amber' : 'bg-zinc-700'
          )}
        >
          <span
            className={clsx(
              'absolute left-1 top-1 h-6 w-6 rounded-full bg-zinc-50 shadow transition-transform',
              checked && 'translate-x-6'
            )}
          />
        </span>
      </span>
    </button>
  );
}

function RuleRow({ rule }: { rule: PmuRule }) {
  const { icon: Icon, className } = outcomeStyles[rule.outcome];
  return (
    <li className="grid min-h-[52px] grid-cols-[minmax(0,1fr)_auto_36px] items-center gap-2 rounded-2xl border border-white/5 bg-white/[0.03] px-3 py-2">
      <span className="min-w-0 break-words font-display text-xl leading-tight tracking-wide text-zinc-50">{rule.rank}</span>
      <span className="min-w-0 max-w-[150px] break-words text-right text-[14px] font-medium leading-tight text-zinc-200">{rule.label}</span>
      <span className={clsx('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', className)}>
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
    </li>
  );
}

export interface PmuRulesRecapProps {
  hardcore: boolean;
}

export function PmuRulesRecap({ hardcore }: PmuRulesRecapProps) {
  const rules = hardcore ? [WINNER_RULE, ...PMU_HARDCORE_RULES] : [WINNER_RULE];

  return (
    <section
      aria-live="polite"
      aria-labelledby="pmu-recap-title"
      className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-zinc-900/80 p-4 backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="pmu-recap-title" className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
          Rappel des règles
        </h2>
        <span
          className={clsx(
            'rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider',
            hardcore ? 'bg-neon-amber/15 text-neon-amber' : 'bg-neon-cyan/15 text-neon-cyan'
          )}
        >
          {hardcore ? 'Hardcore' : 'Normal'}
        </span>
      </div>
      <p className="text-pretty text-[15px] leading-relaxed text-zinc-300">
        {hardcore ? (
          <>
            Le gagnant distribue 2× sa mise. En plus, le <strong className="text-zinc-50">dernier boit 2×</strong> sa mise et l’<strong className="text-zinc-50">avant-dernier boit 1×</strong>.
          </>
        ) : (
          <>
            <strong className="text-zinc-50">Pas de malus</strong> pour les derniers chevaux : le gagnant distribue seulement 2× sa mise.
          </>
        )}
      </p>
      <ol className="flex flex-col gap-2">
        {rules.map((rule) => (
          <RuleRow key={rule.rank} rule={rule} />
        ))}
      </ol>
    </section>
  );
}

export interface PmuSettingsScreenProps {
  hardcore: boolean;
  onHardcoreChange: (hardcore: boolean) => void;
  onBack?: () => void;
  onConfirm?: () => void;
  confirmLabel?: string;
}

export default function PmuSettingsScreen({
  hardcore,
  onHardcoreChange,
  onBack,
  onConfirm,
  confirmLabel = 'Lancer la course'
}: PmuSettingsScreenProps) {
  return (
    <section className="flex h-dvh flex-col overflow-hidden bg-abyss text-zinc-50">
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-[calc(env(safe-area-inset-top)+14px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Retour"
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-zinc-900/80 text-zinc-300 transition-colors hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-amber"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <header className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-amber">Le PMU</p>
          <h1 className="text-balance font-display text-5xl leading-none tracking-wide">Réglages de la course</h1>
        </header>

        <HardcoreSwitch checked={hardcore} onCheckedChange={onHardcoreChange} />
        <PmuRulesRecap hardcore={hardcore} />

        {onConfirm && (
          <button
            type="button"
            onClick={onConfirm}
            className="mt-auto flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-neon-amber font-display text-2xl tracking-wider text-abyss shadow-[0_0_28px_-6px_rgba(245,158,11,0.8)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-amber focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-[0.98]"
          >
            {confirmLabel}
          </button>
        )}
      </div>
    </section>
  );
}
