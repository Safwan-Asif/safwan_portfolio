import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Layout, Type, Palette, Activity, Info, Check, Copy } from 'lucide-react';

interface DesignSpecOverlayProps {
  onClose: () => void;
}

export default function DesignSpecOverlay({ onClose }: DesignSpecOverlayProps) {
  const [activeTab, setActiveTab] = useState<'layouts' | 'systems' | 'typography' | 'rationale'>('layouts');
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(text);
    setTimeout(() => setCopiedColor(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-end">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black"
      />

      {/* Main specification panel sliding from the right */}
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 180 }}
        className="relative w-full max-w-3xl h-full bg-neutral-950 border-l border-white/10 flex flex-col z-10"
      >
        
        {/* Spec Header with system stats */}
        <div className="p-6 border-b border-white/10 bg-neutral-900/40 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
              <span className="font-mono text-[9px] uppercase tracking-widest text-brand-blue font-bold">
                SYSTEM BLUEPRINT &amp; DESIGN SPECIFICATION
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-white mt-1">
              Figma-to-Code Inspect Panel
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-white/10 hover:border-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>

        {/* Tab Selector Row */}
        <div className="flex border-b border-white/5 bg-black/60 px-6 overflow-x-auto">
          {[
            { id: 'layouts', label: '1-4. Wireframe & Responsive Layouts', icon: <Layout size={13} /> },
            { id: 'systems', label: '5-7. Grid, Spacing & Hierarchy', icon: <Info size={13} /> },
            { id: 'typography', label: '8-10. Colors, Fonts & Motion', icon: <Type size={13} /> },
            { id: 'rationale', label: '11. Strategic Rationale', icon: <Palette size={13} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 py-3 px-4 border-b-2 text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id 
                  ? 'border-brand-blue text-white bg-white/5' 
                  : 'border-transparent text-neutral-400 hover:text-neutral-200 hover:bg-white/[0.01]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Spec Content scroll box */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-neutral-950 font-sans text-sm">
          
          {/* TAB 1: WIREFRAME & LAYOUTS */}
          {activeTab === 'layouts' && (
            <div className="space-y-8">
              
              {/* 1. Complete Homepage Wireframe */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-blue bg-brand-blue/15 px-2 py-0.5 rounded">01</span>
                  <h4 className="font-display font-bold text-white">Complete Homepage Wireframe Mapping</h4>
                </div>
                <p className="text-neutral-400 font-sans text-xs font-light leading-relaxed">
                  A cohesive, continuous system-minded scroll structure that behaves like an Apple product launch page. Below is the structural hierarchy mapped.
                </p>
                <div className="bg-black border border-white/10 rounded-xl p-4 font-mono text-[10px] text-neutral-400 space-y-2">
                  <div className="text-white border-b border-white/5 pb-2 font-bold uppercase tracking-wider text-[8px] text-brand-blue">SECTION BLOCK SEQUENCE</div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[01] HERO</span> <span>➔ oversized display headers &bull; 3:4 portrait &bull; animated edge KPIs</span></div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[02] TRANSITION TIMELINE</span> <span>➔ visual vertical stage selector detailing core operational changes</span></div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[03] PRODUCTS GRID</span> <span>➔ 1-screen-each layouts &bull; alternating images &bull; launch sandboxes</span></div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[04] PRODUCT THINKING</span> <span>➔ 7-step horizontal product discovery framework node inspector</span></div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[05] PRODUCT ECOSYSTEM</span> <span>➔ interconnected node architecture map of SaaS integration feeds</span></div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[06] CAPABILITY MATRIX</span> <span>➔ 6-column bento-grid detailing core competence lists</span></div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[07] WORK HISTORY</span> <span>➔ minimal timeline focused entirely on high-impact achievements</span></div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[08] TELEMETRY STATS</span> <span>➔ lifetime operational numbers &amp; metric cards</span></div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[09] ACTIVE PIPELINE</span> <span>➔ currently building projects listed directly from active sprint</span></div>
                  <div className="flex items-center gap-2"><span className="text-neutral-600">[10] DIRECT CONTACT</span> <span>➔ high-contrast minimalist call-to-action outbox</span></div>
                </div>
              </div>

              {/* 2-4. Responsive Layout Specs (Desktop, Tablet, Mobile) */}
              <div className="space-y-4 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-blue bg-brand-blue/15 px-2 py-0.5 rounded">02-04</span>
                  <h4 className="font-display font-bold text-white">Responsive Layout Specification</h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Desktop */}
                  <div className="bg-neutral-900/60 p-4 rounded-xl border border-white/5 space-y-2.5">
                    <div className="font-mono text-[9px] uppercase tracking-wider text-brand-blue font-bold">Desktop Layout Spec</div>
                    <ul className="space-y-2 font-mono text-[10px] text-neutral-300">
                      <li>&bull; Canvas: Max-w-7xl mx-auto</li>
                      <li>&bull; Spacing: Margin 24 / Padding 12</li>
                      <li>&bull; Columns: 12-column Grid / 7-5 split</li>
                      <li>&bull; Navigation: Sticky telemetry rail</li>
                      <li>&bull; Interactions: Multi-layer parallax</li>
                    </ul>
                  </div>

                  {/* Tablet */}
                  <div className="bg-neutral-900/60 p-4 rounded-xl border border-white/5 space-y-2.5">
                    <div className="font-mono text-[9px] uppercase tracking-wider text-brand-blue font-bold">Tablet Layout Spec</div>
                    <ul className="space-y-2 font-mono text-[10px] text-neutral-300">
                      <li>&bull; Canvas: Fluid 100% width</li>
                      <li>&bull; Spacing: px-8 / py-16 bounds</li>
                      <li>&bull; Columns: 12-col collapses to single block</li>
                      <li>&bull; Sidebars: Collapses to toggle panel</li>
                      <li>&bull; Visuals: Touch-friendly targets</li>
                    </ul>
                  </div>

                  {/* Mobile */}
                  <div className="bg-neutral-900/60 p-4 rounded-xl border border-white/5 space-y-2.5">
                    <div className="font-mono text-[9px] uppercase tracking-wider text-brand-blue font-bold">Mobile Layout Spec</div>
                    <ul className="space-y-2 font-mono text-[10px] text-neutral-300">
                      <li>&bull; Canvas: 100% viewport width</li>
                      <li>&bull; Spacing: px-6 / py-12 bounds</li>
                      <li>&bull; Columns: Strict 1-column layout</li>
                      <li>&bull; Navigation: Dynamic floating CTA</li>
                      <li>&bull; Touch Targets: Min 44px bounds</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: SYSTEM AND METRICS */}
          {activeTab === 'systems' && (
            <div className="space-y-8">
              
              {/* 5. Component Hierarchy */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-blue bg-brand-blue/15 px-2 py-0.5 rounded">05</span>
                  <h4 className="font-display font-bold text-white">Component Hierarchy Diagram</h4>
                </div>
                <div className="bg-black border border-white/10 rounded-xl p-4 font-mono text-[10px] text-neutral-400 space-y-1">
                  <div className="text-white border-b border-white/5 pb-2 font-bold uppercase tracking-wider text-[8px] text-brand-blue">REACT DOM TREE NODE</div>
                  <div>└── <span className="text-white">App.tsx</span> (Core Layout state &amp; Spec controllers)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">Header.tsx</span> (Real-time telemetry clocks &amp; CTA toggle)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">Hero.tsx</span> (Cinematic typography &amp; Executive profile frame)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">AboutTransition.tsx</span> (Compounding capabilities vertical cascade)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">FeaturedProducts.tsx</span> (Alternating product screens &bull; modal triggers)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;└── <span className="text-white">InteractiveDemoModal.tsx</span> (Active sandbox &bull; edge computer vision &amp; LangGraph simulation)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">ProductThinking.tsx</span> (7-step horizontal product discovery framework)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">ProductEcosystem.tsx</span> (System architecture connected network mapping)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">SkillsGrid.tsx</span> (Bento-grid capability list)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">ExperienceTimeline.tsx</span> (Achievements timeline list)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">MetricsShowcase.tsx</span> (Lifetime stat blocks)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">CurrentFocus.tsx</span> (Active R&amp;D sprint pipeline)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;├── <span className="text-white">ContactFooter.tsx</span> (Minimal direct outbox CTA)</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;└── <span className="text-white">DesignSpecOverlay.tsx</span> (Figma Inspect Specification Overlay - CURRENT)</div>
                </div>
              </div>

              {/* 6. Spacing System */}
              <div className="space-y-3 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-blue bg-brand-blue/15 px-2 py-0.5 rounded">06</span>
                  <h4 className="font-display font-bold text-white">Spacing System Tokens</h4>
                </div>
                <div className="overflow-x-auto border border-white/10 rounded-xl">
                  <table className="w-full text-left font-mono text-[10px] text-neutral-300">
                    <thead className="bg-neutral-900 border-b border-white/10 text-neutral-500 text-[8px] uppercase font-bold">
                      <tr>
                        <th className="p-3">Token Name</th>
                        <th className="p-3">Value</th>
                        <th className="p-3">Class Mapping</th>
                        <th className="p-3">Application Scope</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      <tr>
                        <td className="p-3 text-white">--spacing-xs</td>
                        <td className="p-3">0.5rem (8px)</td>
                        <td className="p-3">gap-2, p-2</td>
                        <td className="p-3">Borders &amp; internal micro gaps</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-white">--spacing-sm</td>
                        <td className="p-3">1rem (16px)</td>
                        <td className="p-3">gap-4, p-4</td>
                        <td className="p-3">Card padding, internal structures</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-white">--spacing-md</td>
                        <td className="p-3">2rem (32px)</td>
                        <td className="p-3">p-8, gap-8</td>
                        <td className="p-3">Desktop card boundaries</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-white">--spacing-lg</td>
                        <td className="p-3">6rem (96px)</td>
                        <td className="p-3">py-24, space-y-24</td>
                        <td className="p-3">Section spacing &amp; massive whitespace</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-white">--spacing-xl</td>
                        <td className="p-3">9rem (144px)</td>
                        <td className="p-3">py-36, space-y-36</td>
                        <td className="p-3">Oversized segment breaks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 7. Grid System */}
              <div className="space-y-3 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-blue bg-brand-blue/15 px-2 py-0.5 rounded">07</span>
                  <h4 className="font-display font-bold text-white">Grid System Architecture</h4>
                </div>
                <p className="text-neutral-400 font-sans text-xs font-light leading-relaxed">
                  Engineered using Tailwind&apos;s fluid Flexbox and CSS Grid frameworks to align components with pixel accuracy.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-neutral-900/40 p-4 rounded-xl border border-white/5">
                    <div className="font-mono text-[9px] uppercase tracking-wider text-brand-blue font-bold mb-2">12-Column Layout Frame</div>
                    <p className="font-mono text-[10px] text-neutral-400 leading-normal">
                      Desktop frames split complex sections (Hero, Transition, Products, Ecosystem) into `grid-cols-12`, assigning a `col-span-7` block to visual streams and a `col-span-5` block to functional controls.
                    </p>
                  </div>
                  <div className="bg-neutral-900/40 p-4 rounded-xl border border-white/5">
                    <div className="font-mono text-[9px] uppercase tracking-wider text-brand-blue font-bold mb-2">Bento Grid Matrix</div>
                    <p className="font-mono text-[10px] text-neutral-400 leading-normal">
                      Applied across the Skills and Metrics sections using `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` (and `lg:grid-cols-5` for metrics) to allocate card nodes symmetrically according to the container width.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: COLORS, FONTS, MOTION */}
          {activeTab === 'typography' && (
            <div className="space-y-8">
              
              {/* 8. Typography Scale */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-blue bg-brand-blue/15 px-2 py-0.5 rounded">08</span>
                  <h4 className="font-display font-bold text-white">Typography Scale System</h4>
                </div>
                
                <div className="space-y-3 border border-white/10 rounded-xl overflow-hidden bg-black p-4">
                  <div className="space-y-1">
                    <div className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest font-bold">Display Giant (Keynote Headings)</div>
                    <div className="font-display text-2xl font-extrabold text-white">text-4xl md:text-6xl xl:text-[5.5rem]</div>
                    <div className="font-mono text-[10px] text-neutral-400">Font: Plus Jakarta Sans | Leading: 1.05 | Tracking: Tight</div>
                  </div>
                  
                  <div className="h-[1px] bg-white/5" />

                  <div className="space-y-1">
                    <div className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest font-bold">Section Headings (Bento / Segments)</div>
                    <div className="font-display text-lg font-bold text-white">text-3xl sm:text-4xl</div>
                    <div className="font-mono text-[10px] text-neutral-400">Font: Plus Jakarta Sans | Weight: 800 | Tracking: Tight</div>
                  </div>

                  <div className="h-[1px] bg-white/5" />

                  <div className="space-y-1">
                    <div className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest font-bold">Body / Descriptive narrative</div>
                    <div className="font-sans text-xs sm:text-sm text-neutral-400 font-light">text-sm max-w-xl leading-relaxed</div>
                    <div className="font-mono text-[10px] text-neutral-400">Font: Inter | Weight: 300 | Leading: Relaxed</div>
                  </div>

                  <div className="h-[1px] bg-white/5" />

                  <div className="space-y-1">
                    <div className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest font-bold">Monospace / Status Telemetry</div>
                    <div className="font-mono text-[10px] text-brand-blue font-bold">text-[9px] tracking-widest</div>
                    <div className="font-mono text-[10px] text-neutral-400">Font: JetBrains Mono | Weight: 500 | Tracking: Widest</div>
                  </div>
                </div>
              </div>

              {/* 9. Color System */}
              <div className="space-y-3 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-blue bg-brand-blue/15 px-2 py-0.5 rounded">09</span>
                  <h4 className="font-display font-bold text-white">Color Palette &amp; Contrast Validation</h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'Core Onyx', hex: '#000000', use: 'Global Canvas Background', contrast: 'AAA Compliant with White text (21:1)' },
                    { name: 'Pure Alabaster', hex: '#FFFFFF', use: 'Oversized Titles &amp; Active Elements', contrast: 'AAA Compliant with Onyx backdrop' },
                    { name: 'Elegant Dark Blue', hex: '#0070F3', use: 'System Accents &bull; Nodes &bull; Connections', contrast: 'AA Compliant with Onyx backdrop (4.5:1)' },
                    { name: 'Stripe Soft Gray', hex: '#A3A3A3', use: 'Sub-text, non-active nodes', contrast: 'AA Compliant with Onyx backdrop' }
                  ].map((color) => (
                    <div 
                      key={color.hex}
                      onClick={() => copyToClipboard(color.hex)}
                      className="bg-neutral-900 border border-white/5 p-4 rounded-xl flex items-center justify-between hover:border-white/15 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-lg border border-white/10 shadow"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div>
                          <div className="font-display text-xs font-bold text-white group-hover:text-brand-blue transition-colors flex items-center gap-1.5">
                            <span>{color.name}</span>
                            <span className="font-mono text-[9px] text-neutral-500">{color.hex}</span>
                          </div>
                          <div className="font-mono text-[8px] text-neutral-400 mt-0.5 leading-normal">
                            Use: {color.use} • {color.contrast}
                          </div>
                        </div>
                      </div>
                      <div className="text-neutral-500 group-hover:text-white transition-colors">
                        {copiedColor === color.hex ? <Check size={12} className="text-emerald-500" /> : <Copy size={11} />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 10. Animation Guidelines */}
              <div className="space-y-3 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-blue bg-brand-blue/15 px-2 py-0.5 rounded">10</span>
                  <h4 className="font-display font-bold text-white">Animation &amp; Motion Guidelines</h4>
                </div>
                <div className="bg-neutral-900/40 p-4 rounded-xl border border-white/5 space-y-4 font-mono text-[10px] text-neutral-300">
                  <div className="space-y-1.5">
                    <div className="font-bold text-brand-blue uppercase text-[8px] tracking-wider">Spring Transition Curve (SaaS standard)</div>
                    <p className="font-sans text-xs font-light leading-relaxed">
                      All modal dialog openings and interactive panel translations utilize a specialized spring physical model to ensure fluid execution rather than linear robotic transitions.
                    </p>
                    <div className="text-white">type: &apos;spring&apos; | damping: 25 | stiffness: 180</div>
                  </div>
                  
                  <div className="h-[1px] bg-white/5" />

                  <div className="space-y-1.5">
                    <div className="font-bold text-brand-blue uppercase text-[8px] tracking-wider">Scroll-Triggered Staggering</div>
                    <p className="font-sans text-xs font-light leading-relaxed">
                      Components reveal themselves sequentially on scroll to minimize browser rendering load while establishing a cinematic rhythm.
                    </p>
                    <div className="text-white">staggerChildren: 0.1s | duration: 0.8s | ease: &apos;easeOut&apos;</div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: STRATEGIC RATIONALE */}
          {activeTab === 'rationale' && (
            <div className="space-y-8 font-sans text-xs sm:text-sm font-light text-neutral-300 leading-relaxed max-w-2xl">
              
              {/* 11. Design Rationale */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-brand-blue bg-brand-blue/15 px-2 py-0.5 rounded">11</span>
                  <h4 className="font-display font-bold text-white text-base">Strategic Design Rationale</h4>
                </div>
                
                <p>
                  SaaS products built for Fortune 500 corporations operate under strict operational parameters: 
                  <strong>zero downtime</strong>, <strong>high-contrast legibility</strong>, and <strong>systems transparency</strong>. Traditional freelancer portfolios, with heavily saturated gradients, oversized mock images, and colorful interactive cards, communicate gaming or agency aesthetics rather than enterprise competence.
                </p>

                <p>
                  To position this portfolio at the level of senior leadership at Apple or OpenAI, we treated the website itself as a <strong>digital software product</strong>:
                </p>

                <ul className="space-y-3 pl-4 list-disc text-neutral-400">
                  <li>
                    <strong className="text-white">Massive Whitespace:</strong> Establishes editorial authority. High density of cards creates focus noise, whereas spacious negative space signals confidence and intellectual clarity.
                  </li>
                  <li>
                    <strong className="text-white">Architecture Maps &amp; Frameworks:</strong> Demonstrates systems thinking. Showing how individual products (e.g., YOLO computer vision edge scripts) feed back into CRM systems (HubSpot/PostgreSQL) and inform high-level business decisions proves the portfolio owner is a business strategist, not just a feature builder.
                  </li>
                  <li>
                    <strong className="text-white">Empirical Stats (No progress bars):</strong> PMs evaluate success based on concrete, quantified impact. Replacing percentage skill sliders with absolute operational metrics (like &quot;$12.4M saved annually&quot; or &quot;99.4% Recognition Accuracy&quot;) conveys validation-oriented execution.
                  </li>
                  <li>
                    <strong className="text-white">Interactive Blueprint Sandbox:</strong> Rather than forcing users to trust flat screenshots, we provide embedded interactive sandbox simulators right within the screen. This proves the system design works, immediately engaging the user in actual operational workflows.
                  </li>
                </ul>
              </div>

            </div>
          )}

        </div>

        {/* Spec Footer */}
        <div className="p-6 border-t border-white/10 bg-neutral-900/40 text-center font-mono text-[9px] text-neutral-500">
          DESIGNED SYSTEM REGISTERED • INTELLECTUAL PORTFOLIO PROPRIETARY
        </div>

      </motion.div>
    </div>
  );
}
