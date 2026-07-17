import React from 'react';
import { skillsCategories } from '../data';
import { Sparkles, Brain, Code, Network, Target, Award } from 'lucide-react';

export default function SkillsGrid() {
  
  const getIcon = (title: string) => {
    switch (title.toLowerCase()) {
      case 'product': return <Target size={18} className="text-brand-blue" />;
      case 'ai & ml': return <Brain size={18} className="text-white" />;
      case 'data & strategy': return <Network size={18} className="text-brand-blue" />;
      case 'growth & gtm': return <Sparkles size={18} className="text-white" />;
      case 'development': return <Code size={18} className="text-brand-blue" />;
      case 'leadership': return <Award size={18} className="text-white" />;
      default: return <Target size={18} />;
    }
  };

  return (
    <section 
      id="skills" 
      className="py-24 bg-neutral-950 border-t border-white/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-20 space-y-4 max-w-xl">
          <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest flex items-center gap-2">
            <span>Capability Matrix</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            CORE CAPABILITIES.
          </h2>
          <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed">
            A visual directory of my operational capability areas. No abstract percentage sliders—just a record of practical skills deployed at enterprise scale.
          </p>
        </div>

        {/* Bento Grid layout of Skills Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCategories.map((category, index) => {
            return (
              <div 
                key={index}
                className="glass-card rounded-2xl p-6 hover:border-white/15 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all">
                        {getIcon(category.title)}
                      </div>
                      <h3 className="font-display text-base font-bold text-white group-hover:text-brand-blue transition-colors">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-neutral-400 font-sans text-xs font-light leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Tags lists */}
                <div className="flex flex-wrap gap-1.5 pt-6 mt-6 border-t border-white/5">
                  {category.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="font-mono text-[10px] text-neutral-300 bg-neutral-900/60 hover:bg-neutral-900 border border-white/5 px-2.5 py-1 rounded transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
