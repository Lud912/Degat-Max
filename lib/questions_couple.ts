import type { QuestionItem } from '@/lib/types';

export type CoupleSubModeId =
  | 'decouverte_date'
  | 'partenaire_quiz'
  | 'envies_secretes'
  | 'frissons'
  | 'chrono_chaud'
  | 'duel_a_deux'
  | 'des_du_destin';

export interface CoupleQuestion extends QuestionItem {
  coupleMode: CoupleSubModeId;
  hasAlcohol?: boolean;
  hasChrono?: boolean;
}

export interface CoupleSubMode {
  id: CoupleSubModeId;
  title: string;
  description: string;
  alcoholAllowed: boolean;
}

export const COUPLE_SUB_MODES: readonly CoupleSubMode[] = [
  { id: 'decouverte_date', title: 'Découverte / Date', description: 'Questions tendres et amusantes pour mieux se connaître.', alcoholAllowed: true },
  { id: 'partenaire_quiz', title: 'Quiz partenaire', description: 'Devinez les goûts et les réponses de l’autre.', alcoholAllowed: true },
  { id: 'envies_secretes', title: 'Envies secrètes', description: 'Questions intimes avec consentement mutuel.', alcoholAllowed: false },
  { id: 'frissons', title: 'Frissons', description: 'Défis doux et moments sensuels sans forcer.', alcoholAllowed: false },
  { id: 'chrono_chaud', title: 'Chrono chaud', description: 'Cartes chrono avec plage aléatoire.', alcoholAllowed: false },
  { id: 'duel_a_deux', title: 'Duel à deux', description: 'Choix, défis et dilemmes à vivre à deux.', alcoholAllowed: false },
  { id: 'des_du_destin', title: 'Dés du destin', description: 'Un tirage surprise pour décider de la prochaine carte.', alcoholAllowed: false },
];

export const COUPLE_QUESTIONS: readonly CoupleQuestion[] = COUPLE_SUB_MODES.flatMap((mode, modeIndex) => (
  Array.from({ length: 8 }, (_, index): CoupleQuestion => {
    const id = `${mode.id}-${index + 1}`;
    return {
      id,
      texte: getCoupleTemplate(mode.id, index),
      jeu: ['connais_ton_partenaire'],
      tags: ['couple', mode.id, mode.alcoholAllowed ? 'alcool_optionnel' : 'sans_alcool'],
      cible: 'couple',
      type: index % 3 === 0 ? 'defi' : index % 3 === 1 ? 'dilemme' : 'question',
      niveau: ((modeIndex + index) % 3 + 1) as 1 | 2 | 3,
      mode: ['couple', mode.id],
      coupleMode: mode.id,
      hasAlcohol: mode.alcoholAllowed,
      hasChrono: mode.id === 'chrono_chaud',
    };
  })
));

function getCoupleTemplate(mode: CoupleSubModeId, index: number): string {
  const templates: Record<CoupleSubModeId, string[]> = {
    decouverte_date: [
      '{A}, quelle a été ton premier impression de {B} ?',
      'À tour de rôle, partagez un souvenir où vous vous êtes sentis proches.',
      'Choisissez ensemble une prochaine sortie. {A} propose une option, {B} répond.',
      '{A} demande à {B} quel petit geste lui fait le plus plaisir.',
      'Entre vous : quel détail chez l’autre mérite plus de compliments ?',
      'Chacun donne une qualité que l’autre montre rarement.',
      'Planifiez une soirée simple sans téléphone pendant 30 minutes.',
      'Quel a été votre moment préféré depuis que vous êtes ensemble ?',
    ],
    partenaire_quiz: [
      '{A}, devine la réponse de {B} : quelle est sa destination rêvée ?',
      '{B}, devine quelle est la chanson qui fait sourire {A}.',
      'Chacun écrit un choix puis comparez : mer ou montagne ?',
      '{A} pense à une habitude de {B} : {B} doit la deviner.',
      'Parcourez vos photos ensemble et choisissez celle qui représente le mieux votre couple.',
      '{B}, devine un plat que {A} adore manger.',
      'Chacun cite une petite surprise qui ferait plaisir à l’autre.',
      'Qui connaît le mieux l’autre : sur trois réponses, comparez vos résultats.',
    ],
    envies_secretes: [
      '{A} dit une envie romantique modérée que {B} peut accepter ou refuser.',
      'À tour de rôle, partagez une envie avec une limite clairement exprimée.',
      '{B} choisit parmi deux intentions proposées par {A}.',
      'Inventez une nuit spéciale et listez trois choses que vous aimeriez partager.',
      'Chaque partenaire choisit une phrase qui commence par « J’aimerais… » et garde le droit de dire non.',
      '{A} demande à {B} ce qu’il ou elle aimerait découvrir ensemble.',
      'Échangez une proposition intime en restant tous les deux à l’aise.',
      'Fixez une limite commune et trouvez une alternative sans pression.',
    ],
    frissons: [
      '{A} propose un câlin de 20 secondes à {B}, qui peut accepter ou décliner.',
      'Fermez les yeux, tenez-vous la main et restez silencieux pendant 30 secondes.',
      '{B} choisit de tenir la main de {A} ou de faire un compliment plus fort.',
      'Faites un regard complice pendant 20 secondes, sans obligation de poursuivre.',
      '{A} demande à {B} une proximité douce : position assise proche ou main dans la main.',
      'Chantez ou murmurez quelques mots à l’autre, seulement si vous le souhaitez.',
      'Chacun choisit une alternative douce parmi deux options proposées.',
      'Terminez avec un échange consensuel : câlin, compliment ou parole tendre.',
    ],
    chrono_chaud: [
      'Pendant 15 à 90 secondes, {A} raconte une anecdote et {B} écoute sans interrompre.',
      'Pendant le chrono, faites un compliment chacun à tour de rôle.',
      '{A} pose une question, puis {B} répond avant la fin du chrono.',
      'Gardez le contact visuel pendant toute la durée du chrono.',
      'Dans le temps imparti, chacun propose une idée pour votre prochaine soirée.',
      'Fixez votre téléphone de côté et comptez trois choses positives sur votre couple.',
      'Pendant le chrono, inventez ensemble une destination fictive.',
      'Restez proches et échangez une parole douce jusqu’au bip.',
    ],
    duel_a_deux: [
      '{A} et {B} choisissent chacun une option : aventure ou tranquillité.',
      'Duel : qui connaît le mieux l’autre gagne une petite faveur choisie ensemble.',
      '{A} propose deux activités, {B} doit choisir sans négocier.',
      'À tour de rôle, mimez une émotion pendant que l’autre doit la deviner.',
      'Faites une scène courte : retrouvailles, voyage ou premier rendez-vous.',
      'Défiez-vous chacun à proposer un compliment original en 20 secondes.',
      'Votez tous les deux : coucher tard ou lever tôt ?',
      'Qui propose l’idée la plus drôle gagne le droit de choisir la prochaine musique.',
    ],
    des_du_destin: [
      'Le hasard choisit : {A} parle, {B} écoute, puis inversez.',
      'Si le dé est pair, faites un compliment ; sinon, choisissez une musique ensemble.',
      '{A} lance un défi doux : rapprocher les mains ou partager un souvenir.',
      'Le dé impose 3 choix : question, compliment ou geste tendre.',
      '{B} choisit une carte alternative si la proposition ne convient pas.',
      'À chaque lancer, prenez une décision simple : regarder, parler ou écouter.',
      'Le destin propose une question : quel souvenir voulez-vous créer ensuite ?',
      'Terminez avec une alternative choisie ensemble : silence, rire ou balade.',
    ],
  };
  return templates[mode][index];
}

export function getCoupleQuestions(modeIds?: readonly CoupleSubModeId[], allowAlcohol = true): readonly CoupleQuestion[] {
  const selected = modeIds?.length ? new Set(modeIds) : null;
  return COUPLE_QUESTIONS.filter((question) => {
    if (selected && !selected.has(question.coupleMode)) return false;
    if (!allowAlcohol && question.tags.includes('alcool_optionnel')) {
      if (question.coupleMode === 'decouverte_date' || question.coupleMode === 'partenaire_quiz') return false;
    }
    return true;
  });
}
