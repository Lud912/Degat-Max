import Layout from '@/components/Layout';
import GameCard from '@/components/GameCard';

const games = [
  { id: 'verite_ou_bois', title: 'Vérité ou Bois', subtitle: 'Réponses ou gorgées', emoji: '🍺' },
  { id: 'action_ou_verite', title: 'Action ou Vérité', subtitle: 'Choisis entre défi ou vérité', emoji: '🎯' },
  { id: 'je_nai_jamais', title: "Je n'ai jamais", subtitle: 'Qui l’a déjà fait ?', emoji: '✋' },
  { id: 'qui_dans_le_groupe', title: 'Qui dans le groupe ?', subtitle: 'Désigne quelqu’un du groupe', emoji: '👥' },
  { id: 'pour_combien', title: 'Pour combien ?', subtitle: 'Révèle ton prix', emoji: '💰' },
  { id: 'connais_ton_partenaire', title: 'Connais-tu ton/ta partenaire ?', subtitle: 'Testez votre complicité', emoji: '❤️' },
  { id: 'tu_preferes', title: 'Tu préfères', subtitle: 'Dilemmes à choix serrés', emoji: '🤔' }
];

export default function HomePage() {
  return (
    <Layout>
      <section className="mb-8 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-sun">Bienvenue</p>
            <h1 className="mt-3 text-5xl font-display text-white">Dégât Max</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Une PWA mobile-first pour animer vos soirées entre amis et couples. Choisissez un jeu,
              configurez le groupe et laissez le fun commencer.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {games.map((game) => (
            <GameCard key={game.id} id={game.id} title={game.title} subtitle={game.subtitle} emoji={game.emoji} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
