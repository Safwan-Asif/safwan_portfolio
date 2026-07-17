import React from 'react';
import { metrics } from '../data';
import { TrendingUp, Award, Layers, Zap, Flame, Users, BookOpen } from 'lucide-react';

export default function MetricsShowcase() {
  
  const getIcon = (id: string) => {
    switch(id) {
      case 'field-team': return <Users size={16} className="text-brand-blue" />;
      case 'ai-products': return <Zap size={16} className="text-white" />;
      case 'categories': return <BookOpen size={16} className="text-brand-blue" />;
      case 'revenue-flow': return <TrendingUp size={16} className="text-white" />;
      default: return <Layers size={16} />;
    }
  };

  return (
    <section 
      id="metrics" 
      className="py-24 bg-neutral-950 border-t border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-brand-blue/[0.01] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title */}
        <div className="mb-20 space-y-4 max-w-xl">
          <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest flex items-center gap-2">
            <span>Aggregated Telemetry</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            SYSTEM PERFORMANCE IN NUMBERS.
          </h2>
          <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed">
            Every product release is evaluated against direct performance metrics. Below is the total lifetime telemetry computed across all systems.
          </p>
        </div>

        {/* Large Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric) => (
            <div 
              key={metric.id}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-white/15 transition-all duration-300 relative group overflow-hidden"
            >
              <div className="space-y-4 relative z-10">
                {/* Metric Icon */}
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  {getIcon(metric.id)}
                </div>

                {/* Big Number */}
                <div className="font-display text-4xl xl:text-5xl font-extrabold text-white tracking-tight group-hover:text-brand-blue transition-colors">
                  {metric.value}
                </div>

                {/* Label */}
                <div className="font-display text-xs font-semibold text-white tracking-wide">
                  {metric.label}
                </div>
              </div>

              {/* Description */}
              <p className="text-neutral-500 font-sans text-[10px] font-light leading-relaxed pt-4 mt-4 border-t border-white/5 relative z-10">
                {metric.description}
              </p>
              
              {/* Subtle accent hover line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-blue scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
