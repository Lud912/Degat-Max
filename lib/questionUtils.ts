import { questions } from '@/data/questions';
import type { GameId, QuestionItem } from '@/lib/types';

export function getQuestionsForGame(gameId: GameId, options?: {
  allowHot?: boolean;
  allowAlcohol?: boolean;
  allowCouple?: boolean;
  levels?: number[];
  selectedTags?: string[];
}): QuestionItem[] {
  return questions.filter((question) => {
    if (!question.jeu.includes(gameId)) return false;

    if (question.mode.includes('hot') && !options?.allowHot) return false;
    if (question.mode.includes('alcool') && !options?.allowAlcohol) return false;
    if (question.tags.includes('couple') && !options?.allowCouple) return false;

    if (options?.levels && options.levels.length > 0 && !options.levels.includes(question.niveau)) {
      return false;
    }

    if (options?.selectedTags && options.selectedTags.length > 0) {
      const allowed = options.selectedTags.some((tag) => question.tags.includes(tag));
      if (!allowed) return false;
    }

    return true;
  });
}

export function pickRandomQuestion(questions: QuestionItem[], excludeIds: string[] = []): QuestionItem | null {
  const candidates = questions.filter((question) => !excludeIds.includes(question.id));
  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}
