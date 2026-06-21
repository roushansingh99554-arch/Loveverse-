// app/page.js
import Link from 'next/link';

const RELATIONSHIPS = [
  { emoji: '💕', label: 'Girlfriend' },
  { emoji: '💙', label: 'Boyfriend' },
  { emoji: '😂', label: 'Best Friend' },
  { emoji: '👯', label: 'Sister' },
  { emoji: '🤜🤛', label: 'Brother' },
  { emoji: '🌷', label: 'Mom' },
  { emoji: '💪', label: 'Dad' },
  { emoji: '✨', label: 'Family' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0B14] text-white flex flex-col items-center px-6 py-20 text-center overflow-hidden relative">
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full blur-[90px] opacity-30"
        style={{ background: '#FF6B9D' }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-[380px] h-[380px] rounded-full blur-[90px] opacity-30"
        style={{ background: '#7C5CFC' }}
      />

      <div className="relative z-10 max-w-md">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-[13px] font-semibold text-white/70 mb-7">
          ✨ Make someone&apos;s day in 5 minutes
        </div>

        <h1
          className="font-bold leading-[1.05] mb-5"
          style={{
            fontSize: 'clamp(36px,10vw,60px)',
            background: 'linear-gradient(120deg,#FF6B9D,#FFD23F 50%,#7C5CFC)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            fontFamily: 'Fredoka, sans-serif',
          }}
        >
          LoveVerse ❤️
        </h1>

        <p className="text-white/65 text-base leading-relaxed mb-10">
          A personalized, interactive page for your girlfriend, boyfriend, best friend, mom, dad,
          sister, brother, or anyone you love. Add their name, a few memories, photos, and a song —
          we build the rest.
        </p>

        <Link
          href="/create"
          className="inline-block font-semibold text-lg px-9 py-[18px] rounded-full mb-12"
          style={{
            color: '#1a0a12',
            background: 'linear-gradient(120deg,#FFD23F,#FF6B9D)',
            fontFamily: 'Fredoka, sans-serif',
          }}
        >
          Create Your Page 💌
        </Link>

        <div className="grid grid-cols-4 gap-3">
          {RELATIONSHIPS.map((r) => (
            <div
              key={r.label}
              className="bg-white/5 border border-white/10 rounded-2xl py-4 px-2 flex flex-col items-center gap-1.5"
            >
              <span className="text-xl">{r.emoji}</span>
              <span className="text-[11px] font-semibold text-white/70">{r.label}</span>
            </div>
          ))}
        </div>

        <p className="text-white/40 text-xs mt-14">No app to install. Just a link to share.</p>
      </div>
    </div>
  );
}
