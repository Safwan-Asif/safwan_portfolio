import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutTransition from './components/AboutTransition';
import FeaturedProducts from './components/FeaturedProducts';
import ProductThinking from './components/ProductThinking';
import ProductEcosystem from './components/ProductEcosystem';
import SkillsGrid from './components/SkillsGrid';
import ExperienceTimeline from './components/ExperienceTimeline';
import MetricsShowcase from './components/MetricsShowcase';
import CurrentFocus from './components/CurrentFocus';
import ContactFooter from './components/ContactFooter';
import DesignSpecOverlay from './components/DesignSpecOverlay';
import { AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const [showSpec, setShowSpec] = useState(false);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-brand-blue selection:text-white">
      {/* Vercel Web Analytics tracking engine */}
      <Analytics />

      {/* Structural Framing Guides (Systems/Architect aesthetics) */}
      <div className="fixed inset-y-0 left-6 md:left-12 w-[1px] bg-white/[0.02] pointer-events-none z-40 hidden sm:block" />
      <div className="fixed inset-y-0 right-6 md:right-12 w-[1px] bg-white/[0.02] pointer-events-none z-40 hidden sm:block" />

      {/* Header telemetry rail */}
      <Header onToggleSpec={() => setShowSpec(!showSpec)} showSpec={showSpec} />

      {/* Main Core Document Layout */}
      <main className="relative z-10">
        <Hero />
        <AboutTransition />
        <FeaturedProducts />
        <ProductThinking />
        <ProductEcosystem />
        <SkillsGrid />
        <ExperienceTimeline />
        <MetricsShowcase />
        <CurrentFocus />
        <ContactFooter />
      </main>

      {/* Blueprint Design System inspector */}
      <AnimatePresence>
        {showSpec && (
          <DesignSpecOverlay onClose={() => setShowSpec(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
