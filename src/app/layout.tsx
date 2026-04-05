import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ETU TUALA - Digital Agency | Creative Design & Strategy',
  description: 'Tecnologia que Trabalha por Você. We combine strategy, creativity, and technology to help brands grow in the modern digital landscape.',
  keywords: ['ETU TUALA', 'digital agency', 'brand identity', 'UI/UX design', 'web design', 'creative agency'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
