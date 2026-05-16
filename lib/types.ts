export type GameId =
  | 'verite_ou_bois'
  | 'action_ou_verite'
  | 'je_nai_jamais'
  | 'qui_dans_le_groupe'
  | 'pour_combien'
  | 'connais_ton_partenaire'
  | 'tu_preferes';

export type QuestionType = 'question' | 'defi' | 'dilemme' | 'confession' | 'never';

export interface QuestionItem {
  id: string;
  texte: string;
  jeu: string[];
  tags: string[];
  cible: 'joueur_actuel' | 'joueur_designe' | 'tout_le_groupe' | 'couple';
  type: QuestionType;
  niveau: 1 | 2 | 3;
  mode: string[];
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  coupleId?: string;
}
