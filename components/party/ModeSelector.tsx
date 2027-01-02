import { Check, Flag, Gavel, Heart, Shuffle, Sparkles, type LucideIcon } from 'lucide-react';
import clsx from 'clsx';
import { accentStyles, type NeonAccent } from './accents';

export type PartyModeId = 'classique' | 'mix' | 'sentence' | 'pmu' | 'couple';

export interface PartyMode {
  id: PartyModeId;
  title: string;
  description: string;
  badge: string;
  icon: LucideIcon;
  accent: NeonAccent;
}

export const PARTY_MODES: PartyMode[] = [
  {
    id: 'classique',
    title: 'Classique',
    description: 'Questions et défis tour par tour, idéal pour chauffer la salle.',
    badge: 'Découverte',
    icon: Sparkles,
    accent: 'violet'
  },
  {
    id: 'mix',
    title: 'Mix',
    description: 'Plusieurs modes de jeu mélangés au hasard, sans PMU ni mode couple.',
    badge: 'Multi-jeux',
    icon: Shuffle,
    accent: 'cyan'
  },
  {
    id: 'sentence',
    title: 'Sentence',
    description: 'Le groupe vote, le perdant encaisse une sentence.',
    badge: 'Chrono',
    icon: Gavel,
    accent: 'pink'
  },
  {
    id: 'pmu',
    title: 'Le PMU',
    description: 'Mise sur ton cheval et regarde la course. Les perdants boivent.',
    badge: 'Paris · Sans alcool',
    icon: Flag,
    accent: 'amber'
  },
  {
    id: 'couple',
    title: 'Couple',
    description: 'Questions et défis consensuels pensés pour deux adultes.',
    badge: 'Couple · Hot',
    icon: Heart,
    accent: 'pink'
  }
];

export interface ModeCardProps {
  mode: PartyMode;
  selected: boolean;
  onSelect: () => void;
  onExplain?: () => void;
}

export function ModeCard({ mode, selected, onSelect, onExplain }: ModeCardProps) {
  const style = accentStyles[mode.accent];
  const Icon = mode.icon;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={clsx(
        'flex min-h-[48px] w-full items-start gap-4 rounded-3xl border p-4 text-left backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-[0.98]',
        style.ring,
        selected ? clsx('bg-zinc-900', style.border, style.glow) : 'border-white/10 bg-zinc-900/80'
      )}
    >
      <span
        className={clsx('flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl', style.softBg, style.text)}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-display text-2xl leading-none tracking-wide text-zinc-50">{mode.title}</span>
          <span
            className={clsx(
              'rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider',
              style.softBg,
              style.text
            )}
          >
            {mode.badge}
          </span>
        </span>
        <span className="text-pretty text-sm leading-relaxed text-zinc-400">{mode.description}</span>
        {onExplain && (
          <span
            role="button"
            tabIndex={0}
            onClick={(event) => { event.stopPropagation(); onExplain(); }}
            onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); onExplain(); } }}
            className="mt-1 min-h-[32px] self-start rounded-lg border border-white/10 px-2 py-1 text-xs font-semibold text-zinc-300"
          >
            Explication
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={clsx(
          'mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors',
          selected ? clsx(style.solid, 'border-transparent') : 'border-white/20'
        )}
      >
        {selected && <Check className="h-4 w-4" strokeWidth={3} />}
      </span>
    </button>
  );
}

export interface ModeSelectorProps {
  modes?: PartyMode[];
  selectedId: PartyModeId | null;
  onSelect: (id: PartyModeId) => void;
  onExplain?: (id: PartyModeId) => void;
  label?: string;
}

export default function ModeSelector({
  modes = PARTY_MODES,
  selectedId,
  onSelect,
  onExplain,
  label = 'Choisis ton mode'
}: ModeSelectorProps) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-col gap-3">
      {modes.map((mode) => (
        <ModeCard key={mode.id} mode={mode} selected={selectedId === mode.id} onSelect={() => onSelect(mode.id)} onExplain={onExplain ? () => onExplain(mode.id) : undefined} />
      ))}
    </div>
  );
}
