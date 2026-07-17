import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Cpu, Network, TrendingUp } from 'lucide-react';
import { portraitUrl } from '../data';

export default function Hero() {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen relative flex items-center pt-24 pb-12 overflow-hidden bg-black"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-neutral-900/40 blur-[100px] pointer-events-none" />

      {/* Grid background overlay for enterprise system texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Keynote Typography & Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            
            {/* Tag / Indicator */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-2 mb-2"
            >
              <span className="font-mono text-xs font-bold uppercase tracking-[0.4em] text-brand-blue">
                Aspiring Product Manager • AI Solution Builder
              </span>
            </motion.div>

            {/* Oversized Cinematic Typography */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                className="font-display text-[48px] sm:text-[76px] xl:text-[96px] font-bold leading-[0.88] tracking-[-0.04em] text-white italic uppercase"
              >
                FROM IDEA<br />
                TO IMPACT
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                className="text-lg sm:text-xl text-white/60 max-w-xl leading-relaxed font-light font-sans"
              >
                Every product I build replaces a manual process with an automated one. Less reporting, less guessing, more selling.
              </motion.p>
            </div>

            {/* CTA and Mouse indicator */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={scrollToProducts}
                className="px-6 py-3 bg-white text-black hover:bg-neutral-200 text-xs font-semibold tracking-wider uppercase rounded-full transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
              >
                Explore Shipped Products
              </button>
              
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 border border-white/10 hover:border-white/30 text-white text-xs font-semibold tracking-wider uppercase rounded-full transition-all duration-300 bg-white/5 cursor-pointer"
              >
                Connect Direct
              </button>
            </motion.div>

            {/* Animated Dynamic KPIs */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.7 }}
              className="flex items-center gap-6 sm:gap-10 pt-10 border-t border-white/5 max-w-lg"
            >
              <div className="flex flex-col gap-1">
                <span className="text-3xl sm:text-4xl font-light tabular-nums tracking-tighter text-white">60+</span>
                <span className="text-[9px] uppercase tracking-widest text-white/40 leading-normal">Daily Field Force managed</span>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl sm:text-4xl font-light tabular-nums tracking-tighter text-white">8</span>
                <span className="text-[9px] uppercase tracking-widest text-white/40 leading-normal">AI/Automation systems built</span>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl sm:text-4xl font-light tabular-nums tracking-tighter text-white">5</span>
                <span className="text-[9px] uppercase tracking-widest text-white/40 leading-normal">FMCG staple categories</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Premium Portrait Frame or Alternative Interactive Visual Block */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[340px] aspect-[3/4] group">
              {/* Outer decorative framing lines */}
              <div className="absolute -inset-2.5 border border-white/5 pointer-events-none rounded-2xl transition-all duration-700 group-hover:border-white/10" />
              
              {/* Image / Interactive Visual Frame */}
              <div className="w-full h-full rounded-xl overflow-hidden border border-white/10 bg-[#070707] relative p-6 flex flex-col justify-between">
                {portraitUrl ? (
                  <img 
                    src={portraitUrl} 
                    alt="Safwan Asif Portrait" 
                    className="absolute inset-0 w-full h-full object-cover grayscale contrast-115 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 z-0"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[#070707] z-0 flex flex-col justify-between p-6 overflow-hidden">
                    {/* Futuristic Schematic Visualizer (Shelf to System) */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0070F30c_1px,transparent_1px),linear-gradient(to_bottom,#0070F30c_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />
                    
                    <div className="flex justify-between items-start relative z-10">
                      <div>
                        <span className="text-[8px] font-mono text-brand-blue uppercase tracking-widest block">TELEMETRY GRID</span>
                        <span className="text-[10px] font-sans text-neutral-400">Retail-to-AI Mapper</span>
                      </div>
                      <div className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-ping" />
                    </div>

                    {/* Central Schematic Diagram */}
                    <div className="relative flex-1 flex items-center justify-center my-4 z-10">
                      <div className="w-24 h-24 rounded-full border border-brand-blue/20 flex items-center justify-center relative">
                        {/* Orbiting particles */}
                        <div className="absolute inset-0 rounded-full border border-dashed border-brand-blue/10 animate-[spin_10s_linear_infinite]" />
                        <span className="text-[8px] font-mono text-white/50 uppercase tracking-widest text-center">
                          YOLO CV<br />CORE
                        </span>
                        
                        {/* Connecting target lines */}
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-[1px] h-6 bg-gradient-to-t from-brand-blue/40 to-transparent" />
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[1px] h-6 bg-gradient-to-b from-brand-blue/40 to-transparent" />
                        <div className="absolute top-1/2 -left-6 -translate-y-1/2 w-6 h-[1px] bg-gradient-to-l from-brand-blue/40 to-transparent" />
                        <div className="absolute top-1/2 -right-6 -translate-y-1/2 w-6 h-[1px] bg-gradient-to-r from-brand-blue/40 to-transparent" />
                      </div>

                      {/* Small visual items representing physical retail shelf objects being scanned */}
                      <div className="absolute top-2 left-2 p-1.5 bg-brand-blue/5 border border-brand-blue/10 rounded font-mono text-[8px] text-brand-blue uppercase">
                        Flour SKU
                      </div>
                      <div className="absolute bottom-2 left-4 p-1.5 bg-brand-blue/5 border border-brand-blue/10 rounded font-mono text-[8px] text-brand-blue uppercase">
                        Yara Oils
                      </div>
                      <div className="absolute top-8 right-2 p-1.5 bg-brand-blue/5 border border-brand-blue/10 rounded font-mono text-[8px] text-brand-blue uppercase">
                        CRM Lead
                      </div>
                      <div className="absolute bottom-8 right-4 p-1.5 bg-brand-blue/5 border border-brand-blue/10 rounded font-mono text-[8px] text-brand-blue uppercase">
                        QueryBot
                      </div>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-white/5 flex justify-between items-center text-[8px] font-mono text-neutral-500">
                      <span>STATUS: MAPPING ACTIVE</span>
                      <span>INFERENCE: 32MS</span>
                    </div>
                  </div>
                )}
                
                {/* Tech specifications label */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md border border-white/10 p-3 rounded-lg flex items-center justify-between z-10">
                  <div>
                    <div className="font-display font-medium text-xs text-white">SAFWAN ASIF</div>
                    <div className="font-mono text-[8px] text-neutral-400 tracking-wider">PM / AI BUILDER</div>
                  </div>
                  <div className="font-mono text-[8px] text-neutral-400 text-right bg-neutral-800 px-2 py-1 rounded border border-white/5">
                    LOC: DOHA, QATAR
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer hidden md:flex"
          onClick={() => document.getElementById('transition-journey')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="font-mono text-[9px] tracking-widest text-neutral-500 uppercase">Scroll to Discover</span>
          <ArrowDown size={12} className="text-neutral-500 animate-bounce" />
        </motion.div>

      </div>
    </section>
  );
}
