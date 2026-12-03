import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutTransition from './components/AboutTransition';
import FeaturedProducts from './components/FeaturedProducts';
import SkillsGrid from './components/SkillsGrid';
import ExperienceTimeline from './components/ExperienceTimeline';
import MetricsShowcase from './components/MetricsShowcase';
import CurrentFocus from './components/CurrentFocus';
import ContactFooter from './components/ContactFooter';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-brand-blue selection:text-white">
      {/* Vercel Web Analytics tracking engine */}
      <Analytics />

      {/* Structural Framing Guides (Systems/Architect aesthetics) */}
      <div className="fixed inset-y-0 left-6 md:left-12 w-[1px] bg-white/[0.02] pointer-events-none z-40 hidden sm:block" />
      <div className="fixed inset-y-0 right-6 md:right-12 w-[1px] bg-white/[0.02] pointer-events-none z-40 hidden sm:block" />

      {/* Header telemetry rail */}
      <Header />

      {/* Main Core Document Layout */}
      <main className="relative z-10">
        <Hero />
        <AboutTransition />
        <FeaturedProducts />
        <SkillsGrid />
        <ExperienceTimeline />
        <MetricsShowcase />
        <CurrentFocus />
        <ContactFooter />
      </main>
    </div>
  );
}

