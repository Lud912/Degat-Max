'use client';

import { useState } from 'react';
import clsx from 'clsx';
import {
  ModeSelector,
  PlayersScreen,
  PmuSettingsScreen,
  type PartyModeId,
  type PartyPlayer
} from '@/components/party';

type DemoTab = 'players' | 'modes' | 'pmu';

const tabs: { id: DemoTab; label: string }[] = [
  { id: 'players', label: 'Joueurs' },
  { id: 'modes', label: 'Modes' },
  { id: 'pmu', label: 'PMU' }
];

export default function UiShowcasePage() {
  const [tab, setTab] = useState<DemoTab>('players');
  const [players, setPlayers] = useState<PartyPlayer[]>([
    { id: '1', name: 'Léa' },
    { id: '2', name: 'Maxime' }
  ]);
  const [draft, setDraft] = useState('');
  const [mode, setMode] = useState<PartyModeId | null>('mix');
  const [hardcore, setHardcore] = useState(false);

  const addPlayer = () => {
    const name = draft.trim();
    if (!name) return;
    setPlayers((current) => [...current, { id: crypto.randomUUID(), name }]);
    setDraft('');
  };

  return (
    <div className="min-h-dvh bg-abyss">
      <nav
        aria-label="Écrans de démonstration"
        className="sticky top-0 z-40 border-b border-white/10 bg-abyss/90 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-[430px] gap-1 p-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-current={tab === item.id ? 'page' : undefined}
              className={clsx(
                'min-h-[44px] flex-1 rounded-xl text-sm font-semibold transition-colors',
                tab === item.id ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-500 hover:text-zinc-300'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {tab === 'players' && (
        <PlayersScreen
          players={players}
          inputValue={draft}
          onInputChange={setDraft}
          onAddPlayer={addPlayer}
          onRemovePlayer={(id) => setPlayers((current) => current.filter((p) => p.id !== id))}
          onStart={() => setTab('modes')}
        />
      )}

      {tab === 'modes' && (
        <section className="mx-auto flex min-h-dvh max-w-[430px] flex-col gap-6 px-4 pb-8 pt-8 text-zinc-50">
          <header className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-violet">Mode de jeu</p>
            <h1 className="font-display text-5xl leading-none tracking-wide">On joue à quoi ?</h1>
          </header>
          <ModeSelector selectedId={mode} onSelect={setMode} />
          <button
            type="button"
            disabled={!mode}
            onClick={() => mode === 'pmu' && setTab('pmu')}
            className="flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-neon-violet font-display text-2xl tracking-wider text-abyss transition-transform active:scale-[0.98] disabled:opacity-40"
          >
            Continuer
          </button>
        </section>
      )}

      {tab === 'pmu' && (
        <PmuSettingsScreen
          hardcore={hardcore}
          onHardcoreChange={setHardcore}
          onBack={() => setTab('modes')}
          onConfirm={() => undefined}
        />
      )}
    </div>
  );
}
