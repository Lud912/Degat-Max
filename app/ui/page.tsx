'use client';

import { useState } from 'react';
import clsx from 'clsx';
import {
  GameCardView,
  ModeSelector,
  PlayersScreen,
  PmuSettingsScreen,
  SentenceJudgeView,
  type NeonAccent,
  type PartyModeId,
  type PartyPlayer,
  type SentenceChoice
} from '@/components/party';

type DemoTab = 'players' | 'modes' | 'pmu' | 'card' | 'sentence';

const tabs: { id: DemoTab; label: string }[] = [
  { id: 'players', label: 'Joueurs' },
  { id: 'modes', label: 'Modes' },
  { id: 'pmu', label: 'PMU' },
  { id: 'card', label: 'Carte' },
  { id: 'sentence', label: 'Juge' }
];

const demoCards: { badge: string; accent: NeonAccent; label: string; text: string }[] = [
  {
    badge: 'Classique',
    accent: 'violet',
    label: 'Défi',
    text: 'Léa, imite Maxime en train de commander au bar pendant 20 secondes. Si personne ne rit, Maxime boit 2 gorgées.'
  },
  {
    badge: 'Mix',
    accent: 'cyan',
    label: 'Tout le monde',
    text: 'Le dernier à toucher son nez distribue 3 gorgées. Jean-Baptiste-Alexandre arbitre.'
  },
  {
    badge: 'Phrase à trous',
    accent: 'amber',
    label: 'Complète la phrase',
    text: 'Maxime, la pire chose à dire lors d’un premier rendez-vous, c’est « ____ ».'
  }
];

const demoChoices: readonly [SentenceChoice, SentenceChoice] = [
  { id: 'lea', label: 'Léa', description: 'A envoyé un vocal de 4 minutes au groupe.' },
  { id: 'maxime', label: 'Maxime', description: 'A oublié l’anniversaire de sa sœur.' }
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
  const [cardIndex, setCardIndex] = useState(0);
  const [verdict, setVerdict] = useState<string | null>(null);
  const card = demoCards[cardIndex];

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
                'min-h-[44px] min-w-0 flex-1 rounded-xl px-1 text-[13px] font-semibold transition-colors',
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

      {tab === 'card' && (
        <GameCardView
          badgeLabel={card.badge}
          accent={card.accent}
          cardLabel={card.label}
          text={card.text}
          progress={{ current: cardIndex + 1, total: demoCards.length }}
          onQuit={() => setTab('modes')}
          onPrevious={() => setCardIndex((i) => Math.max(0, i - 1))}
          canGoPrevious={cardIndex > 0}
          onNext={() => setCardIndex((i) => (i + 1) % demoCards.length)}
        />
      )}

      {tab === 'sentence' && (
        <SentenceJudgeView
          judgeName="Jean-Baptiste"
          prompt="Qui mérite le plus de boire ce soir ?"
          choices={demoChoices}
          selectedId={verdict}
          onSelect={setVerdict}
          onValidate={() => setVerdict(null)}
          onQuit={() => setTab('modes')}
        />
      )}
    </div>
  );
}
