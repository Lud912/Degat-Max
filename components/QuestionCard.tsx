interface QuestionCardProps {
  question: string;
  cible?: string;
  niveau?: number;
}

export default function QuestionCard({ question, cible, niveau }: QuestionCardProps) {
  return (
    <div className="glass-card rounded-[2rem] border border-white/10 p-8 shadow-2xl shadow-black/20">
      <p className="mb-4 text-sm uppercase tracking-[0.24em] text-sun">Question</p>
      <h2 className="text-2xl font-display text-white">{question}</h2>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-300">
        {cible && <span className="rounded-full bg-white/5 px-3 py-1">Cible : {cible}</span>}
        {niveau && <span className="rounded-full bg-white/5 px-3 py-1">Niveau {niveau}</span>}
      </div>
    </div>
  );
}
