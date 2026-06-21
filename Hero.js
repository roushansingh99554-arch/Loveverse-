'use client';
// components/sections/Hero.js

import { motion } from 'framer-motion';

export default function Hero({ page, theme }) {
  function scrollToNext() {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="hero" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 pt-16 pb-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card !rounded-full px-4 py-2 text-[13px] font-semibold mb-7"
        style={{ color: 'var(--text-lo)' }}
      >
        ✨ A page made just for you
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-display font-bold text-gradient leading-[1.02] mb-4"
        style={{ fontSize: 'clamp(40px, 12vw, 84px)' }}
      >
        Hey {page.recipient_name} ❤️
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="max-w-md mb-10 font-medium"
        style={{ color: 'var(--text-lo)', fontSize: 'clamp(16px,4vw,20px)', lineHeight: 1.5 }}
      >
        {page.hero_message || theme.heroSubFallback}
      </motion.p>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        whileTap={{ scale: 0.93 }}
        onClick={scrollToNext}
        className="font-display font-semibold text-lg px-9 py-[18px] rounded-full"
        style={{
          color: '#1a0a12',
          background: `linear-gradient(120deg, var(--c-accent2), var(--c-accent1))`,
          boxShadow: '0 10px 40px rgba(0,0,0,.25)',
        }}
      >
        <PulseWrapper>{theme.ctaLabel}</PulseWrapper>
      </motion.button>

      <div className="mt-14 flex flex-col items-center gap-2 text-[13px]" style={{ color: 'var(--text-lo)' }}>
        <span>scroll to begin</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          ↓
        </motion.span>
      </div>
    </section>
  );
}

function PulseWrapper({ children }) {
  return (
    <motion.span
      animate={{ scale: [1, 1.045, 1] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      className="inline-block"
    >
      {children}
    </motion.span>
  );
}
