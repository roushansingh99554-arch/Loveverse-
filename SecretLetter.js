'use client';
// components/sections/SecretLetter.js

import { useState, useRef } from 'react';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';

export default function SecretLetter({ page }) {
  const [opened, setOpened] = useState(false);
  const [closing, setClosing] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const timeoutRef = useRef(null);

  const fullLetter =
    page.letter_text ||
    `${page.recipient_name} — I don't say this enough, but you make ordinary days feel a little more special. Thank you for being exactly who you are.`;

  function typewrite(text) {
    let i = 0;
    function step() {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
        timeoutRef.current = setTimeout(step, 28);
      }
    }
    step();
  }

  function open() {
    if (opened) return;
    setClosing(true);
    setTimeout(() => {
      setOpened(true);
      typewrite(fullLetter);
    }, 300);
  }

  return (
    <section id="letter" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="06" />
      <Reveal>
        <h2 className="font-display font-semibold mb-2.5" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          A Secret Letter
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="max-w-sm mb-9 font-medium text-[15px]" style={{ color: 'var(--text-lo)' }}>
          Don&apos;t open this around people who&apos;ll make fun of you for crying.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="w-full max-w-sm">
        {!opened ? (
          <button
            onClick={open}
            className="w-full rounded-[18px] py-12 px-5 transition-transform active:scale-95"
            style={{
              background: `linear-gradient(135deg, var(--c-accent1), var(--c-accent3))`,
              boxShadow: '0 20px 50px rgba(0,0,0,.3)',
              opacity: closing ? 0 : 1,
              transform: closing ? 'scale(0.9)' : 'scale(1)',
              transition: 'all 0.3s ease',
            }}
          >
            <div className="text-5xl">💌</div>
            <div className="font-display font-semibold text-white text-[15px] mt-3.5">Tap to open</div>
          </button>
        ) : (
          <div className="glass-card p-8 px-6 text-left">
            <p className="text-2xl leading-relaxed" style={{ fontFamily: 'var(--font-script)' }}>
              {displayedText}
            </p>
            <div
              className="mt-[18px] text-right text-2xl"
              style={{ fontFamily: 'var(--font-script)', color: 'var(--c-accent1)' }}
            >
              — {page.sender_name}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  );
}
