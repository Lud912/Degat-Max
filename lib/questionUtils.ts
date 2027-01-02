import { questions } from '@/data/questions';
import { ALL_QUESTIONS } from '@/lib/legacy/questions';
import type { GameId, QuestionItem, QuestionType } from '@/lib/types';

const legacyGameMap: Partial<Record<string, GameId>> = {
  verite_ou_bois: 'verite_ou_bois',
  action_ou_verite: 'action_ou_verite',
  gages_defis: 'action_ou_verite',
  je_nai_jamais: 'je_nai_jamais',
  qui_dans_groupe: 'qui_dans_le_groupe',
  debats_votes: 'qui_dans_le_groupe',
  tu_preferes: 'tu_preferes',
  pour_combien: 'pour_combien',
  cest_un_10: 'pour_combien',
  connais_ton_partenaire: 'connais_ton_partenaire',
  test_de_purete: 'connais_ton_partenaire',
  confessions: 'connais_ton_partenaire',
  phrases_a_trous: 'tu_preferes'
};

function normalizeText(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

const legacyQuestionsMemo = ALL_QUESTIONS.map((question) => {
  const game = legacyGameMap[question.game];
  if (!game) return null;
  const mode = question.theme === 'hot'
    ? ['hot', 'hard']
    : question.theme === 'hard'
      ? ['classique', 'hard']
      : ['classique', 'soft'];
  const tags = [...question.tags, `niveau_${question.level}`];
  let cible: QuestionItem['cible'] = 'joueur_actuel';
  if (/\b(gauche|droite|à côté|personne désignée|joueur désigné)\b/i.test(question.text)) {
    cible = 'joueur_designe';
  } else if (question.type === 'never' || question.type === 'vote') {
    cible = 'tout_le_groupe';
  } else if (/^Qui (dans le groupe|est|a)/i.test(question.text)) {
    cible = 'tout_le_groupe';
  }
  if (question.game === 'connais_ton_partenaire' || question.tags.includes('couple')) cible = 'couple';
  const typeMap: Record<string, QuestionType> = { question: 'question', never: 'never', defi: 'defi', dilemme: 'dilemme', action: 'defi', vote: 'question', purete: 'question', trous: 'dilemme', '10mais': 'dilemme', confession: 'confession', couple: 'question' };
  return { id: `legacy-${question.id}`, texte: question.text, jeu: [game], tags, cible, type: typeMap[question.type] ?? 'question', niveau: question.level, mode } as QuestionItem;
}).filter((question): question is QuestionItem => question !== null);

const uniqueLegacyPool = [...questions, ...legacyQuestionsMemo].filter((question, index, all) => {
  const key = normalizeText(question.texte);
  return all.findIndex((item) => normalizeText(item.texte) === key) === index;
});

const poolCache = new Map<string, QuestionItem[]>();

function legacyToQuestionItemUnused(question: (typeof ALL_QUESTIONS)[number]): QuestionItem | null {
  const game = legacyGameMap[question.game];
  if (!game) return null;

  const mode = question.theme === 'hot'
    ? ['hot', 'hard']
    : question.theme === 'hard'
      ? ['classique', 'hard']
      : ['classique', 'soft'];
  const tags = [...question.tags, `niveau_${question.level}`];
  let cible: QuestionItem['cible'] = 'joueur_actuel';
  if (/\b(gauche|droite|à côté|personne désignée|joueur désigné)\b/i.test(question.text)) {
    cible = 'joueur_designe';
  } else if (question.type === 'never' || question.type === 'vote') {
    cible = 'tout_le_groupe';
  } else if (/^Qui (dans le groupe|est|a)/i.test(question.text)) {
    cible = 'tout_le_groupe';
  }
  if (question.game === 'connais_ton_partenaire' || question.tags.includes('couple')) cible = 'couple';

  const typeMap: Record<string, QuestionType> = {
    question: 'question',
    never: 'never',
    defi: 'defi',
    dilemme: 'dilemme',
    action: 'defi',
    vote: 'question',
    purete: 'question',
    trous: 'dilemme',
    '10mais': 'dilemme',
    confession: 'confession',
    couple: 'question'
  };

  return {
    id: `legacy-${question.id}`,
    texte: question.text,
    jeu: [game],
    tags,
    cible,
    type: typeMap[question.type] ?? 'question',
    niveau: question.level,
    mode
  };
}

export function getQuestionsForGame(gameId: GameId, options?: {
  allowHot?: boolean;
  allowAlcohol?: boolean;
  allowCouple?: boolean;
  levels?: number[];
  selectedTags?: string[];
}): QuestionItem[] {
  const key = JSON.stringify([gameId, options?.allowHot, options?.allowAlcohol, options?.allowCouple, options?.levels, options?.selectedTags]);
  const cached = poolCache.get(key);
  if (cached) return cached;

  const result = uniqueLegacyPool.filter((question) => {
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
  poolCache.set(key, result);
  return result;
}

export function getMixedQuestions(options?: {
  allowHot?: boolean;
  allowAlcohol?: boolean;
  allowCouple?: boolean;
  levels?: number[];
  selectedTags?: string[];
}, gameIdsOverride?: readonly GameId[]): QuestionItem[] {
  const gameIds: readonly GameId[] = gameIdsOverride ?? [
    'verite_ou_bois',
    'action_ou_verite',
    'je_nai_jamais',
    'qui_dans_le_groupe',
    'pour_combien',
    'tu_preferes'
  ];
  const combined = gameIds.flatMap((gameId) => getQuestionsForGame(gameId, options));
  const seen = new Set<string>();
  return combined.filter((question) => {
    const key = normalizeText(question.texte);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function pickRandomQuestion(questions: QuestionItem[], excludeIds: string[] = []): QuestionItem | null {
  const candidates = questions.filter((question) => !excludeIds.includes(question.id));
  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}
