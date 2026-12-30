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
  type PmuStake,
  type PmuSuit,
  type PmuTrap,
  calculatePmuPenalty,
  suitMeta,
  type SentenceChoice
} from '@/components/party';

type PartyTab = 'players' | 'modes' | 'pmu' | 'card' | 'sentence' | 'bets' | 'race' | 'results';

const PMU_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', 'D', 'R'] as const;

function secureRandomIndex(maxExclusive: number): number {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const limit = 0x100000000 - (0x100000000 % maxExclusive);
    const values = new Uint32Array(1);
    do {
      crypto.getRandomValues(values);
    } while (values[0] >= limit);
    return values[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function createPmuDeck(): PmuDrawnCard[] {
  const suits: PmuSuit[] = ['spade', 'heart', 'diamond', 'club'];
  const deck = suits.flatMap((suit) => PMU_RANKS.map((rank) => ({ suit, rank })));
  for (let index = deck.length - 1; index > 0; index -= 1) {
    const randomIndex = secureRandomIndex(index + 1);
    [deck[index], deck[randomIndex]] = [deck[randomIndex], deck[index]];
  }
  return deck;
}

const trapSuits: PmuSuit[] = ['club', 'heart', 'diamond', 'spade', 'club'];

const initialHorses: PmuHorse[] = [
  { suit: 'spade', position: 0 },
  { suit: 'heart', position: 0 },
  { suit: 'diamond', position: 0 },
  { suit: 'club', position: 0 }
];

const initialTraps: PmuTrap[] = [1, 2, 3, 4, 5].map((level) => ({ level, revealedSuit: null }));

const cards: { badge: string; accent: NeonAccent; label: string; text: string }[] = [
  { badge: 'Classique', accent: 'violet', label: 'Défi', text: 'Imite quelqu’un du groupe pendant 20 secondes.' },
  { badge: 'Mix', accent: 'cyan', label: 'Tout le monde', text: 'Le dernier à toucher son nez distribue 3 gorgées.' },
  { badge: 'Phrase à trous', accent: 'amber', label: 'Complète la phrase', text: 'La pire chose à dire lors d’un premier rendez-vous, c’est « ____ ».' }
];

export default function PartyModePage() {
  const [tab, setTab] = useState<PartyTab>('players');
  const [players, setPlayers] = useState<PartyPlayer[]>([]);
  const [draft, setDraft] = useState('');
  const [mode, setMode] = useState<PartyModeId | null>('mix');
  const [hardcore, setHardcore] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [verdict, setVerdict] = useState<string | null>(null);
  const card = cards[cardIndex];

  const [placedBets, setPlacedBets] = useState<PmuPlacedBet[]>([]);
  const [betTarget, setBetTarget] = useState<PmuBetTarget | null>(null);
  const [betStake, setBetStake] = useState<PmuStake | null>(null);
  const bettorIndex = placedBets.length;
  const currentBettor = players[bettorIndex]?.name ?? null;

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
  const [deck, setDeck] = useState<PmuDrawnCard[]>(() => createPmuDeck());
  const [drawnCard, setDrawnCard] = useState<PmuDrawnCard | null>(null);
  const [drawn, setDrawn] = useState(0);
  const ranking = [...horses]
    .sort((a, b) => (a.arrivalRank ?? 99) - (b.arrivalRank ?? 99))
    .map((horse) => horse.suit);
  const raceTarget = hardcore ? 4 : 1;
  const arrivals = horses.filter((horse) => horse.arrivalRank).length;
  const raceOver = arrivals >= raceTarget;

  const drawCard = () => {
    if (raceOver) return;
    let activeDeck = deck;
    if (activeDeck.length === 0) activeDeck = createPmuDeck();
    const cardDrawn = activeDeck[0];
    const remainingDeck = activeDeck.slice(1);
    setDeck(remainingDeck);
    setDrawnCard(cardDrawn);
    setDrawn((count) => count + 1);

    let next = horses.map((horse) =>
      horse.suit === cardDrawn.suit && !horse.arrivalRank ? { ...horse, position: horse.position + 1 } : horse
    );
    let nextTraps = traps;
    const pending = traps.find((trap) => !trap.revealedSuit);
    if (pending && next.every((horse) => horse.position >= pending.level)) {
      const trapSuit = trapSuits[pending.level - 1];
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
    setDeck(createPmuDeck());
    setDrawnCard(null);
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
      {tab !== 'players' && (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-abyss/90 px-4 pt-[calc(env(safe-area-inset-top)+14px)] pb-2 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[430px] items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setTab('players')}
              className="min-h-[44px] rounded-xl border border-white/10 px-3 text-sm font-semibold text-zinc-300"
            >
              Retour
            </button>
            <a
              href="/"
              className="min-h-[44px] rounded-xl border border-white/10 px-3 text-sm font-semibold leading-[44px] text-zinc-300"
            >
              Quitter
            </a>
          </div>
        </header>
      )}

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
        <section className="mx-auto flex min-h-dvh max-w-[430px] flex-col gap-6 px-4 pb-8 pt-[calc(env(safe-area-inset-top)+14px)] text-zinc-50">
          <header className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-violet">Mode de jeu</p>
            <h1 className="font-display text-5xl leading-none tracking-wide">On joue à quoi ?</h1>
          </header>
          <ModeSelector selectedId={mode} onSelect={setMode} />
          <button
            type="button"
            disabled={!mode}
            onClick={() => {
              if (mode === 'pmu') setTab('pmu');
              else if (mode === 'sentence') setTab('sentence');
              else setTab('card');
            }}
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
          onConfirm={() => setTab('bets')}
        />
      )}

      {tab === 'card' && (
        <GameCardView
          badgeLabel={card.badge}
          accent={card.accent}
          cardLabel={card.label}
          text={card.text}
          progress={{ current: cardIndex + 1, total: cards.length }}
          onQuit={() => setTab('modes')}
          onPrevious={() => setCardIndex((i) => Math.max(0, i - 1))}
          canGoPrevious={cardIndex > 0}
          onNext={() => setCardIndex((i) => (i + 1) % cards.length)}
        />
      )}

      {tab === 'sentence' && (
        <SentenceJudgeView
          judgeName={players[cardIndex % players.length]?.name ?? 'Joueur'}
          prompt="Qui mérite le plus de boire ce soir ?"
          choices={[
            { id: players[0]?.id ?? 'player-1', label: players[0]?.name ?? 'Joueur 1' },
            { id: players[1]?.id ?? 'player-2', label: players[1]?.name ?? 'Joueur 2' }
          ] as readonly [SentenceChoice, SentenceChoice]}
          selectedId={verdict}
          onSelect={setVerdict}
          onValidate={() => setVerdict(null)}
          onQuit={() => setTab('modes')}
        />
      )}

      {tab === 'bets' && (
        <PmuBettingView
          currentPlayerName={currentBettor}
          progress={{ current: bettorIndex + 1, total: players.length }}
          target={betTarget}
          onTargetChange={setBetTarget}
          stake={betStake}
          onStakeChange={setBetStake}
          onValidateBet={validateBet}
          placedBets={placedBets}
          canStartRace={players.length >= 2 && placedBets.length === players.length}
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
          deckCount={deck.length}
          lastCard={drawnCard}
          onDraw={raceOver ? () => setTab('results') : drawCard}
          drawLabel={raceOver ? 'Voir les résultats' : 'Tirer'}
          hardcore={hardcore}
          onQuit={() => setTab('modes')}
        />
      )}

      {tab === 'results' && (
        <PmuResultsView
          hardcore={hardcore}
          ranking={ranking}
          results={placedBets.map((bet) => {
            let targetSuit: PmuSuit | undefined;
            if (bet.target.kind === 'suit') {
              targetSuit = bet.target.suit;
            } else if ('color' in bet.target) {
              const targetColor = bet.target.color;
              targetSuit = horses
                .filter((horse) => suitMeta[horse.suit].color === targetColor)
                .sort((a, b) => (a.arrivalRank ?? 99) - (b.arrivalRank ?? 99))[0]?.suit;
            }
            const horse = horses.find((item) => item.suit === targetSuit);
            const rank = horse?.arrivalRank ?? 0;
            const quantity = calculatePmuPenalty(bet.stake, rank, ranking.length);
            return {
              playerId: bet.playerId,
              playerName: bet.playerName,
              target: bet.target,
              stake: bet.stake,
              outcomes: quantity
                ? [{ kind: 'drink' as const, quantity, reason: rank === ranking.length ? 'Dernier cheval arrivé' : 'Avant-dernier cheval arrivé' }]
                : []
            };
          })}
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
