import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display, Caveat } from 'next/font/google';
import { EditorialCursor } from '@/components/EditorialCursor';
import { DynamicTitle } from '@/components/DynamicTitle';
import '../styles/globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const serif = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const handwriting = Caveat({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-handwriting',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ankit Raj | Software Developer & Digital Creator',
  description:
    'Personal creative portfolio of Ankit: software engineering (Lazy Codes) and visual storytelling (In Pixels).',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${handwriting.variable}`}>
      <body>
        <DynamicTitle />
        <EditorialCursor />
        {children}
      </body>
    </html>
  );
}
