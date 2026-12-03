import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Play, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Cpu, 
  ExternalLink,
  Layers,
  Sparkles,
  Info,
  CheckCircle2,
  Clock,
  AlertCircle,
  LayoutGrid,
  Columns,
  UserCheck,
  ShieldCheck,
  Code2
} from 'lucide-react';
import { products } from '../data';
import { Product } from '../types';
import InteractiveDemoModal from './InteractiveDemoModal';

function getStatusBadgeStyle(status: Product['statusBadge']) {
  switch (status) {
    case 'Live in Production':
      return {
        bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        dot: 'bg-emerald-400'
      };
    case 'Running':
      return {
        bg: 'bg-teal-500/10 text-teal-300 border-teal-500/20',
        dot: 'bg-teal-300'
      };
    case 'Pilot':
      return {
        bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        dot: 'bg-amber-400'
      };
    case 'Prototype':
      return {
        bg: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
        dot: 'bg-purple-300'
      };
    case 'In Development':
    default:
      return {
        bg: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
        dot: 'bg-blue-300'
      };
  }
}

function getMetricStatusBadge(status?: string) {
  switch (status) {
    case 'measured':
      return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25';
    case 'verified scale':
      return 'bg-blue-500/15 text-blue-300 border-blue-500/25';
    case 'test benchmark':
      return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/25';
    case 'target':
      return 'bg-amber-500/15 text-amber-400 border-amber-500/25';
    case 'not measured':
    default:
      return 'bg-neutral-800 text-neutral-400 border-white/10';
  }
}

export default function FeaturedProducts() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProductForCaseStudy, setSelectedProductForCaseStudy] = useState<Product | null>(null);
  const [selectedProductForDemo, setSelectedProductForDemo] = useState<Product | null>(null);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = products.length;
  const activeProduct = products[activeIndex] || products[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProductForCaseStudy || selectedProductForDemo) return;
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProductForCaseStudy, selectedProductForDemo]);

  // Touch swipe handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const activeStatus = getStatusBadgeStyle(activeProduct.statusBadge);

  return (
    <section 
      id="products" 
      className="py-24 bg-black relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-blue/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest flex items-center gap-2">
              <span>Shipped Systems</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
              <span className="text-neutral-500">·</span>
              <span className="text-neutral-400">06 Flagship Case Studies</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              CORE SHIPPED PLATFORMS.
            </h2>
            <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed">
              Real-world systems engineered across FMCG commercial operations, edge computer vision, automated workflow governance, and RAG knowledge retrieval. Designed with strict evidence standards and working interactive simulators.
            </p>
          </div>

          {/* View Mode Toggle & Carousel Controls */}
          <div className="flex items-center gap-4">
            <div className="flex items-center p-1 bg-neutral-900 border border-white/10 rounded-full">
              <button
                onClick={() => setViewMode('carousel')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  viewMode === 'carousel'
                    ? 'bg-brand-blue text-white shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Carousel View"
              >
                <Columns size={13} />
                <span className="hidden sm:inline">Carousel</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-brand-blue text-white shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Grid View"
              >
                <LayoutGrid size={13} />
                <span className="hidden sm:inline">All 6 Tiles</span>
              </button>
            </div>

            {viewMode === 'carousel' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  aria-label="Previous platform"
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next platform"
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ================= VIEW 1: INTERACTIVE CENTERED CAROUSEL ================= */}
        {viewMode === 'carousel' && (
          <div className="space-y-8">
            
            {/* Carousel Stage Container */}
            <div 
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="relative w-full overflow-hidden"
            >
              <div className="min-h-[440px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.id}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="w-full max-w-5xl"
                  >
                    <div className="relative rounded-2xl bg-gradient-to-b from-neutral-900/90 to-neutral-950/90 border border-white/10 p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden group">
                      
                      {/* Top Accent Gradient Border */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-blue to-transparent opacity-80" />

                      {/* Header Row: Category Badge + Status Badge + Index */}
                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-4">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[10px] text-brand-blue uppercase tracking-widest font-semibold px-2.5 py-1 rounded bg-brand-blue/10 border border-brand-blue/25">
                            {activeProduct.category}
                          </span>
                          <span className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border flex items-center gap-1.5 ${activeStatus.bg}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${activeStatus.dot} animate-pulse`} />
                            <span>{activeProduct.statusBadge}</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-3 font-mono text-[10px] text-neutral-400">
                          <span>PLATFORM 0{activeIndex + 1} / 0{total}</span>
                        </div>
                      </div>

                      {/* Main Tile Body: 2 columns on medium+ */}
                      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 py-6 items-center">
                        
                        {/* Left Info Column */}
                        <div className="lg:col-span-7 space-y-5">
                          <div className="space-y-2">
                            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                              {activeProduct.name}
                            </h3>
                            <p className="font-mono text-xs sm:text-sm text-neutral-400 leading-snug">
                              {activeProduct.tagline}
                            </p>
                          </div>

                          <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed line-clamp-3">
                            {activeProduct.overview}
                          </p>

                          {/* Primary Users and Role Tags */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono pt-1">
                            <div className="p-2.5 rounded bg-black/40 border border-white/5 flex items-start gap-2">
                              <UserCheck size={14} className="text-brand-blue shrink-0 mt-0.5" />
                              <div className="text-[11px] text-neutral-300 leading-snug">
                                <span className="text-neutral-500 uppercase text-[9px] block">Primary Users</span>
                                {activeProduct.primaryUsers}
                              </div>
                            </div>
                            <div className="p-2.5 rounded bg-black/40 border border-white/5 flex items-start gap-2">
                              <ShieldCheck size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                              <div className="text-[11px] text-neutral-300 leading-snug">
                                <span className="text-neutral-500 uppercase text-[9px] block">Role & Contribution</span>
                                {activeProduct.personalRole.split('—')[0]}
                              </div>
                            </div>
                          </div>

                          {/* Live Links If Present */}
                          {(activeProduct.appUrl || activeProduct.channelUrls) && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <span className="font-mono text-[9px] text-neutral-500 uppercase">Live Environments:</span>
                              {activeProduct.channelUrls ? (
                                activeProduct.channelUrls.map((c, cIdx) => (
                                  <a
                                    key={cIdx}
                                    href={c.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-mono text-[10px] text-brand-blue hover:text-white bg-brand-blue/10 hover:bg-brand-blue/20 border border-brand-blue/30 px-2 py-0.5 rounded transition-colors"
                                  >
                                    <span>{c.label}</span>
                                    <ExternalLink size={10} />
                                  </a>
                                ))
                              ) : (
                                <a
                                  href={activeProduct.appUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-mono text-[10px] text-brand-blue hover:text-white bg-brand-blue/10 hover:bg-brand-blue/20 border border-brand-blue/30 px-2 py-0.5 rounded transition-colors"
                                >
                                  <span>{activeProduct.appUrl?.replace('https://', '')}</span>
                                  <ExternalLink size={10} />
                                </a>
                              )}
                            </div>
                          )}

                          {/* Technologies */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {activeProduct.technologies.slice(0, 6).map((tech, tIdx) => (
                              <span 
                                key={tIdx} 
                                className="font-mono text-[9px] text-neutral-400 bg-neutral-900 border border-white/5 px-2 py-0.5 rounded"
                              >
                                {tech}
                              </span>
                            ))}
                            {activeProduct.technologies.length > 6 && (
                              <span className="font-mono text-[9px] text-neutral-500 px-1 py-0.5">
                                +{activeProduct.technologies.length - 6} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Right Column: Core Metric & Action Focus */}
                        <div className="lg:col-span-5 space-y-4 bg-black/60 p-5 rounded-xl border border-white/10">
                          
                          {/* Primary Core Metric Block */}
                          <div>
                            <div className="flex items-center justify-between font-mono text-[9px] text-neutral-500 uppercase tracking-wider mb-1">
                              <span>Primary Metric</span>
                              <span className={`px-1.5 py-0.5 rounded border text-[8px] uppercase ${getMetricStatusBadge(activeProduct.metrics[0]?.status)}`}>
                                {activeProduct.metrics[0]?.status || 'verified'}
                              </span>
                            </div>
                            <div className="font-mono text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-brand-blue">
                              {activeProduct.metrics[0]?.value}
                            </div>
                            <div className="font-sans text-xs text-neutral-300 font-medium mt-0.5">
                              {activeProduct.metrics[0]?.label}
                            </div>
                            {activeProduct.metrics[0]?.baseline && (
                              <div className="font-mono text-[9px] text-neutral-500 mt-1">
                                Baseline: {activeProduct.metrics[0].baseline}
                              </div>
                            )}
                          </div>

                          {/* Secondary Metrics */}
                          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                            {activeProduct.metrics.slice(1, 3).map((metric, mIdx) => (
                              <div key={mIdx} className="space-y-0.5">
                                <div className="flex items-center justify-between">
                                  <span className="font-mono text-base font-bold text-white">
                                    {metric.value}
                                  </span>
                                </div>
                                <div className="font-sans text-[9px] text-neutral-400 uppercase tracking-wider leading-tight">
                                  {metric.label}
                                </div>
                                <span className={`inline-block font-mono text-[7px] uppercase px-1 py-0.2 rounded border ${getMetricStatusBadge(metric.status)}`}>
                                  {metric.status}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Prominent Action Buttons */}
                          <div className="pt-2 space-y-2">
                            <button
                              onClick={() => setSelectedProductForCaseStudy(activeProduct)}
                              className="w-full py-3 px-5 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-semibold tracking-wider uppercase rounded-xl transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-blue/20"
                            >
                              <span>Read Case Study</span>
                              <ArrowUpRight size={14} />
                            </button>

                            <button
                              onClick={() => setSelectedProductForDemo(activeProduct)}
                              className="w-full py-2.5 px-4 border border-white/10 hover:border-white/25 bg-neutral-900/60 hover:bg-neutral-900 text-neutral-300 hover:text-white text-xs font-mono uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <Play size={11} fill="currentColor" className="text-brand-blue" />
                              <span>Launch Interactive Simulator</span>
                            </button>
                          </div>

                        </div>

                      </div>

                      {/* Bottom Footer Bar */}
                      <div className="relative z-10 flex flex-wrap items-center justify-between text-[9px] font-mono text-neutral-500 pt-4 border-t border-white/5">
                        <span className="flex items-center gap-1.5">
                          <Cpu size={11} className="text-brand-blue" />
                          <span>SYNTHETIC INTERACTIVE SANDBOX READY · REPESENTATIVE ENTERPRISE TELEMETRY</span>
                        </span>
                        <span>PRESS ← / → KEYS TO SWITCH</span>
                      </div>

                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

            {/* Direct 6-Tile Selector Ribbon */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400">
                <span className="uppercase tracking-widest">Select Flagship Platform (01 - 06)</span>
                <span className="text-neutral-500">Click any card to center & inspect</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {products.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const itemStatus = getStatusBadgeStyle(item.statusBadge);
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveIndex(idx)}
                      className={`text-left p-3.5 rounded-xl border transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between min-h-[120px] ${
                        isActive
                          ? 'bg-neutral-900 border-brand-blue ring-1 ring-brand-blue/50 shadow-lg shadow-brand-blue/10 scale-[1.02]'
                          : 'bg-neutral-950/80 border-white/5 hover:border-white/20 hover:bg-neutral-900/50'
                      }`}
                    >
                      {/* Active indicator bar */}
                      {isActive && (
                        <div className="absolute top-0 left-0 right-0 h-1 bg-brand-blue" />
                      )}

                      <div>
                        <div className="flex items-center justify-between text-[9px] font-mono mb-1">
                          <span className={isActive ? 'text-brand-blue font-bold' : 'text-neutral-500'}>
                            0{idx + 1}
                          </span>
                          <span className={`w-1.5 h-1.5 rounded-full ${itemStatus.dot}`} title={item.statusBadge} />
                        </div>

                        <div className={`font-display text-xs font-bold line-clamp-2 leading-tight ${
                          isActive ? 'text-white' : 'text-neutral-300'
                        }`}>
                          {item.name}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-white/5 flex items-baseline justify-between font-mono text-[9px]">
                        <span className="text-neutral-500 truncate mr-1">
                          {item.metrics[0]?.label.split(' ')[0]}
                        </span>
                        <span className={`font-bold shrink-0 ${
                          isActive ? 'text-brand-blue' : 'text-neutral-300'
                        }`}>
                          {item.metrics[0]?.value.split(' ')[0]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ================= VIEW 2: ALL 6 TILES GRID ================= */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, idx) => {
              const pStatus = getStatusBadgeStyle(product.statusBadge);
              return (
                <div
                  key={product.id}
                  className="bg-neutral-950/90 border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-blue/50 transition-all duration-300 group hover:shadow-xl hover:shadow-brand-blue/5 relative overflow-hidden"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between text-[9px] font-mono border-b border-white/5 pb-3">
                      <span className="text-brand-blue uppercase tracking-widest font-semibold px-2 py-0.5 rounded bg-brand-blue/10 border border-brand-blue/20">
                        {product.category}
                      </span>
                      <span className={`px-2 py-0.5 rounded border text-[8px] uppercase flex items-center gap-1 ${pStatus.bg}`}>
                        <span className={`w-1 h-1 rounded-full ${pStatus.dot}`} />
                        <span>{product.statusBadge}</span>
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-brand-blue transition-colors">
                        {product.name}
                      </h3>
                      <p className="font-mono text-xs text-neutral-400 line-clamp-2">
                        {product.tagline}
                      </p>
                    </div>

                    {/* Core Metric Highlight */}
                    <div className="p-3 bg-black/60 rounded-xl border border-white/5 flex items-center justify-between font-mono">
                      <div>
                        <div className="text-[8px] text-neutral-500 uppercase">{product.metrics[0]?.label}</div>
                        <div className="text-lg font-bold text-white text-brand-blue mt-0.5">
                          {product.metrics[0]?.value}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[8px] text-neutral-500 uppercase">{product.metrics[1]?.label}</div>
                        <div className="text-xs font-bold text-neutral-300 mt-0.5">
                          {product.metrics[1]?.value}
                        </div>
                      </div>
                    </div>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1">
                      {product.technologies.slice(0, 4).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono text-[8px] text-neutral-400 bg-neutral-900 border border-white/5 px-1.5 py-0.5 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {product.technologies.length > 4 && (
                        <span className="font-mono text-[8px] text-neutral-500 px-1 py-0.5">
                          +{product.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-6 mt-6 border-t border-white/5 flex gap-2">
                    <button
                      onClick={() => setSelectedProductForCaseStudy(product)}
                      className="flex-1 py-2.5 px-3 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight size={13} />
                    </button>
                    <button
                      onClick={() => setSelectedProductForDemo(product)}
                      aria-label={`Launch demo for ${product.name}`}
                      className="p-2.5 border border-white/10 hover:border-white/20 text-neutral-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <Play size={13} fill="currentColor" className="text-brand-blue" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* ================= CASE STUDY DRAWER OVERLAY ================= */}
      <AnimatePresence>
        {selectedProductForCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProductForCaseStudy(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            {/* Drawer Container */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="relative w-full max-w-2xl h-full bg-neutral-950 border-l border-white/10 p-6 sm:p-10 overflow-y-auto flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-8">
                {/* Close Button and Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[9px] text-brand-blue uppercase tracking-widest font-semibold px-2 py-0.5 rounded bg-brand-blue/10 border border-brand-blue/20">
                      {selectedProductForCaseStudy.category}
                    </span>
                    <span className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border flex items-center gap-1.5 ${getStatusBadgeStyle(selectedProductForCaseStudy.statusBadge).bg}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${getStatusBadgeStyle(selectedProductForCaseStudy.statusBadge).dot} animate-pulse`} />
                      <span>{selectedProductForCaseStudy.statusBadge}</span>
                    </span>
                  </div>
                  <button 
                    onClick={() => setSelectedProductForCaseStudy(null)}
                    aria-label="Close case study drawer"
                    className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                </div>

                {/* Header */}
                <div className="space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    {selectedProductForCaseStudy.name}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-neutral-400">
                    {selectedProductForCaseStudy.tagline}
                  </p>
                  <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed">
                    {selectedProductForCaseStudy.overview}
                  </p>
                </div>

                {/* Live URLs Section */}
                {(selectedProductForCaseStudy.appUrl || selectedProductForCaseStudy.channelUrls) && (
                  <div className="p-3.5 bg-neutral-900/70 border border-brand-blue/20 rounded-xl space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-brand-blue font-semibold flex items-center gap-1.5">
                      <ExternalLink size={12} />
                      <span>Live Deployed Environments</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProductForCaseStudy.channelUrls ? (
                        selectedProductForCaseStudy.channelUrls.map((channel, cIdx) => (
                          <a
                            key={cIdx}
                            href={channel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-white bg-black/60 hover:bg-brand-blue/20 border border-white/10 hover:border-brand-blue/40 px-3 py-1.5 rounded-lg transition-all"
                          >
                            <span>{channel.label}</span>
                            <ArrowUpRight size={12} className="text-brand-blue" />
                          </a>
                        ))
                      ) : (
                        <a
                          href={selectedProductForCaseStudy.appUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-white bg-black/60 hover:bg-brand-blue/20 border border-white/10 hover:border-brand-blue/40 px-3 py-1.5 rounded-lg transition-all"
                        >
                          <span>{selectedProductForCaseStudy.appUrl}</span>
                          <ArrowUpRight size={12} className="text-brand-blue" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Primary Users & Role Snapshot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-white/5 space-y-1">
                    <div className="text-[10px] text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
                      <UserCheck size={12} className="text-brand-blue" />
                      <span>Primary Users</span>
                    </div>
                    <div className="text-neutral-200 text-xs">
                      {selectedProductForCaseStudy.primaryUsers}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-white/5 space-y-1">
                    <div className="text-[10px] text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck size={12} className="text-emerald-400" />
                      <span>Role & Contribution</span>
                    </div>
                    <div className="text-neutral-200 text-xs">
                      {selectedProductForCaseStudy.personalRole}
                    </div>
                  </div>
                </div>

                {/* Impact Snapshot with Evidence Governance */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 size={12} className="text-brand-blue" />
                      <span>Impact Snapshot & Evidence Registry</span>
                    </span>
                    <span className="text-neutral-500 text-[9px]">Verified Metrics</span>
                  </div>

                  <div className="space-y-2.5">
                    {selectedProductForCaseStudy.metrics.map((m, idx) => (
                      <div key={idx} className="p-3 bg-neutral-900/60 border border-white/5 rounded-xl font-mono text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-brand-blue text-sm">
                            {m.value}
                          </span>
                          <span className={`text-[8px] uppercase px-1.5 py-0.5 rounded border ${getMetricStatusBadge(m.status)}`}>
                            {m.status}
                          </span>
                        </div>
                        <div className="text-neutral-300 font-sans text-xs font-medium">
                          {m.label}
                        </div>
                        {m.baseline && (
                          <div className="text-[10px] text-neutral-400 flex items-center gap-1">
                            <span className="text-neutral-500">Baseline:</span>
                            <span>{m.baseline}</span>
                          </div>
                        )}
                        {(m.period || m.source) && (
                          <div className="text-[9px] text-neutral-500 flex items-center gap-2 pt-0.5">
                            {m.period && <span>Period: {m.period}</span>}
                            {m.source && <span>• Source: {m.source}</span>}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Case Study Deep Dive Breakdown */}
                <div className="space-y-6 pt-6 border-t border-white/5">
                  
                  {/* The Problem */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                      <span>The Problem & Legacy Workflow Friction</span>
                    </h4>
                    <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed">
                      {selectedProductForCaseStudy.caseStudy.problem}
                    </p>
                  </div>

                  {/* What I Built */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                      <span>What I Built & Personal Execution</span>
                    </h4>
                    <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed">
                      {selectedProductForCaseStudy.caseStudy.built}
                    </p>
                  </div>

                  {/* Technical Architecture */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>Technical Architecture & Implementation</span>
                    </h4>
                    <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed">
                      {selectedProductForCaseStudy.caseStudy.architecture}
                    </p>
                  </div>

                  {/* Business Outcomes */}
                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>Business Outcomes & Operational Scale</span>
                    </h4>
                    <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed">
                      {selectedProductForCaseStudy.caseStudy.impact}
                    </p>
                  </div>

                  {/* Known Limitations & Constraints */}
                  {selectedProductForCaseStudy.caseStudy.limitations && (
                    <div className="space-y-2 p-3.5 bg-neutral-900/50 border border-amber-500/20 rounded-xl">
                      <h4 className="font-mono text-[10px] uppercase tracking-wider text-amber-400 font-semibold flex items-center gap-1.5">
                        <AlertCircle size={12} />
                        <span>Current Limitations & Operational Constraints</span>
                      </h4>
                      <p className="text-neutral-300 font-sans text-xs font-light leading-relaxed">
                        {selectedProductForCaseStudy.caseStudy.limitations}
                      </p>
                    </div>
                  )}

                  {/* Next Improvement */}
                  {selectedProductForCaseStudy.nextImprovement && (
                    <div className="space-y-2 p-3.5 bg-neutral-900/50 border border-brand-blue/20 rounded-xl">
                      <h4 className="font-mono text-[10px] uppercase tracking-wider text-brand-blue font-semibold flex items-center gap-1.5">
                        <Sparkles size={12} />
                        <span>What I Learned & Next Iteration</span>
                      </h4>
                      <p className="text-neutral-300 font-sans text-xs font-light leading-relaxed">
                        {selectedProductForCaseStudy.nextImprovement}
                      </p>
                    </div>
                  )}

                </div>

                {/* Categorized Tech Stack */}
                <div className="space-y-3 pt-6 border-t border-white/5">
                  <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-semibold flex items-center gap-1.5">
                    <Code2 size={12} className="text-brand-blue" />
                    <span>Technology Stack Actually Implemented</span>
                  </h4>

                  {selectedProductForCaseStudy.stackGrouped ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[10px]">
                      {selectedProductForCaseStudy.stackGrouped.frontend && (
                        <div className="p-2.5 bg-neutral-900/70 border border-white/5 rounded-lg space-y-1">
                          <span className="text-neutral-500 text-[9px] uppercase block">Frontend</span>
                          <div className="flex flex-wrap gap-1 text-white">
                            {selectedProductForCaseStudy.stackGrouped.frontend.map((t, i) => (
                              <span key={i} className="bg-black/40 px-1.5 py-0.5 rounded border border-white/5">{t}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {selectedProductForCaseStudy.stackGrouped.backend && (
                        <div className="p-2.5 bg-neutral-900/70 border border-white/5 rounded-lg space-y-1">
                          <span className="text-neutral-500 text-[9px] uppercase block">Backend & Database</span>
                          <div className="flex flex-wrap gap-1 text-white">
                            {selectedProductForCaseStudy.stackGrouped.backend.map((t, i) => (
                              <span key={i} className="bg-black/40 px-1.5 py-0.5 rounded border border-white/5">{t}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {selectedProductForCaseStudy.stackGrouped.aiMl && (
                        <div className="p-2.5 bg-neutral-900/70 border border-white/5 rounded-lg space-y-1">
                          <span className="text-neutral-500 text-[9px] uppercase block">AI & ML</span>
                          <div className="flex flex-wrap gap-1 text-brand-blue">
                            {selectedProductForCaseStudy.stackGrouped.aiMl.map((t, i) => (
                              <span key={i} className="bg-black/40 px-1.5 py-0.5 rounded border border-brand-blue/20">{t}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {selectedProductForCaseStudy.stackGrouped.automation && (
                        <div className="p-2.5 bg-neutral-900/70 border border-white/5 rounded-lg space-y-1">
                          <span className="text-neutral-500 text-[9px] uppercase block">Automation & Integrations</span>
                          <div className="flex flex-wrap gap-1 text-white">
                            {selectedProductForCaseStudy.stackGrouped.automation.map((t, i) => (
                              <span key={i} className="bg-black/40 px-1.5 py-0.5 rounded border border-white/5">{t}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {selectedProductForCaseStudy.technologies.map((tech, idx) => (
                        <span 
                          key={idx}
                          className="font-mono text-[10px] text-white bg-neutral-900 border border-white/10 px-2.5 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Action row at bottom of drawer */}
              <div className="pt-8 mt-8 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    const product = selectedProductForCaseStudy;
                    setSelectedProductForCaseStudy(null);
                    setTimeout(() => setSelectedProductForDemo(product), 200);
                  }}
                  className="flex-1 py-3 bg-brand-blue text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-brand-blue-hover transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-blue/20"
                >
                  <Play size={12} fill="currentColor" />
                  <span>Launch Interactive Simulator</span>
                </button>

                {(selectedProductForCaseStudy.appUrl || selectedProductForCaseStudy.channelUrls) && (
                  <a
                    href={selectedProductForCaseStudy.appUrl || selectedProductForCaseStudy.channelUrls?.[0]?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-white/10 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Open Live App</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= INTERACTIVE DEMO SANDBOX MODAL ================= */}
      <AnimatePresence>
        {selectedProductForDemo && (
          <InteractiveDemoModal 
            product={selectedProductForDemo} 
            onClose={() => setSelectedProductForDemo(null)} 
          />
        )}
      </AnimatePresence>

    </section>
  );
}
