import Link from 'next/link';

const pmuGame = {
  id: 'pmu',
  title: 'Le PMU',
  subtitle: 'Paris, course et gorgées',
  badge: 'En tête',
  accent: 'border-amber-500/50 hover:border-amber-400',
};

const games = [
  {
    id: 'action_ou_verite',
    title: 'Action ou Vérité',
    subtitle: 'Choisis entre défi ou vérité',
    badge: 'Ambiance',
    accent: 'border-cyan-500/40 hover:border-cyan-400',
  },
  {
    id: 'je_nai_jamais',
    title: "Je n'ai jamais",
    subtitle: 'Qui l’a déjà fait ?',
    badge: 'Confessions',
    accent: 'border-violet-500/40 hover:border-violet-400',
  },
  {
    id: 'qui_dans_le_groupe',
    title: 'Qui dans le groupe ?',
    subtitle: 'Désigne quelqu’un du groupe',
    badge: 'Votes',
    accent: 'border-amber-500/40 hover:border-amber-400',
  },
  {
    id: 'pour_combien',
    title: 'Pour combien ?',
    subtitle: 'Révèle ton prix',
    badge: 'Défis',
    accent: 'border-emerald-500/40 hover:border-emerald-400',
  },
  {
    id: 'tu_preferes',
    title: 'Tu préfères',
    subtitle: 'Dilemmes à choix serrés',
    badge: 'Débat',
    accent: 'border-indigo-500/40 hover:border-indigo-400',
  },
  {
    id: 'connais_ton_partenaire',
    title: 'Connais-tu ton/ta partenaire ?',
    subtitle: 'Testez votre complicité',
    badge: 'Duo',
    accent: 'border-rose-500/40 hover:border-rose-400',
  },
];

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-[#09090b] text-zinc-100 pt-[calc(env(safe-area-inset-top)+14px)] pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <header className="flex items-center justify-between gap-3 py-4 border-b border-zinc-800/80">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-fuchsia-400">
              Party Mode
            </p>
            <h1 className="truncate text-2xl sm:text-3xl font-black tracking-tight text-white">
              Dégât Max
            </h1>
          </div>

          <nav className="flex items-center gap-2 shrink-0 text-xs sm:text-sm">
            <Link
              href="/parametres"
              className="rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-2 text-zinc-50 hover:border-zinc-500"
            >
              Paramètres
            </Link>
            <Link
              href="/a-propos"
              className="rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-2 text-zinc-50 hover:border-zinc-500"
            >
              Infos
            </Link>
          </nav>
        </header>

        <Link
          href="/ui?tab=mix-selector"
          aria-label="Ouvrir le Party Mode : Mix, Sentence et Le PMU"
          className="mt-4 flex min-h-[112px] w-full items-center gap-4 overflow-hidden rounded-3xl border border-fuchsia-500/50 bg-gradient-to-r from-fuchsia-500/20 via-violet-500/10 to-cyan-500/10 p-4 shadow-[0_0_32px_-12px_rgba(217,70,239,0.8)] transition hover:border-fuchsia-400 active:scale-[0.99]"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-fuchsia-400/40 bg-fuchsia-500/20 text-2xl" aria-hidden="true">
            🎲
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-fuchsia-300">
              Party Mode · Mix, Sentence &amp; Le PMU
            </span>
            <span className="mt-1 block break-words text-xl font-black leading-tight text-white">
              Mix multi-jeux
            </span>
            <span className="mt-1 block text-sm leading-snug text-zinc-300">
              Lancer une soirée sans limite
            </span>
          </span>
          <span className="shrink-0 text-xl text-fuchsia-300" aria-hidden="true">
            →
          </span>
        </Link>

        <div className="mt-6 flex items-center justify-between gap-3">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-300">Les 7 jeux classiques</h2>
          <span className="text-xs text-zinc-500">Choisis une partie</span>
        </div>

        <section className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/ui?mode=pmu"
            className={`group flex flex-col justify-between rounded-2xl border bg-zinc-950/90 p-4 transition active:scale-[0.99] ${pmuGame.accent}`}
          >
            <div>
              <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                {pmuGame.badge}
              </span>
              <h2 className="mt-3 text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                {pmuGame.title}
              </h2>
              <p className="mt-1 text-sm text-zinc-400">{pmuGame.subtitle}</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs font-semibold text-zinc-300">
              <span>Ouvrir le PMU</span>
              <span aria-hidden="true">→</span>
            </div>
          </Link>

          <Link
            href="/ui?mode=sentence"
            className="group flex flex-col justify-between rounded-2xl border border-pink-500/50 bg-zinc-950/90 p-4 transition active:scale-[0.99]"
          >
            <div>
              <span className="inline-block rounded-full border border-pink-500/30 bg-pink-500/10 px-2.5 py-0.5 text-[11px] font-medium text-pink-300">Direct</span>
              <h2 className="mt-3 text-lg font-bold text-white group-hover:text-pink-300 transition-colors">Sentence</h2>
              <p className="mt-1 text-sm text-zinc-400">Le juge désigne le joueur puni</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs font-semibold text-zinc-300"><span>Ouvrir Sentence</span><span aria-hidden="true">→</span></div>
          </Link>

          {games.map((game) => (
            <Link
              key={game.id}
              href={`/jeu/${game.id}`}
              className={`group flex flex-col justify-between rounded-2xl border bg-zinc-950/90 p-4 transition active:scale-[0.99] ${game.accent}`}
            >
              <div>
                <span className="inline-block rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                  {game.badge}
                </span>
                <h2 className="mt-3 text-lg font-bold text-white group-hover:text-fuchsia-300 transition-colors">
                  {game.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-400">{game.subtitle}</p>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-zinc-300">
                <span>Lancer</span>
                <span aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}