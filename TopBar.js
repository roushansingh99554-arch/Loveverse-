'use client';
// components/ui/TopBar.js

export default function TopBar({ mode, setMode, soundOn, setSoundOn }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4 pointer-events-none">
      <button
        onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
        className="pointer-events-auto glass-card !rounded-full px-4 py-2.5 text-[13px] font-semibold flex items-center gap-1.5 active:scale-90 transition-transform"
        aria-label="Toggle dark or light mode"
      >
        {mode === 'dark' ? '🌙 Dark' : '☀️ Light'}
      </button>
      <button
        onClick={() => setSoundOn(!soundOn)}
        className="pointer-events-auto glass-card !rounded-full px-4 py-2.5 text-[13px] font-semibold flex items-center gap-1.5 active:scale-90 transition-transform"
        aria-label="Toggle sound effects"
      >
        {soundOn ? '🔊 Sound' : '🔇 Muted'}
      </button>
    </div>
  );
}
