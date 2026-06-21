'use client';
// components/sections/MemoryTimeline.js

import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';

const DEFAULT_TAGS = ['First Meeting', 'Favorite Memory', 'Funniest Moment', 'Special Day', 'Future Dream'];
const DEFAULT_ICONS = ['👋', '🌅', '😂', '🎉', '🚀'];

export default function MemoryTimeline({ page }) {
  const timeline =
    Array.isArray(page.timeline) && page.timeline.length > 0
      ? page.timeline
      : DEFAULT_TAGS.map((tag, i) => ({
          tag,
          title: 'Add this memory',
          text: 'This memory hasn\u2019t been filled in yet.',
          icon: DEFAULT_ICONS[i],
        }));

  return (
    <section id="timeline" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="02" />
      <Reveal>
        <h2 className="font-display font-semibold mb-2.5" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          Memory Timeline
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="max-w-sm mb-11 font-medium text-[15px]" style={{ color: 'var(--text-lo)' }}>
          A highlight reel, because group chats don&apos;t do it justice.
        </p>
      </Reveal>

      <div className="w-full max-w-md flex flex-col">
        {timeline.map((item, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="flex gap-4 text-left pb-9 last:pb-0">
              <div className="flex flex-col items-center">
                <div
                  className="w-[46px] h-[46px] rounded-full flex items-center justify-center text-xl flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, var(--c-accent1), var(--c-accent3))`,
                    boxShadow: '0 6px 20px rgba(0,0,0,.25)',
                  }}
                >
                  {item.icon || DEFAULT_ICONS[i] || '💗'}
                </div>
                {i < timeline.length - 1 && (
                  <div
                    className="flex-1 w-0.5 mt-1.5"
                    style={{ background: 'linear-gradient(var(--glass-border), transparent)' }}
                  />
                )}
              </div>
              <div className="pt-1">
                <div className="text-[11px] uppercase tracking-wide font-bold mb-1" style={{ color: 'var(--c-accent1)' }}>
                  {item.tag || DEFAULT_TAGS[i]}
                </div>
                <h4 className="font-display text-lg mb-1.5">{item.title}</h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-lo)' }}>
                  {item.text}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
