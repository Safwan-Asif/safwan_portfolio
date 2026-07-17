import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Play, CheckCircle, Cpu, Zap, Eye, X, Send, Sparkles, AlertCircle } from 'lucide-react';
import { products } from '../data';
import { Product } from '../types';
import InteractiveDemoModal from './InteractiveDemoModal';

export default function FeaturedProducts() {
  const [selectedProductForCaseStudy, setSelectedProductForCaseStudy] = useState<Product | null>(null);
  const [selectedProductForDemo, setSelectedProductForDemo] = useState<Product | null>(null);

  return (
    <section 
      id="products" 
      className="py-24 bg-black relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <div className="mb-24 space-y-4 max-w-xl">
          <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest flex items-center gap-2">
            <span>Shipped Portfolio</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            CORE SHIPPED PLATFORMS.
          </h2>
          <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed">
            I build complex, production-hardened solutions that live in the background of global workflows. Here is an inspection of key systems.
          </p>
        </div>

        {/* Product Screens */}
        <div className="space-y-36">
          {products.map((product, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={product.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                
                {/* Text Content (Left on even, Right on odd) */}
                <div className={`lg:col-span-5 space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  
                  {/* Category Tracker */}
                  <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <Zap size={11} />
                    <span>Active System Model</span>
                  </div>

                  {/* Title and Tagline */}
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {product.name}
                    </h3>
                    <p className="font-mono text-xs text-neutral-400">
                      {product.tagline}
                    </p>
                  </div>

                  {/* Overview paragraph */}
                  <p className="text-neutral-400 font-sans text-sm leading-relaxed font-light">
                    {product.overview}
                  </p>

                  {/* Operational Metrics Subgrid */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/5 bg-neutral-950/30 px-3 rounded-xl">
                    {product.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="space-y-1">
                        <div className="font-mono text-sm font-bold text-white tracking-tight">
                          {metric.value}
                        </div>
                        <div className="font-sans text-[9px] text-neutral-500 uppercase tracking-wider leading-tight">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Technologies tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {product.technologies.map((tech, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="font-mono text-[9px] text-neutral-400 bg-neutral-900 border border-white/5 px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Premium Action Row */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      onClick={() => setSelectedProductForDemo(product)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-brand-blue text-white hover:bg-brand-blue-hover text-xs font-semibold tracking-wider uppercase rounded-full transition-all duration-300 transform hover:scale-[1.02] cursor-pointer shadow-lg shadow-brand-blue/10"
                    >
                      <Play size={12} fill="currentColor" />
                      <span>Launch Live Demo</span>
                    </button>

                    <button
                      onClick={() => setSelectedProductForCaseStudy(product)}
                      className="flex items-center gap-1.5 px-5 py-2.5 border border-white/10 hover:border-white/20 text-white hover:bg-white/5 text-xs font-semibold tracking-wider uppercase rounded-full transition-all duration-300 cursor-pointer"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight size={13} className="text-neutral-500" />
                    </button>
                  </div>

                </div>

                {/* Hero Image / Screen mock (Right on even, Left on odd) */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative group">
                    {/* Glowing system frame */}
                    <div className="absolute -inset-1.5 bg-brand-blue/5 rounded-2xl filter blur-xl group-hover:bg-brand-blue/10 transition-all duration-500 pointer-events-none" />
                    
                    {/* Highly polished image viewport */}
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#070707] aspect-video shadow-2xl flex flex-col justify-between p-6">
                      {product.imageUrl ? (
                        <img 
                          src={product.imageUrl} 
                          alt={product.name} 
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col justify-between p-6 overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-950 to-black">
                          {/* Inner grid overlay */}
                          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0070F305_1px,transparent_1px),linear-gradient(to_bottom,#0070F305_1px,transparent_1px)] bg-[size:1rem_1rem] pointer-events-none" />
                          
                          {/* Top Bar */}
                          <div className="flex justify-between items-center relative z-10 border-b border-white/5 pb-3">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
                              <span className="font-mono text-[9px] text-neutral-500 ml-2">https://system.safwan.asif/sandbox/{product.id}</span>
                            </div>
                            <span className="font-mono text-[8px] text-brand-blue uppercase tracking-widest bg-brand-blue/5 border border-brand-blue/10 px-2 py-0.5 rounded">
                              ACTIVE EMULATION
                            </span>
                          </div>

                          {/* Center Screen */}
                          <div className="flex-1 flex items-center justify-center relative z-10 my-4">
                            {product.id === "shelf-intelligence" ? (
                              <div className="w-full max-w-sm flex flex-col gap-3 p-4 bg-neutral-900/40 border border-white/5 rounded-xl">
                                <div className="flex items-center justify-between text-[9px] font-mono text-neutral-400">
                                  <span>DETECTION GRAPH (YOLO CORE)</span>
                                  <span className="text-emerald-400">99.4% STABLE</span>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                  <div className="p-2 border border-brand-blue/20 bg-brand-blue/[0.02] rounded flex flex-col gap-0.5">
                                    <span className="text-[7px] text-neutral-500">QFM Flour</span>
                                    <span className="font-bold text-xs text-white">45.2% Share</span>
                                  </div>
                                  <div className="p-2 border border-yellow-500/20 bg-yellow-500/[0.02] rounded flex flex-col gap-0.5">
                                    <span className="text-[7px] text-neutral-500">Yara Oil</span>
                                    <span className="font-bold text-xs text-white">28.4% Share</span>
                                  </div>
                                  <div className="p-2 border border-brand-red/20 bg-brand-red/[0.02] rounded flex flex-col gap-0.5">
                                    <span className="text-[7px] text-neutral-500">Competitors</span>
                                    <span className="font-bold text-xs text-white">26.4% Share</span>
                                  </div>
                                </div>
                                <div className="h-12 border border-dashed border-white/5 rounded flex items-center justify-center">
                                  <span className="text-[8px] font-mono text-neutral-500 tracking-wider uppercase animate-pulse">Running Competitor Visibility Audit...</span>
                                </div>
                              </div>
                            ) : (
                              <div className="w-full max-w-sm flex flex-col gap-3 p-4 bg-neutral-900/40 border border-white/5 rounded-xl">
                                <div className="flex items-center justify-between text-[9px] font-mono text-neutral-400">
                                  <span>VOICE PIPELINE WORKFLOW (VAPI)</span>
                                  <span className="text-brand-blue">ON HOLD</span>
                                </div>
                                <div className="flex items-center gap-4">
                                  {/* Pulsing visual circles for voice waves */}
                                  <div className="flex gap-1 items-center">
                                    <span className="w-1 h-3 bg-brand-blue rounded-full animate-pulse" />
                                    <span className="w-1 h-5 bg-brand-blue rounded-full animate-pulse delay-75" />
                                    <span className="w-1 h-2 bg-brand-blue rounded-full animate-pulse delay-150" />
                                    <span className="w-1 h-6 bg-brand-blue rounded-full animate-pulse delay-200" />
                                    <span className="w-1 h-3 bg-brand-blue rounded-full animate-pulse delay-300" />
                                  </div>
                                  <div className="flex-1 text-left">
                                    <div className="font-mono text-[9px] text-neutral-300">&quot;Hello, I'm calling from QFM to confirm...&quot;</div>
                                    <div className="text-[8px] text-neutral-500 font-mono mt-0.5">HO_RE_CA OUTBOUND SEQUENCE</div>
                                  </div>
                                </div>
                                <div className="h-10 bg-neutral-950 rounded flex items-center justify-between px-3 text-[8px] font-mono border border-white/5">
                                  <span className="text-neutral-400">CRMSync Node:</span>
                                  <span className="text-emerald-400">HubSpot Class tier updated (A)</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Footer Info bar */}
                          <div className="flex justify-between items-center text-[8px] font-mono text-neutral-500 border-t border-white/5 pt-3">
                            <span>PLATFORM NODES ONLINE</span>
                            <span>LATENCY: 32MS</span>
                          </div>
                        </div>
                      )}
                      
                      {/* Interactive hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-20">
                        <div className="flex items-center gap-2 font-mono text-[10px] text-white">
                          <Eye size={12} className="text-brand-blue animate-pulse" />
                          <span>INTERACTIVE TELEMETRY ACTIVE • CLICK LIVE DEMO TO RUN</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Case Study Drawer overlay */}
      <AnimatePresence>
        {selectedProductForCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProductForCaseStudy(null)}
              className="absolute inset-0 bg-black"
            />
            
            {/* Drawer Container */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-xl h-full bg-neutral-950 border-l border-white/10 p-8 md:p-12 overflow-y-auto flex flex-col justify-between"
            >
              <div className="space-y-8">
                {/* Close Button and Tag */}
                <div className="flex items-center justify-between">
                  <div className="font-mono text-[9px] text-brand-blue uppercase tracking-widest font-semibold">
                    Product Specification
                  </div>
                  <button 
                    onClick={() => setSelectedProductForCaseStudy(null)}
                    className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 text-white transition-colors cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Header */}
                <div className="space-y-2">
                  <h3 className="font-display text-3xl font-extrabold text-white">
                    {selectedProductForCaseStudy.name}
                  </h3>
                  <p className="font-mono text-xs text-neutral-400">
                    System Architecture & Engineering Record
                  </p>
                </div>

                {/* Case Study Grid */}
                <div className="space-y-6 pt-6 border-t border-white/5">
                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Problem Context
                    </h4>
                    <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed">
                      {selectedProductForCaseStudy.caseStudy.problem}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      System Design & Integration
                    </h4>
                    <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed">
                      {selectedProductForCaseStudy.caseStudy.solution}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Measurable Business Outcomes
                    </h4>
                    <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed">
                      {selectedProductForCaseStudy.caseStudy.impact}
                    </p>
                  </div>
                </div>

                {/* Tech specifications */}
                <div className="space-y-3 pt-6 border-t border-white/5">
                  <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    SaaS Integration Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProductForCaseStudy.technologies.map((tech, idx) => (
                      <span 
                        key={idx}
                        className="font-mono text-[10px] text-white bg-neutral-900 border border-white/5 px-2.5 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action row */}
              <div className="pt-12 border-t border-white/5 flex gap-4">
                <button
                  onClick={() => {
                    const product = selectedProductForCaseStudy;
                    setSelectedProductForCaseStudy(null);
                    setTimeout(() => setSelectedProductForDemo(product), 200);
                  }}
                  className="w-full py-3 bg-brand-blue text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-brand-blue-hover transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play size={11} fill="currentColor" />
                  <span>Interactive Live Demo</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Demo Sandbox Modal */}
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
