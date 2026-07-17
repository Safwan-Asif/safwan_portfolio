import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Database, Cpu, Workflow, BarChart3, TrendingUp, ChevronDown, RefreshCw } from 'lucide-react';

interface EcoNode {
  id: string;
  label: string;
  icon: React.ReactNode;
  subtitle: string;
  desc: string;
  metric: string;
}

export default function ProductEcosystem() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [activeRoute, setActiveRoute] = useState<string | null>(null);

  const nodes: EcoNode[] = [
    {
      id: "dashboards",
      label: "Dashboards",
      icon: <LayoutDashboard size={18} />,
      subtitle: "Ingress UI telemetry layer",
      desc: "Captures user clicks, sessions, edge vision streams, and billing actions directly in high-performance React frames.",
      metric: "98% Frame Coverage"
    },
    {
      id: "crm",
      label: "CRM Core Hub",
      icon: <Database size={18} />,
      subtitle: "Relational CRM synchronization",
      desc: "Stores and structures enterprise prospect profiles, contact details, store locations, and sales pipeline records in PostgreSQL and HubSpot.",
      metric: "14.2M Rows Syncing"
    },
    {
      id: "ai",
      label: "AI Core Models",
      icon: <Cpu size={18} />,
      subtitle: "LLM & Computer Vision loops",
      desc: "Orchestrates Gemini outbound copy generators, LangGraph memory layers, and local YOLOv10 object detection on edge hardware.",
      metric: "32ms Inference Rate"
    },
    {
      id: "automation",
      label: "Automations",
      icon: <Workflow size={18} />,
      subtitle: "Multi-system routing pipeline",
      desc: "Coordinates invoice ledger adjustments, sales routing actions, store alerts, and calendar notifications automatically via secure APIs.",
      metric: "400K actions/day"
    },
    {
      id: "analytics",
      label: "Analytics Lake",
      icon: <BarChart3 size={18} />,
      subtitle: "Historical telemetry insights",
      desc: "Aggregates and transforms raw actions into actionable databases in Snowflake/BigQuery. Validates A/B test statistics and cohort retention.",
      metric: "2.8TB Analytically Modeled"
    },
    {
      id: "decisions",
      label: "Business Decisions",
      icon: <TrendingUp size={18} />,
      subtitle: "Systemic ROI optimization",
      desc: "Enables corporate leaders to execute supply orders, allocate product budgets, schedule sales SDR quotas, and optimize billing tiers.",
      metric: "$450M Flow Handled"
    }
  ];

  const handleNodeClick = (nodeId: string) => {
    setActiveRoute(activeRoute === nodeId ? null : nodeId);
  };

  return (
    <section 
      id="ecosystem" 
      className="py-24 bg-black border-y border-white/5 relative overflow-hidden"
    >
      {/* Background wire grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 space-y-4 max-w-xl">
          <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest flex items-center gap-2">
            <span>Product Ecosystem</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            SYSTEM ARCHITECTURE.
          </h2>
          <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed">
            I don&apos;t build isolated tools. I architect interconnected SaaS ecosystems where user actions, CRM databases, AI inference models, and analytics warehouses align dynamically to drive business decisions.
          </p>
        </div>

        {/* Dynamic Connected Node Schematic Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Schematic Diagram Network Map */}
          <div className="lg:col-span-7 bg-neutral-950 p-6 md:p-8 rounded-2xl border border-white/10 relative overflow-hidden">
            
            <div className="absolute top-4 right-4 flex items-center gap-2 font-mono text-[8px] text-neutral-500">
              <RefreshCw size={10} className="animate-spin text-brand-blue" />
              <span>ROUTING GRAPH V1.02</span>
            </div>

            <div className="flex flex-col gap-6 relative">
              {/* Vertical connecting line */}
              <div className="absolute left-[21px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-neutral-800 via-brand-blue/30 to-brand-blue" />

              {nodes.map((node, index) => {
                const isHovered = hoveredNode === node.id || activeRoute === node.id;
                return (
                  <div 
                    key={node.id}
                    onClick={() => handleNodeClick(node.id)}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className="flex items-start gap-4 relative cursor-pointer group"
                  >
                    {/* Node Dot / Icon */}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300 relative z-10 ${
                      isHovered 
                        ? 'bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/20 scale-105' 
                        : 'bg-neutral-900 border-white/5 text-neutral-400 group-hover:border-neutral-700'
                    }`}>
                      {node.icon}
                    </div>

                    {/* Node Data details */}
                    <div className="flex-1 bg-black/40 border border-white/5 p-3 rounded-lg hover:bg-neutral-900/40 transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-semibold text-white">
                          {node.label}
                        </span>
                        <span className="font-mono text-[9px] text-brand-blue bg-brand-blue/5 border border-brand-blue/15 px-2 py-0.5 rounded">
                          {node.metric}
                        </span>
                      </div>
                      <div className="font-mono text-[9px] text-neutral-500 mt-1">
                        {node.subtitle}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Block: Dynamic Schematic Inspector Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-neutral-950 p-6 md:p-8 rounded-2xl border border-white/10 space-y-6">
              
              <div className="space-y-1.5 pb-4 border-b border-white/5">
                <span className="font-mono text-[9px] text-brand-blue uppercase tracking-widest font-semibold">
                  Ecosystem Telemetry Node
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  Node Information Inspector
                </h3>
              </div>

              {/* Dynamic state check */}
              {hoveredNode || activeRoute ? (
                (() => {
                  const activeNode = nodes.find(n => n.id === (hoveredNode || activeRoute));
                  if (!activeNode) return null;
                  return (
                    <div className="space-y-4">
                      <div>
                        <div className="font-display text-base font-bold text-white">{activeNode.label}</div>
                        <div className="font-mono text-[10px] text-brand-blue mt-0.5">{activeNode.subtitle}</div>
                      </div>
                      <p className="text-neutral-400 font-sans text-xs font-light leading-relaxed">
                        {activeNode.desc}
                      </p>
                      <div className="pt-4 border-t border-white/5 font-mono text-[10px] space-y-2">
                        <div className="text-neutral-500">DYNAMIC ROUTE DATA:</div>
                        <div className="text-white flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>Status: Online &amp; Synchronized</span>
                        </div>
                        <div className="text-white flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                          <span>Telemetry: {activeNode.metric}</span>
                        </div>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="space-y-3 py-6 text-center">
                  <div className="font-mono text-[10px] text-neutral-500 uppercase">
                    Awaiting Ingress Selection
                  </div>
                  <p className="text-neutral-500 font-sans text-xs font-light leading-relaxed max-w-xs mx-auto">
                    Hover over or click any node in the system diagram to trace active data pipelines and inspect metadata telemetry.
                  </p>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
