import Layout from '@/components/Layout';
import GameSession from '@/components/GameSession';
import type { GameId } from '@/lib/types';

interface PageProps {
  params: { id: string };
}

export default function PartiePage({ params }: PageProps) {
  return (
    <Layout>
      <GameSession gameId={params.id as GameId} />
    </Layout>
  );
}
