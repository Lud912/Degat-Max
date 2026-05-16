import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dégât Max - Soirée',
  description: 'PWA de jeux de soirée entre amis et couples',
  metadataBase: new URL('https://example.com'),
  icons: {
    icon: '/icons/icon-192x192.png',
    apple: '/icons/icon-192x192.png'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
