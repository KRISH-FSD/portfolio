import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router';
import { useLenis } from '@/hooks/useLenis';
import { useHeadingReveal } from '@/hooks/useHeadingReveal';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import LazySection from '@/components/LazySection';
import HeroSection from '@/sections/HeroSection';
import CustomCursor from '@/components/CustomCursor';
import ProjectPage from '@/pages/ProjectPage';

const AboutSection       = lazy(() => import('@/sections/AboutSection'));
const ExperienceSection  = lazy(() => import('@/sections/ExperienceSection'));
const SkillsSection      = lazy(() => import('@/sections/SkillsSection'));
const PortfolioSection   = lazy(() => import('@/sections/PortfolioSection'));
const OtherWorksSection  = lazy(() => import('@/sections/OtherWorksSection'));
const ProcessSection     = lazy(() => import('@/sections/ProcessSection'));
const CollaborationSection = lazy(() => import('@/sections/CollaborationSection'));

/* ────────────────────────────────────────────────────────────
   HOME PAGE — all sections assembled
──────────────────────────────────────────────────────────── */
const HomePage: React.FC = () => {
  const lenisRef = useLenis();
  useHeadingReveal();

  return (
    <div className="relative">
      <CustomCursor />
      <Navigation lenisRef={lenisRef} />
      <main>
        <HeroSection />
        <LazySection minHeight="640px"><AboutSection /></LazySection>
        <LazySection minHeight="800px"><ExperienceSection /></LazySection>
        <LazySection minHeight="620px"><SkillsSection /></LazySection>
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
