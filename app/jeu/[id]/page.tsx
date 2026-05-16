import { notFound } from 'next/navigation';
import Layout from '@/components/Layout';
import GameSetup from '@/components/GameSetup';
import type { GameId } from '@/lib/types';

const gameLabels: Record<string, { title: string; description: string }> = {
  verite_ou_bois: { title: 'Vérité ou Bois', description: 'Réponds à la question ou bois.' },
  action_ou_verite: { title: 'Action ou Vérité', description: 'Choisis entre défi ou vérité.' },
  je_nai_jamais: { title: "Je n'ai jamais", description: 'Découvre qui l’a déjà fait.' },
  qui_dans_le_groupe: { title: 'Qui dans le groupe ?', description: 'Désigne un membre du groupe.' },
  pour_combien: { title: 'Pour combien ?', description: 'Donne ton prix pour un pari.' },
  connais_ton_partenaire: { title: 'Connais-tu ton/ta partenaire ?', description: 'Testez votre complicité.' },
  tu_preferes: { title: 'Tu préfères', description: 'Dilemmes serrés et surprenants.' }
};

interface PageProps {
  params: { id: string };
}

export default function JeuConfigPage({ params }: PageProps) {
  const game = gameLabels[params.id];
  if (!game) {
    notFound();
  }

  return (
    <Layout>
      <GameSetup gameId={params.id as GameId} />
    </Layout>
  );
}
