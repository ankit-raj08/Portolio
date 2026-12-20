import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';

const CAPABILITIES = [
  {
    area: 'Frontend & Motion',
    stack: 'React, Next.js, TypeScript, GSAP, Lenis',
    detail: 'Responsive interfaces with purposeful choreography and 60fps scroll.',
  },
  {
    area: '3D & Creative Coding',
    stack: 'Three.js, React Three Fiber, Drei, WebGL',
    detail: 'Interactive 3D product scenes, custom textures, and hardware-accelerated motion.',
  },
  {
    area: 'Backend & Systems',
    stack: 'Node.js, Java, REST APIs',
    detail: 'Clean, modular architecture built for reliability and scale.',
  },
];

export default function DeveloperPage() {
  return (
    <>
      <SiteHeader />
      <main className="story-beat" style={{ paddingTop: '8rem', paddingBottom: '5rem', justifyContent: 'flex-start' }}>
        <p className="beat-eyebrow">02 — Lazy Codes</p>
        <h1 className="beat-h1">Software Developer</h1>
        <p className="beat-lead">
          Full-stack engineering, interactive interfaces, and creative coding—built with
          precision and restraint.
        </p>

        <section style={{ marginTop: '4rem', width: '100%' }} aria-label="Core Capabilities">
          <p className="beat-eyebrow" style={{ marginBottom: '1.5rem' }}>
            Capabilities
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.area}
                style={{
                  padding: '2rem',
                  borderRadius: '20px',
                  backgroundColor: 'var(--bg-linen)',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                }}
              >
                <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', fontWeight: 600 }}>
                  {cap.area}
                </h2>
                <p style={{ margin: '0 0 1rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', color: 'var(--accent-terracotta)' }}>
                  {cap.stack}
                </p>
                <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.55, color: 'var(--ink-muted)' }}>
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div style={{ marginTop: '3.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Link href="/" className="menu-pill">
            <ArrowLeft size={14} />
            <span>Back to Story</span>
          </Link>
          <Link href="/projects" className="menu-pill">
            <span>View Selected Projects</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </main>
    </>
  );
}
