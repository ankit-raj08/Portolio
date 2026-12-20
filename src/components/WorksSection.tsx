'use client';

import { useEffect, useRef, useState } from 'react';
import { SnakeHeading } from './SnakeHeading';

interface WorkItem {
  id: string;
  name: string;
  url: string;
  domain: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  accent: string;
  screenshots: string[];
}

const WORK_ITEMS: WorkItem[] = [
  {
    id: 'dawn-dusk-studio',
    name: 'Dawn Dusk Studio',
    url: 'https://dawnduskstudio.com',
    domain: 'dawnduskstudio.com',
    category: 'Creative Studio',
    year: '2026',
    description:
      'Editorial studio presence crafted for Dawn Dusk Studio with atmospheric pacing and visual storytelling.',
    stack: ['Next.js', 'TypeScript', 'Motion'],
    accent: '#c85a32',
    screenshots: [
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fdawnduskstudio.com?w=1200',
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fdawnduskstudio.com?w=900',
    ],
  },
  {
    id: 'upframe-studio',
    name: 'Upframe Studio',
    url: 'https://upframestudio.com',
    domain: 'upframestudio.com',
    category: 'Digital Studio',
    year: '2026',
    description:
      'Modern digital studio platform built for Upframe Studio with crisp typography and interactive showcases.',
    stack: ['React', 'Next.js', 'Tailwind'],
    accent: '#eab308',
    screenshots: [
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fupframestudio.com?w=1200',
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fupframestudio.com?w=900',
    ],
  },
  {
    id: 'savitar-realty-group',
    name: 'Savitar Realty Group',
    url: 'https://savitarrealtygroup.com',
    domain: 'savitarrealtygroup.com',
    category: 'Real Estate',
    year: '2025',
    description:
      'Property and brand showcase for Savitar Realty Group designed for clarity, trust, and effortless browsing.',
    stack: ['Next.js', 'TypeScript', 'UI/UX'],
    accent: '#3d5a4c',
    screenshots: [
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fsavitarrealtygroup.com?w=1200',
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fsavitarrealtygroup.com?w=900',
    ],
  },
  {
    id: 'saventra-exim',
    name: 'Saventra Exim',
    url: 'https://saventraexim.com',
    domain: 'saventraexim.com',
    category: 'Global Trade',
    year: '2025',
    description:
      'International export-import web presence for Saventra Exim with structured catalog presentation.',
    stack: ['Web', 'TypeScript', 'CSS'],
    accent: '#2b2a28',
    screenshots: [
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fsaventraexim.com?w=1200',
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fsaventraexim.com?w=900',
    ],
  },
];

interface WorksSectionProps {
  reducedMotion: boolean;
}

export function WorksSection({ reducedMotion }: WorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activeWork, setActiveWork] = useState<WorkItem>(WORK_ITEMS[0]);
  const [hoveredWork, setHoveredWork] = useState<WorkItem | null>(null);

  const displayedWork = hoveredWork ?? activeWork;
  const displayedIndex = WORK_ITEMS.findIndex((w) => w.id === displayedWork.id);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean) as HTMLAnchorElement[];
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-work-index'));
            if (!Number.isNaN(idx) && WORK_ITEMS[idx]) {
              setActiveWork(WORK_ITEMS[idx]);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.1,
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="works"
      className="works-section"
      aria-label="My Works"
    >
      <SnakeHeading
        text="MY WORKS"
        direction="right"
        triggerRef={sectionRef}
        reducedMotion={reducedMotion}
        alignSelector=".menu-hamburger"
      />

      {/* Main 3-column editorial layout: Left whitespace details | Center cards | Right spacer */}
      <div className="works-stage">
        <aside className="works-details-col" aria-live="polite">
          <div
            key={displayedWork.id}
            className={`works-poster-panel${reducedMotion ? ' is-reduced' : ''}`}
          >
            <div className="works-poster-top">
              <span className="works-poster-index">
                {String(displayedIndex + 1).padStart(2, '0')}
              </span>
              <span
                className="works-poster-rule"
                style={{ backgroundColor: displayedWork.accent }}
              />
            </div>

            <span className="works-detail-meta">
              {displayedWork.category} · {displayedWork.year}
            </span>
            <h3 className="works-poster-title">{displayedWork.name}</h3>
            <p className="works-poster-desc">{displayedWork.description}</p>

            <ul className="works-detail-stack">
              {displayedWork.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="works-cards-col">
          {WORK_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-work-index={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`works-card${displayedWork.id === item.id ? ' is-active' : ''}`}
              onMouseEnter={() => setHoveredWork(item)}
              onMouseLeave={() => setHoveredWork(null)}
              onFocus={() => setHoveredWork(item)}
              onBlur={() => setHoveredWork(null)}
            >
              <div className="works-card-snapshot">
                <img
                  src={item.screenshots[0]}
                  alt={`${item.name} website snapshot`}
                  className="works-snapshot-img is-primary"
                  loading="lazy"
                />
                {item.screenshots[1] && (
                  <img
                    src={item.screenshots[1]}
                    alt={`${item.name} alternate view`}
                    className="works-snapshot-img is-secondary"
                    loading="lazy"
                  />
                )}
              </div>
              <div className="works-card-footer">
                <h3 className="works-card-name">{item.name}</h3>
                <span className="works-card-domain">{item.domain} ↗</span>
              </div>
              <div className="works-card-mobile-details">
                <p className="works-card-mobile-desc">{item.description}</p>
                <ul className="works-detail-stack" aria-label="Technologies used">
                  {item.stack.map((tech) => (
                    <li key={tech} className="works-detail-tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          ))}

          <div className="works-lineup-card" aria-label="More projects in development">
            <span className="works-lineup-dot" aria-hidden="true" />
            <div>
              <p className="works-lineup-title">Many more on the line up</p>
              <p className="works-lineup-sub">
                New builds &amp; experiments currently under development
              </p>
            </div>
          </div>
        </div>

        <div className="works-right-spacer" aria-hidden="true" />
      </div>
    </section>
  );
}
