'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { games } from '@/data/games';
import type { GameId, Player } from '@/lib/types';
import { PlayersScreen, type PartyPlayer } from '@/components/party';
import { getQuestionsForGame } from '@/lib/questionUtils';

const defaultPlayers: Player[] = [];

const avatarOptions = ['😎', '😍', '🤪', '😈', '🥳', '👽', '🧠', '🦋'];

interface Props {
  gameId: GameId;
}

export default function GameSetup({ gameId }: Props) {
  const router = useRouter();
  const [players, setPlayers] = useState<Player[]>(defaultPlayers);
  type IntensityMode = 'soft' | 'medium' | 'hard' | 'tout';
  const [selectedIntensity, setSelectedIntensity] = useState<IntensityMode>('soft');
  const [allowHot, setAllowHot] = useState(false);
  const [allowAlcohol, setAllowAlcohol] = useState(false);
  const [allowCouple, setAllowCouple] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [enableSexyForges, setEnableSexyForges] = useState(true);
  const [enableHardSexForges, setEnableHardSexForges] = useState(false);
  const [coupleSecurityMode, setCoupleSecurityMode] = useState(false);
  const [enableCommandement, setEnableCommandement] = useState(false);
  const [commandementPenalty, setCommandementPenalty] = useState(3);
  const [minSips, setMinSips] = useState(1);
  const [maxSips, setMaxSips] = useState(5);

  useEffect(() => {
    const saved = window.localStorage.getItem(`degat-max-config-${gameId}`);
    if (saved) {
      const parsed = JSON.parse(saved);
      const storedPlayers = Array.isArray(parsed.players)
        ? parsed.players.filter((player: Player) => typeof player.name === 'string' && player.name.trim().length > 0)
        : [];
      setPlayers(storedPlayers);
      setSelectedIntensity(parsed.selectedIntensity ?? (parsed.selectedLevel === 3 ? 'hard' : parsed.selectedLevel === 2 ? 'medium' : 'soft'));
      setAllowHot(parsed.allowHot ?? false);
      setAllowAlcohol(parsed.allowAlcohol ?? false);
      setAllowCouple(parsed.allowCouple ?? true);
      setCategoryFilter(parsed.categoryFilter ?? []);
      setEnableSexyForges(parsed.enableSexyForges ?? true);
      setEnableHardSexForges(parsed.enableHardSexForges ?? false);
      setCoupleSecurityMode(parsed.coupleSecurityMode ?? false);
      setEnableCommandement(parsed.enableCommandement ?? false);
      setCommandementPenalty(parsed.commandementPenalty ?? 3);
      setMinSips(parsed.minSips ?? 1);
      setMaxSips(parsed.maxSips ?? 5);
    }
  }, [gameId]);

  const game = games[gameId];

  const selectedPlayerCount = players.length;

  const canStart = selectedPlayerCount >= 2;

  const saveConfig = () => {
    const config = {
      players,
      selectedIntensity,
      selectedLevel: selectedIntensity === 'soft' ? 1 : selectedIntensity === 'medium' ? 2 : selectedIntensity === 'hard' ? 3 : 0,
      allowHot,
      allowAlcohol,
      allowCouple,
      categoryFilter,
      enableSexyForges,
      enableHardSexForges,
      coupleSecurityMode,
      enableCommandement,
      commandementPenalty,
      minSips,
      maxSips
    };
    window.localStorage.setItem(`degat-max-config-${gameId}`, JSON.stringify(config));
  };

  const handleStart = () => {
    const intensityLevels: number[] = selectedIntensity === 'tout'
      ? [1, 2, 3]
      : selectedIntensity === 'soft'
        ? [1]
        : selectedIntensity === 'medium'
          ? [2]
          : [3];
    const filteredCards = getQuestionsForGame(gameId, {
      allowHot,
      allowAlcohol,
      allowCouple,
      levels: intensityLevels,
      selectedTags: categoryFilter
    });

    if (filteredCards.length === 0) {
      const fallbackConfig = {
        players,
        selectedIntensity: 'soft',
        selectedLevel: 1,
        allowHot: true,
        allowAlcohol: true,
        allowCouple: true,
        categoryFilter: [],
        enableSexyForges,
        enableHardSexForges,
        coupleSecurityMode,
        enableCommandement,
        commandementPenalty,
        minSips,
        maxSips
      };
      window.localStorage.setItem(`degat-max-config-${gameId}`, JSON.stringify(fallbackConfig));
    } else {
      saveConfig();
    }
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
  const availableLevels: number[] = selectedIntensity === 'tout'
    ? [1, 2, 3]
    : selectedIntensity === 'soft'
      ? [1]
      : selectedIntensity === 'medium'
        ? [2]
        : [3];
  const availableCards = getQuestionsForGame(gameId, {
    allowHot,
    allowAlcohol,
    allowCouple,
    levels: availableLevels,
    selectedTags: categoryFilter
  }).length;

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
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {([
                ['soft', 'Soft'],
                ['medium', 'Medium'],
                ['hard', 'Hard'],
                ['tout', 'Tout']
              ] as const).map(([intensity, label]) => (
                <button
                  key={intensity}
                  type="button"
                  onClick={() => setSelectedIntensity(intensity)}
                  className={`min-h-[44px] rounded-xl border text-sm font-semibold ${selectedIntensity === intensity ? 'border-neon-violet/60 bg-neon-violet/20 text-neon-violet' : 'border-white/10 text-zinc-400'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">Cartes disponibles</span>
            <span className="font-display text-2xl text-neon-cyan">{availableCards}</span>
            {availableCards === 0 && <span className="ml-2 text-[11px] text-neon-pink">Repli contrôlé au lancement</span>}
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
          <div className="grid grid-cols-2 gap-2">
            {([
              ['Gages sexy', enableSexyForges, setEnableSexyForges],
              ['Gages hard sex', enableHardSexForges, setEnableHardSexForges],
              ['Sécurité couple', coupleSecurityMode, setCoupleSecurityMode],
              ['Commandement', enableCommandement, setEnableCommandement]
            ] as const).map(([label, value, setter]) => (
              <button
                key={label}
                type="button"
                role="switch"
                aria-checked={value}
                onClick={() => setter(!value)}
                className={`min-h-[44px] rounded-xl border px-2 text-xs font-semibold ${value ? 'border-neon-pink/60 bg-neon-pink/15 text-neon-pink' : 'border-white/10 text-zinc-500'}`}
              >
                {label} {value ? 'ON' : 'OFF'}
              </button>
            ))}
          </div>
          {enableCommandement && (
            <label className="flex items-center justify-between gap-3 rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-300">
              Pénalité
              <input type="range" min={1} max={10} value={commandementPenalty} onChange={(event) => setCommandementPenalty(Number(event.target.value))} className="w-28 accent-neon-pink" />
              <span className="w-8 text-right font-bold text-neon-pink">{commandementPenalty}</span>
            </label>
          )}
          {allowAlcohol && (
            <div className="grid grid-cols-2 gap-2">
              <label className="flex flex-col gap-1 rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-400">
                Min gorgées
                <input type="range" min={0} max={10} value={minSips} onChange={(event) => setMinSips(Math.min(Number(event.target.value), maxSips))} className="accent-neon-cyan" />
                <span className="font-display text-lg text-zinc-100">{minSips}</span>
              </label>
              <label className="flex flex-col gap-1 rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-400">
                Max gorgées
                <input type="range" min={0} max={10} value={maxSips} onChange={(event) => setMaxSips(Math.max(Number(event.target.value), minSips))} className="accent-neon-cyan" />
                <span className="font-display text-lg text-zinc-100">{maxSips}</span>
              </label>
            </div>
          )}
        </div>
      }
    />
  );
}
