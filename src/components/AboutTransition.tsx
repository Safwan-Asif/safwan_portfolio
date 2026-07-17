import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronRight, TrendingUp, Compass, Database, Shuffle, Brain, Target } from 'lucide-react';
import { transitionStages } from '../data';

export default function AboutTransition() {
  const [activeStage, setActiveStage] = useState<string>('product-mgmt');

  // Map of icons for each step
  const getIcon = (id: string) => {
    switch(id) {
      case 'b2b-prospecting': return <Compass size={16} />;
      case 'fmcg-sales-ops': return <TrendingUp size={16} />;
      case 'supply-chain-marketing': return <Shuffle size={16} />;
      case 'business-analytics': return <Database size={16} />;
      case 'ai-solutions': return <Brain size={16} />;
      case 'product-mgmt': return <Target size={16} className="text-brand-blue" />;
      default: return <ChevronRight size={16} />;
    }
  };

  return (
    <section 
      id="transition-journey" 
      className="py-24 bg-neutral-950 border-y border-white/5 relative overflow-hidden"
    >
      {/* Abstract lines in the background */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-brand-blue/[0.01] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-16 space-y-4 max-w-xl">
          <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest flex items-center gap-2">
            <span>Career Evolution Map</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            COMPOUNDING CAPABILITIES.
          </h2>
          <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed">
            Unlike traditional non-technical managers, my trajectory traverses execution layers. Every shift was driven by a need to solve higher-level systemic friction.
          </p>
        </div>

        {/* Visual Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Interactive Visual Node Cascade */}
          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest mb-2 pl-4">
              Select nodes to inspect compound history
            </div>
            
            <div className="relative pl-4 space-y-2">
              {/* Connecting pipeline line */}
              <div className="absolute left-[30px] top-6 bottom-6 w-[1px] bg-gradient-to-b from-neutral-800 via-brand-blue/30 to-brand-blue/90" />

              {transitionStages.map((stage, idx) => {
                const isActive = stage.id === activeStage;
                return (
                  <motion.div
                    key={stage.id}
                    onClick={() => setActiveStage(stage.id)}
                    className={`flex items-center gap-4 p-3 rounded-xl border transition-all duration-300 cursor-pointer group ${
                      isActive 
                        ? 'bg-white/5 border-white/10 shadow-lg' 
                        : 'bg-transparent border-transparent hover:bg-white/[0.02]'
                    }`}
                  >
                    {/* Node Circle */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center relative z-10 border transition-all duration-300 ${
                      isActive 
                        ? 'bg-brand-blue border-brand-blue text-white scale-110' 
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400 group-hover:border-neutral-600'
                    }`}>
                      {getIcon(stage.id)}
                    </div>

                    {/* Node Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={`font-display text-sm font-semibold transition-colors ${
                          isActive ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'
                        }`}>
                          {stage.role}
                        </span>
                        <span className="font-mono text-[9px] text-neutral-500">
                          {stage.period}
                        </span>
                      </div>
                      <div className="font-mono text-[10px] text-neutral-500 mt-0.5 truncate">
                        {stage.skillsAcquired.slice(0, 2).join(' • ')}
                      </div>
                    </div>

                    {/* Indicator chevron */}
                    <ChevronRight 
                      size={14} 
                      className={`text-neutral-600 transition-transform ${
                        isActive ? 'transform translate-x-1 text-brand-blue' : 'group-hover:translate-x-0.5'
                      }`} 
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Stage Inspector Details */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              {transitionStages.map((stage) => {
                if (stage.id !== activeStage) return null;
                return (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.4 }}
                    className="glass-card rounded-2xl p-8 space-y-6 glow-blue"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/5">
                      <div>
                        <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest font-semibold">
                          Stage Focus
                        </div>
                        <h3 className="font-display text-2xl font-bold text-white mt-1">
                          {stage.role}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-neutral-400 border border-white/10 px-3 py-1 rounded-full bg-white/5">
                        {stage.period}
                      </span>
                    </div>

                    {/* Descriptive Narrative */}
                    <div className="space-y-3">
                      <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        Operational Rationale
                      </h4>
                      <p className="text-neutral-300 font-sans text-sm font-light leading-relaxed">
                        {stage.description}
                      </p>
                    </div>

                    {/* Acquired Skills Blocks */}
                    <div className="space-y-3">
                      <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        Compounded Competencies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {stage.skillsAcquired.map((skill, index) => (
                          <span 
                            key={index}
                            className="font-mono text-[10px] text-white bg-neutral-900 border border-white/5 px-2.5 py-1 rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Inter-system Synergy Alert */}
                    <div className="bg-brand-blue/5 border border-brand-blue/10 p-4 rounded-xl flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-brand-blue/10 flex items-center justify-center font-mono text-[10px] text-brand-blue shrink-0 font-bold">
                        i
                      </div>
                      <div className="space-y-1">
                        <div className="font-display text-xs font-semibold text-white">How this shapes my PM Framework</div>
                        <p className="text-neutral-400 font-sans text-[11px] font-light leading-normal">
                          {stage.id === 'b2b-prospecting' && 'Builds a solid foundation in customer discovery. Helps me run customer research from the user’s actual daily workflow, not an assumed one.'}
                          {stage.id === 'fmcg-sales-ops' && 'Gives me frontline operational context. I know what "bad data" costs a field sales team because I’ve run reviews for a 60+ member team.'}
                          {stage.id === 'supply-chain-marketing' && 'Imparts cross-functional coordination skills. From supplier contracts to design, I know how to align diverse stakeholders under high-stakes launch windows.'}
                          {stage.id === 'business-analytics' && 'Allows me to model complex sales metrics, clean data pipelines, and design intuitive business intelligence views that drive immediate managerial action.'}
                          {stage.id === 'ai-solutions' && 'Gives me the practical engineering literacy to build computer-vision models, orchestrate prompt behaviors, and deploy voice-agent networks.'}
                          {stage.id === 'product-mgmt' && 'Fuses commercial strategy, operational empathy, and technical execution. I design products that solve deep, specific operational pain — not just build feature lists.'}
                        </p>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
