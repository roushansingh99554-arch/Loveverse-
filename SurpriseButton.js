'use client';
// components/sections/SurpriseButton.js

import { useState } from 'react';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';

export default function SurpriseButton({ theme }) {
  const [show, setShow] = useState(false);

  function trigger() {
    setShow(true);
    const emojis = ['❤️', '🎉', '✨', '💥'];
    for (let i = 0; i < 60; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.position = 'fixed';
        el.style.left = Math.random() * 100 + 'vw';
        el.style.top = '-10vh';
        el.style.fontSize = 16 + Math.random() * 22 + 'px';
        el.style.zIndex = '250';
        el.style.pointerEvents = 'none';
        document.body.appendChild(el);
        el.animate(
          [
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(110vh) rotate(${360 + Math.random() * 360}deg)`, opacity: 0.3 },
          ],
          { duration: 2200 + Math.random() * 1200, easing: 'ease-in' }
        );
        setTimeout(() => el.remove(), 3500);
      }, i * 40);
    }
  }

  return (
    <section id="surprise" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="11" />
      <Reveal>
        <h2 className="font-display font-semibold mb-2.5" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          One Last Thing
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="max-w-sm mb-9 font-medium text-[15px]" style={{ color: 'var(--text-lo)' }}>
          You weren&apos;t going to listen anyway.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <button
          onClick={trigger}
          className="font-display font-semibold text-base text-white px-8 py-[18px] rounded-full"
          style={{
            background: 'linear-gradient(120deg, #1a0a12, #3a0a1e)',
            border: '1px solid var(--glass-border)',
            boxShadow: '0 10px 30px rgba(0,0,0,.4)',
          }}
        >
          {theme.surpriseLabel}
        </button>
      </Reveal>

      {show && (
        <div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center text-center p-8"
          style={{
            background: `radial-gradient(circle at 50% 40%, var(--c-accent1), var(--c-ink) 90%)`,
          }}
        >
          <h2 className="font-display text-white mb-3.5" style={{ fontSize: 'clamp(26px,8vw,40px)' }}>
            You absolute menace 😏
          </h2>
          <p className="text-white/85 max-w-sm leading-relaxed">
            But also — thank you for being exactly who you are. Don&apos;t ever change.
          </p>
          <button
            onClick={() => setShow(false)}
            className="mt-8 bg-white/15 border border-white/30 text-white px-7 py-3 rounded-full font-display font-semibold"
          >
            Close
          </button>
        </div>
      )}
    </section>
  );
}
