'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceItem {
  index: string;
  period: string;
  role: string;
  organization: string;
  location?: string;
  description: string;
  align: 'left' | 'right' | 'center';
}

const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    index: '01',
    period: "Bachelor's Internship · Jharkhand",
    role: 'Software Intern at Briztech Technologies',
    organization: 'Briztech Technologies',
    location: 'Jharkhand',
    description:
      'Started my software engineering journey by building a complete Library Management System from scratch.',
    align: 'left',
  },
  {
    index: '02',
    period: 'Post Graduation',
    role: 'Master of Computer Applications (MCA)',
    organization: 'Post Graduate Degree',
    description:
      'Strengthened my computer science foundation while learning modern development tools, frameworks, and system design.',
    align: 'right',
  },
  {
    index: '03',
    period: 'Internship · From Oct 2025',
    role: 'Software Engineering Intern at Rysysth',
    organization: 'Rysysth Technologies',
    description:
      'Transitioned into production software development, collaborating on real-world features and engineering workflows.',
    align: 'left',
  },
  {
    index: '04',
    period: 'Current · Full-Time Role',
    role: 'Software Developer at Savitara Infotel',
    organization: 'Savitara Infotel',
    description:
      'Working full-time as a Software Developer, building reliable, user-focused web applications.',
    align: 'center',
  },
];

interface JourneySectionProps {
  reducedMotion: boolean;
}

export function JourneySection({ reducedMotion }: JourneySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.journey-header.journey-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });

      const rows = gsap.utils.toArray<HTMLElement>('.exp-seq-item');
      rows.forEach((row) => {
        const align = row.dataset.align;
        const xFrom = align === 'left' ? -32 : align === 'right' ? 32 : 0;
        const card = row.querySelector('.exp-pop-card');
        if (!card) return;

        gsap.fromTo(
          card,
          { x: xFrom, y: 24, scale: 0.95 },
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: row,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const card = e.currentTarget.querySelector('.exp-pop-card') as HTMLElement | null;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = e.currentTarget.querySelector('.exp-pop-card') as HTMLElement | null;
    if (!card) return;
    card.style.transform = '';
  };

  return (
    <section
      ref={sectionRef}
      id="experiences"
      className="journey-section"
      aria-label="My Experiences"
    >
      <div className="journey-inner">
        <header className="journey-header journey-reveal">
          <h2 className="journey-title">My Experiences</h2>
          <p className="journey-subtitle">
            Hover or click any card to inspect the details.
          </p>
        </header>

        <div className="exp-seq-stage">
          <svg
            className="exp-seq-connector"
            viewBox="0 0 800 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M180 60 C400 60, 400 220, 620 220 C400 220, 400 380, 180 380 C300 380, 360 540, 400 540"
              fill="none"
              stroke="rgba(29, 29, 31, 0.14)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
          </svg>

          <ol
            className={`exp-seq-list ${
              pinnedIndex !== null ? 'has-pinned' : ''
            }`}
          >
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isPinned = pinnedIndex === idx;
              return (
                <li
                  key={item.index}
                  data-align={item.align}
                  className={`exp-seq-item exp-seq-${item.align} ${
                    isPinned ? 'is-pinned' : ''
                  }`}
                >
                  <div
                    className="exp-pop-wrap"
                    tabIndex={0}
                    role="button"
                    aria-expanded={isPinned}
                    onClick={() =>
                      setPinnedIndex((prev) => (prev === idx ? null : idx))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setPinnedIndex((prev) => (prev === idx ? null : idx));
                      }
                    }}
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                  >
                    <article className="exp-pop-card">
                      <div className="exp-pop-top">
                        <span className="exp-card-index">{item.period}</span>
                        <span className="exp-pop-cue" aria-hidden="true">
                          <Plus size={15} strokeWidth={2.2} />
                        </span>
                      </div>
                      <h3 className="exp-pop-heading">{item.role}</h3>
                    </article>

                    <div className="exp-side-details">
                      <span className="exp-card-period">{item.period}</span>
                      <p className="exp-card-org">
                        {item.organization}
                        {item.location ? `, ${item.location}` : ''}
                      </p>
                      <p className="exp-card-desc">{item.description}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
