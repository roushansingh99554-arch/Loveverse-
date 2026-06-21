'use client';
// components/sections/PhotoGallery.js

import { useState } from 'react';
import Image from 'next/image';
import Reveal from '../ui/Reveal';
import { Eyebrow } from './AboutYou';

const ROTATIONS = ['-3deg', '2deg', '3deg', '-2deg', '2.5deg', '-1.5deg'];

export default function PhotoGallery({ page }) {
  const [lightbox, setLightbox] = useState(null);
  const photos = Array.isArray(page.photos) ? page.photos : [];

  if (photos.length === 0) return null;

  return (
    <section id="gallery" className="relative z-[2] min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <Eyebrow n="09" />
      <Reveal>
        <h2 className="font-display font-semibold mb-2.5" style={{ fontSize: 'clamp(28px,7vw,46px)' }}>
          Photo Gallery
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="max-w-sm mb-9 font-medium text-[15px]" style={{ color: 'var(--text-lo)' }}>
          Tap a memory to relive it.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="w-full max-w-md" style={{ columns: 2, columnGap: '12px' }}>
        {photos.map((photo, i) => (
          <button
            key={i}
            onClick={() => setLightbox(photo)}
            className="block w-full mb-3 bg-white p-2.5 pb-7 rounded-lg text-left"
            style={{
              breakInside: 'avoid',
              boxShadow: '0 14px 30px rgba(0,0,0,0.3)',
              transform: `rotate(${ROTATIONS[i % ROTATIONS.length]})`,
            }}
          >
            <div className="relative w-full aspect-square rounded overflow-hidden bg-gray-100">
              <Image
                src={photo.url}
                alt={photo.caption || 'memory'}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 45vw, 220px"
              />
            </div>
            {photo.caption && (
              <div className="text-center mt-2 text-[18px] text-gray-700" style={{ fontFamily: 'var(--font-script)' }}>
                {photo.caption}
              </div>
            )}
          </button>
        ))}
      </Reveal>

      {lightbox && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-6"
          onClick={() => setLightbox(null)}
        >
          <div className="relative w-full max-w-md aspect-square">
            <Image src={lightbox.url} alt={lightbox.caption || 'memory'} fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </section>
  );
}
