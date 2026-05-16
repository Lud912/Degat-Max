import Link from 'next/link';

interface GameCardProps {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
}

export default function GameCard({ id, title, subtitle, emoji }: GameCardProps) {
  return (
    <Link href={`/jeu/${id}`} className="glass-card group block rounded-3xl border border-white/10 p-6 transition hover:-translate-y-1 hover:border-flame/50">
      <div className="mb-4 text-5xl">{emoji}</div>
      <h3 className="mb-2 text-2xl font-display text-white">{title}</h3>
      <p className="text-sm leading-6 text-slate-300">{subtitle}</p>
      <div className="mt-6 inline-flex rounded-full bg-flame/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-flame transition group-hover:bg-flame/20">
        Jouer maintenant
      </div>
    </Link>
  );
}
