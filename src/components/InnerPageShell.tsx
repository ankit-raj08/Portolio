import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from './SiteHeader';

interface InnerPageShellProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function InnerPageShell({ eyebrow, title, description }: InnerPageShellProps) {
  return (
    <>
      <SiteHeader />
      <main className="story-beat" style={{ minHeight: '100vh', justifyContent: 'center' }}>
        <p className="beat-eyebrow">{eyebrow}</p>
        <h1 className="beat-h1">{title}</h1>
        <p className="beat-lead">{description}</p>
        <div style={{ marginTop: '2.5rem' }}>
          <Link
            href="/"
            className="menu-pill"
            style={{ textDecoration: 'none' }}
          >
            <ArrowLeft size={14} />
            <span>Back to Story</span>
          </Link>
        </div>
      </main>
    </>
  );
}
