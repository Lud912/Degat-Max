import type { GameId } from '@/lib/types';

export const games: Record<GameId, { title: string; subtitle: string; emoji: string; description: string }> = {
  verite_ou_bois: {
    title: 'Vérité ou Bois',
    subtitle: 'Réponses ou gorgées',
    emoji: '🍺',
    description: 'Réponds à une question, ou bois si tu refuses.'
  },
  action_ou_verite: {
    title: 'Action ou Vérité',
    subtitle: 'Choisis entre défi ou vérité',
    emoji: '🎯',
    description: 'Choisis vérité ou défi pour le joueur désigné.'
  },
  je_nai_jamais: {
    title: "Je n'ai jamais",
    subtitle: 'Qui l’a déjà fait ?',
    emoji: '✋',
    description: 'Déclare une situation et découvre qui boit.'
  },
  qui_dans_le_groupe: {
    title: 'Qui dans le groupe ?',
    subtitle: 'Désigne un membre du groupe',
    emoji: '👥',
    description: 'Vote pour la personne correspondant à la question.'
  },
  pour_combien: {
    title: 'Pour combien ?',
    subtitle: 'Donne ton prix pour un pari',
    emoji: '💰',
    description: 'Estime combien tu ferais une action pour gagner.'
  },
  connais_ton_partenaire: {
    title: 'Connais-tu ton/ta partenaire ?',
    subtitle: 'Testez votre complicité',
    emoji: '❤️',
    description: 'Pose des questions sur ton partenaire pour voir si vous êtes synchronisés.'
  },
  tu_preferes: {
    title: 'Tu préfères',
    subtitle: 'Dilemmes serrés et surprenants',
    emoji: '🤔',
    description: 'Choisis entre deux options parfois hot, parfois absurdes.'
  }
};
