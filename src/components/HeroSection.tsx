'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HelloMark } from './HelloMark';
import { HeroCharacter } from './HeroCharacter';
import { SignatureMark } from './SignatureMark';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

/**
 * Clean white editorial poster hero that transitions on scroll into the About Me section:
 * - "Software Developer" slides left, "Digital Creator" slides right
 * - Center character grows slightly
 * - "About Me" title and surrounding editorial copy reveal around the centered character
 */
export function HeroSection({ pointer, reducedMotion }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const topTextRef = useRef<HTMLHeadingElement>(null);
  const bottomTextRef = useRef<HTMLParagraphElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const centerColRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const aboutLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=95%',
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        topTextRef.current,
        { x: 0, opacity: 1 },
        {
          x: '-28vw',
          opacity: 0,
          ease: 'power2.inOut',
          duration: 0.55,
          immediateRender: false,
        },
        0
      )
        .fromTo(
          bottomTextRef.current,
          { x: 0, opacity: 1 },
          {
            x: '28vw',
            opacity: 0,
            ease: 'power2.inOut',
            duration: 0.55,
            immediateRender: false,
          },
          0
        )
        .fromTo(
          [leftColRef.current, rightColRef.current, scrollHintRef.current],
          { opacity: 1, y: 0 },
          {
            opacity: 0,
            y: -12,
            ease: 'power2.out',
            duration: 0.35,
            immediateRender: false,
          },
          0
        )
        .fromTo(
          centerColRef.current,
          { scale: 1 },
          {
            scale: 1.22,
            ease: 'power2.inOut',
            duration: 0.65,
            immediateRender: false,
          },
          0.05
        )
        .fromTo(
          aboutLayerRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'power2.out', duration: 0.35 },
          0.4
        )
        .fromTo(
          '.about-reveal',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            ease: 'power3.out',
            duration: 0.45,
          },
          0.45
        );
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero-poster"
      aria-label="Ankit — Software Developer and Digital Creator"
    >
      <div className="hero-poster-inner">
        <div className="hero-line-mask">
          <h1 ref={topTextRef} className="hero-reveal hero-display-text">
            <Link href="/software-developer" className="hero-display-link hero-link-developer">
              Software <span className="hero-word-developer">Developer</span>
            </Link>
          </h1>
        </div>

        <div className="hero-middle-grid">
          <div ref={leftColRef} className="hero-reveal hero-left-col">
            <HelloMark reducedMotion={reducedMotion} />
          </div>

          <div ref={centerColRef} className="hero-reveal hero-center-col">
            <HeroCharacter pointer={pointer} reducedMotion={reducedMotion} />
          </div>

          <div ref={rightColRef} className="hero-reveal hero-right-col">
            <SignatureMark reducedMotion={reducedMotion} />
          </div>
        </div>

        <div className="hero-line-mask">
          <p
            ref={bottomTextRef}
            className="hero-reveal hero-display-text hero-display-bottom"
          >
            <Link href="/digital-creator" className="hero-display-link hero-link-creator">
              Digital <span className="hero-word-creator">Creator</span>
            </Link>
          </p>
        </div>
      </div>

      {/* About Me layer revealed on scroll around the centered character */}
      <div
        ref={aboutLayerRef}
        id="about-me"
        className={`hero-about-layer ${reducedMotion ? 'hero-about-static' : ''}`}
        aria-label="About Me"
      >
        <div className="hero-about-inner">
          <div className="hero-about-header about-reveal">
            <h2 className="hero-about-title">About Me</h2>
          </div>

          <div className="hero-about-grid">
            <p className="hero-about-copy hero-about-copy-left about-reveal">
              I&apos;m Ankit Raj, a software developer and digital creator who
              builds calm, intentional web experiences where engineering
              precision meets visual storytelling.
            </p>

            <div className="hero-about-spacer" aria-hidden="true" />

            <p className="hero-about-copy hero-about-copy-right about-reveal">
              Whether I&apos;m architecting interactive interfaces in code or
              framing quiet moments through a lens, my focus stays the same:
              clarity, rhythm, and craft that feels effortless.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={scrollHintRef}
        className="hero-reveal hero-scroll-hint"
        aria-hidden="true"
      >
        <span>Scroll</span>
        <span className="hero-scroll-rule" />
      </div>
    </section>
  );
}
