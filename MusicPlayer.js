'use client';
// components/sections/MusicPlayer.js

import { useEffect, useRef, useState } from 'react';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';

export default function MusicPlayer({ page }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    function onTime() {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    }
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onTime);
    audio.addEventListener('ended', () => setPlaying(false));
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onTime);
    };
  }, []);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setPlaying(!playing);
  }

  function handleSeek(e) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const pct = Number(e.target.value);
    audio.currentTime = (pct / 100) * duration;
  }

  function handleVolume(e) {
    const v = Number(e.target.value);
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
  }

  if (!page.song_url) return null;

  const pct = duration ? (progress / duration) * 100 : 0;

  return (
    <section id="music" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="10" />
      <Reveal>
        <h2 className="font-display font-semibold mb-9" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          Our Song
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="w-full max-w-sm">
        <div className="glass-card p-6 flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-full flex-shrink-0 flex items-center justify-center text-[22px]"
            style={{
              background: `conic-gradient(var(--c-accent1), var(--c-accent2), var(--c-accent3), var(--c-accent1))`,
              animation: playing ? 'spin 6s linear infinite' : 'none',
              boxShadow: '0 0 0 4px rgba(255,255,255,0.08)',
            }}
          >
            🎵
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="font-display font-semibold text-sm truncate">{page.song_title || 'Our Song'}</div>
            <div className="text-xs mb-2" style={{ color: 'var(--text-lo)' }}>
              {page.song_artist || ''}
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={pct}
              onChange={handleSeek}
              className="w-full h-1"
              style={{ accentColor: 'var(--c-accent1)' }}
            />
          </div>
          <button
            onClick={togglePlay}
            className="w-[42px] h-[42px] rounded-full flex-shrink-0 flex items-center justify-center text-white text-base"
            style={{ background: `linear-gradient(120deg, var(--c-accent1), var(--c-accent3))` }}
          >
            {playing ? '⏸' : '▶'}
          </button>
        </div>
        <div className="flex items-center gap-2 mt-3 px-2">
          <span className="text-xs" style={{ color: 'var(--text-lo)' }}>🔉</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolume}
            className="flex-1 h-1"
            style={{ accentColor: 'var(--c-accent1)' }}
          />
        </div>
        <audio ref={audioRef} src={page.song_url} preload="metadata" />
      </Reveal>
    </section>
  );
}
