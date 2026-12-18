import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import { useLenis } from '@/hooks/useLenis';
import { useHeadingReveal } from '@/hooks/useHeadingReveal';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import LazySection from '@/components/LazySection';
import HeroSection from '@/sections/HeroSection';
import CustomCursor from '@/components/CustomCursor';
import ProjectPage from '@/pages/ProjectPage';

const loadAbout = () => import('@/sections/AboutSection');
const loadSkills = () => import('@/sections/SkillsSection');
const loadPortfolio = () => import('@/sections/PortfolioSection');
const loadOtherWorks = () => import('@/sections/OtherWorksSection');
const loadProcess = () => import('@/sections/ProcessSection');
const loadCollaboration = () => import('@/sections/CollaborationSection');
const loadCertifications = () => import('@/sections/CertificationsSection');
const loadAchievements = () => import('@/sections/AchievementsSection');

const AboutSection       = lazy(loadAbout);
const SkillsSection      = lazy(loadSkills);
const PortfolioSection   = lazy(loadPortfolio);
const OtherWorksSection  = lazy(loadOtherWorks);
const ProcessSection     = lazy(loadProcess);
const CollaborationSection = lazy(loadCollaboration);
const CertificationsSection = lazy(loadCertifications);
const AchievementsSection = lazy(loadAchievements);

const BACKGROUND_PREFETCHERS = [
  loadAbout,
  loadSkills,
  loadAchievements,
  loadCertifications,
  loadPortfolio,
  loadOtherWorks,
  loadProcess,
  loadCollaboration,
];

/* ────────────────────────────────────────────────────────────
   HOME PAGE — all sections assembled
──────────────────────────────────────────────────────────── */
const HomePage: React.FC = () => {
  const lenisRef = useLenis();
  useHeadingReveal();

  // Silently warm below-the-fold chunks during idle time after initial intro
  useEffect(() => {
    let cancelled = false;
    let index = 0;
    let idleId: number | undefined;
    let timerId: number | undefined;

    const scheduleNext = () => {
      if (cancelled || index >= BACKGROUND_PREFETCHERS.length) return;
      const run = () => {
        if (cancelled || index >= BACKGROUND_PREFETCHERS.length) return;
        BACKGROUND_PREFETCHERS[index++]().catch(() => {});
        scheduleNext();
      };
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(run, { timeout: 2500 });
      } else {
        timerId = window.setTimeout(run, 300);
      }
    };

    // Wait until intro animation finishes (~2.4s) so the intro gets 100% GPU/CPU priority
    const startTimer = window.setTimeout(scheduleNext, 2400);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  return (
    <div className="relative">
      <CustomCursor />
      <Navigation lenisRef={lenisRef} />
      <main>
        <HeroSection />
        <LazySection minHeight="640px"><AboutSection /></LazySection>
        <LazySection minHeight="620px"><SkillsSection /></LazySection>
        <LazySection minHeight="600px"><AchievementsSection /></LazySection>
        <LazySection minHeight="600px"><CertificationsSection /></LazySection>
        <LazySection minHeight="720px"><PortfolioSection /></LazySection>
        <LazySection minHeight="520px"><OtherWorksSection /></LazySection>
        <LazySection minHeight="620px"><ProcessSection /></LazySection>
        <LazySection minHeight="520px"><CollaborationSection /></LazySection>
      </main>
      <Footer />
    </div>
  );
};

/* ────────────────────────────────────────────────────────────
   ROOT — router shell
──────────────────────────────────────────────────────────── */
const App: React.FC = () => {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060606]" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:id" element={<ProjectPage />} />
      </Routes>
    </Suspense>
  );
};

export default App;
