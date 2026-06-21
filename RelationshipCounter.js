'use client';
// components/sections/RelationshipCounter.js

import { useEffect, useState } from 'react';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';

function computeDiff(startDate) {
  const now = new Date();
  const totalSeconds = Math.max(0, Math.floor((now - startDate) / 1000));
  const years = Math.floor(totalSeconds / (365.25 * 24 * 3600));
  let rem = totalSeconds - Math.floor(years * 365.25 * 24 * 3600);
  const months = Math.floor(rem / (30.44 * 24 * 3600));
  rem -= Math.floor(months * 30.44 * 24 * 3600);
  const days = Math.floor(rem / 86400);
  rem -= days * 86400;
  const hours = Math.floor(rem / 3600);
  rem -= hours * 3600;
  const minutes = Math.floor(rem / 60);
  const seconds = rem - minutes * 60;
  return { years, months, days, hours, minutes, seconds };
}

export default function RelationshipCounter({ page, theme }) {
  const startDate = page.special_date ? new Date(page.special_date) : new Date();
  const [diff, setDiff] = useState(() => computeDiff(startDate));

  useEffect(() => {
    const interval = setInterval(() => setDiff(computeDiff(startDate)), 1000);
    return () => clearInterval(interval);
  }, [page.special_date]);

  const cells = [
    ['Years', diff.years],
    ['Months', diff.months],
    ['Days', diff.days],
    ['Hours', diff.hours],
    ['Minutes', diff.minutes],
    ['Seconds', diff.seconds],
  ];

  return (
    <section id="counter" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="07" />
      <Reveal>
        <h2 className="font-display font-semibold mb-2.5" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          {theme.counterLabel}
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="max-w-sm mb-9 font-medium text-[15px]" style={{ color: 'var(--text-lo)' }}>
          Since the day it all started — still counting.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="grid grid-cols-3 gap-2.5 max-w-sm w-full">
        {cells.map(([label, value]) => (
          <div key={label} className="glass-card py-4 px-1.5">
            <div className="font-display font-bold text-[26px]" style={{ color: 'var(--c-accent1)' }}>
              {value}
            </div>
            <div className="text-[10px] uppercase tracking-wide font-bold mt-1" style={{ color: 'var(--text-lo)' }}>
              {label}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
