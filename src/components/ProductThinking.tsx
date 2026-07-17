import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Search, GitPullRequest, Layout, Code, BarChart2, RotateCw, ChevronDown } from 'lucide-react';

interface Stage {
  num: string;
  name: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  outputs: string[];
}

export default function ProductThinking() {
  const [activeStage, setActiveStage] = useState(0);

  const stages: Stage[] = [
    {
      num: "01",
      name: "Observe",
      icon: <Eye size={18} />,
      title: "Discover System Inefficiencies",
      description: "Analyzing physical store patterns, SEC reports, sales logs, and user complaints to discover systemic friction where high-growth leverage exists.",
      outputs: ["Friction Audits", "Data Exploration", "Stakeholder Interviews"]
    },
    {
      num: "02",
      name: "Research",
      icon: <Search size={18} />,
      title: "Validate Feasibility & Scale",
      description: "Evaluating model feasibility, edge capability, API constraints, and business transaction volume. Sizing potential revenue recovery or cost optimization.",
      outputs: ["Market Sizing (TAM)", "Technical Feasibility Docs", "ROI Analysis Grid"]
    },
    {
      num: "03",
      name: "Prioritize",
      icon: <GitPullRequest size={18} />,
      title: "Align Business & Resource Scarcity",
      description: "Ranking features and products based on business value, engineering constraints, and speed-to-market. Defining strict MVP boundaries.",
      outputs: ["Impact vs. Effort Maps", "Resource Allocation Plan", "Core KPI Dashboard"]
    },
    {
      num: "04",
      name: "Prototype",
      icon: <Layout size={18} />,
      title: "Frictionless Systems & UI Design",
      description: "Drafting minimalist, developer-centric and user-centric wireframes, database schemas, and mock system APIs. Setting typography and visual hierarchy.",
      outputs: ["Figma Systems Spec", "Database Blueprints", "Interactive Sandbox Demos"]
    },
    {
      num: "05",
      name: "Build",
      icon: <Code size={18} />,
      title: "Engineering & Integration",
      description: "Orchestrating robust React frontend systems, fast Express endpoints, LangGraph multi-agent systems, and edge vision models.",
      outputs: ["Production React Components", "Optimized Server APIs", "Model Benchmarks"]
    },
    {
      num: "06",
      name: "Measure",
      icon: <BarChart2 size={18} />,
      title: "Observe Telemetry & Funnel",
      description: "Releasing software behind feature flags and monitoring metrics through live BI dashboards, tracking shelf accuracy, and outbound open rates.",
      outputs: ["Real-time Telemetry Logs", "Cohort Retention Tables", "A/B Test Verification"]
    },
    {
      num: "07",
      name: "Iterate",
      icon: <RotateCw size={18} />,
      title: "System Refinement Loop",
      description: "Refining edge models, prompt templates, database indices, and UI design based on empirical data to drive compound returns.",
      outputs: ["Prompt Refinements", "Model Hyper-parameter tuning", "Refined Flow Updates"]
    }
  ];

  return (
    <section 
      id="product-thinking" 
      className="py-24 bg-neutral-950 border-t border-white/5 relative overflow-hidden"
    >
      {/* Background visual detail */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full bg-brand-blue/[0.02] blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Title */}
        <div className="mb-20 space-y-4 max-w-xl">
          <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest flex items-center gap-2">
            <span>Product Framework</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            THE STRATEGIC FRAMEWORK.
          </h2>
          <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed">
            Shipping enterprise digital systems is not about guesswork. It is a systematic process of feedback loops translating messy data into high-value product outputs.
          </p>
        </div>

        {/* Modular Workflow Progress Line (Desktop) */}
        <div className="hidden md:grid grid-cols-7 gap-4 mb-16 relative">
          {/* Horizontal line */}
          <div className="absolute left-[5%] right-[5%] top-1/2 -translate-y-1/2 h-[1px] bg-neutral-800 z-0" />
          
          {stages.map((stage, idx) => {
            const isActive = idx === activeStage;
            const isCompleted = idx < activeStage;
            return (
              <div 
                key={stage.num} 
                onClick={() => setActiveStage(idx)}
                className="relative z-10 flex flex-col items-center cursor-pointer group"
              >
                {/* Stage Step Node */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  isActive 
                    ? 'bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/20 scale-110' 
                    : isCompleted
                      ? 'bg-neutral-900 border-brand-blue/30 text-brand-blue'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-500 group-hover:border-neutral-600 group-hover:text-neutral-300'
                }`}>
                  {stage.icon}
                </div>

                {/* Title and Step */}
                <div className="text-center mt-3 space-y-0.5">
                  <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest">
                    Step {stage.num}
                  </div>
                  <div className={`font-display text-xs font-semibold transition-colors ${
                    isActive ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'
                  }`}>
                    {stage.name}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Accordion Selection / Indicator */}
        <div className="md:hidden space-y-2 mb-10">
          <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest pl-2">Select Active Framework Node</div>
          <div className="grid grid-cols-4 gap-2">
            {stages.map((stage, idx) => (
              <button
                key={stage.num}
                onClick={() => setActiveStage(idx)}
                className={`py-2 px-1 rounded border text-center font-mono text-[10px] transition-all cursor-pointer ${
                  idx === activeStage 
                    ? 'bg-brand-blue text-white border-brand-blue' 
                    : 'bg-neutral-900 text-neutral-400 border-white/5'
                }`}
              >
                {stage.name}
              </button>
            ))}
          </div>
        </div>

        {/* Framework Detail Panel (The Inspector Node) */}
        <div className="glass-card rounded-2xl p-6 md:p-10 glow-blue">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Col: Rationale */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-brand-blue font-bold tracking-tight bg-brand-blue/10 px-3 py-1 rounded">
                  STAGE {stages[activeStage].num}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {stages[activeStage].name} : {stages[activeStage].title}
                </h3>
              </div>
              
              <p className="text-neutral-300 font-sans text-sm md:text-base font-light leading-relaxed max-w-3xl">
                {stages[activeStage].description}
              </p>
            </div>

            {/* Right Col: Concrete Action Outputs */}
            <div className="lg:col-span-4 bg-neutral-950 p-6 rounded-xl border border-white/5 space-y-4">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-bold">
                Deliverable Outputs
              </h4>
              <ul className="space-y-3 font-mono text-xs">
                {stages[activeStage].outputs.map((output, oIdx) => (
                  <li key={oIdx} className="flex items-center gap-2.5 text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                    <span>{output}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
