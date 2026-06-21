'use client';
// components/ui/FloatingHearts.js
// Ambient particle layer used on every page. Theme-aware: pulls its emoji
// pool from the active relationship theme so it never looks generic.

import { useEffect, useRef } from 'react';

export default function FloatingHearts({ emojis = ['❤️', '💖', '✨', '💫'] }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function spawn() {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 20,
        vy: -(0.5 + Math.random() * 1.1),
        vx: (Math.random() - 0.5) * 0.5,
        size: 14 + Math.random() * 16,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        life: 1,
      });
    }

    const spawnInterval = setInterval(spawn, 750);

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        p.life -= 0.0032;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.font = `${p.size}px sans-serif`;
        ctx.fillText(p.emoji, p.x, p.y);
      });
      particlesRef.current = particlesRef.current.filter((p) => p.life > 0 && p.y > -40);
      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(tick);
    }
    tick();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      clearInterval(spawnInterval);
      cancelAnimationFrame(rafRef.current);
    }

    return () => {
      window.removeEventListener('resize', resize);
      clearInterval(spawnInterval);
      cancelAnimationFrame(rafRef.current);
    };
  }, [emojis]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
}

// Imperative one-off burst helper, used by game/hug/surprise interactions.
export function burstHearts(emojis = ['❤️', '💖', '✨'], count = 24) {
  const container = document.body;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.position = 'fixed';
    el.style.left = 40 + Math.random() * 20 + 'vw';
    el.style.top = '45vh';
    el.style.fontSize = 16 + Math.random() * 20 + 'px';
    el.style.zIndex = '150';
    el.style.pointerEvents = 'none';
    container.appendChild(el);
    const ang = Math.random() * Math.PI * 2;
    const dist = 100 + Math.random() * 220;
    const dx = Math.cos(ang) * dist;
    const dy = Math.sin(ang) * dist - 100;
    el.animate(
      [
        { transform: 'translate(0,0) scale(.6)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(1.1)`, opacity: 0 },
      ],
      { duration: 1100 + Math.random() * 600, easing: 'cubic-bezier(.2,.7,.3,1)' }
    );
    setTimeout(() => el.remove(), 1800);
  }
}
