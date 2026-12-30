'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { pickRandomQuestion, getQuestionsForGame } from '@/lib/questionUtils';
import type { GameId, QuestionItem } from '@/lib/types';
import { GameCardView } from '@/components/party';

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
    return getQuestionsForGame(gameId, {
      allowHot: config.allowHot,
      allowAlcohol: config.allowAlcohol,
      allowCouple: config.allowCouple,
      levels: [config.selectedLevel],
      selectedTags: config.categoryFilter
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
    return (
      <div className="flex h-dvh items-center justify-center overflow-hidden px-4 text-center text-slate-300">
        Il n’y a plus de questions disponibles pour cette configuration.
      </div>
    );
  }

  const targetedPlayer = config.players[(round - 1) % config.players.length];
  const renderedText = typeof currentQuestion.texte === 'string'
    ? currentQuestion.texte.replace(/\{player\}|\{name\}|\{joueur\}/gi, targetedPlayer?.name ?? 'Joueur')
    : currentQuestion.texte;

  return (
    <GameCardView
      badgeLabel={`Tour ${round}`}
      accent="violet"
      cardLabel={currentQuestion.type}
      text={renderedText}
      footnote={`${currentQuestion.mode.join(', ') || 'classique'} · Niveau ${currentQuestion.niveau}`}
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
