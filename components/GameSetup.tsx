'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { games } from '@/data/games';
import type { GameId, Player } from '@/lib/types';
import { PlayersScreen, type PartyPlayer } from '@/components/party';

const defaultPlayers: Player[] = [];

const avatarOptions = ['😎', '😍', '🤪', '😈', '🥳', '👽', '🧠', '🦋'];

interface Props {
  gameId: GameId;
}

export default function GameSetup({ gameId }: Props) {
  const router = useRouter();
  const [players, setPlayers] = useState<Player[]>(defaultPlayers);
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(1);
  const [allowHot, setAllowHot] = useState(false);
  const [allowAlcohol, setAllowAlcohol] = useState(false);
  const [allowCouple, setAllowCouple] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);

  useEffect(() => {
    const saved = window.localStorage.getItem(`degat-max-config-${gameId}`);
    if (saved) {
      const parsed = JSON.parse(saved);
      const storedPlayers = Array.isArray(parsed.players)
        ? parsed.players.filter((player: Player) => typeof player.name === 'string' && player.name.trim().length > 0)
        : [];
      setPlayers(storedPlayers);
      setSelectedLevel(parsed.selectedLevel ?? 1);
      setAllowHot(parsed.allowHot ?? false);
      setAllowAlcohol(parsed.allowAlcohol ?? false);
      setAllowCouple(parsed.allowCouple ?? true);
      setCategoryFilter(parsed.categoryFilter ?? []);
    }
  }, [gameId]);

  const game = games[gameId];

  const selectedPlayerCount = players.length;

  const canStart = selectedPlayerCount >= 2;

  const saveConfig = () => {
    const config = {
      players,
      selectedLevel,
      allowHot,
      allowAlcohol,
      allowCouple,
      categoryFilter
    };
    window.localStorage.setItem(`degat-max-config-${gameId}`, JSON.stringify(config));
  };

  const handleStart = () => {
    saveConfig();
    router.push(`/jeu/${gameId}/partie`);
  };

  const [draftPlayerName, setDraftPlayerName] = useState('');

  const addPlayer = () => {
    const name = draftPlayerName.trim();
    if (!name) return;
    const nextId = `p${players.length + 1}-${crypto.randomUUID()}`;
    setPlayers([...players, { id: nextId, name, avatar: avatarOptions[players.length % avatarOptions.length] }]);
    setDraftPlayerName('');
  };

  const updatePlayer = (id: string, field: keyof Player, value: string) => {
    setPlayers(players.map((player) => (player.id === id ? { ...player, [field]: value } : player)));
  };

  const removePlayer = (id: string) => {
    setPlayers(players.filter((player) => player.id !== id));
  };

  const partyPlayers: PartyPlayer[] = players.map(({ id, name }) => ({ id, name }));

  return (
    <PlayersScreen
      players={partyPlayers}
      inputValue={draftPlayerName}
      onInputChange={setDraftPlayerName}
      onAddPlayer={addPlayer}
      onRemovePlayer={removePlayer}
      onStart={handleStart}
      minPlayers={2}
      title={game.title}
      subtitle={game.description}
      onBack={() => router.push('/')}
      settingsContent={
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/80 p-3">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Intensité</p>
            <div className="grid grid-cols-3 gap-2">
              {([1, 2, 3] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  className={`min-h-[44px] rounded-xl border text-sm font-semibold ${selectedLevel === level ? 'border-neon-violet/60 bg-neon-violet/20 text-neon-violet' : 'border-white/10 text-zinc-400'}`}
                >
                  Niveau {level}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {([
              ['Hot', allowHot, setAllowHot],
              ['Alcool', allowAlcohol, setAllowAlcohol],
              ['Couple', allowCouple, setAllowCouple]
            ] as const).map(([label, value, setter]) => (
              <button
                key={label}
                type="button"
                role="switch"
                aria-checked={value}
                onClick={() => setter(!value)}
                className={`min-h-[44px] rounded-xl border px-2 text-xs font-semibold ${value ? 'border-neon-cyan/60 bg-neon-cyan/15 text-neon-cyan' : 'border-white/10 text-zinc-500'}`}
              >
                {label} {value ? 'ON' : 'OFF'}
              </button>
            ))}
          </div>
        </div>
      }
    />
  );
}
