'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { games } from '@/data/games';
import type { GameId, Player } from '@/lib/types';

const defaultPlayers: Player[] = [
  { id: 'p1', name: 'Alex', avatar: '😎' },
  { id: 'p2', name: 'Lina', avatar: '💃' }
];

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
      setPlayers(parsed.players ?? defaultPlayers);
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

  const addPlayer = () => {
    const nextId = `p${players.length + 1}`;
    setPlayers([...players, { id: nextId, name: `Player ${players.length + 1}`, avatar: avatarOptions[players.length % avatarOptions.length] }]);
  };

  const updatePlayer = (id: string, field: keyof Player, value: string) => {
    setPlayers(players.map((player) => (player.id === id ? { ...player, [field]: value } : player)));
  };

  const removePlayer = (id: string) => {
    setPlayers(players.filter((player) => player.id !== id));
  };

  const toggles = [
    { label: 'Mode Hot', value: allowHot, setter: setAllowHot },
    { label: 'Mode Alcool', value: allowAlcohol, setter: setAllowAlcohol },
    { label: 'Mode Couple', value: allowCouple, setter: setAllowCouple }
  ];

  const levelButtons = [1, 2, 3] as const;

  return (
    <div className="glass-card rounded-[2rem] border border-white/10 p-8 shadow-2xl shadow-black/20">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.28em] text-sun">Configuration</p>
        <h1 className="mt-3 text-4xl font-display text-white">{game.title}</h1>
        <p className="mt-3 text-slate-300">{game.description}</p>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
            <h2 className="mb-3 text-xl font-semibold text-white">Joueurs</h2>
            <p className="mb-4 text-sm text-slate-300">Ajoute des prénoms et des avatars pour ton groupe.</p>
            <div className="space-y-3">
              {players.map((player) => (
                <div key={player.id} className="flex flex-wrap items-center gap-3 rounded-3xl border border-white/10 bg-white/5 p-3">
                  <span className="text-3xl">{player.avatar}</span>
                  <input
                    type="text"
                    value={player.name}
                    onChange={(event) => updatePlayer(player.id, 'name', event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none focus:border-flame"
                  />
                  <button
                    type="button"
                    onClick={() => removePlayer(player.id)}
                    className="rounded-2xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-200 transition hover:bg-red-500/20"
                  >
                    Suppr
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addPlayer}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-sun px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-white/90"
            >
              Ajouter un joueur
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
            <h2 className="mb-3 text-xl font-semibold text-white">Niveau d’intensité</h2>
            <div className="flex gap-3">
              {levelButtons.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${selectedLevel === level ? 'bg-flame text-black' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                >
                  Niveau {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
            <h2 className="mb-3 text-xl font-semibold text-white">Modes</h2>
            <div className="space-y-3">
              {toggles.map(({ label, value, setter }) => (
                <label key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                  <span>{label}</span>
                  <input type="checkbox" checked={value} onChange={(event) => setter(event.target.checked)} className="h-5 w-5 rounded border-white/20 bg-slate-950 accent-flame" />
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
            <h2 className="mb-3 text-xl font-semibold text-white">Filtre</h2>
            <p className="mb-3 text-sm text-slate-300">Affiche uniquement certaines catégories.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {['classique', 'personnel', 'hot', 'groupe', 'ridicule', 'alcool', 'couple', 'dilemme'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    if (categoryFilter.includes(tag)) {
                      setCategoryFilter(categoryFilter.filter((item) => item !== tag));
                    } else {
                      setCategoryFilter([...categoryFilter, tag]);
                    }
                  }}
                  className={`rounded-2xl px-3 py-2 text-sm transition ${categoryFilter.includes(tag) ? 'bg-flame text-black' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
            <h2 className="mb-3 text-xl font-semibold text-white">Résumé</h2>
            <p className="text-sm text-slate-300">Joueurs : {players.length}</p>
            <p className="text-sm text-slate-300">Niveau : {selectedLevel}</p>
            <p className="text-sm text-slate-300">Mode Hot : {allowHot ? 'Oui' : 'Non'}</p>
            <p className="text-sm text-slate-300">Mode Alcool : {allowAlcohol ? 'Oui' : 'Non'}</p>
            <p className="text-sm text-slate-300">Mode Couple : {allowCouple ? 'Oui' : 'Non'}</p>
          </div>
        </div>
      </section>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          disabled={!canStart}
          onClick={handleStart}
          className={`inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] transition ${canStart ? 'bg-flame text-black hover:bg-white/90' : 'cursor-not-allowed bg-white/10 text-slate-500'}`}
        >
          Lancer la partie
        </button>
        <p className="text-sm text-slate-400">{canStart ? 'Prêt à jouer !' : 'Ajoute au moins 2 joueurs pour démarrer.'}</p>
      </div>
    </div>
  );
}
