'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SnakeHeadingProps {
  text: string;
  direction: 'right' | 'left';
  triggerRef: React.RefObject<HTMLElement | null>;
  reducedMotion: boolean;
  alignSelector?: string;
}

/**
 * Reusable scroll-driven snake heading.
 * Starts centered at the top of its section, then glides to the right or left
 * edge and rotates letter-by-letter into a vertical margin heading.
 */
export function SnakeHeading({
  text,
  direction,
  triggerRef,
  reducedMotion,
  alignSelector,
}: SnakeHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 959px)').matches) {
      return;
    }

    const section = triggerRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const ctx = gsap.context(() => {
      const chars = Array.from(
        heading.querySelectorAll<HTMLElement>('.works-snake-char')
      );
      if (!chars.length) return;

      const getCenter = (el: HTMLElement) => el.offsetLeft + el.offsetWidth / 2;
      const firstCenter = getCenter(chars[0]);
      const lastCenter = getCenter(chars[chars.length - 1]);
      const rawSpan = Math.max(1, lastCenter - firstCenter);
      const maxVerticalHeight = () => window.innerHeight * 0.58;
      const verticalSpread = () =>
        Math.min(1.35, maxVerticalHeight() / rawSpan);
      const finalScale = () => Math.min(1.18, verticalSpread() * 0.9);

      const dropY = () => {
        const totalHeight = rawSpan * verticalSpread();
        const containerH =
          direction === 'right'
            ? window.innerHeight
            : Math.min(window.innerHeight, section.offsetHeight);
        return Math.max(8, (containerH - totalHeight) / 2 - 140);
      };

      const step1X = () => {
        const maxShift = Math.max(
          0,
          (window.innerWidth - heading.offsetWidth) / 2 - 48
        );
        return direction === 'right' ? maxShift : -maxShift;
      };

      const columnX = (i: number) => {
        const anchor = alignSelector
          ? document.querySelector(alignSelector)
          : null;
        const fallbackX =
          direction === 'right' ? window.innerWidth - 48 : 48;
        const targetX = anchor
          ? anchor.getBoundingClientRect().left +
            anchor.getBoundingClientRect().width / 2
          : fallbackX;
        const headingLeft = (window.innerWidth - heading.offsetWidth) / 2;
        return targetX - (headingLeft + getCenter(chars[i]));
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: direction === 'right' ? 'top top' : 'top 25%',
          end: direction === 'right' ? '+=550' : 'bottom bottom',
          scrub: 0.6,
        },
      });

      // Step 1: Glide horizontally from center toward the target edge
      tl.to(chars, {
        x: step1X,
        y: 0,
        rotation: 0,
        scale: 0.9,
        ease: 'none',
        stagger: 0.02,
        duration: 0.45,
      });

      // Step 2: Turn 90deg (right, top-to-bottom) or -90deg (left, bottom-to-top)
      tl.to(chars, {
        x: (i) => columnX(i),
        y: (i) =>
          direction === 'right'
            ? dropY() + (getCenter(chars[i]) - firstCenter) * verticalSpread()
            : dropY() + (lastCenter - getCenter(chars[i])) * verticalSpread(),
        rotation: direction === 'right' ? 90 : -90,
        scale: finalScale,
        ease: 'power1.inOut',
        stagger: 0.055,
        duration: 0.55,
      });
    }, section);

    return () => ctx.revert();
  }, [direction, triggerRef, reducedMotion, alignSelector]);

  return (
    <div className="works-heading-track" aria-hidden="true">
      <h2
        ref={headingRef}
        className={`works-moving-heading${reducedMotion ? ' is-static' : ''}`}
      >
        {text.split('').map((char, idx) => (
          <span key={idx} className="works-snake-char">
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h2>
    </div>
  );
}
