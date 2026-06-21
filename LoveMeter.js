'use client';
// components/sections/LoveMeter.js

import { useRef, useState } from 'react';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';
import { burstHearts } from '../ui/FloatingHearts';

const NO_MESSAGES = [
  'Think again 😭',
  'Are you really sure?',
  'Love protocol activated ❤️',
  'Nice try 👀',
  "That's not an option anymore",
];

export default function LoveMeter({ theme }) {
  const wrapRef = useRef(null);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [noClicks, setNoClicks] = useState(0);
  const [noEscaped, setNoEscaped] = useState(false);
  const [message, setMessage] = useState('');
  const [yesPicked, setYesPicked] = useState(false);

  function dodge() {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const maxX = Math.min(rect.width - 90, 140);
    const randX = (Math.random() - 0.5) * maxX;
    const randY = (Math.random() - 0.5) * 40;
    setNoOffset({ x: randX, y: randY });
  }

  function handleNoClick() {
    const next = noClicks + 1;
    setNoClicks(next);
    setMessage(NO_MESSAGES[Math.min(next - 1, NO_MESSAGES.length - 1)]);
    if (next >= 4) {
      setNoOffset({ x: 220, y: -320 });
      setNoEscaped(true);
      setMessage('Smart choice. 😌');
      return;
    }
    dodge();
  }

  function handleYesClick() {
    setMessage('');
    setYesPicked(true);
    burstHearts(theme.reactions, 26);
  }

  return (
    <section id="lovemeter" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="03" />
      <Reveal>
        <h2 className="font-display font-semibold mb-9" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          The Love Meter
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="w-full max-w-sm">
        <div className="glass-card p-10 px-7 relative overflow-hidden min-h-[260px]">
          <p className="font-display text-2xl mb-7">{theme.loveMeterQuestion}</p>

          {!yesPicked ? (
            <div ref={wrapRef} className="relative flex gap-4 justify-center min-h-[60px]">
              <button
                onClick={handleYesClick}
                className="font-display font-semibold text-base px-7 py-3.5 rounded-full text-white active:scale-90 transition-transform"
                style={{ background: `linear-gradient(120deg, var(--c-accent3), var(--c-accent1))` }}
              >
                YES 😘
              </button>
              <button
                onClick={handleNoClick}
                onMouseEnter={dodge}
                disabled={noEscaped}
                className="font-semibold text-base px-7 py-3.5 rounded-full transition-transform duration-300"
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-hi)',
                  transform: `translate(${noOffset.x}px, ${noOffset.y}px)`,
                  opacity: noEscaped ? 0 : 1,
                  pointerEvents: noEscaped ? 'none' : 'auto',
                }}
              >
                NO 😢
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              <div className="text-5xl animate-heartpop">❤️</div>
              <div className="font-display text-lg">{theme.yesMessage}</div>
            </div>
          )}

          {!yesPicked && (
            <p className="mt-[18px] text-sm font-semibold min-h-[20px]" style={{ color: 'var(--text-lo)' }}>
              {message || '\u00A0'}
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
