'use client';
// components/LoveVersePage.js
// Assembles the full 12-section experience for a single created page.
// Receives the raw `page` row from Supabase and derives the theme from
// page.relationship_type (or page.theme_override if manually set).

import { useState } from 'react';
import { getTheme, cssVarsFromTheme } from '../lib/themes';

import FloatingHearts from './ui/FloatingHearts';
import AmbientOrbs from './ui/AmbientOrbs';
import ReactionTrail from './ui/ReactionTrail';
import TopBar from './ui/TopBar';

import Hero from './sections/Hero';
import AboutYou from './sections/AboutYou';
import MemoryTimeline from './sections/MemoryTimeline';
import LoveMeter from './sections/LoveMeter';
import CompatibilityQuiz from './sections/CompatibilityQuiz';
import VirtualHug from './sections/VirtualHug';
import SecretLetter from './sections/SecretLetter';
import RelationshipCounter from './sections/RelationshipCounter';
import MoodSelector from './sections/MoodSelector';
import PhotoGallery from './sections/PhotoGallery';
import MusicPlayer from './sections/MusicPlayer';
import SurpriseButton from './sections/SurpriseButton';
import FinalMessage from './sections/FinalMessage';

export default function LoveVersePage({ page, shareUrl }) {
  const theme = getTheme(page.theme_override || page.relationship_type);
  const [mode, setMode] = useState('dark');
  const [soundOn, setSoundOn] = useState(true);

  const cssVars = cssVarsFromTheme(theme);

  return (
    <div data-mode={mode} style={cssVars}>
      <FloatingHearts emojis={theme.reactions} />
      <AmbientOrbs />
      <ReactionTrail emojis={theme.reactions} />
      <TopBar mode={mode} setMode={setMode} soundOn={soundOn} setSoundOn={setSoundOn} />

      <Hero page={page} theme={theme} />
      <AboutYou page={page} theme={theme} />
      <MemoryTimeline page={page} />
      <LoveMeter theme={theme} />
      <CompatibilityQuiz theme={theme} />
      <VirtualHug theme={theme} />
      <SecretLetter page={page} />
      <RelationshipCounter page={page} theme={theme} />
      <MoodSelector page={page} theme={theme} />
      <PhotoGallery page={page} />
      <MusicPlayer page={page} />
      <SurpriseButton theme={theme} />
      <FinalMessage page={page} theme={theme} shareUrl={shareUrl} />
    </div>
  );
}
