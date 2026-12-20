'use client';

import { useEffect, useState } from 'react';

interface HelloMarkProps {
  reducedMotion: boolean;
}

const GREETINGS = [
  { text: 'Hello', lang: 'en', label: 'English' },
  { text: 'नमस्ते', lang: 'hi', label: 'Hindi' },
  { text: 'Hola', lang: 'es', label: 'Spanish' },
  { text: 'Bonjour', lang: 'fr', label: 'French' },
  { text: 'こんにちは', lang: 'ja', label: 'Japanese' },
  { text: 'Ciao', lang: 'it', label: 'Italian' },
  { text: 'Hallo', lang: 'de', label: 'German' },
  { text: '안녕하세요', lang: 'ko', label: 'Korean' },
  { text: 'Olá', lang: 'pt', label: 'Portuguese' },
] as const;

/**
 * Handcrafted handwritten SVG reading "Hello" to pair symmetrically
 * with the right-side "its ankit" signature mark.
 * Cycles through "Hello" in different languages on hover/focus.
 */
export function HelloMark({ reducedMotion }: HelloMarkProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouchOrMobile = window.matchMedia('(hover: none), (max-width: 767px)').matches;
    if (isTouchOrMobile) {
      setIsHovered(true);
    }
  }, []);

  useEffect(() => {
    if (!isHovered) {
      setIndex(0);
      return;
    }

    setIndex(1);

    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 650);

    return () => window.clearInterval(interval);
  }, [isHovered, reducedMotion]);

  const current = GREETINGS[index];
  const showTranslated = isHovered && index > 0;

  return (
    <div
      className="hero-hello-wrap"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
          setIsHovered((prev) => !prev);
        }
      }}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      tabIndex={0}
      role="status"
      aria-live="polite"
      aria-label={`Greeting: ${current.text} (${current.label})`}
    >
      <span className="sr-only">{current.text}</span>

      {showTranslated ? (
        <span
          key={current.lang}
          lang={current.lang}
          className={`hero-hello-translated${reducedMotion ? ' is-reduced' : ''}`}
          aria-hidden="true"
        >
          {current.text}
        </span>
      ) : (
        <svg
          viewBox="0 0 180 105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`hero-hello-svg${reducedMotion ? ' is-reduced' : ''}`}
          aria-hidden="true"
        >
          {/* "H" left vertical stroke */}
          <path
            d="M28 24C25 42 23 57 25 68"
            pathLength={1}
            className="sig-stroke hello-1"
          />
          {/* "H" right vertical stroke */}
          <path
            d="M49 23C46 42 44 58 47 68"
            pathLength={1}
            className="sig-stroke hello-2"
          />
          {/* "H" crossbar */}
          <path
            d="M21 48C32 45 44 45 55 51"
            pathLength={1}
            className="sig-stroke hello-3"
          />
          {/* "e l l o" continuous handwritten cursive */}
          <path
            d="M56 56C63 55 72 51 71 47C70 43 61 45 59 54C58 63 66 69 76 64C83 59 91 33 91 22C91 17 86 19 85 28C83 45 83 61 89 67C93 70 99 64 104 56C109 46 113 31 113 22C113 17 108 19 107 28C105 45 105 61 111 67C116 70 123 63 128 54C134 46 146 46 148 56C149 65 138 71 130 66C125 62 127 52 134 49C141 47 149 52 158 51"
            pathLength={1}
            className="sig-stroke hello-4"
          />
        </svg>
      )}
    </div>
  );
}
