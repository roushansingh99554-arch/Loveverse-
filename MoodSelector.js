'use client';
// components/sections/MoodSelector.js

import { useState } from 'react';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';
import { burstHearts } from '../ui/FloatingHearts';

export default function MoodSelector({ page, theme }) {
  const [picked, setPicked] = useState(null);
  const question = page.mood_question_override || theme.moodQuestion;

  function pick(i) {
    setPicked(i);
    burstHearts(theme.reactions, 16);
  }

  return (
    <section id="mood" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="08" />
      <Reveal>
        <h2 className="font-display font-semibold mb-9" style={{ fontSize: 'clamp(26px,6.5vw,40px)' }}>
          {question}
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="flex flex-col gap-3 w-full max-w-sm">
        {theme.moodOptions.map((opt, i) => (
          <button
            key={opt}
            onClick={() => pick(i)}
            className="rounded-[18px] py-[18px] font-display font-semibold text-base transition-all"
            style={
              picked === i
                ? { background: `linear-gradient(120deg, var(--c-accent1), var(--c-accent3))`, color: '#fff' }
                : { background: 'var(--glass)', border: '1px solid var(--glass-border)', color: 'var(--text-hi)' }
            }
          >
            {opt}
          </button>
        ))}
      </Reveal>

      {picked !== null && (
        <Reveal>
          <p className="mt-[18px] text-[15px] font-semibold" style={{ color: 'var(--text-lo)' }}>
            {theme.moodResponses[picked]}
          </p>
        </Reveal>
      )}
    </section>
  );
}
