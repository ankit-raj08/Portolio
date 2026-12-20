'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

interface HeroCharacterProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

/**
 * Editorial monochrome portrait avatar of Ankit.
 * Blends seamlessly onto the pure-white hero canvas with subtle pointer parallax,
 * disabled automatically when prefers-reduced-motion is enabled.
 */
export function HeroCharacter({ pointer, reducedMotion }: HeroCharacterProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      const targetX = pointer.current.x;
      const targetY = pointer.current.y;

      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (frameRef.current) {
        const tx = currentX * 5;
        const ty = -currentY * 4;
        const rot = currentX * 1.8;
        frameRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [pointer, reducedMotion]);

  return (
    <div className="hero-character-wrap">
      <div ref={frameRef} className="hero-avatar-stage">
        <Image
          src="/images/ankit-portrait-studio-v2.jpg"
          alt="Monochrome editorial studio portrait of Ankit"
          width={512}
          height={512}
          priority
          className="hero-avatar-img"
        />
      </div>
    </div>
  );
}
