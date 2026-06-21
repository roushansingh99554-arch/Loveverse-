'use client';
// components/sections/VirtualHug.js

import { useRef, useState } from 'react';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';

export default function VirtualHug({ theme }) {
  const btnRef = useRef(null);
  const [label, setLabel] = useState(theme.hugLabel);
  const [pressed, setPressed] = useState(false);

  function sendHug() {
    setPressed(true);
    setTimeout(() => setPressed(false), 200);
    setLabel('Hug received 🤍');

    const rect = btnRef.current.getBoundingClientRect();
    const emojis = ['🤗', '💞', '✨', '💗'];
    for (let i = 0; i < 14; i++) {
      const el = document.createElement('div');
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.position = 'fixed';
      el.style.left = rect.left + rect.width / 2 + 'px';
      el.style.top = rect.top + rect.height / 2 + 'px';
      el.style.fontSize = 18 + Math.random() * 16 + 'px';
      el.style.zIndex = '150';
      el.style.pointerEvents = 'none';
      document.body.appendChild(el);
      const ang = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 160;
      el.animate(
        [
          { transform: 'translate(0,0) scale(.5)', opacity: 1 },
          {
            transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist - 60}px) scale(1.2)`,
            opacity: 0,
          },
        ],
        { duration: 1300, easing: 'ease-out' }
      );
      setTimeout(() => el.remove(), 1300);
    }

    setTimeout(() => setLabel(theme.hugLabel), 2200);
  }

  return (
    <section id="hug" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="05" />
      <Reveal>
        <h2 className="font-display font-semibold mb-2.5" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          Virtual Hug
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="max-w-sm mb-9 font-medium text-[15px]" style={{ color: 'var(--text-lo)' }}>
          Distance is fake. Tap below.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <button
          ref={btnRef}
          onClick={sendHug}
          className="w-40 h-40 rounded-full flex items-center justify-center text-5xl mb-5 transition-transform"
          style={{
            background: `radial-gradient(circle at 35% 30%, var(--c-accent1), var(--c-accent3))`,
            boxShadow: '0 20px 50px rgba(0,0,0,.3)',
            transform: pressed ? 'scale(0.9)' : 'scale(1)',
          }}
        >
          🤗
        </button>
        <div className="font-display font-semibold text-base" style={{ color: 'var(--text-lo)' }}>
          {label}
        </div>
      </Reveal>
    </section>
  );
}
