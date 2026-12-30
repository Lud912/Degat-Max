import type { FormEvent, KeyboardEvent } from 'react';
import { Plus } from 'lucide-react';
import clsx from 'clsx';

export type PlayersEntryAction = 'add' | 'start' | 'disabled';

export function getPlayersEntryAction(
  inputValue: string,
  playerCount: number,
  minPlayers = 2
): PlayersEntryAction {
  if (inputValue.trim().length > 0) return 'add';
  return playerCount >= minPlayers ? 'start' : 'disabled';
}

export interface PlayersEntryProps {
  value: string;
  onValueChange: (value: string) => void;
  playerCount: number;
  onAdd: () => void;
  onStart: () => void;
  minPlayers?: number;
  maxLength?: number;
  placeholder?: string;
}

export default function PlayersEntry({
  value,
  onValueChange,
  playerCount,
  onAdd,
  onStart,
  minPlayers = 2,
  maxLength = 20,
  placeholder = 'Prénom du joueur'
}: PlayersEntryProps) {
  const action = getPlayersEntryAction(value, playerCount, minPlayers);
  const missing = Math.max(minPlayers - playerCount, 0);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (action === 'add') onAdd();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) {
      event.preventDefault();
    }
  };

  const buttonLabel =
    action === 'add'
      ? 'Ajouter le joueur'
      : action === 'start'
        ? 'Lancer la partie'
        : `Ajoute encore ${missing} joueur${missing > 1 ? 's' : ''} pour lancer`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-abyss/90 backdrop-blur-xl">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-[430px] items-center gap-2 px-4 pb-[max(env(safe-area-inset-bottom),1rem)] pt-3"
      >
        <label htmlFor="player-name" className="sr-only">
          Prénom du joueur
        </label>
        <input
          id="player-name"
          type="text"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          maxLength={maxLength}
          autoComplete="off"
          autoCapitalize="words"
          enterKeyHint="done"
          className="h-14 min-w-0 flex-1 rounded-2xl border border-white/10 bg-zinc-900/80 px-4 text-base text-zinc-50 placeholder:text-zinc-500 focus:border-neon-violet/70 focus:outline-none focus:ring-2 focus:ring-neon-violet/40"
        />
        <button
          type={action === 'add' ? 'submit' : 'button'}
          onClick={action === 'start' ? onStart : undefined}
          disabled={action === 'disabled'}
          aria-label={buttonLabel}
          title={buttonLabel}
          className={clsx(
            'flex h-14 w-16 shrink-0 items-center justify-center rounded-2xl font-display text-2xl tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-abyss active:scale-95',
            action === 'add' &&
              'bg-neon-violet text-abyss shadow-[0_0_24px_-4px_rgba(168,85,247,0.8)] focus-visible:ring-neon-violet',
            action === 'start' &&
              'bg-neon-pink text-abyss shadow-[0_0_28px_-4px_rgba(236,72,153,0.9)] focus-visible:ring-neon-pink',
            action === 'disabled' && 'cursor-not-allowed border border-white/10 bg-zinc-900/80 text-zinc-600'
          )}
        >
          {action === 'add' ? <Plus className="h-6 w-6" strokeWidth={3} aria-hidden="true" /> : 'GO'}
        </button>
      </form>
    </div>
  );
}
