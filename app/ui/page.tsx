'use client';

import { useState } from 'react';
import clsx from 'clsx';
import {
  GameCardView,
  ModeSelector,
  PlayersScreen,
  PmuBettingView,
  PmuResultsView,
  PmuSettingsScreen,
  PmuTrackView,
  SentenceJudgeView,
  type NeonAccent,
  type PartyModeId,
  type PartyPlayer,
  type PmuBetTarget,
  type PmuDrawnCard,
  type PmuHorse,
  type PmuPlacedBet,
  type PmuPlayerResult,
  type PmuStake,
  type PmuSuit,
  type PmuTrap,
  type SentenceChoice
} from '@/components/party';

type DemoTab = 'players' | 'modes' | 'pmu' | 'card' | 'sentence' | 'bets' | 'race' | 'results';

const tabs: { id: DemoTab; label: string }[] = [
  { id: 'players', label: 'Joueurs' },
  { id: 'modes', label: 'Modes' },
  { id: 'pmu', label: 'PMU' },
  { id: 'card', label: 'Carte' },
  { id: 'sentence', label: 'Juge' },
  { id: 'bets', label: 'Paris' },
  { id: 'race', label: 'Course' },
  { id: 'results', label: 'Résultats' }
];

const pmuBettors = ['Léa', 'Maxime', 'Jean-Baptiste', 'Inès'];

const demoDeck: PmuDrawnCard[] = [
  { suit: 'heart', rank: '7' },
  { suit: 'spade', rank: 'R' },
  { suit: 'club', rank: '3' },
  { suit: 'diamond', rank: 'V' },
  { suit: 'heart', rank: '9' },
  { suit: 'spade', rank: '2' },
  { suit: 'heart', rank: 'D' },
  { suit: 'diamond', rank: '5' },
  { suit: 'club', rank: '10' },
  { suit: 'heart', rank: '4' },
  { suit: 'spade', rank: '8' },
  { suit: 'heart', rank: 'A' },
  { suit: 'club', rank: '6' },
  { suit: 'heart', rank: '2' },
  { suit: 'diamond', rank: '9' },
  { suit: 'spade', rank: 'V' },
  { suit: 'diamond', rank: '7' },
  { suit: 'club', rank: 'R' },
  { suit: 'spade', rank: '5' },
  { suit: 'diamond', rank: 'A' },
  { suit: 'club', rank: '9' },
  { suit: 'spade', rank: '3' },
  { suit: 'club', rank: 'D' },
  { suit: 'diamond', rank: '3' },
  { suit: 'heart', rank: '3' },
  { suit: 'spade', rank: '9' },
  { suit: 'diamond', rank: 'R' },
  { suit: 'club', rank: '4' },
  { suit: 'heart', rank: '6' },
  { suit: 'spade', rank: 'D' },
  { suit: 'diamond', rank: '8' }
];

const demoTrapSuits: PmuSuit[] = ['club', 'heart', 'diamond', 'spade', 'club'];

const initialHorses: PmuHorse[] = [
  { suit: 'spade', position: 0 },
  { suit: 'heart', position: 0 },
  { suit: 'diamond', position: 0 },
  { suit: 'club', position: 0 }
];

const initialTraps: PmuTrap[] = [1, 2, 3, 4, 5].map((level) => ({ level, revealedSuit: null }));

const demoRanking: PmuSuit[] = ['heart', 'spade', 'diamond', 'club'];

const demoResultsSoft: PmuPlayerResult[] = [
  {
    playerId: 'lea',
    playerName: 'Léa',
    target: { kind: 'suit', suit: 'heart' },
    stake: 3,
    outcomes: [{ kind: 'give', quantity: { unit: 'sips', count: 6 }, reason: 'Cœur 1er arrivé · 2× la mise' }]
  },
  {
    playerId: 'maxime',
    playerName: 'Maxime',
    target: { kind: 'suit', suit: 'heart' },
    stake: 'cul-sec',
    outcomes: [{ kind: 'give', quantity: { unit: 'cul-sec', count: 2 }, reason: 'Cœur 1er arrivé · 2× la mise' }]
  },
  {
    playerId: 'jb',
    playerName: 'Jean-Baptiste',
    target: { kind: 'color', color: 'red' },
    stake: 4,
    outcomes: [{ kind: 'give', quantity: { unit: 'sips', count: 4 }, reason: 'Couleur gagnante (Rouge) · 1× la mise' }]
  },
  {
    playerId: 'ines',
    playerName: 'Inès',
    target: { kind: 'suit', suit: 'club' },
    stake: 2,
    outcomes: []
  }
];

const demoResultsHardcore: PmuPlayerResult[] = [
  ...demoResultsSoft.slice(0, 3),
  {
    playerId: 'ines',
    playerName: 'Inès',
    target: { kind: 'suit', suit: 'club' },
    stake: 'cul-sec',
    outcomes: [{ kind: 'drink', quantity: { unit: 'cul-sec', count: 2 }, reason: 'Trèfle 4e · 2× la mise' }]
  },
  {
    playerId: 'tom',
    playerName: 'Tom',
    target: { kind: 'suit', suit: 'diamond' },
    stake: 5,
    outcomes: [{ kind: 'drink', quantity: { unit: 'sips', count: 5 }, reason: 'Carreau 3e · 1× la mise' }]
  }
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

  const [placedBets, setPlacedBets] = useState<PmuPlacedBet[]>([]);
  const [betTarget, setBetTarget] = useState<PmuBetTarget | null>(null);
  const [betStake, setBetStake] = useState<PmuStake | null>(null);
  const bettorIndex = placedBets.length;
  const currentBettor = pmuBettors[bettorIndex] ?? null;

  const validateBet = () => {
    if (!currentBettor || !betTarget || betStake === null) return;
    setPlacedBets((current) => [
      ...current,
      { playerId: String(bettorIndex), playerName: currentBettor, target: betTarget, stake: betStake }
    ]);
    setBetTarget(null);
    setBetStake(null);
  };

  const [horses, setHorses] = useState<PmuHorse[]>(initialHorses);
  const [traps, setTraps] = useState<PmuTrap[]>(initialTraps);
  const [drawn, setDrawn] = useState(0);
  const raceTarget = hardcore ? 3 : 1;
  const arrivals = horses.filter((horse) => horse.arrivalRank).length;
  const raceOver = arrivals >= raceTarget || drawn >= demoDeck.length;

  const drawCard = () => {
    if (raceOver) return;
    const cardDrawn = demoDeck[drawn];
    setDrawn((count) => count + 1);

    let next = horses.map((horse) =>
      horse.suit === cardDrawn.suit && !horse.arrivalRank ? { ...horse, position: horse.position + 1 } : horse
    );
    let nextTraps = traps;
    const pending = traps.find((trap) => !trap.revealedSuit);
    if (pending && next.every((horse) => horse.position >= pending.level)) {
      const trapSuit = demoTrapSuits[pending.level - 1];
      nextTraps = traps.map((trap) => (trap.level === pending.level ? { ...trap, revealedSuit: trapSuit } : trap));
      next = next.map((horse) =>
        horse.suit === trapSuit && !horse.arrivalRank ? { ...horse, position: Math.max(0, horse.position - 1) } : horse
      );
    }
    let rank = next.filter((horse) => horse.arrivalRank).length;
    next = next.map((horse) =>
      horse.position >= 6 && !horse.arrivalRank ? { ...horse, position: 6, arrivalRank: ++rank } : horse
    );
    setHorses(next);
    setTraps(nextTraps);
  };

  const resetRace = () => {
    setHorses(initialHorses);
    setTraps(initialTraps);
    setDrawn(0);
  };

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
        <div className="mx-auto flex max-w-[430px] gap-1 overflow-x-auto p-2 [scrollbar-width:none]">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-current={tab === item.id ? 'page' : undefined}
              className={clsx(
                'min-h-[44px] shrink-0 rounded-xl px-3 text-[13px] font-semibold transition-colors',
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

      {tab === 'bets' && (
        <PmuBettingView
          currentPlayerName={currentBettor}
          progress={{ current: bettorIndex + 1, total: pmuBettors.length }}
          target={betTarget}
          onTargetChange={setBetTarget}
          stake={betStake}
          onStakeChange={setBetStake}
          onValidateBet={validateBet}
          placedBets={placedBets}
          canStartRace={placedBets.length === pmuBettors.length}
          onStartRace={() => {
            resetRace();
            setTab('race');
          }}
          onQuit={() => {
            setPlacedBets([]);
            setTab('modes');
          }}
        />
      )}

      {tab === 'race' && (
        <PmuTrackView
          horses={horses}
          traps={traps}
          deckCount={demoDeck.length - drawn}
          lastCard={drawn > 0 ? demoDeck[drawn - 1] : null}
          onDraw={raceOver ? () => setTab('results') : drawCard}
          drawLabel={raceOver ? 'Voir les résultats' : 'Tirer'}
          hardcore={hardcore}
          onQuit={() => setTab('modes')}
        />
      )}

      {tab === 'results' && (
        <PmuResultsView
          hardcore={hardcore}
          ranking={demoRanking}
          results={hardcore ? demoResultsHardcore : demoResultsSoft}
          onReplay={() => {
            setPlacedBets([]);
            resetRace();
            setTab('bets');
          }}
          onQuit={() => setTab('modes')}
        />
      )}
    </div>
  );
}
