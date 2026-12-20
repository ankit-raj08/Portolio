'use client';

import { useEffect } from 'react';

const FULL_TITLE = 'Ankit Raj | Software Developer & Digital Creator';

export function DynamicTitle() {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      document.title = FULL_TITLE;
      return;
    }

    // Typing animation for document.title
    let index = 1;
    let direction: 1 | -1 = 1;
    let pauseTicks = 0;

    const titleTimer = setInterval(() => {
      if (pauseTicks > 0) {
        pauseTicks -= 1;
        return;
      }

      document.title = FULL_TITLE.slice(0, index);

      if (direction === 1) {
        if (index >= FULL_TITLE.length) {
          direction = -1;
          pauseTicks = 18;
        } else {
          index += 1;
        }
      } else {
        if (index <= 5) {
          direction = 1;
          pauseTicks = 6;
        } else {
          index -= 1;
        }
      }
    }, 110);

    // Canvas-based animated signature favicon (since browsers freeze CSS in <link rel="icon">)
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');

    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }

    const sigPath = new Path2D(
      'M11 40C10 35 14 30 18 32C20 33 19 40 15 41C12 41 11 37 14 35C17 34 20 38 22 41M22 41C23 36 25 32 27 32C29 32 29 37 31 41M34 21C33 30 33 37 34 41M34 36C37 33 41 30 43 30C41 33 38 35 36 36C39 37 42 40 45 41M48 33C48 36 48 39 49 41M48.5 26.5H49.5M54 22C53 31 53 37 55 41M50 30C53 29 56 29 58 29.5'
    );

    let progress = 0;
    const faviconTimer = setInterval(() => {
      if (!ctx || !link) return;
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

      ctx.clearRect(0, 0, 32, 32);
      ctx.save();
      ctx.scale(0.5, 0.5);
      ctx.strokeStyle = isDark ? '#FAFAFA' : '#1D1D1F';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([260]);
      ctx.lineDashOffset = 260 - Math.sin(progress) * 260;
      ctx.stroke(sigPath);
      ctx.restore();

      link.href = canvas.toDataURL('image/png');
      progress += 0.14;
    }, 120);

    return () => {
      clearInterval(titleTimer);
      clearInterval(faviconTimer);
      document.title = FULL_TITLE;
    };
  }, []);

  return null;
}
