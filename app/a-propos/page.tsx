import Layout from '@/components/Layout';

export default function AProposPage() {
  return (
    <Layout>
      <div className="glass-card rounded-[2rem] border border-white/10 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
        <h2 className="mb-4 text-3xl font-display text-white">À propos</h2>
        <p className="mb-4 text-slate-300">
          Dégât Max est une Progressive Web App pensée pour animer des soirées entre amis et couples. Le design
          mobile-first, les modes de jeu et le système de filtrage permettent de créer une ambiance sur mesure.
        </p>
        <div className="space-y-4 text-slate-200">
          <div>
            <h3 className="text-xl font-semibold text-white">Technologies</h3>
            <p className="mt-2 text-sm text-slate-300">Next.js 14, TypeScript, Tailwind CSS, Supabase, PWA.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Jeux inclus</h3>
            <p className="mt-2 text-sm text-slate-300">Vérité ou Bois, Action ou Vérité, Je n'ai jamais, Qui dans le groupe, Pour combien, Connais-tu ton/ta partenaire, Tu préfères.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
