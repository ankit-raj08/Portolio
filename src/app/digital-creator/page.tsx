import Link from 'next/link';

export const metadata = {
  title: 'Digital Creator — Ankit',
  description: 'Visual storytelling, motion, and creative direction by Ankit.',
};

export default function DigitalCreatorPage() {
  return (
    <main className="subpage-shell">
      <div className="subpage-inner">
        <Link href="/" className="subpage-back">
          ← Back to Home
        </Link>

        <header className="subpage-header">
          <p className="subpage-eyebrow">Discipline</p>
          <h1 className="subpage-title">Digital Creator</h1>
          <p className="subpage-lead">
            Crafting visual narratives, motion studies, and editorial digital
            objects that feel personal and memorable.
          </p>
        </header>
      </div>
    </main>
  );
}
