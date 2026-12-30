import { X } from 'lucide-react';
import clsx from 'clsx';
import { accentStyles, type NeonAccent } from './accents';

export interface PlayerChipProps {
  name: string;
  accent?: NeonAccent;
  onRemove?: () => void;
}

export default function PlayerChip({ name, accent = 'violet', onRemove }: PlayerChipProps) {
  const style = accentStyles[accent];

  return (
    <div
      className={clsx(
        'flex h-11 max-w-full items-center gap-2 rounded-2xl border bg-zinc-900/80 pl-3 backdrop-blur-md',
        style.border,
        onRemove ? 'pr-1' : 'pr-3'
      )}
    >
      <span aria-hidden="true" className={clsx('h-2 w-2 shrink-0 rounded-full', style.dot)} />
      <span className="truncate text-[15px] font-semibold text-zinc-50">{name}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Retirer ${name}`}
          className={clsx(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2',
            style.ring
          )}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
