import type { QuestionItem } from '@/lib/types';

export const questions: QuestionItem[] = [
  {
    id: 'q1',
    texte: 'Quelle est la chose la plus embarrassante qui te soit arrivée en soirée ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q2',
    texte: 'As-tu déjà flirté avec le/la partenaire d’un(e) ami(e) ? Dans quelles circonstances ?',
    jeu: ['verite_ou_bois'],
    tags: ['personnel', 'niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 2,
    mode: ['classique', 'hot']
  },
  {
    id: 'q151',
    texte: "Je n'ai jamais chanté à tue-tête dans ma voiture une chanson honteuse.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q152',
    texte: "Je n'ai jamais mangé seul(e) au restaurant et trouvé ça agréable.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q153',
    texte: "Je n'ai jamais dormi avec mes chaussettes et refusé de les enlever.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q154',
    texte: "Je n'ai jamais raté mon arrêt parce que j'étais sur mon téléphone.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q155',
    texte: "Je n'ai jamais regardé une série entière en moins de 48h.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q156',
    texte: "Je n'ai jamais fait semblant de ne pas avoir vu un message pour avoir le temps de réfléchir.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q157',
    texte: "Je n'ai jamais mangé directement dans la casserole pour éviter de faire la vaisselle.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q158',
    texte: "Je n'ai jamais bu du jus de fruits directement à la brique.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q159',
    texte: "Je n'ai jamais menti à un médecin par gêne sur ma consommation d'alcool.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q160',
    texte: "Je n'ai jamais snobé un appel et rappelé 30 minutes après en faisant semblant d'être très occupé.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q161',
    texte: "Je n'ai jamais pleuré devant un film d'animation.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q162',
    texte: "Je n'ai jamais pris une photo de mon assiette au restaurant avant de manger.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q163',
    texte: "Je n'ai jamais fait du shopping en ligne à 2h du matin et regretté le lendemain.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q164',
    texte: "Je n'ai jamais coupé la file d'attente en trouvant une excuse valable.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q165',
    texte: "Je n'ai jamais oublié le prénom de quelqu'un à qui je venais d'être présenté(e).",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q166',
    texte: "Je n'ai jamais dormi plus de 12h d'affilée un jour de semaine.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q167',
    texte: "Je n'ai jamais sauté un repas parce que j'avais la flemme de cuisiner.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q168',
    texte: "Je n'ai jamais fabriqué une excuse en béton pour éviter une réunion de famille.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q169',
    texte: "Je n'ai jamais suivi quelqu'un sur les réseaux uniquement parce qu'il/elle était beau/belle.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q170',
    texte: "Je n'ai jamais menti sur ma situation professionnelle lors d'un premier rendez-vous.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q171',
    texte: "Je n'ai jamais pris une décision importante en tirant à pile ou face.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q172',
    texte: "Je n'ai jamais recyclé un cadeau reçu en le redonnant à quelqu'un d'autre.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q173',
    texte: "Je n'ai jamais fait semblant de comprendre une blague que je n'ai pas saisie.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q174',
    texte: "Je n'ai jamais inventé un rendez-vous fictif pour partir plus tôt d'une soirée.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q175',
    texte: "Je n'ai jamais re-posté quelque chose sur les réseaux sans l'avoir entièrement lu.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','classique','niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q176',
    texte: "Je n'ai jamais coupé les ponts avec quelqu'un sans jamais lui expliquer pourquoi.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q177',
    texte: "Je n'ai jamais quitté un emploi sur un coup de tête sans plan B.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q178',
    texte: "Je n'ai jamais eu des sentiments pour quelqu'un déjà en couple.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q179',
    texte: "Je n'ai jamais fait quelque chose dont j'ai eu honte le lendemain matin.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q180',
    texte: "Je n'ai jamais menti à quelqu'un que j'aimais pour le protéger et ça s'est mal terminé.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q181',
    texte: "Je n'ai jamais eu une période de ma vie dont je ne veux absolument pas parler.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q182',
    texte: "Je n'ai jamais gardé le secret sur quelque chose qui aurait pu blesser un(e) ami(e).",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q183',
    texte: "Je n'ai jamais eu une dispute qui a failli me coûter une amitié importante.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q184',
    texte: "Je n'ai jamais agi différemment selon les personnes présentes autour de moi.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q185',
    texte: "Je n'ai jamais eu une conversation qui m'a totalement remis en question.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q186',
    texte: "Je n'ai jamais regretté de n'avoir pas dit \"je t'aime\" à quelqu'un avant qu'il soit trop tard.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q187',
    texte: "Je n'ai jamais eu besoin de quelqu'un et je ne l'ai pas dit.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q188',
    texte: "Je n'ai jamais fait confiance à quelqu'un qui m'a trahi et je ne m'y attendais pas.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q189',
    texte: "Je n'ai jamais souffert en silence pour ne pas inquiéter ceux que j'aime.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q190',
    texte: "Je n'ai jamais pris la décision de m'éloigner de quelqu'un que j'aimais vraiment pour mon bien.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q191',
    texte: "Je n'ai jamais eu une relation qui m'a changé en profondeur, pas toujours dans le bon sens.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q192',
    texte: "Je n'ai jamais ressenti de la honte pour quelqu'un que j'aime et ça m'a choqué.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q193',
    texte: "Je n'ai jamais eu peur de finir seul(e).",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q194',
    texte: "Je n'ai jamais agi par jalousie et regretté ensuite.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q195',
    texte: "Je n'ai jamais dit \"ça va\" alors que ça n'allait vraiment pas du tout.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','personnel','niveau_2'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q196',
    texte: "Je n'ai jamais eu une relation intime dans un lieu public ou semi-public.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','hot','adulte','niveau_3'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q197',
    texte: "Je n'ai jamais embrassé quelqu'un de ce groupe.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','hot','adulte','niveau_3'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q198',
    texte: "Je n'ai jamais passé la nuit avec quelqu'un que je connaissais depuis moins d'une journée.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','hot','adulte','niveau_3'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q199',
    texte: "Je n'ai jamais eu une attirance pour quelqu'un du même sexe même une seule fois.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','hot','adulte','niveau_3'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q200',
    texte: "Je n'ai jamais envoyé une photo ou un message que je ne montrerais jamais à ma famille.",
    jeu: ['je_nai_jamais'],
    tags: ['jamais','hot','adulte','niveau_3'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q3',
    texte: 'Quelle est ta plus grande limite au lit que tu ne franchirais jamais ?',
    jeu: ['verite_ou_bois'],
    tags: ['hot', 'niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 3,
    mode: ['hot']
  },
  {
    id: 'q4',
    texte: 'Fais le meilleur bruit d’animal pendant 30 secondes.',
    jeu: ['action_ou_verite'],
    tags: ['ridicule', 'niveau_1', 'gage'],
    cible: 'joueur_designe',
    type: 'defi',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q5',
    texte: 'Appelle quelqu’un dans ta liste de contacts et chante "Joyeux Anniversaire".',
    jeu: ['action_ou_verite'],
    tags: ['ridicule', 'niveau_2', 'gage'],
    cible: 'joueur_designe',
    type: 'defi',
    niveau: 2,
    mode: ['classique']
  },
  {
    id: 'q6',
    texte: 'Mange quelque chose de bizarre que le groupe choisit pour toi.',
    jeu: ['action_ou_verite', 'pour_combien'],
    tags: ['ridicule', 'niveau_2'],
    cible: 'joueur_designe',
    type: 'defi',
    niveau: 2,
    mode: ['classique']
  },
  {
    id: 'q7',
    texte: 'Je n’ai jamais chanté à tue-tête dans ma voiture une chanson honteuse.',
    jeu: ['je_nai_jamais'],
    tags: ['jamais', 'classique', 'niveau_1'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q8',
    texte: 'Je n’ai jamais envoyé un message compromettant à la mauvaise personne.',
    jeu: ['je_nai_jamais', 'verite_ou_bois'],
    tags: ['hot', 'niveau_3'],
    cible: 'tout_le_groupe',
    type: 'never',
    niveau: 3,
    mode: ['hot']
  },
  {
    id: 'q9',
    texte: 'Qui dans le groupe serait le premier éliminé dans un film d’horreur ?',
    jeu: ['qui_dans_le_groupe'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'tout_le_groupe',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q10',
    texte: 'Qui dans le groupe est le/la plus séduisant(e) sans s’en rendre compte ?',
    jeu: ['qui_dans_le_groupe'],
    tags: ['hot', 'niveau_3'],
    cible: 'tout_le_groupe',
    type: 'question',
    niveau: 3,
    mode: ['hot']
  },
  {
    id: 'q11',
    texte: 'Pour combien tu mangerais une cuillère de mayonnaise pure devant tout le monde ?',
    jeu: ['pour_combien'],
    tags: ['ridicule', 'niveau_1'],
    cible: 'joueur_designe',
    type: 'dilemme',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q12',
    texte: 'Pour combien tu enlèverais un vêtement ?',
    jeu: ['pour_combien'],
    tags: ['hot', 'niveau_3'],
    cible: 'joueur_designe',
    type: 'dilemme',
    niveau: 3,
    mode: ['hot']
  },
  {
    id: 'q13',
    texte: 'Quel est le repas préféré de ton/ta partenaire ?',
    jeu: ['connais_ton_partenaire'],
    tags: ['couple', 'niveau_1'],
    cible: 'couple',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q14',
    texte: 'Quelle est la chose qu’il/elle adore que tu fasses pour lui/elle ?',
    jeu: ['connais_ton_partenaire'],
    tags: ['couple', 'hot', 'niveau_3'],
    cible: 'couple',
    type: 'question',
    niveau: 3,
    mode: ['hot']
  },
  {
    id: 'q15',
    texte: 'Tu préfères : Ne plus jamais boire d’alcool OU ne plus jamais manger de sucre ?',
    jeu: ['tu_preferes'],
    tags: ['dilemme', 'niveau_1'],
    cible: 'joueur_designe',
    type: 'dilemme',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q16',
    texte: 'Tu préfères : Une nuit incroyable sans lendemain OU une vie de routine correcte ?',
    jeu: ['tu_preferes'],
    tags: ['hot', 'niveau_3'],
    cible: 'joueur_designe',
    type: 'dilemme',
    niveau: 3,
    mode: ['hot']
  }
  // -- QUESTIONS PARTIE 1 (importées depuis questions_part1.md)
  ,
  {
    id: 'q001',
    texte: 'Quelle est la chose la plus embarrassante qui te soit arrivée dans un transport en commun ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q002',
    texte: "Quel est le mensonge le plus récent que tu as dit à quelqu'un de ce groupe ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q003',
    texte: "As-tu déjà fait semblant d'être occupé(e) pour éviter une conversation ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q004',
    texte: 'Quelle est la chose la plus puérile que tu fasses encore à ton âge ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q005',
    texte: 'As-tu un objet honteux que tu caches quand des gens viennent chez toi ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q006',
    texte: 'Quel est le truc le plus bizarre que tu aies googlé cette semaine ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q007',
    texte: "As-tu déjà fait semblant de ne pas voir quelqu'un dans la rue pour éviter de lui parler ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q008',
    texte: "Quelle est ta pire excuse pour ne pas aller au sport ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q009',
    texte: "As-tu déjà pleuré devant une pub à la télé ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q010',
    texte: "Quel est le plat que tu commandes systématiquement au restaurant pour faire genre alors que tu préfères autre chose ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q011',
    texte: "As-tu déjà volé quelque chose, même un truc ridicule comme un stylo de bureau ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q012',
    texte: "Quelle est la chanson que tu connais entièrement mais que tu n'assumes pas ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q013',
    texte: "As-tu déjà menti sur ton niveau dans une activité pour impressionner quelqu'un ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q014',
    texte: "Quel est ton surnom le plus honteux que quelqu'un t'a donné ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q015',
    texte: "As-tu déjà snobé quelqu'un sciemment et regretté ensuite ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q016b',
    texte: 'Quelle est la peur la plus irrationnelle que tu aies encore aujourd\'hui ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique', 'groupe', 'niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau: 1,
    mode: ['classique']
  },
  {
    id: 'q017',
    texte: 'As-tu déjà commandé de la nourriture pour une quantité qui suffirait pour deux personnes alors que tu étais seul(e) ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q018',
    texte: 'Quel est le reality show que tu regardes en secret ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q019',
    texte: 'As-tu déjà suivi quelqu\'un en voiture ou à pied par curiosité ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q020',
    texte: 'Quelle est la blague nulle que tu ressors systématiquement ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q021',
    texte: "As-tu déjà oublié un anniversaire important et improvisé une excuse ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q022',
    texte: "Quel est le truc le plus nul que tu aies acheté sur un coup de tête ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q023',
    texte: "As-tu déjà commencé un régime qui n'a duré que 3 jours ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q024',
    texte: 'Quelle est la chose la plus longue que tu aies procrastinée ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q025',
    texte: "As-tu déjà fini la nuit chez quelqu'un que tu connaissais à peine ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q026',
    texte: 'Quelle est la chose la plus enfantine que tu aies faite récemment ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q027',
    texte: "As-tu déjà menti sur ton âge pour paraître plus jeune ou plus vieux ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q028',
    texte: 'Quel est le défaut que tu reconnais le plus facilement chez toi ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q029',
    texte: "As-tu déjà snobé une invitation et regretté de ne pas y être allé(e) ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q030',
    texte: "Quelle est la chose la plus dramatique que tu aies faite pour attirer l'attention ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q031',
    texte: "As-tu déjà utilisé la maladie comme excuse alors que tu allais très bien ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q032',
    texte: 'Quel est le truc le plus stupide que tu aies fait par bravade devant des gens ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q033',
    texte: "As-tu déjà copié sur quelqu'un à l'école ou au travail sans t'en vanter ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q034',
    texte: 'Quelle est ta pire habitude que tu ne veux pas changer ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q035',
    texte: "As-tu déjà raconté une histoire inventée et oublié que c'était faux par la suite ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q036',
    texte: "Quel est l'endroit le plus bizarre où tu t'es endormi(e) ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q037',
    texte: "As-tu déjà envoyé un message au mauvais destinataire ? Lequel ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q038',
    texte: "Quelle est la chose que tu fais seul(e) et que tu ne ferais jamais devant quelqu'un ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q039',
    texte: 'As-tu déjà dépensé de l\'argent que tu n\'avais pas pour paraître à ton avantage ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q040',
    texte: "Quel est le truc le plus bête que tu aies cru longtemps avant de réaliser que c'était faux ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q041',
    texte: "As-tu déjà zappé une sortie en donnant une excuse bidon pour rester dans ton canapé ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q042',
    texte: "Quelle est la règle que tu ne respectes jamais mais que tu ferais semblant de respecter devant les bons élèves ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q043',
    texte: "As-tu déjà essayé de rendre quelqu'un jaloux délibérément ? Comment ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q044',
    texte: 'Quel est ton film "coupable" que tu peux voir 10 fois de suite ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q045',
    texte: "As-tu déjà snoopé dans les affaires ou le téléphone de quelqu'un ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q046',
    texte: 'Quelle est la chose la plus longue que tu aies gardée sans la laver ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q047',
    texte: "As-tu déjà fait semblant d'aimer un cadeau que tu trouvais vraiment nul ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q048',
    texte: 'Quel est l\'endroit où tu as pleuré et dont tu as honte ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q049',
    texte: "As-tu déjà menti sur ton niveau d'alcool pour qu'on te serve moins ou plus ?",
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q050',
    texte: 'Quelle est ta manie que tout le monde trouve bizarre mais que tu assumes ?',
    jeu: ['verite_ou_bois'],
    tags: ['classique','groupe','niveau_1'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:1,
    mode: ['classique']
  },
  {
    id: 'q051',
    texte: "Quelle est la chose dont tu n'es pas fier(e) dans ta vie mais dont tu ne parles jamais ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q052',
    texte: "Quel est ton plus grand regret de l'année écoulée ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q053',
    texte: "Est-ce qu'il y a quelqu'un dans ta vie à qui tu dois des excuses mais que tu ne les as pas données ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q054',
    texte: "Quelle est la décision la plus difficile que tu aies prise seul(e) ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q055',
    texte: "As-tu déjà été vraiment jaloux(se) d'un(e) ami(e) et ça t'a changé envers lui/elle ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q056',
    texte: "Quelle est la chose que tu aurais faite différemment dans ta dernière relation ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q057',
    texte: "Quel est le secret que tu gardes depuis le plus longtemps ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q058',
    texte: "Y a-t-il quelqu'un que tu as abandonné ou ignoré et qui te manque aujourd'hui ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q059',
    texte: "Quelle est la chose que tu ferais si tu étais sûr(e) de ne pas être jugé(e) ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q060',
    texte: "As-tu déjà eu des pensées dont tu n'es vraiment pas fier(e) sur quelqu'un de proche ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q061',
    texte: "Quel est ton plus grand complexe physique ou psychologique ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q062',
    texte: "As-tu déjà préféré mentir à quelqu'un plutôt que de lui faire de la peine avec la vérité ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q063',
    texte: "Quelle est la chose la plus égoïste que tu aies faite récemment ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q064',
    texte: "As-tu une relation dans ta vie qui te prend plus d'énergie qu'elle ne t'en donne ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q065',
    texte: "Quel est le souvenir que tu voudrais effacer si tu pouvais ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q066',
    texte: "As-tu déjà eu envie de tout plaquer et de repartir de zéro ? Pourquoi ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q067',
    texte: "Quelle est la chose que tu n'as jamais dite à tes parents et que tu ne leur diras probablement jamais ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q068',
    texte: "Quel est le conseil que tu donnes aux autres mais que tu ignores pour toi-même ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q069',
    texte: "As-tu déjà changé d'avis sur quelqu'un du tout au tout en bien ou en mal ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q070',
    texte: "Quelle est la période de ta vie dont tu n'aimes pas parler ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q071',
    texte: "As-tu déjà fait confiance à quelqu'un qui t'a trahi ? Comment tu t'en es sorti(e) ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q072',
    texte: "Quel est le rêve que tu n'as pas encore abandonné même si tout le monde pense que c'est fini ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q073',
    texte: "As-tu déjà pris une décision importante que tu as regrettée pendant plus d'un an ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q074',
    texte: "Quelle est la chose la plus courageuse que tu aies faite sans que personne le sache ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q075',
    texte: "As-tu déjà été tellement en colère que tu as dit quelque chose d'irréparable ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q076',
    texte: "Quelle est la chose que tu aurais voulu savoir avant d'entrer dans ta relation actuelle ou passée ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q077',
    texte: "Y a-t-il quelqu'un que tu ne peux pas pardonner, même en essayant ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q078',
    texte: "Quel est le mensonge le plus long que tu aies entretenu avec quelqu'un de proche ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q079',
    texte: "As-tu déjà eu honte d'un(e) ami(e) en public et ça t'a choqué de ta propre réaction ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q080',
    texte: "Quelle est la chose que tu fais quand tu es vraiment seul(e) et triste ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q081',
    texte: "As-tu une peur inavouée qui t'empêche d'avancer dans un domaine de ta vie ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q082',
    texte: "Quel est le truc dont tu es le plus fier(e) mais que tu ne dis jamais par modestie ou pudeur ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q083',
    texte: "As-tu déjà agi par lâcheté dans une situation où tu aurais dû parler ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q084',
    texte: "Quelle est la relation amicale ou amoureuse qui t'a le plus transformé(e) ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q085',
    texte: "As-tu déjà souffert en silence pendant longtemps pour ne pas inquiéter les autres ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q086',
    texte: "Quel est le truc que tu as arrêté de faire récemment et qui te manque ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q087',
    texte: "As-tu déjà envié la vie de quelqu'un au point de comparer la tienne en permanence ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q088',
    texte: "Quelle est la chose que tu t'es interdit(e) de faire à cause du regard des autres ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q089',
    texte: "As-tu déjà eu besoin d'aide et tu n'as pas osé la demander ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q090',
    texte: "Quel est le souvenir d'enfance qui te revient souvent sans que tu saches pourquoi ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q091',
    texte: "As-tu déjà blessé quelqu'un sans le faire exprès et tu ne sais pas comment réparer ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q092',
    texte: "Quelle est la chose que tu n'arrêtes pas de remettre à demain depuis des mois ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q093',
    texte: "As-tu déjà abandonné quelqu'un dans un moment difficile parce que c'était trop lourd pour toi ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q094',
    texte: "Quel est l'avertissement que quelqu'un t'a donné que tu n'as pas écouté et que tu regrettes ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q095',
    texte: "As-tu une ambition que tu n'oses pas avouer parce qu'elle te semble trop grande ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q096',
    texte: "Quelle est la chose la plus difficile que tu aies surmontée seul(e) ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q097',
    texte: "As-tu déjà sacrifié quelque chose d'important pour quelqu'un qui ne le méritait pas ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q098',
    texte: "Quel est le truc que tu as fait pour une raison que tu n'assumes pas vraiment ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q099',
    texte: "As-tu déjà eu l'impression de jouer un rôle plutôt que d'être toi-même dans une relation ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q100',
    texte: "Quelle est la chose que tu n'arrêtes pas de te répéter pour te convaincre que tu vas bien ?",
    jeu: ['verite_ou_bois'],
    tags: ['personnel','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q101',
    texte: 'Quelle est la chose la plus folle que tu aies faite pendant une soirée ?',
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q102',
    texte: "As-tu déjà flirté avec l'ex d'un(e) ami(e) ? Dans quelles circonstances ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q103',
    texte: 'Quelle est la pire soirée de ta vie et pourquoi ?',
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q104',
    texte: "As-tu déjà trahi la confiance d'un(e) ami(e) même légèrement ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q105',
    texte: "Quelle est la chose que tu fais quand tu es ivre et que tu assumes à peine sobre ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q106',
    texte: "As-tu déjà vomi dans un endroit improbable lors d'une soirée ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q107',
    texte: "Quel est le truc le plus embarrassant que tu aies fait ivre devant quelqu'un d'important ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q108',
    texte: "As-tu déjà embrassé quelqu'un d'un groupe d'amis et gardé le secret ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q109',
    texte: "Quelle est la blague de mauvais goût que tu as faite et qui a mal tourné ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q110',
    texte: "As-tu déjà fini une soirée dans un endroit totalement inattendu ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q111',
    texte: "Quelle est la chose que tu ne te rappelles pas avoir faite en soirée mais qu'on t'a racontée après ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q112',
    texte: "As-tu déjà eu un crush sur quelqu'un dans ce groupe ? (Maintenant ou avant.)",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q113',
    texte: "Quelle est la chose la plus maladroite que tu aies faite pour séduire quelqu'un ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q114',
    texte: "As-tu déjà dit \"on reste amis\" en sachant pertinemment que c'était faux ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q115',
    texte: 'Quelle est la soirée où tu as eu le plus de courage d\'un seul coup ?',
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q116',
    texte: "As-tu déjà volé la vedette à quelqu'un lors d'une soirée (volon. ou non) ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q117',
    texte: 'Quel est le truc le plus dramatique que tu aies fait après une rupture ?',
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q118',
    texte: 'As-tu déjà pleuré dans une soirée devant tout le monde ?',
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q119',
    texte: 'Quelle est la chose la plus impulsive que tu aies faite un soir sous l\'influence de l\'alcool ?',
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q120',
    texte: 'As-tu déjà eu une dispute mémorable lors d\'une soirée ? Avec qui ? ',
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q121',
    texte: "Quelle est la chose que tu ferais cette nuit si tu savais que personne ne s'en souvient demain ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q122',
    texte: "As-tu déjà disparu d'une soirée sans dire au revoir à personne ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q123',
    texte: "Quel est le truc le plus courageux que tu aies fait lors d'une soirée pour épater quelqu'un ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q124',
    texte: "As-tu déjà fini la soirée à consoler quelqu'un alors que tu n'étais pas en état toi-même ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q125',
    texte: "Quelle est la chose la plus inattendue qui se soit passée lors d'une soirée à laquelle tu participais ?",
    jeu: ['verite_ou_bois'],
    tags: ['amis','groupe','niveau_2'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:2,
    mode: ['classique']
  },
  {
    id: 'q126',
    texte: 'Quelle est la chose la plus osée que tu aies faite dans un lieu public ?',
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q127',
    texte: "As-tu déjà eu une attirance pour quelqu'un que tu n'aurais vraiment pas dû ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q128',
    texte: "Quel est ton plus grand fantasme que tu n'as encore jamais réalisé ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q129',
    texte: "As-tu déjà flirté avec le/la partenaire d'un(e) ami(e) ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q130',
    texte: 'Quelle est la chose la plus folle que tu aies faite au lit ou en dehors ?',
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q131',
    texte: "As-tu déjà eu un rêve érotique avec quelqu'un de ton entourage immédiat ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q132',
    texte: "Quel est l'endroit le plus insolite où tu as eu une relation intime ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q133',
    texte: "As-tu déjà envoyé des messages ou photos compromettants à la mauvaise personne ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q134',
    texte: "Quelle est la chose qui t'excite mais dont tu n'es pas entièrement fier(e) ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q135',
    texte: "Dans ce groupe ce soir, si tu devais embrasser quelqu'un, ce serait qui ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q136',
    texte: "As-tu déjà simulé quelque chose ? Dans quelle circonstance ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q137',
    texte: "Quel est ton souvenir le plus hot de ta vie à ce jour ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q138',
    texte: "As-tu déjà trompé quelqu'un ou failli le faire sans l'assumer complètement ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q139',
    texte: "Quelle est ta plus grande curiosité sexuelle que tu n'as pas encore explorée ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q140',
    texte: "As-tu déjà eu une attirance pour quelqu'un du même sexe, même fugace ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q141',
    texte: "Si tu devais noter ta vie intime de 1 à 10, tu mettrais combien et pourquoi ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q142',
    texte: "As-tu déjà eu un rendez-vous qui a dérapé dans le bon sens du terme ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q143',
    texte: "Quelle est la chose que tu aimerais essayer mais que tu n'as jamais osé demander ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q144',
    texte: "As-tu déjà parlé de ta vie intime à quelqu'un présent dans ce groupe ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q145',
    texte: "Quelle est ta limite absolue au lit que tu ne franchiras jamais ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q146',
    texte: "As-tu déjà eu plus d'une relation en même temps même brièvement ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q147',
    texte: "Quelle est la chose la plus directe qu'on t'ait dite sur tes désirs et comment tu as réagi ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q148',
    texte: "As-tu déjà passé la nuit avec quelqu'un après moins de 24h de connaissance ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q149',
    texte: "Quelle est la situation la plus torride dans laquelle tu te sois retrouvé(e) involontairement ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  {
    id: 'q150',
    texte: "As-tu déjà eu une période de ta vie où tu étais vraiment dans ta meilleure forme et pleinement épanoui(e) intimement ?",
    jeu: ['verite_ou_bois'],
    tags: ['hot','adulte','niveau_3'],
    cible: 'joueur_actuel',
    type: 'question',
    niveau:3,
    mode: ['hot']
  },
  // ... (ajout des questions Q021 à Q150 pour Vérité ou Bois)
];
