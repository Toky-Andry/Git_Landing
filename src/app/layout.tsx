import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GitMobile — Un bouton, un point vert',
  description:
    "GitMobile ajoute un commit a tes depots GitHub depuis ton telephone. Token protege, commit vide ou ligne log.md, verrou biometrique.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
