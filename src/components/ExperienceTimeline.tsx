import React from 'react';
import { experienceTimeline } from '../data';
import { Briefcase, Building2, Calendar, Target } from 'lucide-react';

export default function ExperienceTimeline() {
  return (
    <section 
      id="experience" 
      className="py-24 bg-black border-y border-white/5 relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-20 space-y-4 max-w-xl">
          <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest flex items-center gap-2">
            <span>Career Record</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            TRACK RECORD OF IMPACT.
          </h2>
          <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed">
            I lead cross-functional product systems that align executive stakeholders, model data requirements, and deliver production services globally.
          </p>
        </div>

        {/* Minimal Timeline */}
        <div className="relative pl-6 md:pl-12 max-w-4xl space-y-16">
          {/* Vertical core line */}
          <div className="absolute left-[9px] md:left-[17px] top-4 bottom-4 w-[1px] bg-neutral-800" />

          {experienceTimeline.map((item, idx) => {
            return (
              <div key={idx} className="relative group">
                {/* Connecting bullet */}
                <div className="absolute -left-[22px] md:-left-[43px] top-1 w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-brand-blue bg-black relative z-10 transition-transform duration-300 group-hover:scale-125" />

                {/* Grid layout */}
                <div className="space-y-4">
                  {/* Company & Role Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-white/5">
                    <div>
                      <div className="font-display text-lg font-bold text-white flex items-center gap-2">
                        <span>{item.role}</span>
                        <span className="font-mono text-[10px] text-brand-blue bg-brand-blue/5 border border-brand-blue/15 px-2 py-0.5 rounded">
                          {item.scale}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-neutral-400 mt-1">
                        <Building2 size={13} className="text-neutral-500" />
                        <span className="font-sans text-sm font-medium">{item.company}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-neutral-500 font-mono text-[10px]">
                      <Calendar size={12} />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Achievements bullet list */}
                  <div className="space-y-3">
                    <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Target size={11} className="text-brand-blue" />
                      <span>Documented Core Achievements</span>
                    </div>
                    <ul className="space-y-2.5 font-sans text-xs md:text-sm text-neutral-300 font-light leading-relaxed">
                      {item.achievements.map((achievement, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-3">
                          <span className="w-1 h-1 rounded-full bg-brand-blue mt-2 shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
