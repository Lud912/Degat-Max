// ============================================================
// DÉGÀT MAX — Base de données des 1000 questions
// Organisée par jeu, niveau, type
// ============================================================

// Nouveaux IDs fusionnés (v3)
export type GameId =
  | 'verite_ou_defi'
  | 'jai_deja'
  | 'qui_est_le_plus'
  | 'dilemmes'
  | 'couple'
  | 'confessions'
  | 'phrases_a_trous'
  | 'sentence'
  | 'pmu';

// Anciens IDs internes — conservés dans questions[] pour la rétrocompatibilité
export type LegacyGameId =
  | 'verite_ou_bois'
  | 'je_nai_jamais'
  | 'action_ou_verite'
  | 'qui_dans_groupe'
  | 'tu_preferes'
  | 'pour_combien'
  | 'connais_ton_partenaire'
  | 'test_de_purete'
  | 'phrases_a_trous'
  | 'cest_un_10'
  | 'confessions'
  | 'gages_defis'
  | 'debats_votes'
  | 'sentence';

// Mapping legacy → nouveau GameId
export const LEGACY_TO_GAME_ID: Record<LegacyGameId, GameId> = {
  verite_ou_bois:         'verite_ou_defi',
  action_ou_verite:       'verite_ou_defi',
  gages_defis:            'verite_ou_defi',
  je_nai_jamais:          'jai_deja',
  qui_dans_groupe:        'qui_est_le_plus',
  debats_votes:           'qui_est_le_plus',
  tu_preferes:            'dilemmes',
  pour_combien:           'dilemmes',
  cest_un_10:             'dilemmes',
  connais_ton_partenaire: 'couple',
  test_de_purete:         'confessions',
  confessions:            'confessions',
  phrases_a_trous:        'phrases_a_trous',
  sentence:               'sentence',
};

export type Level = 1 | 2 | 3;
export type Theme = 'soft' | 'hard' | 'hot';
export type QuestionType = 'question' | 'never' | 'defi' | 'dilemme' | 'action' | 'vote' | 'purete' | 'trous' | '10mais' | 'confession' | 'couple';

export interface Question {
  id: number;
  text: string;
  game: LegacyGameId;
  level: Level;
  theme: Theme;
  type: QuestionType;
  tags: string[];
  needsPlayers?: boolean;
  isCoupleOnly?: boolean;
}

export const questions: Question[] = [
  // ============================
  // 1. VÉRITÉ OU BOIS — Soft (niveau 1)
  // ============================
  { id: 1, text: "Quelle est la chose la plus bizarre que tu aies cherchée sur YouTube ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique', 'groupe'] },
  { id: 2, text: "As-tu déjà copié les devoirs de quelqu'un d'autre ? Avoue.", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique', 'groupe'] },
  { id: 3, text: "Quel est le mensonge le plus créatif que tu aies inventé pour éviter de sortir ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 4, text: "Quelle est la chose la plus nulle que tu aies achetée sur Internet à 3h du matin ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 5, text: "As-tu déjà dormi en cours ou lors d'une réunion ? Raconte.", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 6, text: "Quelle est la chose la plus puérile que tu aies faite pour attirer l'attention ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 7, text: "As-tu déjà sniffé un vieux vêtement pour voir s'il sentait encore bon ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 8, text: "Quel est ton talent inutile dont personne ne sait rien ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 9, text: "As-tu déjà simulé une urgence pour échapper à une situation gênante ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 10, text: "Quelle est l'excuse la plus ridicule que tu aies donnée pour ne pas aller à la salle de sport ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 11, text: "As-tu déjà commandé une pizza à minuit sans raison valable ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 12, text: "Quelle est la chose la plus embarrassante que tu aies faite devant un crush ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 13, text: "As-tu un pseudo gênant que tu utilises encore ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 14, text: "As-tu déjà chanté devant un miroir en te croyant inarrêtable ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 15, text: "Quelle application sur ton téléphone te ferait honte si quelqu'un la voyait ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 16, text: "As-tu déjà relu une conversation avec toi-même pour t'assurer que tu n'étais pas bizarre ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 17, text: "Quel est le film ou la série la plus nulle que tu aies regardée jusqu'au bout quand même ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 18, text: "As-tu déjà raté quelque chose d'important à cause d'une sieste ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 19, text: "Quel est ton pire souvenir de karaoké ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 20, text: "As-tu déjà envoyé une photo à quelqu'un et regretté immédiatement ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 21, text: "Quelle est la chose la plus gamine que tu fasses quand tu es seul(e) ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 22, text: "As-tu déjà fait semblant de ne pas être chez toi quand quelqu'un sonnait ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 23, text: "Quel est le moment où tu t'es le plus senti(e) stupide ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 24, text: "As-tu déjà inventé une histoire complète pour impressionner quelqu'un ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 25, text: "Quelle est la chose la plus chère que tu aies détruite par accident ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 26, text: "As-tu déjà suivi quelqu'un que tu ne connais pas sur les réseaux pour le stalker ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 27, text: "Quel est le truc le plus ridicule que tu te sois dit à toi-même dans ta tête ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 28, text: "As-tu déjà fait une déclaration qui a été ignorée ? Comment tu as géré ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 29, text: "Quelle est ta dépense la plus inutile du mois dernier ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 30, text: "As-tu déjà mis ton téléphone dans une poche et fait semblant d'avoir reçu un appel ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 31, text: "Quelle est la chose la plus bizarre que tu manges en cachette ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 32, text: "As-tu déjà ri à une blague que tu n'avais pas comprise puis fait semblant de comprendre ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 33, text: "Quel est le truc le plus random dont tu sois fier(e) ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 34, text: "As-tu déjà répondu 'toi aussi' à quelque chose qui n'avait aucun sens ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 35, text: "Quelle est la pire photo de toi qui existe encore quelque part ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 36, text: "As-tu déjà pleuré pour une pub à la télé ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 37, text: "Quel est le facepalm le plus récent que tu aies eu sur toi-même ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 38, text: "As-tu déjà fait une promesse que tu savais dès le départ que tu ne tiendrais pas ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 39, text: "Quelle est l'application de rencontre que tu as essayée et que tu n'assumes pas ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 40, text: "As-tu déjà fait du shopping alimentaire le ventre vide et acheté 3 fois trop ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 41, text: "Quelle est la chose la plus longue que tu aies procrastinée ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 42, text: "As-tu déjà réservé un truc et oublié complètement que tu l'avais réservé ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 43, text: "Quel est le pire conseil que tu aies donné à quelqu'un ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 44, text: "As-tu déjà mangé directement dans le pot de Nutella avec une cuillère ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 45, text: "Quelle est la chose la plus bizarre que tu aies collectionné(e) dans ta vie ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 46, text: "As-tu déjà utilisé 'j'ai pas de réseau' comme excuse alors que tu en avais ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 47, text: "Quel est le truc le plus geek/nerd que tu fasses et que tu n'assumes pas ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 48, text: "As-tu déjà habillé ton animal de compagnie ? (ou voulu le faire ?)", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 49, text: "Quelle est la dépense que tu caches à tes parents ou à ton/ta partenaire ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 50, text: "As-tu déjà fait une liste de résolutions que tu as abandonnée avant le 10 janvier ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 51, text: "Quel est le mot que tu prononces mal depuis des années et que tu viens juste de le réaliser ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 52, text: "As-tu déjà essayé d'apprendre quelque chose sur YouTube et abandonné au premier tutoriel ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 53, text: "Quelle est la chose la plus bizarre que tu aies testée pour perdre du poids ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 54, text: "As-tu déjà voulu rendre service et aggravé la situation ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 55, text: "Quel est le pire trajet en transports que tu aies vécu ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 56, text: "As-tu déjà oublié le prénom de quelqu'un que tu connaissais depuis des années ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 57, text: "Quelle est la photo de groupe la plus gênante où tu apparais ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 58, text: "As-tu déjà eu une discussion dans ta tête qui s'est tellement bien passée que tu t'es énervé(e) contre la mauvaise personne ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 59, text: "Quel est le truc le plus enfantin que tu fasses encore à ton âge ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 60, text: "As-tu déjà reçu un compliment que tu as refusé d'accepter parce que tu savais que c'était faux ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 61, text: "Quelle est la chose la plus absurde que tu aies crue trop longtemps ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 62, text: "As-tu déjà fait un régime qui consistait surtout à supprimer les légumes ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 63, text: "Quel est le moment où tu as eu le plus chaud de honte pour quelqu'un d'autre ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 64, text: "As-tu déjà commenté quelque chose sur les réseaux et supprimé le commentaire 10 secondes après ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 65, text: "Quelle est la chanson que tu connais par cœur mais que tu refuses d'assumer ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 66, text: "As-tu déjà gaffé le vrai prénom de quelqu'un alors que tu utilisais un autre depuis des mois ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 67, text: "Quel est l'achat le plus impulsif que tu n'utilises plus mais que tu gardes quand même ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 68, text: "As-tu déjà fait un faux sourire si longtemps que ta mâchoire faisait mal ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 69, text: "Quelle est la chose la plus étrange que tu aies retrouvée dans ta chambre sans te souvenir de l'avoir achetée ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 70, text: "As-tu déjà fait le tour de ton frigo 5 fois en espérant qu'il y apparaisse quelque chose de nouveau ?", game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },

  // ============================
  // 2. VÉRITÉ OU BOIS — Medium/Hard (niveau 2)
  // ============================
  { id: 71, text: "Quelle est la période de ta vie dont tu parles le moins mais qui t'a le plus construit(e) ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 72, text: "Y a-t-il quelqu'un dans ta vie que tu as blessé(e) sans t'en rendre compte ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 73, text: "Quelle est la chose que tu voudrais que tes parents sachent mais que tu ne leur diras probablement jamais ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 74, text: "As-tu déjà préféré mentir plutôt qu'avoir une conversation difficile ? Avec qui ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 75, text: "Quelle est la version de toi que tu présentes aux autres mais qui ne te ressemble pas vraiment ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 76, text: "Qu'est-ce que tu t'es promis de faire avant tes 30 ans (ou ton prochain cap) ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 77, text: "Y a-t-il quelqu'un dont l'opinion compte encore pour toi alors qu'elle ne devrait plus ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 78, text: "Quelle est la chose dont tu es jaloux(se) chez quelqu'un présent ce soir ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['groupe', 'personnel'] },
  { id: 79, text: "À quel moment de ta vie as-tu eu le plus peur ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 80, text: "Quelle est la décision que tu regrettes le plus mais que tu referais probablement pareil ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 81, text: "Y a-t-il quelque chose que tu fais pour les autres mais pas pour toi-même ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 82, text: "Qu'est-ce qui te manque le plus dans ta vie d'enfant ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 83, text: "Y a-t-il une version de toi d'il y a 5 ans dont tu aurais honte aujourd'hui ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 84, text: "Quelle est la vérité sur toi que peu de personnes connaissent vraiment ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 85, text: "Y a-t-il une relation que tu as sabotée sans le faire exprès ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 86, text: "Quelle est la chose la plus difficile à accepter sur toi-même ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 87, text: "Y a-t-il quelqu'un que tu as rencontré une seule fois et qui t'a marqué(e) à vie ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 88, text: "Quel est le conseil que tu aurais aimé recevoir plus jeune ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 89, text: "Y a-t-il quelque chose que tu n'as jamais fait par peur du regard des autres et que tu regrettes ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 90, text: "Quelle est la chose que tu ferais différemment dans ta dernière relation ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 91, text: "Y a-t-il une amitié qui te manque et que tu aurais pu sauver ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 92, text: "Quelle est la chose que tu as besoin d'entendre mais que tu n'oses pas demander ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 93, text: "Quel est le moment où tu as eu le plus de courage dans ta vie ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 94, text: "Y a-t-il quelque chose que tu gardes pour toi parce que tu penses que personne ne comprendrait ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 95, text: "Quelle est ta plus grande contradiction en tant que personne ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 96, text: "Y a-t-il quelqu'un à qui tu dois dire merci et que tu ne l'as jamais fait ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 97, text: "Quelle est la chose qui te fait le plus peur dans l'avenir ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 98, text: "Y a-t-il un moment dans ta vie où tu t'es senti(e) complètement seul(e) même entouré(e) ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 99, text: "Quel est le plus grand mensonge que tu te racontes à toi-même ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 100, text: "Quelle est la chose que tu caches derrière l'humour ou la légèreté ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 101, text: "Y a-t-il quelque chose que tu aurais voulu dire à quelqu'un qui n'est plus là ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 102, text: "Quel est le moment où tu as réalisé que tu avais vraiment grandi ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 103, text: "Y a-t-il une partie de toi que tu as du mal à aimer ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 104, text: "Quelle est la chose dont tu es le plus fier(e) et que personne ne sait ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 105, text: "Y a-t-il quelque chose que tu fais encore parce que tu t'es fait une image et que tu ne peux plus reculer ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 106, text: "Quel est le rêve que tu as abandonné et que tu penses encore parfois la nuit ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 107, text: "Y a-t-il une personne dont l'absence a changé qui tu es ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 108, text: "Quelle est la chose que tu aurais faite si tu avais su que tu ne pouvais pas échouer ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 109, text: "Y a-t-il quelque chose que tu fais par habitude mais plus par envie ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 110, text: "Quel est le moment précis où tu as réalisé que tu n'étais pas invincible ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 111, text: "Y a-t-il une chose que tu n'as pas faite par amour ou par peur de perdre quelqu'un ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 112, text: "Quelle est la relation dans ta vie qui t'a le plus transformé(e) ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 113, text: "Y a-t-il une conviction que tu avais et que tu as complètement abandonnée ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 114, text: "Quel est le moment le plus vulnérable que tu aies vécu devant quelqu'un ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 115, text: "Y a-t-il quelque chose que tu es en train de fuir en ce moment dans ta vie ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 116, text: "Quelle est la pire période de ta vie et ce qu'elle t'a appris ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 117, text: "Y a-t-il quelqu'un ici ce soir à qui tu aurais quelque chose à dire en privé ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['groupe', 'personnel'] },
  { id: 118, text: "Quel est le moment où tu t'es trahi(e) toi-même ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 119, text: "Y a-t-il une chose dont tu parles aux autres mais que tu n'appliques pas toi-même ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 120, text: "Quelle est la version de toi dont tu es le plus fier(e) à ce jour ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 121, text: "Y a-t-il quelque chose que tu as fait par fierté alors que tu aurais dû demander de l'aide ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 122, text: "Quel est le moment de ta vie où tu as été le plus généreux(se) sans que personne ne le sache ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 123, text: "Y a-t-il une chose que tu portes depuis longtemps et dont tu aurais besoin de te décharger ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 124, text: "Quelle est la conversation que tu reportes depuis trop longtemps ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 125, text: "Y a-t-il quelqu'un dans ce groupe qui sait quelque chose sur toi que tu n'assumes pas complètement ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['groupe', 'personnel'] },
  { id: 126, text: "Quel est le moment où tu t'es senti(e) le plus incompris(e) ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 127, text: "Y a-t-il une chose que tu aurais voulu faire autrement avec quelqu'un de ce groupe ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['groupe', 'personnel'] },
  { id: 128, text: "Quelle est la chose qui t'a brisé(e) et qui t'a pourtant rendu(e) plus fort(e) ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 129, text: "Y a-t-il une erreur que tu as faite deux fois alors que tu savais que c'était une erreur ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 130, text: "Quelle est la chose dont tu as besoin et que tu ne sais pas comment demander ?", game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },

  // ============================
  // 3. VÉRITÉ OU BOIS — Hot (niveau 3)
  // ============================
  { id: 131, text: "Décris en un mot ton style au lit.", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 132, text: "Quel est le compliment le plus osé que tu aies reçu et qui t'a vraiment plu ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 133, text: "As-tu déjà eu une attirance que tu ne t'expliques toujours pas ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 134, text: "Quelle est la chose la plus audacieuse que tu aies proposée à quelqu'un ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 135, text: "As-tu déjà eu une conversation très directe sur tes désirs et regretté de ne pas l'avoir eue plus tôt ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 136, text: "Quelle est la limite que tu as franchie une fois et qui t'a surpris(e) toi-même ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 137, text: "As-tu déjà eu une nuit mémorable dans un contexte complètement inattendu ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 138, text: "Quelle est la chose que tu n'as jamais osée mais à laquelle tu penses encore ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 139, text: "As-tu déjà perdu la tête pour quelqu'un qui n'était pas ton type habituel ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 140, text: "Quelle est la différence principale entre ce que tu montres et ce que tu es vraiment en séduction ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 141, text: "As-tu déjà utilisé quelqu'un pour oublier quelqu'un d'autre ? Que penses-tu maintenant ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 142, text: "Quelle est la chose la plus directe qu'on t'ait dite au lit et comment tu as réagi ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 143, text: "As-tu déjà eu un rapport tellement mauvais que tu ne sais toujours pas comment décrire l'expérience ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 144, text: "Quelle est la chose que tu ferais avec la bonne personne mais que tu n'as jamais encore réalisée ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 145, text: "As-tu déjà simulé quelque chose que tu ne devrais pas avoir simulé ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 146, text: "Quelle est l'expérience qui t'a le plus appris sur toi-même en matière de séduction ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 147, text: "As-tu déjà eu un coup de foudre physique si fort que tu n'arrivais plus à penser clairement ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 148, text: "Quelle est la chose que tu voudrais que ton/ta partenaire initie plus souvent ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 149, text: "As-tu déjà été tellement attiré(e) par quelqu'un que ça t'a rendu(e) maladroit(e) ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 150, text: "Quelle est la question sur ta vie intime à laquelle tu refuserais de répondre même avec de l'alcool ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 151, text: "As-tu déjà menti sur ton nombre de partenaires ? Dans quel sens ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 152, text: "Quelle est la chose la plus impulsive que tu aies faite sous le coup du désir ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 153, text: "As-tu déjà eu des sentiments forts pour quelqu'un dont tu savais que c'était une mauvaise idée ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 154, text: "Quelle est la chose que tu aimes secrètement dans la séduction mais que tu n'avoues jamais ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 155, text: "As-tu déjà eu une relation qui n'était officiellement 'rien' mais où il s'est passé beaucoup de choses ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 156, text: "Quelle est la scène d'un film qui te fait toujours autant d'effet et pourquoi ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 157, text: "As-tu déjà eu une tension avec quelqu'un dans ce groupe ce soir ou par le passé ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte', 'groupe'] },
  { id: 158, text: "Quelle est la chose la plus directe que tu aies demandée à un(e) partenaire ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 159, text: "As-tu un type physique secret que tu n'assumes pas complètement ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 160, text: "Quelle est la chose que tu penses à chaque fois que tu rencontres quelqu'un de nouveau mais que tu ne dis jamais ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 161, text: "As-tu déjà eu envie de quelqu'un à qui tu n'aurais jamais dû penser ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 162, text: "Quelle est ta définition personnelle d'une nuit parfaite ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 163, text: "As-tu déjà joué la carte de la jalousie volontairement ? Ça a marché ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 164, text: "Quelle est la chose dont tu as besoin en séduction que tu n'obtiens pas assez ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 165, text: "As-tu déjà été le/la 'villain' d'une histoire romantique ? Raconte.", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 166, text: "Quelle est la chose qui t'attire instantanément chez quelqu'un que tu vois pour la première fois ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 167, text: "As-tu déjà eu une relation qui n'aurait jamais dû commencer mais que tu ne regrettes quand même pas ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 168, text: "Quelle est la chose la plus honnête que tu puisses dire sur ta vie amoureuse là maintenant ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 169, text: "As-tu déjà été jaloux(se) d'un(e) ami(e) pour une raison romantique sans jamais le dire ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 170, text: "Quelle est la chose que tu assumes maintenant sur toi-même et que tu cachais avant ?", game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },

  // ============================
  // 4. JE N'AI JAMAIS — Soft (niveau 1)'
  // ============================
  { id: 171, text: "Je n'ai jamais passé toute une journée en pyjama sans honte.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 172, text: "Je n'ai jamais commandé de la nourriture dans deux restos différents pour le même repas.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 173, text: "Je n'ai jamais regardé un film d'horreur seul(e) avec toutes les lumières allumées.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 174, text: "Je n'ai jamais refusé un appel en voyant qui appelait et répondu par SMS 'je peux pas parler'.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 175, text: "Je n'ai jamais mis des photos en favori sur Instagram pour les retrouver plus tard.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 176, text: "Je n'ai jamais fait semblant de comprendre une blague et rigolé quand même.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 177, text: "Je n'ai jamais mangé directement dans la casserole pour éviter la vaisselle.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 178, text: "Je n'ai jamais regardé le profil d'un(e) ex sur les réseaux sans raison valable.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 179, text: "Je n'ai jamais gardé un vêtement que je n'avais jamais mis depuis 3 ans 'au cas où'.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 180, text: "Je n'ai jamais envoyé un message au mauvais destinataire.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 181, text: "Je n'ai jamais cherché ma réponse dans les étoiles ou les horoscopes.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 182, text: "Je n'ai jamais dit 'je suis en route' alors que je n'étais pas encore sorti(e) de chez moi.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 183, text: "Je n'ai jamais mangé quelque chose tombé par terre avec la règle des 5 secondes.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 184, text: "Je n'ai jamais regardé le même épisode d'une série plus de 3 fois.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 185, text: "Je n'ai jamais menti sur ma localisation à mes parents.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 186, text: "Je n'ai jamais répondu 'ça va' alors que ça n'allait pas.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 187, text: "Je n'ai jamais failli être surpris(e) à stalker quelqu'un sur les réseaux.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 188, text: "Je n'ai jamais raté une sortie uniquement pour rester chez moi à rien faire.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 189, text: "Je n'ai jamais pleuré devant un dessin animé.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 190, text: "Je n'ai jamais commencé un régime le lundi et l'abandonné le mercredi.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 191, text: "Je n'ai jamais chanté à tue-tête dans ma voiture en me croyant vu par personne.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 192, text: "Je n'ai jamais commandé beaucoup plus que prévu parce que j'avais faim en regardant le menu.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 193, text: "Je n'ai jamais ajouté quelqu'un sur les réseaux juste pour voir ce qu'il/elle faisait.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 194, text: "Je n'ai jamais inventé un ami imaginaire pour éviter une obligation sociale.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 195, text: "Je n'ai jamais pris une bonne résolution le 31 décembre et l'oublié le 2 janvier.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 196, text: "Je n'ai jamais eu une discussion imaginaire avec quelqu'un sous la douche.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 197, text: "Je n'ai jamais utilisé 'je travaille' comme excuse pour ne pas sortir.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 198, text: "Je n'ai jamais payé un abonnement que j'ai oublié d'utiliser pendant 3 mois.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 199, text: "Je n'ai jamais regardé un film en avance rapide parce que je n'avais plus la patience.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 200, text: "Je n'ai jamais prétendu ne pas avoir vu un message pour avoir plus de temps avant de répondre.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 201, text: "Je n'ai jamais textoté quelqu'un qui était dans la même pièce que moi.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 202, text: "Je n'ai jamais payé le prix fort pour quelque chose que j'aurais pu avoir moins cher avec 10 minutes de recherche.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 203, text: "Je n'ai jamais mis le réveil 15 minutes en avance juste pour le snooze.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 204, text: "Je n'ai jamais brûlé quelque chose dans une poêle par inattention.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 205, text: "Je n'ai jamais mis quelqu'un en mode avion pour éviter ses appels.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 206, text: "Je n'ai jamais porté des chaussettes dépareillées et assumé.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 207, text: "Je n'ai jamais refusé de partager ma nourriture et prétendu que c'était mon dernier morceau.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 208, text: "Je n'ai jamais passé plus de 30 minutes à choisir quoi regarder sans rien trouver.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 209, text: "Je n'ai jamais menti sur combien de verres j'avais bus.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'alcool'] },
  { id: 210, text: "Je n'ai jamais fait semblant de recevoir un appel pour fuir une conversation.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 211, text: "Je n'ai jamais été surpris(e) à chanter devant mon miroir.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 212, text: "Je n'ai jamais pleuré en regardant une cérémonie de remise de prix sportive.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 213, text: "Je n'ai jamais essayé de me rappeler les paroles d'une chanson et inventé celles que je ne connaissais pas.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 214, text: "Je n'ai jamais fait semblant de chercher mon téléphone pour éviter le contact visuel.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 215, text: "Je n'ai jamais accepté de faire quelque chose juste pour ne pas décevoir quelqu'un.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 216, text: "Je n'ai jamais commencé un livre et arrêté après 2 pages.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 217, text: "Je n'ai jamais mangé de la pizza froide au petit-déjeuner et trouvé ça excellent.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 218, text: "Je n'ai jamais refait le même chemin dans un magasin après avoir oublié quelque chose.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 219, text: "Je n'ai jamais parlé à mon animal de compagnie comme à une vraie personne.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 220, text: "Je n'ai jamais essayé de faire quelque chose seul(e) parce que c'était trop long d'expliquer.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 221, text: "Je n'ai jamais utilisé une appli de fitness plus de 3 jours consécutifs.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 222, text: "Je n'ai jamais regardé des vidéos de compilations de chutes pendant plus d'une heure.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 223, text: "Je n'ai jamais commandé de la nourriture juste pour le livreur.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 224, text: "Je n'ai jamais prétendu avoir lu un livre alors que je n'ai vu que l'adaptation ciné.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 225, text: "Je n'ai jamais laissé un message vocal se terminer sans savoir quoi dire.", game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },

  // ============================
  // 5. JE N'AI JAMAIS — Medium/Hard (niveau 2)'
  // ============================
  { id: 226, text: "Je n'ai jamais fait quelque chose d'important sans en parler à qui que ce soit.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 227, text: "Je n'ai jamais eu un ami(e) que j'admirais en secret.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 228, text: "Je n'ai jamais pris une décision importante sous le coup de la colère et ne l'avoir jamais regretté.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 229, text: "Je n'ai jamais dit 'je t'aime' sans le penser vraiment.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 230, text: "Je n'ai jamais gardé un secret qui me pesait depuis plus d'un an.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 231, text: "Je n'ai jamais changé mon opinion sur quelqu'un du tout au tout en une seule conversation.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 232, text: "Je n'ai jamais eu une période de ma vie où j'ai dû repartir de zéro.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 233, text: "Je n'ai jamais voyagé seul(e) pour m'éclaircir les idées.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 234, text: "Je n'ai jamais fait confiance à quelqu'un à 100% et été trahi(e).", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 235, text: "Je n'ai jamais fait quelque chose uniquement pour faire plaisir aux autres et détesté ça.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 236, text: "Je n'ai jamais eu une dispute qui m'a appris quelque chose d'important sur moi-même.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 237, text: "Je n'ai jamais pardonné quelqu'un qui ne s'était même pas excusé.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 238, text: "Je n'ai jamais eu une amitié qui s'est terminée sans raison claire.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 239, text: "Je n'ai jamais eu honte de quelque chose que j'avais dit publiquement.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 240, text: "Je n'ai jamais ignoré un signal d'alarme dans une relation.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 241, text: "Je n'ai jamais mis des années à réaliser quelque chose que tout le monde autour de moi avait vu.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 242, text: "Je n'ai jamais eu besoin d'aide et refusé de le demander par orgueil.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 243, text: "Je n'ai jamais pris un risque qui valait vraiment la peine.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 244, text: "Je n'ai jamais eu une conversation qui a changé ma façon de voir les choses pour toujours.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 245, text: "Je n'ai jamais ressenti une solitude intense même entouré(e) de personnes.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 246, text: "Je n'ai jamais fait quelque chose de courageux dont personne ne sait rien.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 247, text: "Je n'ai jamais eu une période où j'ai dû apprendre à m'aimer moi-même.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 248, text: "Je n'ai jamais réalisé trop tard que j'aimais quelqu'un.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 249, text: "Je n'ai jamais eu la certitude absolue que j'avais pris la bonne décision.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 250, text: "Je n'ai jamais perdu quelqu'un d'important et réalisé que c'était en partie de ma faute.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 251, text: "Je n'ai jamais accepté une situation que je savais mauvaise parce que j'avais peur du changement.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 252, text: "Je n'ai jamais menti à quelqu'un 'pour son bien' et eu tort de le faire.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 253, text: "Je n'ai jamais eu un ami(e) qui était aussi quelqu'un d'autre pour moi, même brièvement.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 254, text: "Je n'ai jamais souffert d'une rumeur qui n'était pas vraie.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 255, text: "Je n'ai jamais eu envie de disparaître juste le temps de me retrouver.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 256, text: "Je n'ai jamais dit quelque chose d'irréparable sous le coup de la colère.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 257, text: "Je n'ai jamais vu quelqu'un se faire traiter injustement et n'avoir rien dit sur le moment.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 258, text: "Je n'ai jamais connu quelqu'un qui a changé ma trajectoire de vie sans s'en rendre compte.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 259, text: "Je n'ai jamais eu l'impression d'avoir raté quelque chose d'important parce que j'avais peur.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 260, text: "Je n'ai jamais été fier(e) d'une chose que les autres auraient jugée mauvaise.", game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },

  // ============================
  // 6. JE N'AI JAMAIS — Hot (niveau 3)'
  // ============================
  { id: 266, text: "Je n'ai jamais embrassé quelqu'un dont je ne me rappelle plus le prénom.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 267, text: "Je n'ai jamais envoyé un message flirty à quelqu'un déjà en couple.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 268, text: "Je n'ai jamais eu une tension non résolue avec quelqu'un dans ce groupe.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte', 'groupe'] },
  { id: 269, text: "Je n'ai jamais menti sur ce que j'aimais au lit pour faire plaisir.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 270, text: "Je n'ai jamais eu une relation qui n'était officiellement rien mais qui m'occupait la tête à plein temps.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 271, text: "Je n'ai jamais embrassé quelqu'un juste quelques heures après en avoir embrassé un(e) autre.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 272, text: "Je n'ai jamais pris une décision romantique sous l'influence de l'alcool dont je suis content(e).", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte', 'alcool'] },
  { id: 273, text: "Je n'ai jamais eu une attirance pour quelqu'un que je n'aurais jamais avoué(e) à l'époque.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 274, text: "Je n'ai jamais dragué quelqu'un pour le fun sans intention réelle et que ça parte trop loin.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 275, text: "Je n'ai jamais eu un truc avec quelqu'un du boulot.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 276, text: "Je n'ai jamais été l'initiateur/initiatrice d'une rupture difficile.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 277, text: "Je n'ai jamais eu une période 'sombre' sur le plan romantique où j'ai pris de mauvaises décisions.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 278, text: "Je n'ai jamais eu des conversations trop intimes avec quelqu'un qui n'était pas mon/ma partenaire.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 279, text: "Je n'ai jamais eu une aventure dans un pays étranger.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 280, text: "Je n'ai jamais utilisé 'on est juste amis' pour me cacher la vérité à moi-même.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 281, text: "Je n'ai jamais rompu avec quelqu'un par message.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 282, text: "Je n'ai jamais ressenti de la jalousie de manière irrationnelle pour quelqu'un.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 283, text: "Je n'ai jamais eu une nuit dont j'ai eu du mal à parler à ma meilleure amie / meilleur ami.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 284, text: "Je n'ai jamais été en couple mais eu des sentiments pour quelqu'un d'autre en même temps.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 285, text: "Je n'ai jamais eu un moment d'intimité dans un endroit complètement improbable.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 286, text: "Je n'ai jamais couché avec quelqu'un que je connaissais depuis moins de 24 heures.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 287, text: "Je n'ai jamais eu une ex/ex qui est passé(e) à quelqu'un que je connais très peu de temps après.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 288, text: "Je n'ai jamais eu une discussion sur une relation ouverte et été surpris(e) par ma propre réaction.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 289, text: "Je n'ai jamais eu un kink que j'ai mis longtemps à assumer.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 290, text: "Je n'ai jamais eu une aventure d'été mémorable.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 291, text: "Je n'ai jamais eu des sentiments pour quelqu'un significativement plus âgé ou plus jeune que moi.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 292, text: "Je n'ai jamais aimé quelqu'un qui n'était pas disponible et attendu quand même.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 293, text: "Je n'ai jamais eu une période où j'enchaînais les rencontres sans vraiment m'attacher.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 294, text: "Je n'ai jamais eu un 'ami(e)' avec qui les règles n'étaient pas très claires pendant longtemps.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 295, text: "Je n'ai jamais eu une conversation torride par messages avec quelqu'un au travail ou en réunion.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 296, text: "Je n'ai jamais réalisé que quelqu'un était amoureux de moi trop tard.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 297, text: "Je n'ai jamais couché avec quelqu'un dans une situation vraiment improbable (mariage, enterrement de vie, etc.).", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 298, text: "Je n'ai jamais rencontré un(e) ex par hasard après une rupture difficile et que ça se soit bien passé.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 299, text: "Je n'ai jamais eu un plan d'un soir qui s'est transformé en relation longue durée.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },
  { id: 300, text: "Je n'ai jamais regretté quelqu'un avec qui ça n'aurait jamais pu marcher.", game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'adulte'] },

  // ============================
  // 7. ACTION OU VÉRITÉ — Défis Soft (niveau 1)
  // ============================
  { id: 301, text: "Parle en chuchotant pendant les 3 prochaines minutes.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['classique', 'ridicule', 'gage'] },
  { id: 302, text: "Fais 5 pompes maintenant. Si tu ne peux pas, tu bois.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['classique', 'gage', 'alcool'] },
  { id: 303, text: "Dis le plus grand compliment possible à chaque personne du groupe en 60 secondes.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['classique', 'groupe', 'gage'] },
  { id: 304, text: "Imite quelqu'un du groupe sans dire son prénom. Le groupe doit deviner.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'groupe', 'gage'] },
  { id: 305, text: "Appelle un contact aléatoire de ton téléphone et demande-lui sa recette préférée.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },
  { id: 306, text: "Fais une danse de victoire de 30 secondes pour rien.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },
  { id: 307, text: "Mange quelque chose que le groupe te choisit parmi les trucs disponibles ici.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'groupe'] },
  { id: 308, text: "Change de prénom pour le reste de la soirée. Le groupe choisit.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'groupe', 'gage'] },
  { id: 309, text: "Parle uniquement en posant des questions pendant 2 tours.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },
  { id: 310, text: "Fais le bruit d'un animal à chaque fois que tu parles pendant 3 minutes.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },
  { id: 311, text: "Envoie un GIF totalement aléatoire à quelqu'un dans ta liste de contacts.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },
  { id: 312, text: "Montre la 5e photo de ta galerie et explique son contexte.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['classique', 'gage'] },
  { id: 313, text: "Fais une imitation de quelqu'un connu pendant 30 secondes.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },
  { id: 314, text: "Dis 'avec plaisir' après chaque phrase que tu prononces pendant 2 minutes.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },
  { id: 315, text: "Propose un toast avec le discours le plus dramatique possible.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'alcool', 'gage'] },
  { id: 316, text: "Explique comment fonctionne Internet à quelqu'un de 80 ans imaginaire.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },
  { id: 317, text: "Fais semblant d'être un robot pendant 2 minutes.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },
  { id: 318, text: "Dis 5 compliments à la personne à ta gauche sans t'arrêter.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['classique', 'groupe', 'gage'] },
  { id: 319, text: "Demande au groupe de te noter sur 10 en danse. Puis danse.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'groupe', 'gage'] },
  { id: 320, text: "Prends la pose la plus ridicule possible et tiens-la 30 secondes.", game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['ridicule', 'gage'] },

  // ============================
  // 8. ACTION OU VÉRITÉ — Défis Hot (niveau 3)
  // ============================
  { id: 346, text: "Dis à voix haute ce que tu penses vraiment de la vie intime de quelqu'un de discret du groupe.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 347, text: "Envoie un 'tu me manques 😏' à quelqu'un de ta liste de contacts. Le groupe choisit qui.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 348, text: "Donne le numéro de ton téléphone à quelqu'un du groupe que tu n'aurais jamais imaginé.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 349, text: "Décris en trois adjectifs ce que tu représentes au lit. Sans mentir.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 350, text: "Fais un compliment physique sincère à chaque personne du groupe.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 351, text: "Dis à voix haute le surnom intime le plus gênant qu'on t'ait donné.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 352, text: "Envoie un message 'on peut parler ?' à quelqu'un du groupe sans contexte.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 353, text: "Dis au groupe le prénom de la dernière personne qui t'a fait de l'effet.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 354, text: "Raconte en 30 secondes la pire expérience romantique de ta vie.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 355, text: "Fais semblant de séduire quelqu'un du groupe pendant 30 secondes. Le groupe juge.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 356, text: "Décris ta 'signature' en drague. Honnêtement.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 357, text: "Dis à la personne à ta droite quelque chose que tu aurais voulu lui dire depuis un moment.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 358, text: "Révèle le nom de code que tu avais donné à ton crush dans ton téléphone.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 359, text: "Dis au groupe ton type exact. Physiquement. Sans filtre.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 360, text: "Raconte le rendez-vous le plus catastrophique que tu aies vécu.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 361, text: "Révèle quelle personne dans ce groupe tu trouves la plus séduisante.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 362, text: "Dis le truc le plus direct possible à la personne qui te fait le plus d'effet dans le groupe.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 363, text: "Raconte une anecdote de séduction dont tu n'es pas fier(e).", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 364, text: "Montre au groupe le message le plus osé que tu aies envoyé ou reçu.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 365, text: "Dis au groupe ta plus grande insécurité dans une relation.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },
  { id: 370, text: "Révèle le moment le plus mémorable de séduction de ta vie en 3 phrases.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 372, text: "Avoue ton plus grand fantasme de soirée.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'gage'] },
  { id: 375, text: "Dis honnêtement si tu penses que quelqu'un dans ce groupe te regarde différemment ce soir.", game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['hot', 'adulte', 'groupe', 'gage'] },

  // ============================
  // 9. QUI DANS LE GROUPE — Classique (niveau 1)
  // ============================
  { id: 376, text: "Qui dans le groupe ferait le meilleur président du monde ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 377, text: "Qui est le plus susceptible d'oublier son propre anniversaire ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 378, text: "Qui dans le groupe mangerait le plus bizarre quand il est seul(e) ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 379, text: "Qui est le plus susceptible de pleurer lors d'un concours de cuisine à la TV ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule', 'groupe'], needsPlayers: true },
  { id: 380, text: "Qui dans le groupe partirait en voyage avec un seul sac à dos pour 3 mois ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 381, text: "Qui est le plus susceptible d'avoir une double vie secrète totalement inoffensive ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule', 'groupe'], needsPlayers: true },
  { id: 382, text: "Qui dans le groupe dort en position la plus bizarre ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule', 'groupe'], needsPlayers: true },
  { id: 383, text: "Qui est le plus susceptible de finir pompier volontaire à 50 ans ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 384, text: "Qui dans le groupe laisserait le meilleur pourboire ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 385, text: "Qui est le plus susceptible d'apprivoiser un animal sauvage ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule', 'groupe'], needsPlayers: true },
  { id: 386, text: "Qui dans le groupe saurait se débrouiller seul(e) en pleine nature ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 387, text: "Qui est le plus susceptible de faire un solo à vélo à travers l'Europe ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 388, text: "Qui dans le groupe est le plus susceptible de devenir végane ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 389, text: "Qui est le plus susceptible d'avoir un billet de loto gagnant et de l'égarer ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule', 'groupe'], needsPlayers: true },
  { id: 390, text: "Qui dans le groupe parlerait le plus vite si quelqu'un lui mettait la pression ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 391, text: "Qui est le plus susceptible de pleurer à un discours de mariage même sans connaître les mariés ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule', 'groupe'], needsPlayers: true },
  { id: 392, text: "Qui dans le groupe a le plus de secrets tout en ayant l'air de tout partager ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 393, text: "Qui est le plus susceptible de devenir influenceur/influenceuse sans le chercher ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 394, text: "Qui dans le groupe saurait le mieux négocier le prix de quelque chose ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 395, text: "Qui est le plus susceptible d'adopter 5 chats d'ici 10 ans ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule', 'groupe'], needsPlayers: true },
  { id: 396, text: "Qui dans le groupe est le plus capable de garder son calme dans une urgence ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 397, text: "Qui est le plus susceptible de se perdre en ville avec GPS ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule', 'groupe'], needsPlayers: true },
  { id: 398, text: "Qui dans le groupe ferait le meilleur coach de vie ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 399, text: "Qui est le plus susceptible de commencer une série et ne jamais regarder la fin ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },
  { id: 400, text: "Qui dans le groupe est le plus susceptible de tout quitter pour suivre un rêve ?", game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique', 'groupe'], needsPlayers: true },

  // QUI DANS LE GROUPE — Hot (niveau 3)
  { id: 431, text: "Qui dans le groupe est le plus mystérieux/mystérieuse dans sa vie amoureuse ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 432, text: "Qui est le plus susceptible d'avoir eu un crush secret sur quelqu'un de ce groupe ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 433, text: "Qui dans le groupe est le meilleur/la meilleure pour garder un secret romantique ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 434, text: "Qui est le plus susceptible d'envoyer un message flirty à 3h du matin ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 435, text: "Qui dans le groupe est le plus séduisant(e) quand il/elle ne cherche pas à l'être ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 436, text: "Qui est le plus susceptible d'avoir un ex/une ex qui rappelle encore ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 437, text: "Qui dans le groupe est le plus susceptible de craquer en premier pour quelqu'un ici ce soir ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 438, text: "Qui est le plus susceptible d'avoir le passé amoureux le plus chargé ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 439, text: "Qui dans le groupe fait le plus de promesses en séduction sans les tenir ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 440, text: "Qui est le plus susceptible de tomber amoureux/amoureuse à la première conversation ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 450, text: "Qui est le plus susceptible d'avoir une vie amoureuse digne d'une série Netflix ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 451, text: "Qui dans le groupe est le plus romantique dans le fond même s'il/elle ne le montre pas ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 452, text: "Qui est le plus susceptible d'avoir un coup de foudre ce soir ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 453, text: "Qui dans le groupe est le plus séduisant(e) sans effort ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },
  { id: 455, text: "Qui dans le groupe est le plus susceptible de tomber amoureux/amoureuse de quelqu'un dans ce groupe d'ici un an ?", game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'adulte', 'groupe'], needsPlayers: true },

  // ============================
  // 11-12. TU PRÉFÈRES — Classique + Hot
  // ============================
  { id: 456, text: "Tu préfères : Toujours savoir ce que les gens pensent vraiment de toi OU ne jamais le savoir ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique', 'groupe'] },
  { id: 457, text: "Tu préfères : Être toujours en avance de 30 minutes OU toujours en retard de 30 minutes ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 458, text: "Tu préfères : N'avoir qu'un ami(e) de confiance absolu(e) OU 100 amis sympas ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 462, text: "Tu préfères : Vivre 100 ans en bonne santé OU 60 ans en ayant tout accompli ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 465, text: "Tu préfères : Ne jamais mentir mais dire tout ce que tu penses OU mentir avec aisance pour protéger les autres ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 469, text: "Tu préfères : Être le/la plus drôle de la pièce OU le/la plus intelligent(e) ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 474, text: "Tu préfères : Ne plus jamais pouvoir écouter de musique OU ne plus jamais regarder de films/séries ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 480, text: "Tu préfères : Que tout le monde puisse lire ton journal intime OU voir l'historique de tes recherches Google ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 484, text: "Tu préfères : Avoir une mémoire parfaite pour tout OU oublier toutes les choses négatives ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 488, text: "Tu préfères : Avoir une deuxième chance dans ta vie amoureuse OU dans ta vie professionnelle ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 493, text: "Tu préfères : Être admiré(e) pour ce que tu montres OU aimé(e) pour ce que tu caches ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 496, text: "Tu préfères : Être entouré(e) de gens brillants qui te challengent OU de gens bienveillants qui t'acceptent ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 498, text: "Tu préfères : Être aimé(e) profondément par une personne OU apprécié(e) sincèrement par beaucoup ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 500, text: "Tu préfères : Avoir le talent de faire rire n'importe qui OU de consoler n'importe qui ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 505, text: "Tu préfères : Réussir tout ce que tu essaies mais ne jamais relever de défi OU échouer souvent mais connaître de vraies victoires ?", game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 507, text: "Tu préfères : Une relation parfaite de 2 ans OU une relation imparfaite de toute une vie ?", game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 508, text: "Tu préfères : Être toujours sincère même si ça blesse OU toujours gentil(le) même si c'est faux ?", game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  // Tu Préfères Hot
  { id: 511, text: "Tu préfères : Une relation parfaite physiquement mais vide émotionnellement OU le contraire ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },
  { id: 513, text: "Tu préfères : Une nuit incroyable sans lendemain OU une longue relation correcte mais jamais transcendante ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },
  { id: 514, text: "Tu préfères : Être avec quelqu'un de très attirant mais difficile à vivre OU quelqu'un de moins attirant mais parfait au quotidien ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },
  { id: 517, text: "Tu préfères : Toujours initier OU ne jamais avoir à le faire ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },
  { id: 518, text: "Tu préfères : Une relation dans laquelle tu aimes plus OU dans laquelle tu es plus aimé(e) ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },
  { id: 522, text: "Tu préfères : Une relation passionnée qui dure 3 ans OU une relation stable qui dure 30 ans ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },
  { id: 526, text: "Tu préfères : Une relation ouverte avec quelqu'un que tu aimes follement OU une relation exclusive avec quelqu'un de bien mais sans folie ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },
  { id: 528, text: "Tu préfères : Une vie intime parfaite avec quelqu'un d'ennuyeux OU rien de mémorable avec quelqu'un de fascinant ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },
  { id: 531, text: "Tu préfères : Un(e) partenaire qui ne t'a jamais trompé(e) mais y a pensé OU qui l'a fait une fois mais ne le referait pour rien au monde ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },
  { id: 534, text: "Tu préfères : Que ton/ta partenaire te ressemble complètement OU soit ton exact opposé ?", game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot', 'adulte'] },

  // ============================
  // 13. POUR COMBIEN ? (niveau 2)
  // ============================
  { id: 536, text: "Pour combien tu mettrais ta fierté de côté en public ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['dilemme', 'classique'] },
  { id: 537, text: "Pour combien tu irais aux toilettes dans un fast-food sans rien commander ?", game: 'pour_combien', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 538, text: "Pour combien tu accepterais de porter la tenue la plus bizarre du groupe pendant une heure ?", game: 'pour_combien', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 539, text: "Pour combien tu enverrais un message gênant à ton patron ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['dilemme'] },
  { id: 540, text: "Pour combien tu passerais une semaine sans téléphone ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['classique'] },
  { id: 541, text: "Pour combien tu abandonnerais les réseaux sociaux définitivement ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['classique'] },
  { id: 542, text: "Pour combien tu dirais honnêtement ce que tu penses de l'ex de ton/ta meilleur(e) ami(e) ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['dilemme'] },
  { id: 543, text: "Pour combien tu dormirais dehors une nuit entière ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['classique'] },
  { id: 544, text: "Pour combien tu mangerais quelque chose que tu détestes absolument ?", game: 'pour_combien', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 545, text: "Pour combien tu irais à un entretien d'embauche déguisé(e) ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['ridicule'] },
  { id: 546, text: "Pour combien tu coupes tout contact avec quelqu'un que tu aimes ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['dilemme'] },
  { id: 547, text: "Pour combien tu chanterais devant 1000 inconnus ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['classique'] },
  { id: 548, text: "Pour combien tu dirais ton vrai avis sur chaque personne de ce groupe ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['dilemme', 'groupe'] },
  { id: 549, text: "Pour combien tu passerais un mois sans alcool ?", game: 'pour_combien', level: 1, theme: 'soft', type: 'question', tags: ['classique', 'alcool'] },
  { id: 550, text: "Pour combien tu révèles ton vrai mot de passe à quelqu'un ?", game: 'pour_combien', level: 2, theme: 'hard', type: 'question', tags: ['classique'] },

  // ============================
  // 14. CONNAIS TON PARTENAIRE (niveau 2 - couple)
  // ============================
  { id: 581, text: "Qu'est-ce que ton/ta partenaire commande en premier dans un resto qu'il/elle ne connaît pas ?", game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple', 'connaissance', 'groupe'], isCoupleOnly: true },
  { id: 582, text: "Quel est le truc qui l'énerve le plus chez toi mais qu'il/elle ne dira jamais ?", game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple', 'connaissance'], isCoupleOnly: true },
  { id: 583, text: "Quelle est sa chanson secrète qu'il/elle écoute en boucle et n'assume pas ?", game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple', 'connaissance'], isCoupleOnly: true },
  { id: 584, text: "Si ton/ta partenaire avait un million d'euros, qu'est-ce qu'il/elle ferait en premier ?", game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple', 'connaissance'], isCoupleOnly: true },
  { id: 585, text: "Quel est son plus grand regret qu'il/elle t'a avoué ?", game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple', 'connaissance'], isCoupleOnly: true },
  { id: 586, text: "Qu'est-ce qu'il/elle dit toujours qu'il/elle fera mais ne fait jamais ?", game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple', 'connaissance'], isCoupleOnly: true },
  { id: 587, text: "Quelle est la chose que ton/ta partenaire fait pour te remonter le moral quand ça ne va pas ?", game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple', 'connaissance'], isCoupleOnly: true },
  { id: 588, text: "Quel est son mot préféré ou son expression récurrente ?", game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple', 'connaissance'], isCoupleOnly: true },
  { id: 589, text: "Qu'est-ce qu'il/elle ne supporte absolument pas chez les autres ?", game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple', 'connaissance'], isCoupleOnly: true },
  { id: 590, text: "Quel est son rêve qu'il/elle n'assume pas complètement ?", game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple', 'connaissance'], isCoupleOnly: true },

  // ============================
  // 15. TEST DE PURETÉ (niveau 1-3)
  // ============================
  { id: 681, text: "Déjà rentré(e) après minuit sans prévenir.", game: 'test_de_purete', level: 1, theme: 'soft', type: 'purete', tags: ['purete', 'classique'] },
  { id: 682, text: "Déjà menti à ses parents sur sa localisation.", game: 'test_de_purete', level: 1, theme: 'soft', type: 'purete', tags: ['purete', 'classique'] },
  { id: 683, text: "Déjà bu de l'alcool avant 18 ans.", game: 'test_de_purete', level: 1, theme: 'soft', type: 'purete', tags: ['purete', 'alcool'] },
  { id: 684, text: "Déjà séché les cours sans raison valable.", game: 'test_de_purete', level: 1, theme: 'soft', type: 'purete', tags: ['purete', 'classique'] },
  { id: 685, text: "Déjà embrassé quelqu'un en soirée sans se souvenir de son prénom.", game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete', 'hot'] },
  { id: 686, text: "Déjà couché avec quelqu'un le soir de la rencontre.", game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete', 'hot', 'adulte'] },
  { id: 687, text: "Déjà envoyé un message à un(e) ex en état d'ivresse.", game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete', 'alcool'] },
  { id: 688, text: "Déjà eu une relation secrète.", game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete', 'hot'] },
  { id: 689, text: "Déjà fait quelque chose d'illégal (même mineur).", game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete', 'classique'] },
  { id: 690, text: "Déjà trompé quelqu'un en jeu ou dans la vie réelle.", game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete', 'classique'] },
  { id: 691, text: "Déjà eu un plan d'un soir.", game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete', 'hot', 'adulte'] },
  { id: 692, text: "Déjà simulé devant un(e) partenaire.", game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete', 'hot', 'adulte'] },
  { id: 693, text: "Déjà utilisé quelqu'un pour oublier quelqu'un d'autre.", game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete', 'hot'] },
  { id: 694, text: "Déjà eu une relation ouverte.", game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete', 'hot', 'adulte'] },
  { id: 695, text: "Déjà fait quelque chose dont personne ne doit jamais savoir.", game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete', 'classique'] },

  // ============================
  // 16. PHRASES À TROUS (niveau 1-3)
  // ============================
  { id: 761, text: "Le pire chez moi, c'est que je ________ sans m'en rendre compte.", game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['trous', 'classique'] },
  { id: 762, text: "Si j'avais 24h à vivre, je passerais mon temps à ________.", game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['trous', 'classique'] },
  { id: 763, text: "Mon ex ne sait toujours pas que c'est moi qui ________.", game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['trous', 'personnel'] },
  { id: 764, text: "La chose la plus folle que j'aurais faite avec la bonne personne, c'est ________.", game: 'phrases_a_trous', level: 3, theme: 'hot', type: 'trous', tags: ['trous', 'hot', 'adulte'] },
  { id: 765, text: "Mon secret le plus embarrassant, c'est que j'aime secrètement ________.", game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['trous', 'classique'] },
  { id: 766, text: "Le truc que je fais quand je suis seul(e) et que je n'aurais jamais voulu qu'on voit, c'est ________.", game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['trous', 'ridicule'] },
  { id: 767, text: "En matière de séduction, mon problème c'est que je ________ trop.", game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['trous', 'personnel'] },
  { id: 768, text: "La phrase que je me répète souvent mais que j'applique rarement, c'est ________.", game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['trous', 'personnel'] },
  { id: 769, text: "Le truc que je ne dirais jamais à un premier rendez-vous mais qui est vrai, c'est ________.", game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['trous', 'hot'] },
  { id: 770, text: "Si quelqu'un lisait mes recherches Google de la semaine, il penserait que ________.", game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['trous', 'ridicule'] },

  // ============================
  // 17. C'EST UN 10 MAIS... (niveau 1-3)'
  // ============================
  { id: 841, text: "C'est un 10 mais... il/elle commente 'trop fier(e)' sous toutes tes photos.", game: 'cest_un_10', level: 1, theme: 'soft', type: '10mais', tags: ['10mais', 'classique'] },
  { id: 842, text: "C'est un 10 mais... il/elle t'appelle toujours par un diminutif gênant devant tes amis.", game: 'cest_un_10', level: 1, theme: 'soft', type: '10mais', tags: ['10mais', 'classique'] },
  { id: 843, text: "C'est un 10 mais... ses ex sont tous des membres de ta famille.", game: 'cest_un_10', level: 2, theme: 'hard', type: '10mais', tags: ['10mais', 'dilemme'] },
  { id: 844, text: "C'est un 10 mais... il/elle mange la bouche ouverte, toujours.", game: 'cest_un_10', level: 1, theme: 'soft', type: '10mais', tags: ['10mais', 'ridicule'] },
  { id: 845, text: "C'est un 10 mais... il/elle a un ex/une ex qui l'appelle encore tous les vendredis.", game: 'cest_un_10', level: 2, theme: 'hard', type: '10mais', tags: ['10mais', 'dilemme'] },
  { id: 846, text: "C'est un 10 mais... il/elle n'a pas d'amis à lui/elle — que les tiens.", game: 'cest_un_10', level: 2, theme: 'hard', type: '10mais', tags: ['10mais', 'dilemme'] },
  { id: 847, text: "C'est un 10 mais... il/elle chante tout le temps, toujours faux.", game: 'cest_un_10', level: 1, theme: 'soft', type: '10mais', tags: ['10mais', 'ridicule'] },
  { id: 848, text: "C'est un 10 mais... il/elle ne peut pas s'endormir sans documentaire sur les animaux.", game: 'cest_un_10', level: 1, theme: 'soft', type: '10mais', tags: ['10mais', 'ridicule'] },
  { id: 849, text: "C'est un 10 mais... tout le monde dans ta famille est tombé amoureux(se) de lui/elle.", game: 'cest_un_10', level: 2, theme: 'hard', type: '10mais', tags: ['10mais', 'dilemme'] },
  { id: 850, text: "C'est un 10 mais... il/elle pleure à chaque film, même les comédies.", game: 'cest_un_10', level: 1, theme: 'soft', type: '10mais', tags: ['10mais', 'ridicule'] },

  // ============================
  // 18. CONFESSIONS ANONYMES (niveau 2)
  // ============================
  { id: 886, text: "Confesse quelque chose que tu n'as jamais dit à personne dans cette pièce.", game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 887, text: "Confesse le mensonge le plus conséquent que tu aies dit à quelqu'un de proche.", game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 888, text: "Confesse quelque chose que tu as fait dont tu n'as jamais assumé la responsabilité.", game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 889, text: "Confesse une pensée que tu as souvent mais que tu n'oserais jamais dire à voix haute.", game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 890, text: "Confesse la chose dont tu as le plus honte dans ta vie amoureuse.", game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot', 'adulte'] },
  { id: 891, text: "Confesse quelque chose que tu as fait par jalousie et que tu n'assumes pas.", game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 892, text: "Confesse la décision la plus irrationnelle que tu aies prise sous le coup d'une émotion.", game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 893, text: "Confesse quelque chose que tu ferais différemment si tu pouvais revenir en arrière.", game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 894, text: "Confesse un préjugé que tu avais et dont tu as honte maintenant.", game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 895, text: "Confesse quelque chose de bien que tu as fait et que tu ne t'en es jamais vanté(e).", game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'classique'] },

  // ============================
  // 19. GAGES & DÉFIS PHYSIQUES (niveau 1-3)
  // ============================
  { id: 896, text: "Fais le moonwalk de Michael Jackson jusqu'à la cuisine et retour.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 897, text: "Fais semblant d'être un zombie pendant 2 minutes. Continue même si on te parle.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 898, text: "Parle uniquement à la 3e personne jusqu'au prochain tour.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 899, text: "Prends la photo la plus artistique possible d'un objet de la pièce. Le groupe vote.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'groupe'] },
  { id: 900, text: "Fais une pub télévisée de 30 secondes pour ton propre prénom.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 901, text: "Tente de faire rire quelqu'un du groupe en 30 secondes. Si tu échoues, tu bois.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'groupe', 'alcool'] },
  { id: 902, text: "Demande au groupe ton plus grand défaut. Prends-le avec le sourire.", game: 'gages_defis', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },
  { id: 903, text: "Fais 30 secondes de stand-up improvisé sur le thème de l'amour.", game: 'gages_defis', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 904, text: "Confesse quelque chose en moins de 10 mots. Maintenant.", game: 'gages_defis', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'confession'] },
  { id: 905, text: "Fais 10 sauts en étoile. Si tu n'y arrives pas, tu bois.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'alcool'] },
  { id: 906, text: "Récite l'alphabet à l'envers le plus vite possible. Si tu rates, tu bois.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'alcool', 'ridicule'] },
  { id: 907, text: "Chante la première chanson qui te passe en tête en ce moment.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 908, text: "Fais le bruit de 5 animaux différents en 20 secondes.", game: 'gages_defis', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 909, text: "Envoie un message vocal de 30 secondes à quelqu'un que tu n'as pas contacté depuis 6 mois.", game: 'gages_defis', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'classique'] },
  { id: 910, text: "Dis quelque chose de sincère à chaque personne du groupe en une phrase.", game: 'gages_defis', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },

  // ============================
  // 20. DÉBATS & VOTES (niveau 1)
  // ============================
  { id: 951, text: "Est-ce qu'on peut rester ami(e) avec un(e) ex après une vraie histoire ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 952, text: "L'amitié entre homme et femme sans aucune ambiguïté, ça existe vraiment ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 953, text: "Est-ce qu'une relation à distance peut vraiment fonctionner sur le long terme ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 954, text: "Le coup de foudre existe-t-il vraiment, ou on construit la relation après ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 955, text: "Est-ce qu'on peut être amoureux de deux personnes en même temps ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 956, text: "La jalousie dans un couple, c'est une preuve d'amour ou une toxicité ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 957, text: "Est-ce qu'on doit tout dire à son/sa partenaire sur son passé ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 958, text: "Une relation ouverte, c'est possible sans que quelqu'un finisse blessé ?", game: 'debats_votes', level: 2, theme: 'hard', type: 'vote', tags: ['debat', 'personnel', 'groupe'] },
  { id: 960, text: "Est-ce qu'on peut vraiment 'changer' pour quelqu'un qu'on aime ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 962, text: "Est-ce qu'un homme ou une femme peut avoir une meilleure amie/meilleur ami sans que son/sa partenaire soit concerné(e) ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 964, text: "Vaut-il mieux être seul(e) et épanoui(e) ou en couple mais avec des compromis constants ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 965, text: "Est-ce qu'on peut vraiment pardonner une infidélité et rebâtir quelque chose de solide ?", game: 'debats_votes', level: 2, theme: 'hard', type: 'vote', tags: ['debat', 'personnel', 'groupe'] },
  { id: 967, text: "Est-ce qu'il y a une différence réelle entre 'tricher' émotionnellement et 'tricher' physiquement ?", game: 'debats_votes', level: 2, theme: 'hard', type: 'vote', tags: ['debat', 'personnel', 'groupe'] },
  { id: 970, text: "Peut-on être heureux(se) dans une relation sans partager les mêmes valeurs fondamentales ?", game: 'debats_votes', level: 2, theme: 'hard', type: 'vote', tags: ['debat', 'personnel', 'groupe'] },
  { id: 976, text: "La communication suffit-elle à résoudre tous les problèmes dans une relation ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 979, text: "Est-ce que les gens changent vraiment ou ils montrent juste plus d'eux-mêmes avec le temps ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 985, text: "Y a-t-il toujours un(e) qui aime plus dans un couple et est-ce que ça change ?", game: 'debats_votes', level: 2, theme: 'hard', type: 'vote', tags: ['debat', 'personnel', 'groupe'] },
  { id: 987, text: "Vaut-il mieux être honnête et blesser ou gentil et laisser quelqu'un dans l'illusion ?", game: 'debats_votes', level: 2, theme: 'hard', type: 'vote', tags: ['debat', 'personnel', 'groupe'] },
  { id: 989, text: "Est-ce que les réseaux sociaux sont mauvais pour les relations amoureuses ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },
  { id: 1000, text: "Est-ce que ce groupe ce soir a changé quelque chose dans ta façon de voir les choses ?", game: 'debats_votes', level: 1, theme: 'soft', type: 'vote', tags: ['debat', 'classique', 'groupe'] },

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

// ============================================================
  // NOUVELLES QUESTIONS v6 — +403 questions
  // ============================================================


  // ============================================================
  // ⚡ ACTION OU VÉRITÉ — Soft +40
  // ============================================================
  { id: 1001, text: `Quelle est la chose la plus embarrassante que tu aies faite pour impressionner quelqu'un ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1002, text: `As-tu déjà envoyé un message vocal en pensant qu'il était drôle et réalisé que non ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1003, text: 'Quel est le pire pseudonyme que tu aies utilisé sur internet ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1004, text: `As-tu déjà fait semblant de rire à une blague que tu n'avais vraiment pas comprise ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1005, text: 'Quelle est la chose la plus bizarre que tu aies faite quand tu étais seul(e) chez toi ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1006, text: 'As-tu déjà utilisé la voix de ton animal de compagnie pour lui faire dire des choses ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1007, text: `Quelle application sur ton téléphone utilises-tu le plus mais n'assumes pas ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1008, text: 'As-tu déjà menti sur ton âge et dans quel sens ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1009, text: `Quel est le film ou la série que tu as regardé entièrement par honte de ne pas l'avoir vu ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1010, text: `As-tu déjà fait du shopping alimentaire et tout mangé avant d'arriver chez toi ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1011, text: 'Quelle est la chose la plus longue que tu aies mise dans ta liste de favoris sans jamais y retourner ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1012, text: `As-tu déjà créé un faux compte sur les réseaux pour espionner quelqu'un ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1013, text: 'Quelle est la chose la plus chère que tu aies achetée en état de fatigue extrême ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1014, text: `As-tu déjà demandé à quelqu'un de te rappeler quelque chose et totalement oublié ce que c'était ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1015, text: 'Quelle est la promesse que tu te fais chaque semaine depuis des années sans jamais la tenir ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1016, text: `As-tu déjà préparé un discours dans ta tête pour une situation qui n'est jamais arrivée ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1017, text: 'Quelle est la chose la plus niaiseuse que tu fasses quand tu es de bonne humeur ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1018, text: `As-tu déjà envoyé un message à la mauvaise personne et tenté de t'en sortir ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1019, text: 'Quelle est ta habitude alimentaire la plus inavouable ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1020, text: 'As-tu déjà répondu à un message en mode automatique et dit quelque chose de totalement hors sujet ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1021, text: 'Quelle est la chose dont tu es le plus fier(e) que personne ne trouve vraiment impressionnante ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1022, text: `As-tu déjà fait semblant de ne pas voir quelqu'un dans la rue pour éviter de lui parler ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1023, text: `Quel est le talent que tu t'es découvert sous la douche mais jamais pu prouver ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1024, text: 'As-tu déjà essayé de cuisiner quelque chose en regardant une vidéo et abandonné à mi-chemin ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1025, text: `Quelle est la pire excuse que tu aies inventée pour ne pas rembourser quelqu'un ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1026, text: `As-tu déjà trouvé un billet ou de la monnaie dans une vieille veste et sauté de joie comme si c'était une fortune ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1027, text: `Quel est le truc le plus stupide que tu aies essayé de réparer toi-même au lieu d'appeler un professionnel ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1028, text: `As-tu déjà été démasqué(e) en train de stalker quelqu'un sur les réseaux ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1029, text: 'Quelle est la chanson que tu connais par coeur mais que tu chantes toujours faux ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1030, text: `As-tu déjà copié le style de quelqu'un sans jamais l'avouer ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1031, text: 'Quelle est la chose la plus gamine que tu fasses encore et que tu assumes totalement ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1032, text: 'As-tu déjà triché au Monopoly ou dans un autre jeu de société ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1033, text: `Quel est le truc le plus nul que tu aies acheté lors d'un achat impulsif de minuit ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1034, text: `As-tu déjà prétendu n'avoir pas vu un message urgent pour avoir plus de temps ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1035, text: `Quelle est la chose la plus longue que tu aies procrastinée et qui s'est finalement bien passée sans toi ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1036, text: 'As-tu déjà fait mine de dormir pour éviter une conversation difficile ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1037, text: `Quel est le sujet sur lequel tu fais semblant d'être expert(e) sans vraiment l'être ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1038, text: 'As-tu déjà chanté à tue-tête dans les transports en commun en croyant avoir les écouteurs branchés ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1039, text: 'Quelle est la blague que tu as raté et que les gens continuent de te rappeler ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1040, text: 'As-tu déjà inventé une allergie ou une intolérance alimentaire pour éviter de manger quelque chose ?', game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },

  // ⚡ ACTION OU VÉRITÉ — Hard +40
  { id: 1041, text: 'Quelle est la chose que tu fais différemment selon que tu es observé(e) ou non ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1042, text: `Y a-t-il une période de ta vie que tu n'arrives toujours pas à regarder en face ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1043, text: `Quelle est la vérité que tu voudrais dire à quelqu'un dans ce groupe mais que tu gardes pour toi ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['groupe', 'personnel'] },
  { id: 1044, text: `As-tu déjà fait quelque chose de bien uniquement pour qu'on te remarque ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1045, text: 'Quelle est la chose que tu aurais dû arrêter bien plus tôt mais que tu as continué par peur du vide ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1046, text: 'Y a-t-il une personne à qui tu dois des excuses que tu ne présenteras probablement jamais ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1047, text: 'Quelle est la chose que tu caches sous ton humour ou ta désinvolture ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1048, text: `As-tu déjà sacrifié quelque chose d'important pour quelqu'un qui ne t'en a jamais remercié ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1049, text: `Quelle est la croyance que tu avais sur toi-même et qui s'est avérée complètement fausse ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1050, text: 'Y a-t-il un choix que tu as fait par peur plutôt que par envie et que tu regrettes maintenant ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1051, text: `Quelle est la chose que tu aurais aimé que quelqu'un te dise plus tôt dans ta vie ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1052, text: `As-tu déjà laissé quelqu'un prendre le blâme pour quelque chose que tu avais fait ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1053, text: 'Quelle est la chose que tu fais pour plaire aux autres mais qui te coûte énormément ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1054, text: 'Y a-t-il une relation dans ta vie que tu as gardée trop longtemps par habitude ou par peur de la solitude ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1055, text: 'Quelle est la plus grande illusion que tu entretenais sur toi-même avant de réaliser la vérité ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1056, text: `As-tu déjà utilisé quelqu'un sans vraiment t'en rendre compte sur le moment ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1057, text: `Quelle est la chose que tu n'assumes pas encore complètement sur toi-même ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1058, text: `Y a-t-il quelqu'un dont tu jalouses la vie en secret ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel', 'groupe'] },
  { id: 1059, text: 'Quelle est la chose que tu aurais faite si tu avais été moins soucieux(se) du regard des autres ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1060, text: 'As-tu déjà joué un rôle pendant si longtemps que tu ne savais plus qui tu étais vraiment ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1061, text: `Quelle est la limite que tu t'es fixée et que tu continues quand même de franchir ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1062, text: `Y a-t-il une vérité sur toi que tu n'as jamais dite à personne parce que tu as honte ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1063, text: 'Quelle est la chose que tu as faite et qui montre le meilleur de toi sans que personne ne le sache ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1064, text: `As-tu déjà trahi la confiance de quelqu'un et jamais avoué ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1065, text: `Quelle est la chose dont tu parles facilement aux autres mais que tu n'appliques pas à toi-même ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1066, text: 'Y a-t-il une amitié que tu laisses mourir sans vraiment savoir pourquoi ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1067, text: `Quelle est la conversation que tu as reportée depuis si longtemps qu'elle est maintenant impossible ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1068, text: `As-tu déjà fait semblant d'aller bien alors que tu traversais quelque chose de difficile ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1069, text: 'Quelle est la chose que tu fais par réflexe mais qui ne te ressemble plus vraiment ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1070, text: 'Y a-t-il quelque chose que tu te répètes pour te convaincre que tout va bien alors que non ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1071, text: 'Quelle est la décision que tu regrettes le plus de ne pas avoir prise plus tôt ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1072, text: `As-tu déjà dit "je t'aime" à quelqu'un uniquement pour ne pas perdre la relation ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1073, text: 'Quelle est la chose que tu aurais dite si tu avais eu le courage sur le moment ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1074, text: `Y a-t-il quelque chose que tu continues de faire même si tu sais que c'est mauvais pour toi ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1075, text: `Quelle est la version de toi dont tu es le plus fier(e) et qui n'existe qu'en privé ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1076, text: `As-tu déjà réalisé que tu aimais quelqu'un trop tard pour que ça change quelque chose ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1077, text: 'Quelle est la chose que tu portes seul(e) depuis trop longtemps et dont tu pourrais te décharger ce soir ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel', 'groupe'] },
  { id: 1078, text: `Y a-t-il quelqu'un dans ta vie qui te veut du mal et que tu continues quand même de fréquenter ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1079, text: 'Quelle est la chose que tu aurais voulu faire autrement dans ta dernière relation importante ?', game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1080, text: `As-tu déjà abandonné quelque chose ou quelqu'un dont tu savais qu'il méritait mieux de ta part ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },

  // ⚡ ACTION OU VÉRITÉ — Hot +40
  { id: 1081, text: 'Quelle est la chose la plus audacieuse que tu aies initiée en séduction et dont tu es fier(e) ?', game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1082, text: `As-tu déjà eu une attirance pour quelqu'un que tout le monde autour de toi trouvait inapproprié ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1083, text: `Quelle est la chose la plus directe qu'on t'ait jamais dite en matière de séduction ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1084, text: `As-tu déjà eu une relation physique avec quelqu'un que tu n'appréciais pas vraiment ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1085, text: 'Quelle est la zone de ton corps dont tu es le/la plus fier(e) et que tu montres le moins ?', game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1086, text: `As-tu déjà envoyé une photo osée à quelqu'un et regretté immédiatement ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1087, text: `Quelle est ta technique de drague préférée que tu n'assumes pas vraiment ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1088, text: `As-tu déjà eu des sentiments amoureux pour quelqu'un du même groupe d'amis et tu n'en as rien dit ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte', 'groupe'] },
  { id: 1089, text: `Quelle est la chose que tu aimes secrètement qu'on te fasse et que tu demandes rarement ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1090, text: `As-tu déjà fantasmé sur quelqu'un que tu connaissais bien et que ça t'a surpris(e) toi-même ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1091, text: 'Quelle est la différence principale entre ce que tu es en public et ce que tu es vraiment en intimité ?', game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1092, text: `As-tu déjà eu une conversation très intime par messages avec quelqu'un avec qui ça n'a jamais été plus loin ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1093, text: `Quelle est la chose qu'on t'a faite et qui t'a rendu(e) complètement fou/folle de quelqu'un ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1094, text: `As-tu déjà eu une nuit mémorable dont tu n'as parlé à personne ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1095, text: `Quelle est la chose que tu n'as encore jamais osée mais qui t'attire vraiment ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1096, text: `As-tu déjà été tellement attiré(e) que tu as perdu tous tes moyens devant quelqu'un ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1097, text: `Quelle est la chose la plus impulsive que tu aies faite sous l'emprise d'une attirance physique ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1098, text: 'As-tu déjà joué la jalousie volontairement et que ça a mal tourné ?', game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1099, text: `Quelle est ta plus grande insécurité physique et comment est-ce qu'elle t'affecte en séduction ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1100, text: `As-tu déjà eu envie de quelqu'un interdit — ami(e) d'un(e) ex, collègue, ami(e) d'ami(e) ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1101, text: 'Quelle est la chose la plus honnête que tu pourrais dire sur ta vie intime en ce moment ?', game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1102, text: `As-tu déjà simulé quelque chose pour en finir plus vite ou pour protéger l'ego de quelqu'un ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1103, text: `Quelle est ta définition personnelle d'une vraie connexion physique avec quelqu'un ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1104, text: 'As-tu déjà menti sur ton nombre de partenaires et dans quel sens ?', game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1105, text: 'Quelle est la chose que tu aimerais que ton/ta partenaire actuel(le) ou futur(e) sache sur toi sans que tu aies à le dire ?', game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1106, text: `As-tu déjà eu une relation qui n'était officiellement rien mais qui te manque encore ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1107, text: `Quelle est la limite que tu t'étais fixée et que tu as franchie avec quelqu'un ce soir ou par le passé ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1108, text: `As-tu déjà utilisé quelqu'un physiquement pour combler un manque émotionnel ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1109, text: `Quelle est la chose que tu regrettes de ne pas avoir faite avec quelqu'un qui n'est plus dans ta vie ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1110, text: `As-tu déjà senti une tension si forte avec quelqu'un que ça en devenait inconfortable ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte', 'groupe'] },
  { id: 1111, text: `Quelle est la chose la plus romantique qu'on t'ait faite et qui t'a complètement désarmé(e) ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1112, text: `As-tu déjà eu peur de quelqu'un parce qu'il/elle te plaisait trop ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1113, text: `Quelle est ta pire expérience romantique et qu'est-ce qu'elle t'a appris sur toi-même ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1114, text: `As-tu déjà été jaloux(se) à un point qui t'a surpris(e) toi-même ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1115, text: 'Quelle est la chose que tu ferais uniquement si tu étais sûr(e) de ne jamais te faire prendre ?', game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1116, text: 'As-tu déjà eu une attirance que tu continues de nier même à toi-même ?', game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1117, text: `Quelle est la chose la plus folle que tu aies faite pour quelqu'un qui t'attirait ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1118, text: `As-tu déjà été l'initiateur/initiatrice de quelque chose et regretté immédiatement ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1119, text: `Quelle est la chose que tu n'as jamais dite à un(e) partenaire par peur de ce que ça changerait ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },
  { id: 1120, text: `As-tu déjà pleuré après une nuit avec quelqu'un et pourquoi ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'adulte'] },

  // ============================================================
  // 🙈 J'AI DÉJÀ / JE N'AI JAMAIS — Soft +25
  // ============================================================
  { id: 1121, text: `Je n'ai jamais raté un rendez-vous parce que j'ai confondu les horaires.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1122, text: `Je n'ai jamais menti sur mon niveau dans un sport pour impressionner quelqu'un.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1123, text: `Je n'ai jamais passé une heure entière à choisir une photo de profil.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1124, text: `Je n'ai jamais bloqué quelqu'un puis débloqué pour voir son profil.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1125, text: `Je n'ai jamais fait semblant de ne pas avoir de données mobiles pour éviter de répondre.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1126, text: `Je n'ai jamais commandé une pizza pour moi tout seul(e) et prétendu que c'était pour plusieurs personnes.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1127, text: `Je n'ai jamais regardé le profil de quelqu'un si longtemps que j'ai liké une photo vieille de 3 ans.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1128, text: `Je n'ai jamais inventé une histoire pour expliquer une blessure banale.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1129, text: `Je n'ai jamais refusé de partager ma connexion WiFi à quelqu'un que je n'appréciais pas.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1130, text: `Je n'ai jamais fait semblant de ne pas reconnaître quelqu'un pour éviter de lui parler.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1131, text: `Je n'ai jamais relu une conversation pour voir si j'avais été ridicule.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1132, text: `Je n'ai jamais essayé de récupérer quelque chose que j'avais jeté à la poubelle.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1133, text: `Je n'ai jamais menti sur l'heure à laquelle je me suis couché(e) pour avoir l'air plus sérieux(se).`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1134, text: `Je n'ai jamais préparé une excuse avant même d'être invité(e) quelque part.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1135, text: `Je n'ai jamais pris une photo de mon repas sans jamais la poster.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1136, text: `Je n'ai jamais utilisé le même mot de passe pour tous mes comptes depuis des années.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1137, text: `Je n'ai jamais regardé combien de calories fait un aliment pour décider si j'avais envie de culpabiliser.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1138, text: `Je n'ai jamais demandé l'avis de quelqu'un en sachant pertinemment que je n'allais pas le suivre.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1139, text: `Je n'ai jamais zappé d'un onglet à l'autre pour avoir l'air occupé(e).`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1140, text: `Je n'ai jamais prétendu avoir lu un article entier alors que j'avais juste vu le titre.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1141, text: `Je n'ai jamais essayé d'ouvrir une porte fermée à clé plusieurs fois en espérant un miracle.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1142, text: `Je n'ai jamais dit "j'arrive dans 5 minutes" en n'étant même pas encore levé(e).`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },
  { id: 1143, text: `Je n'ai jamais fait le ménage uniquement parce que quelqu'un allait passer.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1144, text: `Je n'ai jamais relu mes propres messages pour voir si j'avais l'air intelligent(e).`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'ridicule'] },
  { id: 1145, text: `Je n'ai jamais acheté un livre pour le poser bien en vue dans ma chambre sans le lire.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['jamais', 'classique'] },

  // 🙈 Je n'ai jamais — Hard +25
  { id: 1146, text: `Je n'ai jamais quitté quelqu'un par SMS ou par un message vocal.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1147, text: `Je n'ai jamais fait quelque chose par vengeance et été fier(e) de moi.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1148, text: `Je n'ai jamais dit du mal de quelqu'un à ses amis pour le/la voir tomber.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1149, text: `Je n'ai jamais menti à quelqu'un sur mes sentiments pour le/la garder proche.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1150, text: `Je n'ai jamais gardé une relation pour le confort et non par amour.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1151, text: `Je n'ai jamais eu une dispute tellement violente que j'ai dit quelque chose d'irréparable.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1152, text: `Je n'ai jamais ignoré un signal d'alarme évident dans une relation.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1153, text: `Je n'ai jamais sabordé une opportunité par peur du succès.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1154, text: `Je n'ai jamais eu une amitié qui m'a coûté plus qu'elle ne m'a apporté.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1155, text: `Je n'ai jamais regretté d'avoir pardonné quelqu'un trop vite.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1156, text: `Je n'ai jamais changé ma façon d'être pour plaire à quelqu'un et perdu une partie de moi-même.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1157, text: `Je n'ai jamais pris une décision majeure en sachant au fond que c'était une erreur.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1158, text: `Je n'ai jamais été jaloux(se) d'un(e) ami(e) au point que ça m'a fait honte.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1159, text: `Je n'ai jamais abandonné un projet important par peur de l'échec.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1160, text: `Je n'ai jamais eu une période de ma vie où j'ai tout remis en question.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1161, text: `Je n'ai jamais souffert d'une trahison que je n'ai jamais vraiment surmontée.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1162, text: `Je n'ai jamais perdu quelqu'un d'important par ma propre faute.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1163, text: `Je n'ai jamais eu un moment de doute si profond sur moi-même que j'ai tout remis en cause.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1164, text: `Je n'ai jamais revu un(e) ex et réalisé que je n'avais pas vraiment tourné la page.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1165, text: `Je n'ai jamais fait semblant d'avoir passé une bonne soirée alors que je voulais partir depuis le début.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1166, text: `Je n'ai jamais eu une conviction si forte sur quelqu'un qui s'est avérée totalement fausse.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1167, text: `Je n'ai jamais dit à quelqu'un que ça allait alors que je traversais la pire période de ma vie.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1168, text: `Je n'ai jamais eu peur que les gens me voient tel(le) que je suis vraiment.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1169, text: `Je n'ai jamais fait quelque chose uniquement pour prouver à quelqu'un qu'il avait tort sur moi.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },
  { id: 1170, text: `Je n'ai jamais laissé partir quelqu'un sans lui dire ce que je ressentais vraiment.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['jamais', 'personnel'] },

  // 🙈 Je n'ai jamais — Hot +25
  { id: 1171, text: `Je n'ai jamais eu une aventure d'une nuit qui s'est transformée en quelque chose de plus.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1172, text: `Je n'ai jamais texté un(e) ex à minuit passé et je l'assume.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1173, text: `Je n'ai jamais eu des sentiments pour deux personnes en même temps.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1174, text: `Je n'ai jamais eu une tension non résolue avec quelqu'un dans ce groupe.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'groupe'] },
  { id: 1175, text: `Je n'ai jamais eu une relation cachée que personne autour de moi ne connaissait.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1176, text: `Je n'ai jamais embrassé quelqu'un avec qui c'était une très mauvaise idée.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1177, text: `Je n'ai jamais couché avec quelqu'un dont je ne me rappelle plus vraiment le prénom.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1178, text: `Je n'ai jamais été l'autre dans une relation.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1179, text: `Je n'ai jamais eu un plan d'un soir qui m'a complètement surpris(e) en bien.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1180, text: `Je n'ai jamais eu une conversation intime par messages avec quelqu'un en couple.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1181, text: `Je n'ai jamais essayé quelque chose d'osé uniquement parce que j'étais sous influence.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'alcool'] },
  { id: 1182, text: `Je n'ai jamais eu un coup de foudre physique tellement fort que je n'arrivais plus à réfléchir.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1183, text: `Je n'ai jamais dragué quelqu'un devant son/sa partenaire sans le faire exprès.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1184, text: `Je n'ai jamais eu une attirance pour quelqu'un de mon entourage que je n'ai jamais avouée.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'groupe'] },
  { id: 1185, text: `Je n'ai jamais regretté une nuit parce que ça a changé une amitié de façon irréversible.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1186, text: `Je n'ai jamais eu une relation ouverte et été surpris(e) de ma propre jalousie.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1187, text: `Je n'ai jamais demandé à quelqu'un de m'envoyer quelque chose d'osé.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1188, text: `Je n'ai jamais fantasmé sur quelqu'un dans cette pièce ce soir.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot', 'groupe'] },
  { id: 1189, text: `Je n'ai jamais eu une période de ma vie où j'enchaînais les aventures sans m'attacher.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1190, text: `Je n'ai jamais regretté quelqu'un physiquement même si émotionnellement c'était une catastrophe.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1191, text: `Je n'ai jamais mentalement planifié comment séduire quelqu'un avant même de lui avoir parlé.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1192, text: `Je n'ai jamais eu un flirt qui a duré des semaines sans jamais rien se passer physiquement.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1193, text: `Je n'ai jamais eu peur de tomber amoureux(se) et fait tout pour l'éviter.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1194, text: `Je n'ai jamais eu un(e) ami(e) avec avantages et prétendu que c'était juste une amitié.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },
  { id: 1195, text: `Je n'ai jamais eu une nuit si mémorable que je n'arrive toujours pas à en parler correctement.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['jamais', 'hot'] },

  // ============================================================
  // 👀 QUI EST LE PLUS... +60
  // ============================================================
  { id: 1196, text: `Qui dans le groupe est le plus susceptible de pleurer au prochain film qu'il/elle regardera ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1197, text: 'Qui est le plus susceptible de commander un repas énorme et de ne manger que la moitié ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1198, text: `Qui dans le groupe est le plus susceptible de se perdre dans une ville qu'il/elle connaît ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1199, text: `Qui est le plus susceptible d'oublier son téléphone chez quelqu'un et ne le réaliser que le lendemain ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique'], needsPlayers: true },
  { id: 1200, text: 'Qui dans le groupe est le plus susceptible de passer la nuit à regarder des vidéos de chats ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1201, text: 'Qui est le plus susceptible de mettre 45 minutes à choisir quoi regarder sur Netflix ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique'], needsPlayers: true },
  { id: 1202, text: 'Qui dans le groupe est le plus susceptible de faire un régime et le briser le jour même ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1203, text: `Qui est le plus susceptible d'avoir une liste de lecture musicale de 1000 titres qu'il n'écoute jamais ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1204, text: 'Qui dans le groupe est le plus susceptible de taguer les mauvaises personnes sur les réseaux ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1205, text: 'Qui est le plus susceptible de confondre deux prénoms très différents ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1206, text: 'Qui dans le groupe est le plus susceptible de se faire escroquer par une publicité sur internet ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique'], needsPlayers: true },
  { id: 1207, text: 'Qui est le plus susceptible de raconter une blague au mauvais moment ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1208, text: 'Qui dans le groupe est le plus susceptible de devenir influenceur de jardinage à 60 ans ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1209, text: `Qui est le plus susceptible de chialer à un mariage d'inconnus par inadvertance ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1210, text: `Qui dans le groupe est le plus susceptible de rater son réveil le jour le plus important de l'année ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique'], needsPlayers: true },
  { id: 1211, text: `Qui est le plus susceptible de finir dans un groupe de discussion qu'il/elle n'arrive pas à quitter ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1212, text: 'Qui dans le groupe est le plus susceptible de mettre 2 heures à faire une valise de week-end ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1213, text: `Qui est le plus susceptible d'avoir une collection secrète de quelque chose d'inattendu ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'classique'], needsPlayers: true },
  { id: 1214, text: 'Qui dans le groupe est le plus susceptible de raconter la même histoire 5 fois dans la soirée ?', game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1215, text: `Qui est le plus susceptible d'apprendre à faire du surf à 50 ans en criant que c'est le meilleur choix de sa vie ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'question', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  // Hard
  { id: 1216, text: `Qui dans le groupe est le plus susceptible d'avoir une vie complètement différente dans 5 ans ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'question', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  { id: 1217, text: 'Qui est le plus susceptible de tout plaquer pour voyager pendant un an ?', game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'question', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  { id: 1218, text: `Qui dans le groupe est le plus susceptible de cacher ses vraies émotions derrière de l'humour ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'question', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  { id: 1219, text: `Qui est le plus susceptible d'avoir des rancunes tenaces qu'il/elle garde pour lui/elle ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'question', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  { id: 1220, text: 'Qui dans le groupe est le plus susceptible de prendre une décision radicale sans en parler à personne ?', game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'question', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  // Hot
  { id: 1221, text: `Qui dans le groupe est le plus susceptible d'avoir une double vie amoureuse ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1222, text: `Qui est le plus susceptible d'avoir une attirance secrète pour quelqu'un dans ce groupe ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'groupe'], needsPlayers: true },
  { id: 1223, text: 'Qui dans le groupe est le plus susceptible de tomber amoureux(se) le plus vite ?', game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1224, text: `Qui est le plus susceptible d'avoir le plus de secrets romantiques dans ce groupe ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'groupe'], needsPlayers: true },
  { id: 1225, text: `Qui dans le groupe est le plus susceptible de faire le premier pas ce soir sur quelqu'un ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'groupe'], needsPlayers: true },
  { id: 1226, text: `Qui est le plus susceptible d'avoir eu une aventure dont personne dans ce groupe n'est au courant ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'groupe'], needsPlayers: true },
  { id: 1227, text: `Qui dans le groupe est le plus séduisant(e) sans effort quand il/elle ne cherche pas à l'être ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1228, text: `Qui est le plus susceptible d'envoyer un message ambigu à quelqu'un à 2h du matin ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1229, text: `Qui dans le groupe est le plus susceptible d'avoir eu des sentiments pour un(e) ami(e) sans jamais le dire ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'groupe'], needsPlayers: true },
  { id: 1230, text: `Qui est le plus susceptible de séduire quelqu'un juste pour voir si il/elle en est capable ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1231, text: `Qui dans le groupe est le plus susceptible d'avoir une vie intime beaucoup plus active que ce qu'il/elle laisse paraître ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1232, text: `Qui est le plus susceptible de regretter quelqu'un en ce moment sans l'avouer ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1233, text: `Qui dans le groupe est le plus susceptible de craquer pour quelqu'un de totalement inattendu ce soir ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'groupe'], needsPlayers: true },
  { id: 1234, text: `Qui est le plus susceptible de savoir exactement quoi faire pour rendre quelqu'un fou/folle de lui/elle ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1235, text: 'Qui dans le groupe a le regard le plus difficile à soutenir quand il/elle veut quelque chose ?', game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'question', tags: ['qui_dans_groupe', 'hot', 'groupe'], needsPlayers: true },

  // ============================================================
  // 🎭 DILEMMES +48
  // ============================================================
  { id: 1236, text: 'Tu préfères : Savoir la date exacte de ta mort mais mourir paisiblement OU ne jamais savoir mais mourir soudainement ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1237, text: `Tu préfères : Avoir la capacité de lire dans les pensées des gens pendant 24h OU l'invisibilité pendant 24h ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1238, text: `Tu préfères : Gagner 1 million d'euros seul(e) OU 10 millions mais partagés avec quelqu'un que tu détestes ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1239, text: 'Tu préfères : Ne plus jamais manger de sucre OU ne plus jamais manger de salé ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1240, text: 'Tu préfères : Voyager seul(e) dans 50 pays OU rester dans un seul pays mais avec les meilleures personnes ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1241, text: `Tu préfères : Que tout le monde connaisse tes pensées à voix haute OU que personne ne t'entende jamais quand tu parles ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1242, text: 'Tu préfères : Être trop froid(e) toute ta vie OU trop chaud(e) toute ta vie ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1243, text: 'Tu préfères : Avoir une mémoire parfaite de tout OU oublier tout ce que tu veux à volonté ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1244, text: 'Tu préfères : Avoir toujours raison sur tout OU ne jamais avoir honte de rien ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1245, text: 'Tu préfères : Être le plus intelligent(e) dans une pièce de gens peu intéressants OU le moins intelligent(e) dans une pièce de gens brillants ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1246, text: 'Tu préfères : Revenir 10 ans en arrière avec tes connaissances actuelles OU avancer 10 ans dans le futur pour voir ta vie ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1247, text: `Tu préfères : Avoir le corps que tu veux mais être malheureux(se) mentalement OU l'inverse ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1248, text: 'Tu préfères : Être célèbre mais détesté(e) OU inconnu(e) mais adoré(e) de ceux qui te connaissent ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1249, text: 'Tu préfères : Pouvoir arrêter le temps à volonté OU accélérer le temps à volonté ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1250, text: 'Tu préfères : Travailler un job que tu adores pour un salaire médiocre OU un job que tu détestes pour un salaire excellent ?', game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1251, text: 'Tu préfères : Savoir ce que tout le monde pense vraiment de toi OU ne jamais le savoir mais vivre dans la paix ?', game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1252, text: `Tu préfères : Avoir eu une enfance parfaite mais une vie d'adulte difficile OU l'inverse ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1253, text: 'Tu préfères : Perdre tous tes souvenirs heureux OU ne garder que les mauvais ?', game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1254, text: 'Tu préfères : Être honnête et perdre des amis OU mentir et les garder ?', game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1255, text: 'Tu préfères : Tout recommencer à zéro dans ta vie actuelle OU garder exactement où tu en es ?', game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1256, text: 'Tu préfères : Être respecté(e) sans être aimé(e) OU être aimé(e) sans être respecté(e) ?', game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1257, text: 'Tu préfères : Que ton plus grand secret soit révélé OU que ta plus grande peur se réalise ?', game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1258, text: 'Tu préfères : Ne jamais retomber amoureux(se) mais être heureux(se) OU tomber amoureux(se) passionnément mais souffrir ?', game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1259, text: `Tu préfères : Réussir professionnellement mais échouer personnellement OU l'inverse ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1260, text: `Tu préfères : Connaître la vérité sur quelqu'un qui te fait du mal OU rester dans l'illusion agréable ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'personnel'] },
  { id: 1261, text: 'Tu préfères : Une relation passionnée et déstabilisante OU une relation stable mais sans frisson ?', game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1262, text: `Tu préfères : Être avec quelqu'un de moins attirant physiquement mais parfait émotionnellement OU l'inverse ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1263, text: `Tu préfères : Une seule grande histoire d'amour dans ta vie OU plusieurs belles aventures sans attachement profond ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1264, text: `Tu préfères : Que ton/ta partenaire soit totalement honnête sur ce qu'il/elle pense de toi OU qu'il/elle te ménage ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1265, text: 'Tu préfères : Être dans une relation où tu aimes plus OU une où tu es plus aimé(e) ?', game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1266, text: `Tu préfères : Avoir une vie intime extraordinaire avec quelqu'un d'incompatible OU une vie intime correcte avec quelqu'un de parfait ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1267, text: `Tu préfères : Que ton/ta ex soit heureux(se) avec quelqu'un de mieux OU malheureux(se) sans toi ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1268, text: `Tu préfères : Rester 10 ans avec quelqu'un de bien mais sans étincelle OU 2 ans avec quelqu'un de passionné mais ingérable ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1269, text: `Tu préfères : Qu'on te désire physiquement sans t'aimer vraiment OU qu'on t'aime profondément sans désir physique ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1270, text: `Tu préfères : Une relation ouverte avec quelqu'un que tu adores OU une relation exclusive avec quelqu'un de bien mais sans passion ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1271, text: 'Tu préfères : Connaître toutes les aventures passées de ton/ta partenaire OU ne jamais en savoir rien ?', game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1272, text: `Tu préfères : Que ton/ta partenaire pense à toi tout le temps mais ne le montre jamais OU qu'il/elle le montre tout le temps sans vraiment le penser ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1273, text: `Tu préfères : Tomber amoureux(se) instantanément d'une personne parfaite pour toi OU construire lentement avec quelqu'un d'inattendu ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1274, text: `Tu préfères : Être l'objet de désir de beaucoup OU être uniquement désiré(e) par une seule personne qui compte vraiment ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1275, text: `Tu préfères : Que la tension sexuelle entre vous soit toujours là OU qu'elle disparaisse mais que la complicité soit parfaite ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1276, text: `Tu préfères : Avoir une histoire épique et douloureuse qui t'a transformé(e) OU une vie amoureuse tranquille sans cicatrices ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1277, text: 'Tu préfères : Que ton/ta partenaire soit irrésistible pour tout le monde mais fidèle OU ordinaire mais qui ne te regarde que toi ?', game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1278, text: `Tu préfères : Une rupture brutale et claire OU une séparation qui s'étire sans que rien ne soit dit ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1279, text: `Tu préfères : Être le/la plus attirant(e) du groupe mais avoir une vie sentimentale compliquée OU être ordinaire mais avec une histoire d'amour parfaite ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1280, text: 'Tu préfères : Que les gens sachent exactement ce que tu ressens en matière de désir OU garder tout ça pour toi ?', game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1281, text: 'Tu préfères : Que ton/ta partenaire soit ouvert(e) sur ses fantasmes OU que certaines choses restent mystérieuses ?', game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1282, text: `Tu préfères : Faire confiance à quelqu'un et être déçu(e) OU ne jamais faire confiance et ne jamais être blessé(e) ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1283, text: `Tu préfères : Être avec quelqu'un qui te surprend toujours OU avec quelqu'un dont tu peux tout prévoir ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },

  // ============================================================
  // 💑 COUPLE +40
  // ============================================================
  { id: 1284, text: `Qu'est-ce que ton/ta partenaire fait instinctivement qui te met immédiatement de bonne humeur ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1285, text: `Quel est le plat que ton/ta partenaire commanderait dans n'importe quelle situation stressante ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1286, text: `Quelle est la peur irrationnelle de ton/ta partenaire qu'il/elle essaie de cacher ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1287, text: `Qu'est-ce que ton/ta partenaire ferait absolument en premier s'il/elle gagnait au loto ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1288, text: `Quel est le mot ou l'expression que ton/ta partenaire utilise trop souvent ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1289, text: 'Quelle est la chose que ton/ta partenaire considère comme un luxe absolu ?', game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1290, text: `Qu'est-ce que ton/ta partenaire fait en premier quand il/elle rentre à la maison ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1291, text: `Quelle est la chose que ton/ta partenaire ferait différemment dans sa vie s'il/elle pouvait recommencer ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1292, text: `Quel est le souvenir d'enfance que ton/ta partenaire t'a raconté et qui te touche chaque fois ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1293, text: 'Quelle est la chose que ton/ta partenaire ne dirait jamais à ses parents mais te dit à toi ?', game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1294, text: `Quel est le compliment qui touche le plus ton/ta partenaire même s'il/elle ne le montre pas ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1295, text: 'Quelle est la chose que ton/ta partenaire a du mal à demander même quand il/elle en a besoin ?', game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1296, text: `Quelle est l'ambition secrète de ton/ta partenaire qu'il/elle n'assume pas complètement ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1297, text: 'Quel est le moment où ton/ta partenaire est le/la plus vulnérable ?', game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1298, text: `Quelle est la chose que ton/ta partenaire ferait sans hésiter pour toi sans que tu n'aies à demander ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1299, text: `Qu'est-ce qui énerve vraiment ton/ta partenaire chez les autres mais qu'il/elle ne dit jamais ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1300, text: 'Quelle est la chose que ton/ta partenaire fait pour se réconforter quand il/elle est stressé(e) ?', game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1301, text: 'Quel est le film ou la série que ton/ta partenaire pourrait regarder en boucle indéfiniment ?', game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1302, text: 'Quelle est la chose que ton/ta partenaire ne supporterait pas dans un appartement ?', game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1303, text: `Quel est le signal que ton/ta partenaire envoie quand il/elle n'est pas dans son assiette ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1304, text: `Quelle est la chose qui fait instantanément sourire ton/ta partenaire même s'il/elle est de mauvaise humeur ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1305, text: `Qu'est-ce que ton/ta partenaire dit qu'il/elle ne ferait jamais mais ferait probablement sous pression ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1306, text: 'Quelle est la chose que ton/ta partenaire fait automatiquement quand il/elle est gêné(e) ?', game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  // Hot couple
  { id: 1307, text: 'Quelle est la chose que ton/ta partenaire trouve irrésistible chez toi même si tu ne le vois pas ?', game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1308, text: `Quelle est la chose que ton/ta partenaire aimerait que tu fasses plus souvent sans qu'il/elle ait à le demander ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1309, text: `Quelle est la chose dont ton/ta partenaire n'a jamais parlé ouvertement mais que tu as compris(e) sans qu'il/elle dise rien ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1310, text: `Qu'est-ce que ton/ta partenaire ferait que tu considèrerais comme une trahison même si ce n'est pas officiel ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1311, text: `Quelle est la chose que ton/ta partenaire n'assume pas encore sur lui/elle mais qui te plaît vraiment ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1312, text: 'Quelle est la chose qui vous différencie le plus en termes de désir et comment vous le gérez ?', game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1313, text: `Quel est le fantasme que ton/ta partenaire a probablement mais n'a jamais osé exprimer clairement ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1314, text: `Quelle est la chose que ton/ta partenaire fait qui te fait encore de l'effet même après tout ce temps ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1315, text: `Quelle est la chose que vous n'avez jamais dite l'un(e) à l'autre mais que vous savez tous les deux ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1316, text: `Qu'est-ce qui vous rapproche le plus physiquement même sans que vous cherchiez à le faire ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1317, text: 'Quel est le moment précis où tu as réalisé pour la première fois que tu attirais vraiment ton/ta partenaire ?', game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1318, text: 'Quelle est la chose que ton/ta partenaire pourrait faire qui mettrait fin instantanément à toute tension entre vous ?', game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1319, text: `Qu'est-ce que tu n'as jamais encore essayé avec ton/ta partenaire mais que tu aimerais ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1320, text: 'Quelle est la chose que ton/ta partenaire fait en dehors de la chambre qui te donne des pensées dans la chambre ?', game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1321, text: 'Quelle est la limite que ton/ta partenaire a et que tu respectes même si tu voudrais parfois la dépasser ?', game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1322, text: `Qu'est-ce que ton/ta partenaire a dit ou fait une fois qui t'a complètement désarmé(e) au niveau émotionnel et physique en même temps ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1323, text: `Quelle est la chose que vous faites tous les deux qui ressemble à un code secret que personne d'autre ne comprendrait ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },

  // ============================================================
  // 🕯️ CONFESSIONS +35
  // ============================================================
  { id: 1324, text: `Confesse la dernière fois que tu as menti à quelqu'un pour son bien et que tu te demandes encore si c'était juste.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1325, text: `Confesse quelque chose que tu as volé — même quelque chose de petit ou d'anodin.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1326, text: 'Confesse le moment où tu as été le/la plus lâche de ta vie.', game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1327, text: `Confesse quelque chose dont tu as honte mais qui t'a rendu(e) plus fort(e).`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1328, text: `Confesse une opinion que tu as sur quelqu'un dans ce groupe mais que tu n'as jamais osé dire.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel', 'groupe'] },
  { id: 1329, text: 'Confesse la chose la plus égoïste que tu aies faite dans une relation.', game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1330, text: `Confesse quelque chose que tu t'es promis de ne plus faire et que tu fais encore.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1331, text: `Confesse le moment où tu as été le/la plus manipulateur(trice) sans t'en rendre compte sur le moment.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1332, text: `Confesse la dernière fois que tu as fait semblant d'écouter quelqu'un sans vraiment écouter.`, game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'classique'] },
  { id: 1333, text: `Confesse quelque chose que tu aurais dû dire à quelqu'un et que tu n'as jamais dit.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1334, text: 'Confesse la chose la plus immature que tu aies faite récemment.', game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'classique'] },
  { id: 1335, text: 'Confesse quelque chose que tu penses mais que personne dans ton entourage ne croirait.', game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1336, text: `Confesse la dernière bêtise que tu as faite et que tu n'as dite à personne.`, game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'classique'] },
  { id: 1337, text: `Confesse quelque chose que tu ferais si tu savais que personne ne l'apprendrait jamais.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1338, text: 'Confesse la vraie raison pour laquelle tu as mis fin à ta dernière relation importante.', game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1339, text: `Confesse une chose que tu fais derrière le dos de quelqu'un que tu aimes.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1340, text: 'Confesse ton vrai avis sur les relations amoureuses à cet instant de ta vie.', game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1341, text: 'Confesse quelque chose que tu gardes secret par honte mais qui ne le mérite probablement pas.', game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'classique'] },
  { id: 1342, text: 'Confesse la chose la plus risquée que tu aies faite et que tu referais sans hésiter.', game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1343, text: `Confesse quelque chose sur ta vie qui contredirait complètement l'image que tu donnes.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  // Hot confessions
  { id: 1344, text: 'Confesse la chose la plus osée que tu aies faite et assumée complètement.', game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1345, text: `Confesse ce qui t'attire chez des personnes que tu ne devrais pas trouver attirantes.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1346, text: `Confesse le fantasme que tu n'as jamais réalisé et qui revient souvent.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1347, text: 'Confesse la vraie raison pour laquelle tu gardes contact avec cet ex.', game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1348, text: 'Confesse quelque chose sur ta vie intime qui surprendrait les gens qui te connaissent.', game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1349, text: 'Confesse la chose la plus honnête que tu pourrais dire sur ce que tu cherches vraiment en ce moment.', game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1350, text: `Confesse ce que tu n'assumes pas encore complètement sur ta propre sexualité.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1351, text: `Confesse la chose la plus directe que tu aies jamais dite à quelqu'un pour exprimer ton désir.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1352, text: 'Confesse une rencontre dans ta vie que tu ne regretteras jamais même si tu aurais dû.', game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1353, text: `Confesse ce que tu penses vraiment de quelqu'un dans ce groupe sur le plan de l'attraction.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot', 'groupe'] },
  { id: 1354, text: `Confesse la chose la plus étrange qui te rend quelqu'un irrésistible physiquement.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1355, text: `Confesse quelque chose que tu as fait sous l'impulsion du désir et qui a changé quelque chose de façon permanente.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1356, text: `Confesse la limite que tu t'es fixée et que tu sais pertinemment que tu pourrais franchir avec la bonne personne.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1357, text: `Confesse ce qui te ferait craquer instantanément pour quelqu'un dans cette pièce ce soir.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot', 'groupe'] },
  { id: 1358, text: 'Confesse ton vrai comportement quand tu es en couple vs quand tu es célibataire — il y a une différence.', game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },

  // ============================================================
  // ✏️ PHRASES À TROUS — nouvelles +30
  // ============================================================
  // (ajoutées directement dans PHRASES_A_TROUS_POOL via questions.ts append)

  // ============================================================
  // 😈 SENTENCE — nouvelles +30
  // ============================================================
  // (ajoutées dans SENTENCE_QUESTIONS)

  // ============================================================
  // ⚡ GAGES DÉFIS — Soft +15
  // ============================================================
  { id: 1359, text: 'Fais 3 selfies avec des expressions différentes imposées par le groupe. Le groupe juge.', game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule', 'groupe'] },
  { id: 1360, text: `Imite la façon de parler de quelqu'un connu sans dire son nom. Le groupe devine.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1361, text: `Appelle quelqu'un au hasard dans ta liste et dis-lui que tu penses à lui/elle. Racccroche après.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1362, text: 'Fais 30 secondes de stand-up improvisé sur la personne à ta gauche. Le groupe note sur 10.', game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule', 'groupe'] },
  { id: 1363, text: `Envoie un "tu m'as manqué" à quelqu'un que tu n'as pas vu depuis longtemps. Le groupe choisit qui.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1364, text: 'Fais une liste de 5 qualités de la personne en face de toi. Tu as 30 secondes.', game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'groupe'] },
  { id: 1365, text: 'Poste une story sur ton réseau social avec le texte imposé par le groupe. Tu as 20 secondes pour le faire.', game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1366, text: `Récite l'alphabet à l'envers le plus vite possible. Si tu rates, 2 gorgées.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule', 'alcool'] },
  { id: 1367, text: 'Décris ta semaine avec uniquement des émojis pendant 30 secondes. Le groupe interprète.', game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1368, text: 'Fais semblant de vendre le téléphone de la personne à ta droite comme un vendeur de marché. 1 minute.', game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule', 'groupe'] },
  { id: 1369, text: 'Chante les paroles de la prochaine chanson qui passe ou que le groupe choisit. Toute la chanson.', game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1370, text: 'Montre la dernière photo de ta galerie et explique le contexte sans mentir.', game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'classique'] },
  { id: 1371, text: `Fais une imitation vocale d'un personnage politique ou connu pendant 30 secondes. Le groupe juge.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1372, text: 'Fais une danse de 30 secondes dans le style imposé par le groupe sans te plaindre.', game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1373, text: `Demande au groupe de noter ton sourire sur 10. Puis souris pendant 15 secondes sans t'arrêter.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule', 'groupe'] },

  // Gages Hard +15
  { id: 1374, text: `Dis à la personne à ta gauche quelque chose que tu penses d'elle et que tu n'as jamais osé dire.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },
  { id: 1375, text: `Raconte en 1 minute la pire dispute que tu aies eu avec quelqu'un de proche.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel'] },
  { id: 1376, text: `Envoie un message d'excuses sincères à quelqu'un à qui tu n'as jamais présenté tes excuses. Le groupe vérifie.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel'] },
  { id: 1377, text: 'Dis au groupe une chose vraie sur toi que tout le monde ici ignore. Maintenant.', game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel', 'groupe'] },
  { id: 1378, text: `Donne ton téléphone à la personne à ta droite pendant 2 minutes. Elle peut regarder ce qu'elle veut.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe'] },
  { id: 1379, text: 'Réponds honnêtement à 3 questions du groupe sur ta vie amoureuse. Sans esquiver.', game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },
  { id: 1380, text: `Demande au groupe ce qu'il pense vraiment de toi en 1 mot par personne. Écoute sans répondre.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },
  { id: 1381, text: `Révèle la dernière chose que tu as googelée que tu n'assumes pas complètement.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'classique'] },
  { id: 1382, text: 'Envoie un message vocal de 30 secondes à ton/ta meilleur(e) ami(e) en lui disant quelque chose que tu ne lui as jamais dit.', game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel'] },
  { id: 1383, text: 'Fais le bilan honnête de ta situation amoureuse en ce moment devant le groupe. 1 minute.', game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel', 'groupe'] },
  { id: 1384, text: `Montre le dernier message que tu as envoyé à quelqu'un que tu aimes bien ou pas. Sans contexte.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'classique'] },
  { id: 1385, text: `Dis au groupe le surnom que tu as pour chacun d'eux dans ta tête. Un surnom honnête.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe'] },
  { id: 1386, text: `Révèle au groupe le prénom de la dernière personne qui t'a occupé(e) la tête sans raison.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },
  { id: 1387, text: `Raconte l'histoire la plus embarrassante que tu aies vécue cette année. Avec les détails.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel'] },
  { id: 1388, text: 'Dis au groupe ce que tu ne leur diras probablement plus jamais après ce soir.', game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },

  // Gages Hot +15
  { id: 1389, text: 'Dis à la personne de ton choix dans le groupe ce que tu as remarqué chez elle dès le début.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1390, text: `Envoie un message flirty à quelqu'un que tu trouves attirant(e) mais n'as jamais approché(e). Le groupe choisit qui.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1391, text: 'Décris en 3 mots ce que tu es au lit. Honnêtement et sans sourire gêné.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1392, text: 'Révèle au groupe le texte le plus osé que tu aies jamais envoyé ou reçu. Tu peux flouter le prénom.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1393, text: 'Dis à voix haute ce que tu ferais si tu avais une nuit avec la personne la plus séduisante de ce groupe.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1394, text: 'Désigne la personne de ce groupe avec qui tu aurais le plus de chimie si les circonstances étaient différentes.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1395, text: 'Raconte en 1 minute la rencontre la plus électrique que tu aies vécue.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1396, text: 'Montre au groupe la photo la plus osée que tu aies envoyée ou reçue. Facultatif : le groupe demande à voir.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1397, text: 'Fais semblant de draguer la personne à ta gauche pendant 30 secondes. Le groupe donne une note sur 10.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1398, text: 'Dis le nom de code que tu avais mis pour ton/ta crush dans ton téléphone. Avec le contexte.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1399, text: `Révèle la chose qui te rendrait quelqu'un irrésistible en 10 secondes.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1400, text: 'Dis au groupe quelle personne ici ce soir te donnerait envie de faire le premier pas.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1401, text: `Raconte l'histoire d'une tension romantique non résolue. Avec qui, pourquoi, et comment ça s'est terminé.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1402, text: `Dis à la personne de ton choix ce qu'elle dégage qui la rend attirante sans qu'elle s'en rende compte.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1403, text: 'Révèle ton type exact — physiquement et mentalement. Le groupe vote si tu les corresponds.', game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
];

export function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getQuestionsByGame(gameId: GameId): Question[] {
  const legacyIds = Object.entries(LEGACY_TO_GAME_ID)
    .filter(([, v]) => v === gameId)
    .map(([k]) => k as LegacyGameId);
  return questions.filter(q => legacyIds.includes(q.game));
}


export function getRandomQuestion(pool: Question[], usedIds: Set<number>): Question | null {
  const available = pool.filter(q => !usedIds.has(q.id));
  if (available.length === 0) return null;
  return available[Math.floor(Math.random() * available.length)];
}

export function getRandomSips(min: number, max: number): number | 'Cul Sec' {
  if (max >= 10) {
    if (Math.random() < 0.1) return 'Cul Sec';
    const effective = Math.min(max, 10);
    return Math.floor(Math.random() * (effective - min + 1)) + min;
  }
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Multi-game playlist filter (Fisher-Yates appliqué)

// ============================================================
// CHRONO DÉFIS
// ============================================================
export type ChronoVariant = 'physical' | 'mental';
export interface ChronoDefi {
  id: string; text: string; seconds: number; variant: ChronoVariant; penaltySips: number;
}
export const CHRONO_DEFIS: ChronoDefi[] = [
  { id: 'c1', text: 'Tous les joueurs touchent quelque chose de bleu — le dernier boit !', seconds: 5, variant: 'physical', penaltySips: 3 },
  { id: 'c2', text: 'Le premier qui touche le sol distribue 3 gorgées !', seconds: 5, variant: 'physical', penaltySips: 3 },
  { id: 'c3', text: 'Tout le monde se lève et touche un mur — le dernier boit 2 gorgées !', seconds: 5, variant: 'physical', penaltySips: 2 },
  { id: 'c4', text: 'Pose les deux mains sur la tête — le dernier à le faire boit !', seconds: 4, variant: 'physical', penaltySips: 2 },
  { id: 'c5', text: 'Touche ton nez avec ton index — le dernier boit 2 gorgées !', seconds: 4, variant: 'physical', penaltySips: 2 },
  { id: 'c6', text: 'Imite un animal — le groupe vote le plus nul, il boit !', seconds: 5, variant: 'physical', penaltySips: 3 },
  { id: 'c7', text: 'Claque des doigts 5 fois le plus vite possible — le plus lent boit !', seconds: 6, variant: 'physical', penaltySips: 2 },
  { id: 'c8', text: 'High five avec la personne à ta gauche — si tu rates, tu bois !', seconds: 5, variant: 'physical', penaltySips: 2 },
  { id: 'c9', text: 'Donne 3 marques de préservatifs en 5 secondes — sinon tu bois !', seconds: 6, variant: 'mental', penaltySips: 3 },
  { id: 'c10', text: `Cite 3 choses qu'on fait en secret aux toilettes — sinon tu bois !`, seconds: 6, variant: 'mental', penaltySips: 3 },
  { id: 'c11', text: 'Nomme 3 prénoms de tes ex en 5 secondes — sinon tu bois !', seconds: 5, variant: 'mental', penaltySips: 2 },
  { id: 'c12', text: 'Dis 3 mots associés au sexe en 4 secondes — sinon tu bois !', seconds: 4, variant: 'mental', penaltySips: 3 },
  { id: 'c13', text: 'Cite 3 plats commandés après minuit — sinon tu bois !', seconds: 5, variant: 'mental', penaltySips: 2 },
  { id: 'c14', text: 'Nomme 3 films pour pleurer — sinon tu bois !', seconds: 5, variant: 'mental', penaltySips: 2 },
  { id: 'c15', text: 'Donne 3 excuses bidon pour annuler un RDV — sinon tu bois !', seconds: 6, variant: 'mental', penaltySips: 3 },
  { id: 'c16', text: `Cite 3 trucs qu'on fait seul et n'assume pas — sinon tu bois !`, seconds: 6, variant: 'mental', penaltySips: 3 },
  { id: 'c17', text: 'Cite 3 célébrités pour une nuit — sinon tu bois !', seconds: 6, variant: 'mental', penaltySips: 3 },
  { id: 'c18', text: `Donne 3 signes que quelqu'un flirte avec toi — sinon tu bois !`, seconds: 5, variant: 'mental', penaltySips: 2 },
];

// ============================================================
// MALUS DURABLES
// ============================================================
export interface MalusCard {
  id: string; title: string; description: string; turns: number; penaltyText: string;
}
export const MALUS_CARDS: MalusCard[] = [
  { id: 'm1', title: 'Accent Québécois', description: `Tu dois parler avec l'accent québécois pendant 3 tours.`, turns: 3, penaltyText: '1 gorgée par oubli' },
  { id: 'm2', title: 'Jambes Non Croisées', description: `Tu n'as plus le droit de croiser les jambes jusqu'à la fin.`, turns: 999, penaltyText: '2 gorgées si tu le fais' },
  { id: 'm3', title: 'Murmures Obligatoires', description: 'Tu dois chuchoter pendant les 2 prochains tours.', turns: 2, penaltyText: '1 gorgée si tu parles fort' },
  { id: 'm4', title: 'Robot Mode', description: 'Tu dois parler comme un robot pendant 3 tours.', turns: 3, penaltyText: '1 gorgée par faute' },
  { id: 'm5', title: 'Troisième Personne', description: 'Tu dois parler de toi-même à la 3ème personne pendant 4 tours.', turns: 4, penaltyText: '2 gorgées si tu oublies' },
  { id: 'm6', title: 'Sourire Interdit', description: `Tu n'as pas le droit de sourire pendant 3 tours.`, turns: 3, penaltyText: '3 gorgées si tu souris' },
  { id: 'm7', title: 'Accent Britannique', description: 'Parle en mode posh british pendant 3 tours, mate.', turns: 3, penaltyText: '1 gorgée par oubli' },
  { id: 'm8', title: 'Veto de Prénom', description: 'Tu ne peux plus appeler personne par son prénom. Invente des surnoms. 4 tours.', turns: 4, penaltyText: '1 gorgée par erreur' },
  { id: 'm9', title: 'Questions Seulement', description: `Tu ne peux communiquer qu'en posant des questions. 2 tours.`, turns: 2, penaltyText: '2 gorgées par affirmation' },
  { id: 'm10', title: 'Fin de Phrase', description: `Tu dois terminer chaque phrase par "et c'est magnifique" pendant 3 tours.`, turns: 3, penaltyText: '1 gorgée si tu oublies' },
  { id: 'm11', title: 'Style Documentaire', description: 'Réponds à tout comme si tu étais interviewé pour un documentaire. 3 tours.', turns: 3, penaltyText: '2 gorgées si tu sors du rôle' },
  { id: 'm12', title: 'Mauvais Accent', description: `Parle avec l'accent de ton pays imaginaire pendant 2 tours. Le groupe invente le pays.`, turns: 2, penaltyText: '1 gorgée par oubli' },
];

// ============================================================
// ÉVÉNEMENTS GLOBAUX
// ============================================================
export interface GlobalEventCard {
  id: string; emoji: string; title: string; description: string;
  targetDescription: string; sips: number; direction: 'drink' | 'distribute';
}
export const GLOBAL_EVENT_CARDS: GlobalEventCard[] = [
  { id: 'g1', emoji: '💑', title: 'Taxe Couple', description: 'Toutes les personnes en couple boivent !', targetDescription: 'Les joueurs en couple', sips: 2, direction: 'drink' },
  { id: 'g2', emoji: '👕', title: 'Taxe Noir', description: 'Tous ceux qui portent du noir boivent !', targetDescription: 'Porteurs de noir', sips: 1, direction: 'drink' },
  { id: 'g3', emoji: '📱', title: 'Dernier à Poser', description: 'Tout le monde pose son téléphone — le dernier boit 3 gorgées !', targetDescription: 'Le plus lent', sips: 3, direction: 'drink' },
  { id: 'g4', emoji: '👑', title: 'Taxe Célibataires', description: 'Tous les célibataires distribuent 1 gorgée !', targetDescription: 'Les célibataires', sips: 1, direction: 'distribute' },
  { id: 'g5', emoji: '🎂', title: 'Taxe Aîné', description: 'La personne la plus âgée distribue 2 gorgées !', targetDescription: 'Le/la plus âgé(e)', sips: 2, direction: 'distribute' },
  { id: 'g6', emoji: '🎉', title: 'Taxe Benjamin', description: 'La personne la plus jeune boit 2 gorgées !', targetDescription: 'Le/la plus jeune', sips: 2, direction: 'drink' },
  { id: 'g7', emoji: '🤙', title: 'High Five Global', description: 'Tout le monde fait un high five — le dernier boit !', targetDescription: 'Le dernier', sips: 2, direction: 'drink' },
  { id: 'g8', emoji: '💤', title: 'Taxe Bâillement', description: 'Le prochain à bâiller boit 3 gorgées. Tout le monde surveille !', targetDescription: 'Le premier bâilleur', sips: 3, direction: 'drink' },
  { id: 'g9', emoji: '🔇', title: 'Silence Radio', description: '10 secondes de silence total. Quiconque parle boit 3 gorgées.', targetDescription: 'Les bavards', sips: 3, direction: 'drink' },
  { id: 'g10', emoji: '📸', title: 'Moment Souvenir', description: 'Photo de groupe obligatoire — celui qui fait la plus mauvaise tête boit !', targetDescription: 'Le vote du groupe', sips: 2, direction: 'drink' },
  { id: 'g11', emoji: '🌙', title: 'Taxe Noctambule', description: 'Ceux qui restent debout après 3h régulièrement boivent !', targetDescription: 'Les noctambules', sips: 2, direction: 'drink' },
  { id: 'g12', emoji: '🎲', title: 'Reversal', description: `Le sens du jeu s'inverse pour 3 tours !`, targetDescription: 'Tout le groupe', sips: 0, direction: 'drink' },
];

// ============================================================
// PHRASES À TROUS
// ============================================================
export interface PhraseTrous {
  id: string; template: string; fillers: string[];
}
export const PHRASES_A_TROUS_POOL: PhraseTrous[] = [
  { id: 'pt1', template: `Pour mon premier rencard avec {player}, j'ai décidé d'apporter __________.`, fillers: ['un PowerPoint sur mes qualités', 'mon ex pour comparer', 'une boîte de PQ au cas où', `ma liste de conditions générales d'utilisation`, 'un chronomètre pour timer ses blagues', 'ma mère pour validation'] },
  { id: 'pt2', template: 'Quand {player} est stressé(e), il/elle __________ en secret.', fillers: ['mange du dentifrice au tube', 'parle à ses plantes en latin', 'se fait des câlins dans un miroir', 'classe ses chaussettes par émotion', 'danse du ballet imaginaire', 'commande des pizzas et les annule'] },
  { id: 'pt3', template: `Le plus grand talent caché de {player}, c'est __________.`, fillers: ['imiter un GPS en panne', 'retrouver WiFi en zone blanche', `expliquer l'amour avec des schémas Excel`, 'manger un kebab sans tacher', 'dormir les yeux ouverts en réunion', 'négocier avec les chats'] },
  { id: 'pt4', template: 'Si {player} était un personnage de film, ce serait __________.', fillers: [`le méchant qu'on finit par aimer`, 'la sidekick oubliée au générique', 'le narrateur qui ment', 'le personnage qui survit sans raison', 'le coach de vie alcoolique', 'le chat qui voit les fantômes'] },
  { id: 'pt5', template: `Le biopic de {player} s'intitulerait : "__________.".`, fillers: [`"J'Avais Raison Depuis le Début"`, '"Procrastination : Le Film"', `"Trop Bien Pour Ça (Mais Je L'Ai Fait)"`, '"Mes Exs : Un Catalogue Commenté"', `"L'Art de Répondre 3 Jours Plus Tard"`, '"Nuit Blanche et Grandes Questions"'] },
  { id: 'pt6', template: 'La chose que {player} ne devrait JAMAIS faire en premier date : __________.', fillers: ['montrer sa liste de red flags sur 47 pages', `commander pour l'autre sans demander`, 'appeler son ex "juste pour vérifier un truc"', 'faire un bilan émotionnel de 5 ans', `pleurer pendant le dessert mais "c'est rien"`, 'demander directement son salaire'] },
  { id: 'pt7', template: `Le signal WiFi de {player} s'appelle __________.`, fillers: ['"Pas Pour Toi"', '"FBI Surveillance Van"', '"404 Relation Not Found"', `"Connexion à l'amour — mdp requis"`, `"Ton ex n'a pas changé"`, '"Voir le propriétaire en vrai"'] },
  { id: 'pt8', template: `Ce que {player} dirait s'il/elle était totalement honnête ce soir : "__________.".`, fillers: ['"Je compte les minutes avant de partir"', '"Je suis venu(e) pour la bouffe"', `"Quelqu'un ici me plaît et c'est problématique"`, `"J'ai raconté cette anecdote 6 fois ce mois-ci"`, `"J'ai déjà trop bu pour faire semblant"`, '"Je pars avant le dessert, je vous aime"'] },
  { id: 'pt11', template: `Si {player} avait un podcast, il/elle s'appellerait "__________.".`, fillers: ['"Pas Ma Faute"', `"J'Assume Rien"`, `"Mon Psy N'est Pas Là"`, '"Les Choses Que Je Dis À 2h Du Mat"', '"Réponses que je prépare sous la douche"', `"Chroniques d'un Désastre Organisé"`] },
  { id: 'pt12', template: `La phrase que {player} dirait juste avant de faire une erreur massive : "__________.".`, fillers: ['"Ça va aller"', `"J'ai tout sous contrôle"`, `"C'est pas si grave"`, `"J'ai vu ça sur TikTok"`, '"Mon instinct dit oui"', '"Les autres ont tort, pas moi"'] },
  { id: 'pt13', template: `Sur l'application de rencontre de {player}, la première ligne du profil dit : "__________.".`, fillers: ['"Émotionnellement disponible parfois"', '"Je cuisine bien (une fois)"', '"Cherche complice, pas projet de rénovation"', '"Pas de drame (en théorie)"', '"Trop complexe pour un bio"', '"Ici pour les bonnes raisons (à définir)"'] },
  { id: 'pt14', template: 'Si {player} était un cocktail, ce serait __________.', fillers: ['un mojito préparé à 2h du mat avec ce qui reste', 'un gin tonic qui se prend trop au sérieux', 'un verre de vin rouge qui cite des philosophes', "un shot de tequila qui s'excuse pas", 'un smoothie healthy commandé après un burger', 'un champagne bu dans une tasse à café'] },
  { id: 'pt15', template: "La dernière chose que {player} a googelée qu'il/elle n'assumera jamais : \"__________.\".", fillers: ["\"comment savoir si quelqu'un pense à moi\"", "\"est-ce que c'est normal de parler à ses plantes\"", "\"comment avoir l'air occupé en réunion\"", "\"signe que quelqu'un vous évite\"", "\"comment rompre sans avoir la conversation\"", '"recette avec 3 ingrédients et de la dignité"'] },
  { id: 'pt16', template: "La vraie raison pour laquelle {player} ne répond pas aux messages : __________.", fillers: ["il/elle a vu le message, a paniqué, a fermé l'app et fait semblant d'être mort(e)", `il/elle composait la réponse parfaite depuis 3 jours`, "distraction par un chien de l'autre côté de la rue", `existential dread classique un jeudi`, `il/elle voulait garder le pouvoir`, `honnêtement ? TikTok`] },
  { id: 'pt17', template: `{player} commence toujours une dispute de la même façon : "__________.".`, fillers: [`"Non mais attends, c'est pas ce que j'ai dit"`, `"Je suis calme, c'est toi qui..."`, `"J'ai jamais dit ça, t'as mal compris"`, `"Okay MAIS..."`, `"Je juge pas, je dis juste que..."`, `"Tu vois toujours les choses en négatif"`] },
  { id: 'pt18', template: `La chose que {player} ferait en premier si il/elle devenait invisible 24h : __________.`, fillers: [`aller voir ce que les gens disent vraiment de lui/elle`, `entrer dans une salle de réunion et tout saboter tranquillement`, `suivre son/sa crush toute la journée pour comprendre`, `manger dans le frigo de quelqu'un d'autre sans complexe`, `assister à une soirée où il/elle n'est pas invité(e)`, `écouter la conversation de ses parents sur lui/elle`] },
];

// ============================================================
// ROUE DE LA FORTUNE — Segments
// ============================================================
export interface WheelSegment {
  label: string; emoji: string; color: string; action: string; sips?: number; direction?: 'drink' | 'distribute' | 'immune';
}
export const WHEEL_SEGMENTS: WheelSegment[] = [
  { label: 'Bois 2', emoji: '🍺', color: '#7c3aed', action: 'Bois 2 gorgées.', sips: 2, direction: 'drink' },
  { label: 'Distribue 3', emoji: '🎁', color: '#0891b2', action: 'Distribue 3 gorgées comme tu veux.', sips: 3, direction: 'distribute' },
  { label: 'Vérité BONUS', emoji: '🎯', color: '#d946ef', action: 'Le groupe te pose une vérité bonus !', direction: 'drink' },
  { label: 'Immunité', emoji: '🛡️', color: '#059669', action: 'Tu es immunisé(e) pour ce tour !', direction: 'immune' },
  { label: 'Cul Sec 💀', emoji: '💀', color: '#dc2626', action: 'CUL SEC — sans discussion.', sips: 10, direction: 'drink' },
  { label: 'Bois 1', emoji: '🥂', color: '#9333ea', action: 'Bois 1 gorgée.', sips: 1, direction: 'drink' },
  { label: 'Distribue 2', emoji: '👑', color: '#1d4ed8', action: 'Distribue 2 gorgées au choix.', sips: 2, direction: 'distribute' },
  { label: 'Défi Flash', emoji: '⚡', color: '#ea580c', action: `Le groupe t'impose un défi immédiat !`, direction: 'drink' },
];

// ============================================================
// SHOT ROULETTE
// ============================================================
export interface ShotGlass {
  id: number; isTrap: boolean; revealText: string; sips: number;
}
export function generateShotRoulette(): ShotGlass[] {
  const trapIndex = Math.floor(Math.random() * 6);
  return Array.from({ length: 6 }, (_, i) => ({
    id: i,
    isTrap: i === trapIndex,
    revealText: i === trapIndex ? 'PIÈGE 💀 — Cul Sec obligatoire !' : 'Vide 🍀 — Tu es sauf(e) !',
    sips: i === trapIndex ? 10 : 0,
  }));
}

// ============================================================
// QUESTIONS SENTENCE (Juge / Sentence) — nouveau jeu
// ============================================================
export interface SentenceQuestion {
  id: string;
  question: string;       // La question de débat posée au groupe
  theme: Theme;
  level: Level;
  judgeSentences: string[]; // Sentences que le Juge peut prononcer
  penaltySips: number;
}

export const SENTENCE_QUESTIONS: SentenceQuestion[] = [
  // Soft
  { id: 'sq1', question: 'Qui est le plus susceptible de finir en garde à vue ce soir ?', theme: 'soft', level: 1, judgeSentences: ['Coupable ! Boit pour ses crimes futurs.', 'Acquitté(e) — mais le groupe garde un œil sur toi.', 'Condamné(e) à 3 gorgées pour comportement suspect.'], penaltySips: 3 },
  { id: 'sq2', question: `Qui dans ce groupe ferait le pire colocataire de l'histoire ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable de vaisselle abandonnée ! 2 gorgées.', 'Acquitté(e) par manque de preuves. Cette fois.', 'Condamné(e) — paie un mois de loyer en gorgées.'], penaltySips: 2 },
  { id: 'sq3', question: 'Qui est le plus susceptible de pleurer pour une pub de Noël ?', theme: 'soft', level: 1, judgeSentences: [`Coupable d'émotions incontrôlées ! Boit 2 gorgées.`, `Acquitté(e) — l'accusé nie en pleurant.`, 'Le jury penche à 7 contre 1. 3 gorgées.'], penaltySips: 2 },
  { id: 'sq4', question: 'Qui ici est le plus susceptible de manger la dernière part de pizza sans demander ?', theme: 'soft', level: 1, judgeSentences: ['Coupable de vol de carbo ! 3 gorgées.', 'Non-lieu — la pizza était en danger.', 'Condamné(e) à racheter une pizza (ou boire 4 gorgées).'], penaltySips: 3 },
  { id: 'sq5', question: `Qui est le plus susceptible d'envoyer un message à son ex cette nuit ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable de faiblesse nocturne ! 3 gorgées préventives.', `Acquitté(e) — pour l'instant. Le téléphone est sous surveillance.`, 'Condamné(e) — doit donner son téléphone pendant 10 minutes.'], penaltySips: 3 },
  { id: 'sq6', question: 'Qui dans ce groupe est le plus susceptible de prendre un Uber pour 200 mètres ?', theme: 'soft', level: 1, judgeSentences: ['Coupable de flemme aggravée ! 2 gorgées.', 'Acquitté(e) — le trajet était en montée.', 'Coupable ! Distribue 2 gorgées aux marcheurs du groupe.'], penaltySips: 2 },
  { id: 'sq7', question: `Qui est le plus susceptible de liker accidentellement une vieille photo en stalkeant quelqu'un ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable de stalk maladroit ! 3 gorgées de honte.', 'Acquitté(e) — mais les antécédents sont lourds.', 'Condamné(e) à avouer qui vous êtes en train de stalker.'], penaltySips: 3 },
  { id: 'sq8', question: `Qui ici est le plus susceptible d'inventer une urgence pour fuir une soirée ennuyeuse ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable de simulation ! 2 gorgées.', 'Acquitté(e) — toutes les urgences se valent.', 'Coupable aggravé — rejoue la fausse urgence devant le groupe ou boit 4 gorgées.'], penaltySips: 2 },
  { id: 'sq9', question: `Qui est le plus susceptible de snober un film parce qu'il est en sous-titres ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable de paresse culturelle ! 2 gorgées.', 'Acquitté(e) pour raisons de confort.', 'Condamné(e) — devra lire à voix haute les sous-titres du prochain épisode.'], penaltySips: 2 },
  { id: 'sq10', question: `Qui dans ce groupe passerait le plus vite à la télé-réalité et ne s'en rendrait pas compte ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable de talent télévisuel ! Le groupe boit 1 gorgée en ton honneur.', `Acquitté(e) — trop normal(e) pour la télé. C'est dommage.`, 'Condamné(e) à faire une audition de 30 secondes devant le groupe.'], penaltySips: 1 },
  // Hard
  { id: 'sq11', question: 'Qui a le plus menti dans le groupe ce soir ?', theme: 'hard', level: 2, judgeSentences: ['Coupable de mensonge éhonté ! 4 gorgées.', `Acquitté(e) — le doute profite à l'accusé.`, 'Condamné(e) à dire une vraie vérité ou boit 5 gorgées.'], penaltySips: 4 },
  { id: 'sq12', question: `Qui dans ce groupe est le plus susceptible d'avoir un double-profil sur les apps de rencontre ?`, theme: 'hard', level: 2, judgeSentences: ['Coupable de double jeu ! 3 gorgées.', `Acquitté(e) — la cour admire l'ambition.`, 'Condamné(e) — montre le profil ou boit 5 gorgées.'], penaltySips: 3 },
  { id: 'sq13', question: 'Qui a le plus de secrets dans ce groupe ?', theme: 'hard', level: 2, judgeSentences: ['Coupable de silence ! 3 gorgées ou avoue un secret.', 'Acquitté(e) par droit au silence.', 'Condamné(e) — choisit entre avouer quelque chose ou boire 4 gorgées.'], penaltySips: 3 },
  { id: 'sq14', question: `Qui est le plus susceptible d'être encore amoureux(se) de quelqu'un dans la pièce ?`, theme: 'hard', level: 2, judgeSentences: ['Coupable de sentiments inavoués ! 3 gorgées.', `Acquitté(e) — insuffisamment de preuves (pour l'instant).`, 'Condamné(e) à regarder cette personne dans les yeux pendant 5 secondes.'], penaltySips: 3 },
  { id: 'sq15', question: `Qui a fait la chose la plus impulsive de sa vie sous l'influence de l'alcool ?`, theme: 'hard', level: 2, judgeSentences: [`Coupable d'impulsivité alcoolisée ! Raconte ou boit 4 gorgées.`, `Acquitté(e) — ce qui s'est passé sous alcool reste sous alcool.`, `Condamné(e) à noter l'acte en question, le plier et le lire à voix haute.`], penaltySips: 4 },
  // Hot
  { id: 'sq16', question: `Qui est le plus susceptible d'avoir embrassé quelqu'un dans ce groupe par le passé ?`, theme: 'hot', level: 3, judgeSentences: ['Coupable de baisers non déclarés ! 4 gorgées.', 'Acquitté(e) — les baisers se prescrivent.', 'Condamné(e) — confirme ou nie, puis boit dans tous les cas.'], penaltySips: 4 },
  { id: 'sq17', question: 'Qui dans ce groupe a la vie intime la plus active en ce moment ?', theme: 'hot', level: 3, judgeSentences: [`Coupable d'excès ! Distribue 3 gorgées.`, 'Acquitté(e) pour manque de témoins.', 'Condamné(e) — donne un détail ou boit 4 gorgées.'], penaltySips: 3 },
  { id: 'sq18', question: `Qui est le plus susceptible de craquer pour quelqu'un ce soir ?`, theme: 'hot', level: 3, judgeSentences: ['Coupable par anticipation ! 3 gorgées préventives.', `Acquitté(e) — pour l'instant.`, 'Condamné(e) — désigne la personne ou boit 5 gorgées.'], penaltySips: 3 },
  { id: 'sq19', question: 'Qui a le plus de personnes qui lui courent encore après en ce moment ?', theme: 'hot', level: 3, judgeSentences: [`Coupable d'attractivité excessive ! Le groupe boit 1 gorgée de jalousie.`, 'Acquitté(e) — trop modeste pour avouer.', 'Condamné(e) — donne un prénom ou boit 4 gorgées.'], penaltySips: 1 },
  { id: 'sq20', question: 'Qui a eu la relation la plus toxique de sa vie et le sait très bien ?', theme: 'hot', level: 3, judgeSentences: ['Coupable de mauvais choix répétés ! 3 gorgées.', 'Acquitté(e) — le coeur a ses raisons.', 'Condamné(e) à décrire le red flag principal en 10 mots max.'], penaltySips: 3 },
  { id: 'sq21', question: `Qui dans ce groupe est le plus susceptible de devenir riche sans vraiment travailler ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable de talent naturel ! Le groupe boit 1 gorgée de jalousie.', 'Acquitté(e) — mais on garde un œil.', 'Coupable par opportunisme notoire ! 2 gorgées.'], penaltySips: 2 },
  { id: 'sq22', question: `Qui est le plus susceptible d'avoir menti sur son âge ou son expérience pour obtenir quelque chose ?`, theme: 'hard', level: 2, judgeSentences: [`Coupable d'imposture ! 3 gorgées.`, 'Acquitté(e) par manque de preuves concrètes.', `Condamné(e) — raconte l'histoire ou boit 4 gorgées.`], penaltySips: 3 },
  { id: 'sq23', question: `Qui dans ce groupe ferait le/la pire colocataire de l'histoire de la colocation ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable de chaos domestique ! 2 gorgées.', 'Acquitté(e) — les témoins ne sont pas convaincants.', 'Coupable aggravé — décrit son pire défaut de co-loc ou boit 3 gorgées.'], penaltySips: 2 },
  { id: 'sq24', question: `Qui est le plus susceptible de tomber amoureux(se) de quelqu'un totalement inadapté ?`, theme: 'hot', level: 3, judgeSentences: ['Coupable de mauvais goût chronique ! 3 gorgées.', 'Acquitté(e) — le cœur a ses raisons.', 'Condamné(e) à décrire le type exact qui le/la ferait craquer.'], penaltySips: 3 },
  { id: 'sq25', question: `Qui dans ce groupe a le plus souvent le dernier mot dans une dispute ?`, theme: 'hard', level: 2, judgeSentences: [`Coupable d'entêtement notoire ! 3 gorgées.`, 'Acquitté(e) par absence de contradiction.', 'Coupable — doit admettre avoir tort sur quelque chose. Maintenant.'], penaltySips: 3 },
  { id: 'sq26', question: `Qui est le plus susceptible de faire une chose totalement impulsive ce soir ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable par anticipation ! 2 gorgées préventives.', `Acquitté(e) pour l'instant — la nuit est longue.`, `Condamné(e) à faire quelque chose d'impulsif dans les 5 prochaines minutes.`], penaltySips: 2 },
  { id: 'sq27', question: `Qui dans ce groupe cache le mieux ses vraies émotions ?`, theme: 'hard', level: 2, judgeSentences: ['Coupable de masque permanent ! 3 gorgées.', 'Acquitté(e) — trop masqué(e) même pour être jugé(e).', `Condamné(e) à dire quelque chose de vrai sur ce qu'il/elle ressent là maintenant.`], penaltySips: 3 },
  { id: 'sq28', question: `Qui est le plus susceptible d'envoyer un message qu'il/elle regrettera demain matin ?`, theme: 'hot', level: 3, judgeSentences: ['Coupable en récidive ! 3 gorgées préventives.', 'Acquitté(e) — les antécédents sont insuffisants.', 'Condamné(e) à montrer le dernier message envoyé à un(e) ex.'], penaltySips: 3 },
  { id: 'sq29', question: `Qui dans ce groupe est le plus susceptible d'avoir vécu quelque chose qu'on verrait dans une série Netflix ?`, theme: 'soft', level: 1, judgeSentences: [`Coupable de vie trop cinématographique ! Le groupe boit 1 gorgée d'admiration.`, 'Acquitté(e) — insuffisamment dramatique.', `Condamné(e) à raconter l'épisode le plus digne d'une série en 1 minute.`], penaltySips: 1 },
  { id: 'sq30', question: `Qui est le plus susceptible d'avoir eu une discussion dans sa tête qui s'est si bien passée qu'il/elle a failli s'énerver pour de vrai ?`, theme: 'soft', level: 1, judgeSentences: ['Coupable de combat imaginaire ! 2 gorgées.', 'Acquitté(e) pour raisons de santé mentale préservée.', 'Condamné(e) à rejouer la discussion imaginaire devant le groupe.'], penaltySips: 2 },
];

// ============================================================
// COMMANDEMENTS — Règles qui planent sur toute la partie
// ============================================================

export type CommandementType = 'permanent' | 'event';

export interface Commandement {
  id: string;
  type: CommandementType;
  title: string;
  emoji: string;
  description: string;       // Explication complète de la règle
  shortRule: string;         // Version courte affichée en jeu
  penaltySips: number;       // Gorgées en cas de violation
  // Pour les événements : durée du timer si applicable
  timerSeconds?: number;
}

export const COMMANDEMENTS: Commandement[] = [
  // ── PERMANENTS ────────────────────────────────────────────
  {
    id: 'cmd_buffalo',
    type: 'permanent',
    title: 'Le Buffalo',
    emoji: '🦬',
    description: `Tout le monde doit boire de la mauvaise main pendant TOUTE la partie. Droitiers → main gauche. Gauchers → main droite. Si tu oublies et qu'on t'attrape, tu prends la pénalité.`,
    shortRule: 'Boire de la mauvaise main',
    penaltySips: 3,
  },
  {
    id: 'cmd_pouce',
    type: 'permanent',
    title: 'Le Pouce Master',
    emoji: '👍',
    description: `À tout moment, n'importe qui peut poser son pouce sur la table discrètement. Le dernier à poser le sien boit. Autant de fois que voulu pendant la partie.`,
    shortRule: 'Pouce sur table = dernier boit',
    penaltySips: 2,
  },
  {
    id: 'cmd_social',
    type: 'permanent',
    title: 'Le Social',
    emoji: '🥂',
    description: `Personne ne peut boire seul. Avant chaque gorgée, le buveur doit regarder quelqu'un dans les yeux et dire "Social !". L'autre doit trinquer et boire aussi. Si personne ne répond, le buveur boit double.`,
    shortRule: '"Social !" avant chaque verre',
    penaltySips: 2,
  },
  {
    id: 'cmd_muet',
    type: 'permanent',
    title: 'Le Muet',
    emoji: '🤫',
    description: 'Un mot est banni pour toute la partie. Le groupe choisit le mot interdit au lancement (ex: "boire", "gorgée", "carte", "non"…). Quiconque le prononce boit immédiatement.',
    shortRule: 'Un mot est banni — le groupe choisit',
    penaltySips: 3,
  },
  {
    id: 'cmd_telephone',
    type: 'permanent',
    title: 'Le Sans-Téléphone',
    emoji: '📵',
    description: 'Interdiction de toucher son téléphone pendant toute la partie sauf pour les actions de jeu officielles. Quiconque est surpris à scroller, regarder ses notifs ou texter boit.',
    shortRule: 'Téléphones interdits (sauf jeu)',
    penaltySips: 2,
  },
  {
    id: 'cmd_prenom',
    type: 'permanent',
    title: 'Les Surnoms',
    emoji: '🎭',
    description: `Dès le début de la partie, chaque joueur reçoit un surnom choisi par le groupe. Il est strictement interdit d'appeler quelqu'un par son vrai prénom. Oubli = pénalité.`,
    shortRule: 'Prénoms interdits — surnoms obligatoires',
    penaltySips: 2,
  },
  {
    id: 'cmd_index',
    type: 'permanent',
    title: 'Le Pointeur',
    emoji: '☝️',
    description: `Interdiction de pointer avec l'index. Pour désigner quelqu'un, tu dois utiliser ton coude. Quiconque pointe du doigt boit immédiatement.`,
    shortRule: `Pointer avec l'index = boire`,
    penaltySips: 2,
  },
  {
    id: 'cmd_sir',
    type: 'permanent',
    title: 'Majesté',
    emoji: '👑',
    description: 'Le joueur désigné roi/reine doit être appelé "Votre Majesté" ou "Sire/Milady" par tous les autres. Quiconque oublie le titre boit. Le roi/la reine change à chaque nouveau tour.',
    shortRule: 'Appelle le joueur actif "Votre Majesté"',
    penaltySips: 2,
  },
  // ── ÉVÉNEMENTS ────────────────────────────────────────────
  {
    id: 'cmd_meduse',
    type: 'event',
    title: 'La Méduse',
    emoji: '🪼',
    description: `Un compte à rebours de 3 secondes s'affiche. Juste après le bip, tout le monde lève la tête et fixe intensément un joueur. Si deux personnes se regardent mutuellement dans les yeux : elles perdent toutes les deux et boivent la pénalité.`,
    shortRule: `Fixe quelqu'un — si regard croisé : vous buvez`,
    penaltySips: 3,
    timerSeconds: 3,
  },
  {
    id: 'cmd_statues',
    type: 'event',
    title: 'Les Statues',
    emoji: '🗿',
    description: `Un signal sonore retentit. Tout le monde doit s'immobiliser dans la position exacte où il est. Le dernier à se figer ou quiconque bouge pendant 10 secondes boit la pénalité.`,
    shortRule: 'Signal → tout le monde se fige',
    penaltySips: 3,
    timerSeconds: 10,
  },
  {
    id: 'cmd_miroir',
    type: 'event',
    title: 'Le Miroir',
    emoji: '🪞',
    description: `Un joueur est désigné miroir. Pendant 30 secondes, il doit imiter tous les gestes du joueur en face de lui en temps réel. S'il rate ou rit, il boit. Le groupe choisit qui est le miroir.`,
    shortRule: 'Imite le joueur en face pendant 30s',
    penaltySips: 2,
    timerSeconds: 30,
  },
  {
    id: 'cmd_telephone_arabe',
    type: 'event',
    title: 'Le Téléphone Arabe',
    emoji: '📞',
    description: `Le Juge chuchote une phrase secrète au premier joueur. Elle tourne de joueur en joueur en chuchotant. Le dernier la dit à voix haute. Si c'est différent, tous ceux qui ont transformé la phrase boivent.`,
    shortRule: 'Chuchote la phrase — le dernier la dit à voix haute',
    penaltySips: 2,
  },
  {
    id: 'cmd_confesseur',
    type: 'event',
    title: 'Le Confesseur',
    emoji: '⛪',
    description: `Le joueur désigné devient confesseur pendant 1 minute. N'importe qui peut lui avouer quelque chose en chuchotant. Le confesseur ne peut pas révéler les secrets. S'il craque, il boit 5 gorgées.`,
    shortRule: 'Avoue à voix basse — le confesseur garde le secret',
    penaltySips: 5,
  },
  {
    id: 'cmd_flashmob',
    type: 'event',
    title: 'Le Flash Mob',
    emoji: '💃',
    description: `Tout le monde doit se lever et danser pendant 15 secondes. Quiconque refuse ou s'arrête avant la fin boit la pénalité. Le groupe juge qui a dansé le plus mal et cette personne boit aussi.`,
    shortRule: 'Danse 15 secondes — le pire boit en plus',
    penaltySips: 2,
    timerSeconds: 15,
  },
  {
    id: 'cmd_cascade',
    type: 'event',
    title: 'La Cascade',
    emoji: '🌊',
    description: `Tout le monde commence à boire en même temps. Chaque joueur ne peut s'arrêter que lorsque le joueur à sa gauche s'arrête. Le premier de la chaîne décide quand il s'arrête.`,
    shortRule: `Bois en cascade — tu t'arrêtes quand la personne à ta gauche s'arrête`,
    penaltySips: 0,
  },
];

// Helper — commandements permanents uniquement
export const COMMANDEMENTS_PERMANENTS = COMMANDEMENTS.filter(c => c.type === 'permanent');
// Helper — commandements événements uniquement
export const COMMANDEMENTS_EVENTS = COMMANDEMENTS.filter(c => c.type === 'event');

// Tirage aléatoire d'un commandement'
export function getRandomCommandement(type?: CommandementType): Commandement {
  const pool = type ? COMMANDEMENTS.filter(c => c.type === type) : COMMANDEMENTS;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ============================================================
// FUSION v2 — imports addons + tableaux fusionnés
// ============================================================

import { ADDON_QUESTIONS, NEW_CHRONO_DEFIS, NEW_MALUS_CARDS, NEW_GLOBAL_EVENTS } from './questions_v2_addon';
import { ADDON_QUESTIONS_PART2 } from './questions_v2_addon_p2';
import { SMALL_GAMES_V3_QUESTIONS } from './questions_v3_small_games';

export const ALL_QUESTIONS: Question[] = [
  ...questions,
  ...ADDON_QUESTIONS,
  ...ADDON_QUESTIONS_PART2,
  ...SMALL_GAMES_V3_QUESTIONS,
];

export const ALL_CHRONO_DEFIS: ChronoDefi[] = [
  ...CHRONO_DEFIS,
  ...NEW_CHRONO_DEFIS,
];

export const ALL_MALUS_CARDS: MalusCard[] = [
  ...MALUS_CARDS,
  ...NEW_MALUS_CARDS,
];

export const ALL_GLOBAL_EVENT_CARDS: GlobalEventCard[] = [
  ...GLOBAL_EVENT_CARDS,
  ...NEW_GLOBAL_EVENTS,
];

// ── filterQuestions ───────────────────────────────────────────
export function filterQuestions(
  gameId: GameId,
  themes: Theme[],
  enableAlcohol: boolean,
  enableHotForges: boolean,
  enableHardSexForges: boolean,
): Question[] {
  const legacyIds = Object.entries(LEGACY_TO_GAME_ID)
    .filter(([, v]) => v === gameId)
    .map(([k]) => k as LegacyGameId);
  const pool = ALL_QUESTIONS.filter(q => {
    if (!legacyIds.includes(q.game)) return false;
    if (!themes.includes(q.theme)) return false;
    if (!enableAlcohol && q.tags.includes('alcool')) return false;
    if (!enableHotForges && q.theme === 'hot' && q.level === 3) return false;
    if (!enableHardSexForges && q.tags.includes('hard_sex')) return false;
    return true;
  });
  return shuffleArray(pool);
}

// ── filterQuestionsMultiGame ──────────────────────────────────
export function filterQuestionsMultiGame(
  gameIds: GameId[],
  themes: Theme[],
  enableAlcohol: boolean,
  enableHotForges: boolean,
  enableHardSexForges: boolean,
): Question[] {
  const legacyIds = Object.entries(LEGACY_TO_GAME_ID)
    .filter(([, v]) => gameIds.includes(v))
    .map(([k]) => k as LegacyGameId);
  const pool = ALL_QUESTIONS.filter(q => {
    if (!legacyIds.includes(q.game)) return false;
    if (!themes.includes(q.theme)) return false;
    if (!enableAlcohol && q.tags.includes('alcool')) return false;
    if (!enableHotForges && q.theme === 'hot' && q.level === 3) return false;
    if (!enableHardSexForges && q.tags.includes('hard_sex')) return false;
    return true;
  });
  return shuffleArray(pool);
}

