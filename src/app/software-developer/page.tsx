import Link from 'next/link';

export const metadata = {
  title: 'Software Developer — Ankit',
  description: 'Software engineering work, systems, and architecture by Ankit.',
};

export default function SoftwareDeveloperPage() {
  return (
    <main className="subpage-shell">
      <div className="subpage-inner">
        <Link href="/" className="subpage-back">
          ← Back to Home
        </Link>

        <header className="subpage-header">
          <p className="subpage-eyebrow">Discipline</p>
          <h1 className="subpage-title">Software Developer</h1>
          <p className="subpage-lead">
            Engineering calm, resilient systems and interactive web experiences
            with clean architecture and intentional detail.
          </p>
        </header>
      </div>
    </main>
  );
}
