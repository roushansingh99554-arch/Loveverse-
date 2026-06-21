'use client';
// components/sections/FinalMessage.js

import { useState } from 'react';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';

export default function FinalMessage({ page, theme, shareUrl }) {
  const [copied, setCopied] = useState(false);
  const message = page.description || theme.finalSignoff;
  const text = `${page.recipient_name}, you have to see this ❤️`;

  function shareWhatsApp() {
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + shareUrl)}`, '_blank');
  }

  function shareTelegram() {
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`,
      '_blank'
    );
  }

  async function shareInstagramOrNative() {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'LoveVerse ❤️', text, url: shareUrl });
        return;
      } catch {
        // user cancelled — fall through to copy
      }
    }
    copyLink();
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable, no-op
    }
  }

  return (
    <section id="final" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="12" />
      <Reveal>
        <div className="text-5xl mb-[18px] animate-heartpop">❤️</div>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="font-display max-w-md leading-snug mb-5" style={{ fontSize: 'clamp(22px,6vw,32px)' }}>
          {message}
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="text-3xl" style={{ fontFamily: 'var(--font-script)', color: 'var(--c-accent1)' }}>
          — {page.sender_name}
        </div>
      </Reveal>

      <Reveal delay={0.2} className="flex gap-3 mt-9">
        <ShareBtn label="WhatsApp" icon="💬" onClick={shareWhatsApp} />
        <ShareBtn label="Instagram" icon="📸" onClick={shareInstagramOrNative} />
        <ShareBtn label="Telegram" icon="✈️" onClick={shareTelegram} />
        <ShareBtn label={copied ? 'Copied!' : 'Copy link'} icon="🔗" onClick={copyLink} />
      </Reveal>

      <p className="mt-12 text-xs" style={{ color: 'var(--text-lo)' }}>
        Made with LoveVerse ❤️ — create your own at loveverse.app
      </p>
    </section>
  );
}

function ShareBtn({ label, icon, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="w-[50px] h-[50px] rounded-full flex items-center justify-center text-xl active:scale-90 transition-transform"
      style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', color: 'var(--text-hi)' }}
    >
      {icon}
    </button>
  );
}
