'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { pickRandomQuestion, getQuestionsForGame } from '@/lib/questionUtils';
import type { GameId, QuestionItem } from '@/lib/types';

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
      <div className="glass-card rounded-[2rem] border border-white/10 p-8 text-center text-slate-300">
        Chargement de la partie...
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="glass-card rounded-[2rem] border border-white/10 p-8 text-center text-slate-300">
        Il n’y a plus de questions disponibles pour cette configuration.
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
      <div>
        <div className="glass-card rounded-[2rem] border border-white/10 p-8 shadow-2xl shadow-black/20">
          <p className="mb-3 text-sm uppercase tracking-[0.24em] text-sun">Tour {round}</p>
          <h2 className="text-3xl font-display text-white">{currentQuestion.texte}</h2>
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="rounded-full bg-white/5 px-3 py-2">Type : {currentQuestion.type}</span>
            <span className="rounded-full bg-white/5 px-3 py-2">Niveau {currentQuestion.niveau}</span>
            <span className="rounded-full bg-white/5 px-3 py-2">Mode : {currentQuestion.mode.join(', ') || 'classique'}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <button type="button" onClick={() => nextQuestion()} className="rounded-full bg-flame px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-white/90">
            Nouvelle carte
          </button>
          <button type="button" onClick={() => startTimer(30)} className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-200 transition hover:border-flame/50">
            Timer 30s
          </button>
          <button type="button" onClick={() => startTimer(60)} className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-200 transition hover:border-flame/50">
            Timer 60s
          </button>
          <button type="button" onClick={nextQuestion} className="rounded-full border border-red-500/30 bg-red-500/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-200 transition hover:bg-red-500/20">
            Passer (boire)
          </button>
        </div>

        {timerSeconds !== null && (
          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5 text-center text-3xl font-semibold text-sun">
            {timerSeconds}s
          </div>
        )}
      </div>

      <aside className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-2xl shadow-black/20">
        <div className="space-y-5">
          <div className="rounded-3xl bg-slate-900/50 p-4">
            <p className="text-sm text-sun">Joueur ciblé</p>
            <p className="mt-2 text-xl text-white">{config.players[(round - 1) % config.players.length]?.name || 'Joueur'}</p>
          </div>
          <div className="rounded-3xl bg-slate-900/50 p-4">
            <p className="text-sm text-sun">Questions restantes</p>
            <p className="mt-2 text-xl text-white">{questions.length - usedIds.length - 1}</p>
          </div>
          <div className="rounded-3xl bg-slate-900/50 p-4 text-sm text-slate-200">
            <p className="text-white">Configuration</p>
            <p>Hot : {config.allowHot ? 'Oui' : 'Non'}</p>
            <p>Alcool : {config.allowAlcohol ? 'Oui' : 'Non'}</p>
            <p>Couple : {config.allowCouple ? 'Oui' : 'Non'}</p>
            <p>Niveau : {config.selectedLevel}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
