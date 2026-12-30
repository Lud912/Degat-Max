'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { pickRandomQuestion, getQuestionsForGame } from '@/lib/questionUtils';
import type { GameId, QuestionItem } from '@/lib/types';
import { GameCardView } from '@/components/party';
import { resolvePlayerPlaceholders } from '@/lib/playerPlaceholders';

interface Props {
  gameId: GameId;
}

interface GameConfig {
  players: { id: string; name: string; avatar: string }[];
  selectedLevel: number;
  allowHot: boolean;
  allowAlcohol: boolean;
  allowCouple: boolean;
  categoryFilter: string[];
  enableSexyForges?: boolean;
  enableHardSexForges?: boolean;
  coupleSecurityMode?: boolean;
  enableCommandement?: boolean;
  commandementPenalty?: number;
  minSips?: number;
  maxSips?: number;
}

export default function GameSession({ gameId }: Props) {
  const router = useRouter();
  const [config, setConfig] = useState<GameConfig | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<QuestionItem | null>(null);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [round, setRound] = useState(1);

  useEffect(() => {
    const saved = window.localStorage.getItem(`degat-max-config-${gameId}`);
    if (!saved) {
      router.push(`/jeu/${gameId}`);
      return;
    }
    setConfig(JSON.parse(saved));
  }, [gameId, router]);

  const questions = useMemo(() => {
    if (!config) return [];
    const filtered = getQuestionsForGame(gameId, {
      allowHot: config.allowHot,
      allowAlcohol: config.allowAlcohol,
      allowCouple: config.allowCouple,
      levels: [config.selectedLevel],
      selectedTags: config.categoryFilter
    });
    if (filtered.length > 0) return filtered;
    return getQuestionsForGame(gameId, {
      allowHot: true,
      allowAlcohol: true,
      allowCouple: true,
      levels: [1, 2, 3],
      selectedTags: []
    });
  }, [config, gameId]);

  useEffect(() => {
    if (!currentQuestion && questions.length > 0) {
      const question = pickRandomQuestion(questions, usedIds);
      if (question) setCurrentQuestion(question);
    }
  }, [questions, usedIds, currentQuestion]);

  useEffect(() => {
    let interval: number | undefined;
    if (isRunning && timerSeconds !== null) {
      interval = window.setInterval(() => {
        setTimerSeconds((value) => {
          if (value === null) return null;
          if (value <= 1) {
            window.clearInterval(interval);
            setIsRunning(false);
            return null;
          }
          return value - 1;
        });
      }, 1000);
    }
    return () => window.clearInterval(interval);
  }, [isRunning, timerSeconds]);

  const nextQuestion = () => {
    if (!questions) return;
    if (currentQuestion) setUsedIds([...usedIds, currentQuestion.id]);
    const question = pickRandomQuestion(questions, [...usedIds, currentQuestion?.id ?? '']);
    setCurrentQuestion(question);
    setRound((value) => value + 1);
    setTimerSeconds(null);
    setIsRunning(false);
  };

  const startTimer = (seconds: number) => {
    setTimerSeconds(seconds);
    setIsRunning(true);
  };

  if (!config) {
    return (
      <div className="flex h-dvh items-center justify-center overflow-hidden px-4 text-center text-slate-300">
        Chargement de la partie...
      </div>
    );
  }

  if (!currentQuestion) {
    const replay = () => {
      setUsedIds([]);
      setRound(1);
      setTimerSeconds(null);
      setIsRunning(false);
      setCurrentQuestion(pickRandomQuestion(questions, []));
    };

    const recycle = () => {
      setUsedIds([]);
      setRound((value) => value + 1);
      setCurrentQuestion(pickRandomQuestion(questions, []));
    };

    const resetFilters = () => {
      const resetConfig = {
        ...config,
        allowHot: true,
        allowAlcohol: true,
        allowCouple: true,
        selectedLevel: 1,
        categoryFilter: []
      };
      setConfig(resetConfig);
      window.localStorage.setItem(`degat-max-config-${gameId}`, JSON.stringify(resetConfig));
    };

    const initialDeckEmpty = questions.length === 0;

    return (
      <main className="flex h-dvh flex-col overflow-hidden bg-abyss px-4 pt-[calc(env(safe-area-inset-top)+14px)] text-zinc-50">
        <section className="mx-auto flex min-h-0 w-full max-w-[430px] flex-1 flex-col justify-center gap-5">
          <header className="flex flex-col gap-2 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neon-violet">Fin du deck</p>
            <h1 className="font-display text-4xl leading-tight tracking-wide">Il n’y a plus de questions disponibles</h1>
            <p className="text-sm text-zinc-400">pour cette configuration</p>
          </header>

          <dl className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-zinc-900/80 p-3 text-center">
            <div className="min-w-0">
              <dt className="text-[10px] uppercase tracking-wider text-zinc-500">Jeu / mode</dt>
              <dd className="mt-1 truncate text-sm font-semibold text-zinc-100">{gameId}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-zinc-500">Tours</dt>
              <dd className="mt-1 font-display text-2xl text-zinc-100">{round}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-zinc-500">Joueurs</dt>
              <dd className="mt-1 font-display text-2xl text-zinc-100">{config.players.length}</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {!initialDeckEmpty && (
              <>
                <button type="button" onClick={replay} className="min-h-[52px] rounded-2xl bg-neon-violet font-display text-xl tracking-wide text-abyss">
                  Rejouer
                </button>
                <button type="button" onClick={recycle} className="min-h-[52px] rounded-2xl border border-neon-cyan/50 bg-neon-cyan/10 font-display text-lg tracking-wide text-neon-cyan">
                  Continuer en recyclant
                </button>
              </>
            )}
            {initialDeckEmpty && (
              <button type="button" onClick={resetFilters} className="min-h-[52px] rounded-2xl bg-neon-pink font-display text-lg tracking-wide text-abyss">
                Réinitialiser les filtres
              </button>
            )}
            <button type="button" onClick={() => router.push(`/jeu/${gameId}`)} className="min-h-[52px] rounded-2xl border border-white/10 bg-zinc-900/80 text-sm font-semibold text-zinc-200">
              Retour / Changer de mode
            </button>
          </div>
        </section>
      </main>
    );
  }

  const targetedPlayer = config.players[(round - 1) % config.players.length];
  const renderedText = typeof currentQuestion.texte === 'string'
    ? resolvePlayerPlaceholders(
        currentQuestion.texte,
        config.players.map((player) => ({ id: player.id, name: player.name, emoji: player.avatar })),
        [],
        `${currentQuestion.id}:${round}`,
        targetedPlayer?.id,
      )
    : currentQuestion.texte;

  return (
    <GameCardView
      badgeLabel={`Tour ${round}`}
      accent="violet"
      cardLabel={currentQuestion.type}
      text={renderedText}
      footnote={`Niveau ${config.selectedLevel} · Hot ${config.allowHot ? 'ON' : 'OFF'} · Alcool ${config.allowAlcohol ? 'ON' : 'OFF'} · Couple ${config.allowCouple ? 'ON' : 'OFF'} · Gorgées ${config.minSips ?? 1}-${config.maxSips ?? 5} · Commandement ${config.enableCommandement ? `${config.commandementPenalty ?? 3}` : 'OFF'} · ${currentQuestion.mode.join(', ') || 'classique'}`}
      progress={{ current: round, total: Math.max(questions.length - usedIds.length, round) }}
      onQuit={() => router.push(`/jeu/${gameId}`)}
      onPrevious={round > 1 ? () => setRound((value) => Math.max(1, value - 1)) : undefined}
      canGoPrevious={round > 1}
      onNext={nextQuestion}
      nextLabel="Suivant"
      previousLabel="Précédent"
    />
  );
}
