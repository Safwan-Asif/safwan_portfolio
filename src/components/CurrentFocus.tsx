import React from 'react';
import { currentFocus } from '../data';
import { Sparkles, Terminal, Activity, ArrowRight, Cpu, Layers, Network, Zap } from 'lucide-react';

export default function CurrentFocus() {
  return (
    <section 
      id="current-focus" 
      className="py-24 bg-black border-t border-white/5 relative overflow-hidden"
    >
      {/* Background visual detail */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-blue/[0.01] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="mb-20 space-y-4 max-w-xl">
          <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest flex items-center gap-2">
            <span>R&amp;D Pipeline</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            CURRENT PRODUCT FOCUS.
          </h2>
          <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed">
            I continuously research and prototype next-generation edge systems and automated agent clusters. Below is a live trace of current projects in my sprint pipeline.
          </p>
        </div>

        {/* Project exploration cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentFocus.map((project, idx) => {
            // Determine design metrics and colors based on card index
            let statusColor = "text-brand-blue border-brand-blue/20 bg-brand-blue/5";
            let hoverGlow = "group-hover:border-brand-blue/30 hover:shadow-[0_0_30px_rgba(0,112,243,0.1)]";
            let technicalNode = "NODE-01";
            let metricsList: { label: string; value: string }[] = [];
            let IconComp = Cpu;

            if (idx === 0) {
              statusColor = "text-brand-blue border-brand-blue/20 bg-brand-blue/5";
              hoverGlow = "group-hover:border-brand-blue/30 hover:shadow-[0_0_30px_rgba(0,112,243,0.08)]";
              technicalNode = "CV-VISION-NODE";
              metricsList = [
                { label: "Target Speed", value: "30 FPS" },
                { label: "Annotation Count", value: "1,200+ SKU Images" }
              ];
              IconComp = Cpu;
            } else if (idx === 1) {
              statusColor = "text-indigo-400 border-indigo-500/20 bg-indigo-500/5";
              hoverGlow = "group-hover:border-indigo-500/30 hover:shadow-[0_0_30px_rgba(99,102,241,0.08)]";
              technicalNode = "VOICE-AGENT-NODE";
              metricsList = [
                { label: "Model Latency Target", value: "<800ms API Response" },
                { label: "Orchestration Layer", value: "HubSpot / n8n SDKs" }
              ];
              IconComp = Network;
            } else if (idx === 2) {
              statusColor = "text-emerald-400 border-emerald-500/20 bg-emerald-500/5";
              hoverGlow = "group-hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.08)]";
              technicalNode = "TEL-INGEST-NODE";
              metricsList = [
                { label: "Ingestion Stream", value: "WhatsApp Webhook" },
                { label: "Storage Engine", value: "Supabase Realtime" }
              ];
              IconComp = Layers;
            }

            return (
              <div 
                key={idx}
                className={`glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-white/15 transition-all duration-300 relative overflow-hidden group border border-white/5 ${hoverGlow}`}
              >
                {/* Embedded Grid Overlay that highlights on hover */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:1.25rem_1.25rem] pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* Decorative status gradient beam on top */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r ${
                  idx === 0 ? "from-brand-blue to-transparent" :
                  idx === 1 ? "from-indigo-500 to-transparent" :
                  "from-emerald-500 to-transparent"
                }`} />

                <div className="space-y-6 relative z-10">
                  
                  {/* Meta row */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <span className={`font-mono text-[9px] px-2.5 py-1 rounded-md uppercase font-bold tracking-wider flex items-center gap-1.5 border ${statusColor}`}>
                      <Activity size={10} className="animate-pulse" />
                      <span>{project.status}</span>
                    </span>
                    <span className="font-mono text-[9px] text-neutral-500 tracking-wider flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-neutral-600" />
                      {technicalNode}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-white transition-colors flex items-center gap-2">
                      <IconComp size={16} className={`shrink-0 ${idx === 0 ? "text-brand-blue" : idx === 1 ? "text-indigo-400" : "text-emerald-400"}`} />
                      {project.title}
                    </h3>
                    <p className="text-neutral-400 font-sans text-xs md:text-sm font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Operational Telemetry Highlights */}
                  {metricsList.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
                      {metricsList.map((m, mIdx) => (
                        <div key={mIdx} className="space-y-1">
                          <div className="font-sans text-[8px] text-neutral-500 uppercase tracking-wider">
                            {m.label}
                          </div>
                          <div className="font-mono text-[10px] text-white font-medium">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                </div>

                {/* Stack and Arrow indicators */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-6 border-t border-white/5 relative z-10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, tIdx) => (
                      <span 
                        key={tIdx}
                        className="font-mono text-[9px] text-neutral-400 bg-neutral-900 border border-white/5 px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:border-white/30 transition-all transform group-hover:translate-x-1 shrink-0">
                    <ArrowRight size={13} />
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
