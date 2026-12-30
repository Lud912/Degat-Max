import Link from 'next/link';
import { ReactNode } from 'react';
import { Info, Settings } from 'lucide-react';

const navLinks = [
  { href: '/parametres', label: 'Paramètres', icon: Settings },
  { href: '/a-propos', label: 'À propos', icon: Info }
];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-abyss px-4 pb-10 pt-5 text-zinc-50 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="rounded-md font-display text-3xl leading-none tracking-wide text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-pink"
          >
            DÉGÂT <span className="text-neon-pink [text-shadow:0_0_18px_rgba(236,72,153,0.7)]">MAX</span>
          </Link>
          <nav aria-label="Navigation principale" className="flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                aria-label={label}
                className="flex h-10 items-center gap-2 rounded-full px-3 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-violet"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </nav>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
