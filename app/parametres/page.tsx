import Layout from '@/components/Layout';

export default function ParametresPage() {
  return (
    <Layout>
      <div className="glass-card rounded-[2rem] border border-white/10 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
        <h2 className="mb-4 text-3xl font-display text-white">Paramètres globaux</h2>
        <div className="space-y-4 text-slate-200">
          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
            <h3 className="text-xl font-semibold text-white">Sons et vibrations</h3>
            <p className="mt-2 text-sm text-slate-300">Activez ou désactivez les retours audio et le vibration pour les actions du jeu.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
            <h3 className="text-xl font-semibold text-white">Langue</h3>
            <p className="mt-2 text-sm text-slate-300">Changer entre Français et Anglais.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-5">
            <h3 className="text-xl font-semibold text-white">Configurations de groupe</h3>
            <p className="mt-2 text-sm text-slate-300">Sauvegardez et réutilisez vos listes de joueurs et couples.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
