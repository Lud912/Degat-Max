'use client';

import { useEffect, useMemo, useState } from 'react';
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
import { getMixedQuestions } from '@/lib/questionUtils';
import type { GameId } from '@/lib/types';
import { resolvePlayerPlaceholders } from '@/lib/playerPlaceholders';

type PartyTab = 'players' | 'modes' | 'mix-selector' | 'mix-settings' | 'pmu-players' | 'pmu' | 'card' | 'sentence' | 'bets' | 'race' | 'results';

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

export default function PartyModePage() {
  const [tab, setTab] = useState<PartyTab>('players');
  const [players, setPlayers] = useState<PartyPlayer[]>([]);
  const [draft, setDraft] = useState('');
  const [mode, setMode] = useState<PartyModeId | null>('mix');
  const mixGameOptions: readonly GameId[] = [
    'action_ou_verite',
    'je_nai_jamais',
    'qui_dans_le_groupe',
    'pour_combien',
    'tu_preferes'
  ];
  const [selectedMixGames, setSelectedMixGames] = useState<GameId[]>([...mixGameOptions]);
  type MixIntensity = 'soft' | 'medium' | 'hard' | 'tout';
  const [mixIntensity, setMixIntensity] = useState<MixIntensity>('tout');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const directMode = params.get('mode');
    const directTab = params.get('tab');

    if (directTab === 'mix-selector') {
      setMode('mix');
      setTab('mix-selector');
      return;
    }
    if (directMode === 'pmu') {
      setMode('pmu');
      setTab('pmu-players');
    }
    if (directMode === 'sentence') {
      setMode('sentence');
      setTab('players');
    }
  }, []);
  const [hardcore, setHardcore] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [verdict, setVerdict] = useState<string | null>(null);
  const mixLevels = mixIntensity === 'tout'
    ? [1, 2, 3]
    : mixIntensity === 'soft'
      ? [1]
      : mixIntensity === 'medium'
        ? [2]
        : [3];
  const mixedDeck = useMemo(
    () => getMixedQuestions({ allowHot: true, allowAlcohol: true, allowCouple: true, levels: mixLevels }, selectedMixGames),
    [selectedMixGames, mixIntensity]
  );
  const resolvedMixedDeck = useMemo(() => {
    if (mode !== 'mix' || players.length < 2) return [];

    const placeholderPlayers = players.map((player) => ({ id: player.id, name: player.name }));
    return mixedDeck.map((question, index) => {
      const currentPlayer = players[index % players.length];
      const targetPlayer = players[(index + 1) % players.length];
      let texte = resolvePlayerPlaceholders(
        question.texte,
        placeholderPlayers,
        [],
        `${question.id}:${index}`,
        currentPlayer?.id,
      );

      texte = texte
        .replace(/\{player\}/gi, currentPlayer?.name ?? 'un joueur')
        .replace(/\{target\}/gi, targetPlayer?.name ?? 'un joueur')
        .replace(/\{j1\}/gi, currentPlayer?.name ?? 'un joueur')
        .replace(/\{j2\}/gi, targetPlayer?.name ?? 'un joueur');

      if (question.cible === 'joueur_actuel' && !/^[^,:]{1,30},\s/i.test(texte)) {
        texte = `${currentPlayer?.name ?? 'Un joueur'}, ${texte}`;
      }

      if (question.cible === 'joueur_designe') {
        texte = `${targetPlayer?.name ?? 'Un joueur'} — ${texte}`;
      }

      return { ...question, texte };
    });
  }, [mixedDeck, mode, players]);

  const activeResolvedCard = resolvedMixedDeck.length > 0
    ? resolvedMixedDeck[cardIndex % resolvedMixedDeck.length]
    : null;
  const activePlayerName = activeResolvedCard?.cible === 'joueur_designe'
    ? players[(cardIndex + 1) % players.length]?.name
    : activeResolvedCard?.cible === 'joueur_actuel'
      ? players[cardIndex % players.length]?.name
      : activeResolvedCard?.cible === 'couple'
        ? `${players[cardIndex % players.length]?.name ?? 'un joueur'} & ${players[(cardIndex + 1) % players.length]?.name ?? 'un autre joueur'}`
        : null;
  const card = activeResolvedCard
    ? {
        badge: mode === 'mix' ? 'Mix' : mode === 'sentence' ? 'Sentence' : 'Classique',
        accent: (mode === 'mix' ? 'cyan' : mode === 'sentence' ? 'pink' : 'violet') as NeonAccent,
        label: activeResolvedCard.type,
        text: activeResolvedCard.texte,
        playerName: activePlayerName,
      }
    : { badge: 'Mix', accent: 'cyan' as NeonAccent, label: 'Fin du deck', text: 'Aucune carte disponible.', playerName: null };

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
      {tab === 'players' && (
        <PlayersScreen
          players={players}
          inputValue={draft}
          onInputChange={setDraft}
          onAddPlayer={addPlayer}
          onRemovePlayer={(id) => setPlayers((current) => current.filter((p) => p.id !== id))}
          onStart={() => {
            if (mode === 'sentence') setTab('sentence');
            else if (mode === 'pmu') setTab('pmu');
            else if (mode === 'mix') {
              if (players.length >= 2) {
                setCardIndex(0);
                setTab('card');
              }
            }
            else setTab('modes');
          }}
          minPlayers={mode === 'mix' ? 2 : 1}
          title={mode === 'mix' ? 'Joueurs du Mix' : undefined}
          subtitle={mode === 'mix' ? 'Ajoute au moins 2 prénoms avant de lancer le Mix.' : undefined}
          onBack={mode === 'mix' ? () => setTab('mix-settings') : undefined}
        />
      )}

      {tab === 'modes' && (
        <section className="mx-auto flex min-h-dvh max-w-[430px] flex-col gap-6 px-4 pb-8 pt-[calc(env(safe-area-inset-top)+14px)] text-zinc-50">
          <header className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-violet">Mode de jeu</p>
            <h1 className="font-display text-5xl leading-none tracking-wide">On joue à quoi ?</h1>
          </header>
          <ModeSelector
            selectedId={mode}
            onSelect={(id) => {
              setMode(id);
              if (id === 'mix') setTab('mix-selector');
              if (id === 'pmu') setTab('pmu-players');
              if (id === 'sentence') setTab('players');
            }}
          />
          <button
            type="button"
            onClick={() => {
              if (mode === 'pmu') setTab('pmu');
              else if (mode === 'sentence') setTab('sentence');
              else if (mode === 'mix') setTab('mix-selector');
              else setTab('card');
            }}
            className="flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-neon-violet font-display text-2xl tracking-wider text-abyss transition-transform active:scale-[0.98] disabled:opacity-40"
          >
            Continuer
          </button>
        </section>
      )}

      {tab === 'mix-selector' && (
        <section className="mx-auto flex h-dvh max-w-[430px] flex-col gap-4 overflow-y-auto px-4 pb-4 pt-[calc(env(safe-area-inset-top)+14px)] text-zinc-50">
          <header className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">Mix personnalisable</p>
            <h1 className="font-display text-4xl leading-none">Choisis les jeux</h1>
          </header>
          <button type="button" onClick={() => setSelectedMixGames([...mixGameOptions])} className="min-h-[44px] rounded-xl border border-neon-cyan/50 bg-neon-cyan/10 text-sm font-semibold text-neon-cyan">
            Tout sélectionner
          </button>
          <div className="flex flex-col gap-2">
            {mixGameOptions.map((gameId) => {
              const selected = selectedMixGames.includes(gameId);
              const labels: Record<GameId, string> = {
                action_ou_verite: 'Action ou Vérité', je_nai_jamais: 'Je n’ai jamais', qui_dans_le_groupe: 'Qui dans le groupe ?', pour_combien: 'Pour combien ?', tu_preferes: 'Tu préfères', verite_ou_bois: 'Vérité ou Bois', connais_ton_partenaire: 'Connais ton/ta partenaire'
              };
              return (
                <button key={gameId} type="button" role="checkbox" aria-checked={selected} onClick={() => setSelectedMixGames((current) => current.includes(gameId) ? current.filter((id) => id !== gameId) : [...current, gameId])} className={`min-h-[52px] rounded-2xl border px-4 text-left text-sm font-semibold ${selected ? 'border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan' : 'border-white/10 bg-zinc-900/80 text-zinc-400'}`}>
                  {labels[gameId]} {selected ? '✓' : ''}
                </button>
              );
            })}
          </div>
          {selectedMixGames.length === 0 && <p className="text-sm text-neon-pink">Sélectionne au moins un jeu pour continuer.</p>}
          <button type="button" disabled={selectedMixGames.length === 0} onClick={() => setTab('mix-settings')} className="mt-auto min-h-[56px] rounded-2xl bg-neon-cyan font-display text-xl text-abyss disabled:opacity-40">
            Continuer / Réglages
          </button>
        </section>
      )}

      {tab === 'mix-settings' && (
        <section className="mx-auto flex h-dvh max-w-[430px] flex-col gap-4 px-4 pb-4 pt-[calc(env(safe-area-inset-top)+14px)] text-zinc-50">
          <header className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">Réglages du Mix</p>
            <h1 className="font-display text-4xl leading-none">Prêt à mélanger ?</h1>
          </header>
          <p className="rounded-2xl border border-white/10 bg-zinc-900/80 p-4 text-sm text-zinc-300">{selectedMixGames.length} jeu{selectedMixGames.length > 1 ? 'x' : ''} sélectionné{selectedMixGames.length > 1 ? 's' : ''}. Le PMU et le mode partenaire sont exclus.</p>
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
                  onClick={() => setMixIntensity(intensity)}
                  className={`min-h-[44px] rounded-xl border text-sm font-semibold ${mixIntensity === intensity ? 'border-neon-cyan/60 bg-neon-cyan/15 text-neon-cyan' : 'border-white/10 text-zinc-400'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-900/80 p-4">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">CARTES DISPONIBLES</span>
            <span className="font-display text-2xl text-neon-cyan">{mixedDeck.length}</span>
          </div>
          <button type="button" disabled={mixedDeck.length === 0} onClick={() => { setCardIndex(0); setMode('mix'); setTab('players'); }} className="mt-auto min-h-[56px] rounded-2xl bg-neon-cyan font-display text-xl text-abyss disabled:opacity-40">
            Lancer le Mix
          </button>
        </section>
      )}

      {tab === 'pmu-players' && (
        <PlayersScreen
          players={players}
          inputValue={draft}
          onInputChange={setDraft}
          onAddPlayer={addPlayer}
          onRemovePlayer={(id) => setPlayers((current) => current.filter((player) => player.id !== id))}
          onStart={() => setTab('pmu')}
          minPlayers={2}
          title="Joueurs du PMU"
          subtitle="Ajoute au moins 2 joueurs avant les mises."
          onBack={() => setTab('modes')}
        />
      )}

      {tab === 'pmu' && (
        <PmuSettingsScreen
          hardcore={hardcore}
          onHardcoreChange={setHardcore}
          onBack={() => setTab('pmu-players')}
          onConfirm={() => setTab('bets')}
        />
      )}

      {tab === 'card' && (
        <GameCardView
          badgeLabel={card.badge}
          accent={card.accent}
          cardLabel={card.label}
          text={card.text}
          footnote={card.playerName ? `À jouer : ${card.playerName}` : undefined}
          progress={{ current: cardIndex + 1, total: resolvedMixedDeck.length }}
          onQuit={() => setTab('modes')}
          onPrevious={() => setCardIndex((i) => Math.max(0, i - 1))}
          canGoPrevious={cardIndex > 0}
          onNext={() => setCardIndex((i) => (i + 1) % Math.max(resolvedMixedDeck.length, 1))}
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
          onBackToPlayers={() => setTab('players')}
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
            const penalty = calculatePmuPenalty(bet.stake, rank, ranking.length, hardcore);
            const isWinner = ranking.length > 0 && rank === 1;
            const winnerQuantity = bet.stake === 'cul-sec'
              ? { unit: 'cul-sec' as const, count: bet.target.kind === 'suit' ? 2 : 1 }
              : { unit: 'sips' as const, count: bet.stake * (bet.target.kind === 'suit' ? 2 : 1) };
            return {
              playerId: bet.playerId,
              playerName: bet.playerName,
              target: bet.target,
              stake: bet.stake,
              outcomes: isWinner
                ? [{ kind: 'give' as const, quantity: winnerQuantity, reason: bet.target.kind === 'suit' ? 'Cheval gagnant · 2× la mise' : 'Couleur gagnante · 1× la mise' }]
                : penalty
                  ? [{ kind: 'drink' as const, quantity: penalty, reason: rank === ranking.length ? 'Dernier cheval arrivé' : 'Avant-dernier cheval arrivé' }]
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
