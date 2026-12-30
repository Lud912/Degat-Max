import { Beer, Coins, Hand, Heart, Scale, Target, Users, type LucideIcon } from 'lucide-react';
import clsx from 'clsx';
import Layout from '@/components/Layout';
import GameCard from '@/components/GameCard';
import type { NeonAccent } from '@/components/party/accents';

interface HomeGame {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: NeonAccent;
}

const games: HomeGame[] = [
  { id: 'verite_ou_bois', title: 'Vérité ou Bois', subtitle: 'Réponses ou gorgées', icon: Beer, accent: 'amber' },
  { id: 'action_ou_verite', title: 'Action ou Vérité', subtitle: 'Choisis entre défi ou vérité', icon: Target, accent: 'pink' },
  { id: 'je_nai_jamais', title: "Je n'ai jamais", subtitle: 'Qui l’a déjà fait ?', icon: Hand, accent: 'violet' },
  { id: 'qui_dans_le_groupe', title: 'Qui dans le groupe ?', subtitle: 'Désigne quelqu’un du groupe', icon: Users, accent: 'cyan' },
  { id: 'pour_combien', title: 'Pour combien ?', subtitle: 'Révèle ton prix', icon: Coins, accent: 'amber' },
  { id: 'connais_ton_partenaire', title: 'Connais-tu ton/ta partenaire ?', subtitle: 'Testez votre complicité', icon: Heart, accent: 'pink' },
  { id: 'tu_preferes', title: 'Tu préfères', subtitle: 'Dilemmes à choix serrés', icon: Scale, accent: 'violet' }
];

export default function HomePage() {
  return (
    <Layout>
      <section className="relative isolate mb-8 py-4 sm:mb-10 sm:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 -z-10 h-64 w-full max-w-2xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.18),rgba(236,72,153,0.08)_45%,transparent_70%)]"
        />
        <h1 className="font-display text-5xl leading-none tracking-wide text-zinc-50 text-balance sm:text-7xl">
          Ce soir, <span className="text-neon-violet [text-shadow:0_0_24px_rgba(168,85,247,0.6)]">on lâche tout</span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-400 text-pretty">
          7 jeux de soirée pour les potes et les couples. Choisis, lance, assume.
        </p>
      </section>

      <section aria-labelledby="games-heading">
        <h2 id="games-heading" className="sr-only">
          Les jeux
        </h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
          {games.map((game, index) => {
            const isLast = index === games.length - 1;
            return (
              <li
                key={game.id}
                className={clsx('flex min-w-0 lg:col-span-2', isLast && 'sm:col-span-2 lg:col-start-3')}
              >
                <GameCard
                  id={game.id}
                  title={game.title}
                  subtitle={game.subtitle}
                  icon={game.icon}
                  accent={game.accent}
                  className="w-full"
                />
              </li>
            );
          })}
        </ul>
      </section>
    </Layout>
  );
}
