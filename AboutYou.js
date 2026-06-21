'use client';
// components/sections/AboutYou.js

import Reveal from '../ui/Reveal';

export function Eyebrow({ n }) {
  return (
    <div className="text-xs uppercase tracking-[0.18em] font-bold mb-3.5" style={{ color: 'var(--text-lo)' }}>
      Section {n}
    </div>
  );
}

export default function AboutYou({ page, theme }) {
  return (
    <section id="about" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="01" />
      <Reveal>
        <h2 className="font-display font-semibold mb-2.5" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          About You
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="max-w-sm mb-11 font-medium text-[15px]" style={{ color: 'var(--text-lo)' }}>
          The basics, for anyone who somehow doesn&apos;t know yet.
        </p>
      </Reveal>

      <div className="grid grid-cols-2 gap-3.5 w-full max-w-md sm:max-w-xl">
        <Reveal delay={0.1}>
          <Card icon="🧑‍🤝‍🧑" label="Name" value={page.recipient_name} />
        </Reveal>
        <Reveal delay={0.15}>
          <Card icon="⭐" label="Relationship" value={theme.label} />
        </Reveal>
        {page.nickname && (
          <Reveal delay={0.2}>
            <Card icon="😂" label="Nickname" value={`"${page.nickname}"`} />
          </Reveal>
        )}
        {page.about_description && (
          <Reveal delay={0.25} className={page.nickname ? '' : 'col-span-2'}>
            <Card icon="📝" label="Why You're Iconic" value={page.about_description} full />
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Card({ icon, label, value, full }) {
  return (
    <div className={`glass-card text-left p-5 ${full ? 'col-span-2' : ''}`}>
      <span className="text-2xl block mb-2.5">{icon}</span>
      <div className="text-[11px] uppercase tracking-wider font-bold mb-1.5" style={{ color: 'var(--text-lo)' }}>
        {label}
      </div>
      <div className={`font-display font-bold ${full ? 'text-[15px] font-medium' : 'text-[17px]'}`}>
        {value}
      </div>
    </div>
  );
}
