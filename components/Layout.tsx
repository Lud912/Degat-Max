import Link from 'next/link';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen px-4 py-6 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/" className="text-3xl font-display tracking-tight text-sun">
              Dégât Max
            </Link>
            <p className="text-sm text-slate-300">Soirée. Jeux. PWA.</p>
          </div>
          <nav className="flex items-center gap-3 text-sm text-slate-200">
            <Link href="/parametres" className="rounded-full border border-white/10 px-4 py-2 transition hover:border-sun/60">
              Paramètres
            </Link>
            <Link href="/a-propos" className="rounded-full border border-white/10 px-4 py-2 transition hover:border-sun/60">
              À propos
            </Link>
          </nav>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
