import type { ReactNode } from 'react';
import { Users } from 'lucide-react';
import PlayerChip from './PlayerChip';
import PlayersEntry from './PlayersEntry';
import { accentAt } from './accents';

export interface PartyPlayer {
  id: string;
  name: string;
}

export interface PlayersScreenProps {
  players: PartyPlayer[];
  inputValue: string;
  onInputChange: (value: string) => void;
  onAddPlayer: () => void;
  onRemovePlayer: (id: string) => void;
  onStart: () => void;
  minPlayers?: number;
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  settingsContent?: ReactNode;
}

export default function PlayersScreen({
  players,
  inputValue,
  onInputChange,
  onAddPlayer,
  onRemovePlayer,
  onStart,
  minPlayers = 2,
  title = 'Qui joue ce soir ?',
  subtitle = 'Ajoute au moins 2 joueurs pour lancer la partie.',
  onBack,
  settingsContent
}: PlayersScreenProps) {
  return (
    <section className="flex h-dvh flex-col overflow-hidden bg-abyss text-zinc-50">
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-6 overflow-y-auto px-4 pb-32 pt-[calc(env(safe-area-inset-top)+14px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {onBack && (
          <header className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Retour"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/80 text-xl text-zinc-200"
            >
              ←
            </button>
            <span className="min-w-0 flex-1 truncate font-display text-2xl leading-none tracking-wide text-zinc-50">{title}</span>
          </header>
        )}
        <header className="flex flex-col gap-2">
          {!onBack && (
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">Joueurs</p>
          )}
          {!onBack && (
            <h1 className="text-balance font-display text-5xl leading-none tracking-wide">{title}</h1>
          )}
          <p className="text-pretty text-[15px] leading-relaxed text-zinc-400">{subtitle}</p>
        </header>

        {settingsContent}

        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-900/80 px-4 py-3 backdrop-blur-md">
          <span className="flex items-center gap-2 text-sm text-zinc-400">
            <Users className="h-4 w-4 text-neon-violet" aria-hidden="true" />
            Joueurs inscrits
          </span>
          <span className="font-display text-2xl tracking-wide" aria-live="polite">
            {players.length}
          </span>
        </div>

        {players.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Liste des joueurs">
            {players.map((player, index) => (
              <li key={player.id} className="max-w-full">
                <PlayerChip
                  name={player.name}
                  accent={accentAt(index)}
                  onRemove={() => onRemovePlayer(player.id)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-2 rounded-3xl border border-dashed border-white/10 px-6 py-10 text-center">
            <p className="font-display text-2xl tracking-wide text-zinc-300">Personne pour l&apos;instant</p>
            <p className="text-sm leading-relaxed text-zinc-500">Tape un prénom en bas de l&apos;écran.</p>
          </div>
        )}
      </div>

      <PlayersEntry
        value={inputValue}
        onValueChange={onInputChange}
        playerCount={players.length}
        onAdd={onAddPlayer}
        onStart={onStart}
        minPlayers={minPlayers}
      />
    </section>
  );
}
