'use client';
// components/sections/CompatibilityQuiz.js

import { useState } from 'react';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';

export default function CompatibilityQuiz({ theme }) {
  const questions = theme.quizQuestions;
  const [answers, setAnswers] = useState({});

  function pick(qIndex, option) {
    setAnswers((prev) => ({ ...prev, [qIndex]: option }));
  }

  const allAnswered = Object.keys(answers).length === questions.length;

  return (
    <section id="compat" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="04" />
      <Reveal>
        <h2 className="font-display font-semibold mb-2.5" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          Compatibility Check
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="max-w-sm mb-9 font-medium text-[15px]" style={{ color: 'var(--text-lo)' }}>
          Tap your honest answer. We both know who&apos;s right.
        </p>
      </Reveal>

      <div className="w-full max-w-md">
        {questions.map((q, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="glass-card p-[22px] mb-3.5 text-left">
              <p className="font-display text-[16px] mb-3.5">{q.q}</p>
              <div className="flex gap-2.5">
                {[q.a, q.b].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => pick(i, opt)}
                    className="flex-1 py-3 px-2 rounded-2xl text-[13px] font-semibold transition-all duration-200"
                    style={
                      answers[i] === opt
                        ? {
                            background: `linear-gradient(120deg, var(--c-accent1), var(--c-accent3))`,
                            color: '#fff',
                            transform: 'scale(1.03)',
                          }
                        : {
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid var(--glass-border)',
                            color: 'var(--text-hi)',
                          }
                    }
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        {allAnswered && (
          <Reveal>
            <div className="glass-card p-6 text-center mt-2.5">
              <div
                className="font-display text-5xl mb-1.5"
                style={{
                  background: `linear-gradient(120deg, var(--c-accent1), var(--c-accent2))`,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                97%
              </div>
              <div className="font-display text-base">Certified Ride-or-Die Energy</div>
              <p className="text-[13px] mt-2" style={{ color: 'var(--text-lo)' }}>
                Scientifically unverified, emotionally undeniable.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
