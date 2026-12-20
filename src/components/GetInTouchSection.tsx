'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SnakeHeading } from './SnakeHeading';
import { ArrowUpRight, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface GetInTouchSectionProps {
  reducedMotion: boolean;
}

interface ConnectChannel {
  id: string;
  label: string;
  hint: string;
  href: string;
  icon: 'linkedin' | 'instagram' | 'gmail' | 'github';
  external: boolean;
}

const CONNECT_CHANNELS: ConnectChannel[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    hint: "Let's connect on LinkedIn",
    href: 'https://www.linkedin.com/in/ankit-raj-ln',
    icon: 'linkedin',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    hint: "Let's have a conversation on Instagram",
    href: 'https://www.instagram.com/ankitraj08_/',
    icon: 'instagram',
    external: true,
  },
  {
    id: 'gmail',
    label: 'Gmail',
    hint: 'Drop a thoughtful note',
    href: 'mailto:imlazymail@gmail.com',
    icon: 'gmail',
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    hint: 'Explore the code & craft',
    href: 'https://github.com/ankit-raj08',
    icon: 'github',
    external: true,
  },
];

function ChannelIcon({ icon }: { icon: ConnectChannel['icon'] }) {
  switch (icon) {
    case 'linkedin':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'gmail':
      return <Mail size={18} strokeWidth={1.6} aria-hidden="true" />;
    case 'github':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
  }
}

export function GetInTouchSection({ reducedMotion }: GetInTouchSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.connect-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="get-in-touch"
      ref={sectionRef}
      className="connect-section"
      aria-labelledby="connect-heading"
    >
      <SnakeHeading
        text="GET IN TOUCH"
        direction="left"
        triggerRef={sectionRef}
        reducedMotion={reducedMotion}
        alignSelector=".wordmark"
      />

      <div className="connect-inner">
        <header className="connect-header connect-reveal">
          <h2 id="connect-heading" className="connect-title">
            Let&apos;s build something intentional together.
          </h2>
          <p className="connect-subtitle">
            Open for collaborations, creative engineering, and visual direction.
          </p>
        </header>

        <ul className="connect-list" aria-label="Connection channels">
          {CONNECT_CHANNELS.map((channel) => (
            <li key={channel.id} className="connect-item connect-reveal">
              <a
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                className="connect-row"
                aria-label={`${channel.label} — ${channel.hint}`}
              >
                <span className="connect-row-left">
                  <span className="connect-icon">
                    <ChannelIcon icon={channel.icon} />
                  </span>
                  <span className="connect-label">{channel.label}</span>
                </span>

                <span className="connect-row-right">
                  <span className="connect-hint">{channel.hint}</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.6}
                    className="connect-arrow"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
