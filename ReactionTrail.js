'use client';
// components/ui/ReactionTrail.js
// The page's signature element: as the visitor scrolls, themed emoji
// reactions drift up from the bottom of the screen, like a stream of
// Instagram Live comment-hearts reacting to the story as it unfolds.

import { useEffect, useRef } from 'react';

export default function ReactionTrail({ emojis = ['😂', '🔥', '❤️', '😭', '✨'] }) {
  const lastFire = useRef(0);

  useEffect(() => {
    function onScroll() {
      const now = Date.now();
      if (now - lastFire.current < 350) return;
      lastFire.current = now;

      const el = document.createElement('div');
      el.className = 'reaction-float';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = 10 + Math.random() * 70 + 'vw';
      el.style.bottom = '10vh';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 2300);
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [emojis]);

  return null;
}
