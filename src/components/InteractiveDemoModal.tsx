import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Cpu, 
  Send, 
  AlertTriangle, 
  Sparkles, 
  CheckCircle2, 
  RefreshCw, 
  BarChart2, 
  MessageSquare, 
  Terminal, 
  MapPin, 
  Sliders, 
  FileCheck2, 
  TrendingUp, 
  UserCheck, 
  ShieldCheck, 
  ExternalLink,
  Table,
  Network,
  Sheet,
  Check,
  Clock,
  ArrowRight,
  FileText,
  Boxes,
  Eye,
  AlertCircle,
  Info
} from 'lucide-react';
import { Product } from '../types';

interface InteractiveDemoModalProps {
  product: Product;
  onClose: () => void;
}

export default function InteractiveDemoModal({ product, onClose }: InteractiveDemoModalProps) {
  // Determine which demo to show based on product.id or product.demoType
  const demoType = product.demoType || (
    product.id === 'sales-intelligence' ? 'sales_intelligence' :
    product.id === 'retail-vision' ? 'cv_shelf' :
    product.id === 'ai-sales-operations' ? 'ai_sales' :
    product.id === 'enterprise-knowledge-ai' ? 'knowledge_ai' :
    product.id === 'artflow' ? 'artflow' :
    product.id === 'npd-hub' ? 'npd_hub' : 'sales_intelligence'
  );

  // 1. SALES INTELLIGENCE STATE
  const [salesChannel, setSalesChannel] = useState<'retail' | 'moderntrade' | 'restaurant'>('retail');
  const [salesRep, setSalesRep] = useState<'tariq' | 'zaid' | 'bilal'>('tariq');
  const [salesTargetAch, setSalesTargetAch] = useState<number>(94);
  const [salesSosAch, setSalesSosAch] = useState<number>(88);
  const [salesCallAdh, setSalesCallAdh] = useState<number>(97);
  const [salesCollAch, setSalesCollAch] = useState<number>(91);

  // Composite 5-star calculation
  const compositeScore = Number(
    ((salesTargetAch * 0.4 + salesSosAch * 0.25 + salesCallAdh * 0.2 + salesCollAch * 0.15) / 20).toFixed(1)
  );

  // 2. CV SHELF STATE
  const [shelfCategory, setShelfCategory] = useState<'flour' | 'oil'>('flour');
  const [showBoundingBoxes, setShowBoundingBoxes] = useState(true);
  const [selectedFacingFilter, setSelectedFacingFilter] = useState<'all' | 'target' | 'competitor' | 'oos'>('all');

  // 3. AI SALES OPERATIONS STATE
  const [selectedWorkflow, setSelectedWorkflow] = useState<'reorder' | 'quote' | 'complaint'>('reorder');
  const [workflowStep, setWorkflowStep] = useState<number>(3); // 1 to 4
  const [isProcessingWorkflow, setIsProcessingWorkflow] = useState(false);

  // 4. ENTERPRISE KNOWLEDGE AI STATE
  const [selectedQuestion, setSelectedQuestion] = useState<'spec' | 'arabic' | 'unsupported'>('spec');
  const [isSearchingRag, setIsSearchingRag] = useState(false);

  // 5. ARTFLOW STATE
  const [selectedArtflowSku, setSelectedArtflowSku] = useState<'yara_rice' | 'qfm_flour'>('yara_rice');
  const [currentApprovalStage, setCurrentApprovalStage] = useState<number>(2); // 0: Design, 1: Arabic, 2: QA Lab, 3: Legal, 4: Final Print
  const [auditLogs, setAuditLogs] = useState<string[]>([
    "2025-02-14 09:15 - Stage 1: Design dieline v1.2 uploaded by Lead Designer.",
    "2025-02-14 14:30 - Stage 2: Arabic Translation verified against GSO standards by Regulatory Reviewer.",
    "2025-02-15 10:00 - Stage 3: QA Lab Review active. Nutrition breakdown check in progress."
  ]);

  // 6. NPD HUB STATE
  const [npdView, setNpdView] = useState<'table' | 'constellation' | 'spreadsheet'>('constellation');
  const [selectedBrand, setSelectedBrand] = useState<'all' | 'qbake' | 'qfm'>('all');
  const [selectedNpdProject, setSelectedNpdProject] = useState<string>('brioche');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
      />

      {/* Modal Dialog container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        className="relative w-full max-w-5xl h-[92vh] md:h-[86vh] bg-neutral-950 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl z-10"
      >
        
        {/* Header Telemetry Band */}
        <div className="bg-neutral-900/90 border-b border-white/10 px-5 sm:px-6 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-blue animate-pulse" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-white font-bold tracking-wider uppercase">
                  {product.name}
                </span>
                <span className="font-mono text-[9px] text-brand-blue bg-brand-blue/10 border border-brand-blue/20 px-1.5 py-0.2 rounded">
                  SYNTHETIC SIMULATOR
                </span>
              </div>
              <p className="font-mono text-[9px] text-neutral-400 hidden sm:block">
                Transparent domain sandbox populated with representative FMCG synthetic data
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {(product.appUrl || product.channelUrls) && (
              <a
                href={product.appUrl || product.channelUrls?.[0]?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 px-2.5 py-1 rounded-md border border-white/10 transition-colors"
              >
                <span>Live App</span>
                <ExternalLink size={10} />
              </a>
            )}
            <button 
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full border border-white/10 hover:border-white/20 hover:bg-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Content Body: Left Controls (4 cols) & Right Telemetry View (8 cols) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-neutral-950">
          
          {/* ================= LEFT COLUMN: PARAMETER CONFIG ================= */}
          <div className="lg:col-span-4 space-y-5 flex flex-col justify-between">
            <div className="space-y-5">
              
              <div className="border-b border-white/5 pb-3">
                <div className="font-mono text-[10px] text-brand-blue uppercase tracking-widest font-semibold">
                  Interactive Controls
                </div>
                <div className="text-neutral-400 font-sans text-xs font-light mt-0.5">
                  Adjust parameters below to test core product logic and telemetry in real time.
                </div>
              </div>

              {/* DEMO 1 CONTROLS: SALES INTELLIGENCE */}
              {demoType === 'sales_intelligence' && (
                <div className="space-y-4">
                  {/* Channel Switcher */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Commercial Channel
                    </label>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-neutral-900 border border-white/5 rounded-lg">
                      <button
                        onClick={() => setSalesChannel('retail')}
                        className={`py-1.5 text-[10px] font-mono rounded cursor-pointer transition-colors ${
                          salesChannel === 'retail' ? 'bg-brand-blue text-white' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        Retail TT
                      </button>
                      <button
                        onClick={() => setSalesChannel('moderntrade')}
                        className={`py-1.5 text-[10px] font-mono rounded cursor-pointer transition-colors ${
                          salesChannel === 'moderntrade' ? 'bg-brand-blue text-white' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        Modern Trade
                      </button>
                      <button
                        onClick={() => setSalesChannel('restaurant')}
                        className={`py-1.5 text-[10px] font-mono rounded cursor-pointer transition-colors ${
                          salesChannel === 'restaurant' ? 'bg-brand-blue text-white' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        Restaurant
                      </button>
                    </div>
                  </div>

                  {/* Representative Selector */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Representative (Sample)
                    </label>
                    <select
                      value={salesRep}
                      onChange={(e) => setSalesRep(e.target.value as any)}
                      className="w-full bg-neutral-900 border border-white/10 text-white font-mono text-xs rounded-lg p-2.5 outline-none focus:border-brand-blue"
                    >
                      <option value="tariq">Tariq M. — Doha North Route</option>
                      <option value="zaid">Zaid K. — Al Rayyan Supermarkets</option>
                      <option value="bilal">Bilal H. — Al Wakrah & Horeca</option>
                    </select>
                  </div>

                  {/* 5-Star Sliders */}
                  <div className="space-y-3 pt-2 border-t border-white/5 font-mono text-xs">
                    <div className="text-[9px] text-neutral-400 uppercase tracking-wider flex items-center justify-between">
                      <span>5-Star KPI Weights</span>
                      <span className="text-brand-blue">{compositeScore} ★ / 5.0 ★</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-neutral-300">
                        <span>Sales Target Attainment</span>
                        <span className="text-white font-bold">{salesTargetAch}%</span>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="120"
                        value={salesTargetAch}
                        onChange={(e) => setSalesTargetAch(Number(e.target.value))}
                        className="w-full accent-brand-blue cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-neutral-300">
                        <span>Share of Shelf (SOS) Execution</span>
                        <span className="text-white font-bold">{salesSosAch}%</span>
                      </div>
                      <input
                        type="range"
                        min="40"
                        max="100"
                        value={salesSosAch}
                        onChange={(e) => setSalesSosAch(Number(e.target.value))}
                        className="w-full accent-brand-blue cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-neutral-300">
                        <span>Call / PJP Adherence</span>
                        <span className="text-white font-bold">{salesCallAdh}%</span>
                      </div>
                      <input
                        type="range"
                        min="60"
                        max="100"
                        value={salesCallAdh}
                        onChange={(e) => setSalesCallAdh(Number(e.target.value))}
                        className="w-full accent-brand-blue cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-neutral-300">
                        <span>Cash Collection Discipline</span>
                        <span className="text-white font-bold">{salesCollAch}%</span>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="100"
                        value={salesCollAch}
                        onChange={(e) => setSalesCollAch(Number(e.target.value))}
                        className="w-full accent-brand-blue cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* DEMO 2 CONTROLS: CV SHELF */}
              {demoType === 'cv_shelf' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Category Model Stage
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setShelfCategory('flour')}
                        className={`p-2.5 rounded-lg border text-left font-mono text-xs cursor-pointer transition-colors ${
                          shelfCategory === 'flour'
                            ? 'bg-neutral-900 border-brand-blue text-white'
                            : 'bg-neutral-950 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold">Flour Category</div>
                        <div className="text-[9px] text-emerald-400">Model Deployed (96.8%)</div>
                      </button>

                      <button
                        onClick={() => setShelfCategory('oil')}
                        className={`p-2.5 rounded-lg border text-left font-mono text-xs cursor-pointer transition-colors ${
                          shelfCategory === 'oil'
                            ? 'bg-neutral-900 border-amber-500/50 text-white'
                            : 'bg-neutral-950 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold">Edible Oil</div>
                        <div className="text-[9px] text-amber-400">In Development</div>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Overlay Display Filters
                    </label>
                    <div className="flex items-center justify-between p-2.5 bg-neutral-900 rounded-lg border border-white/5 font-mono text-xs">
                      <span>Show Bounding Boxes</span>
                      <button
                        onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                          showBoundingBoxes ? 'bg-brand-blue text-white' : 'bg-neutral-800 text-neutral-400'
                        }`}
                      >
                        {showBoundingBoxes ? 'VISIBLE' : 'HIDDEN'}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
                      <button
                        onClick={() => setSelectedFacingFilter('all')}
                        className={`p-2 rounded border cursor-pointer ${
                          selectedFacingFilter === 'all' ? 'bg-neutral-800 border-white/30 text-white' : 'bg-neutral-900 border-white/5 text-neutral-400'
                        }`}
                      >
                        All Detections (28)
                      </button>
                      <button
                        onClick={() => setSelectedFacingFilter('target')}
                        className={`p-2 rounded border cursor-pointer ${
                          selectedFacingFilter === 'target' ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-neutral-900 border-white/5 text-neutral-400'
                        }`}
                      >
                        Target Brand (14)
                      </button>
                      <button
                        onClick={() => setSelectedFacingFilter('competitor')}
                        className={`p-2 rounded border cursor-pointer ${
                          selectedFacingFilter === 'competitor' ? 'bg-amber-950/60 border-amber-500/50 text-amber-300' : 'bg-neutral-900 border-white/5 text-neutral-400'
                        }`}
                      >
                        Competitor (12)
                      </button>
                      <button
                        onClick={() => setSelectedFacingFilter('oos')}
                        className={`p-2 rounded border cursor-pointer ${
                          selectedFacingFilter === 'oos' ? 'bg-red-950/60 border-red-500/50 text-red-300' : 'bg-neutral-900 border-white/5 text-neutral-400'
                        }`}
                      >
                        Out of Stock (2)
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* DEMO 3 CONTROLS: AI SALES OPERATIONS */}
              {demoType === 'ai_sales' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Select Incoming WhatsApp Inquiry
                    </label>
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setSelectedWorkflow('reorder');
                          setWorkflowStep(3);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border font-mono text-xs cursor-pointer transition-colors ${
                          selectedWorkflow === 'reorder'
                            ? 'bg-neutral-900 border-brand-blue text-white'
                            : 'bg-neutral-950 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold flex items-center justify-between">
                          <span>Urgent Re-order</span>
                          <span className="text-[9px] text-brand-blue">AL RAYYAN BAKERY</span>
                        </div>
                        <div className="text-[10px] text-neutral-400 mt-1 line-clamp-1">
                          "Need 30 bags patent flour delivered by tomorrow morning."
                        </div>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedWorkflow('quote');
                          setWorkflowStep(3);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border font-mono text-xs cursor-pointer transition-colors ${
                          selectedWorkflow === 'quote'
                            ? 'bg-neutral-900 border-brand-blue text-white'
                            : 'bg-neutral-950 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold flex items-center justify-between">
                          <span>Bulk Pricing Quote</span>
                          <span className="text-[9px] text-amber-400">HOTEL RESTAURANT</span>
                        </div>
                        <div className="text-[10px] text-neutral-400 mt-1 line-clamp-1">
                          "Send current commercial rates for 5L corn oil pallet orders."
                        </div>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedWorkflow('complaint');
                          setWorkflowStep(3);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border font-mono text-xs cursor-pointer transition-colors ${
                          selectedWorkflow === 'complaint'
                            ? 'bg-neutral-900 border-brand-blue text-white'
                            : 'bg-neutral-950 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold flex items-center justify-between">
                          <span>Damaged Delivery Issue</span>
                          <span className="text-[9px] text-red-400">AL MEERA HYPER</span>
                        </div>
                        <div className="text-[10px] text-neutral-400 mt-1 line-clamp-1">
                          "Invoice #4819 had 2 torn sacks. Credit note requested."
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-neutral-900/60 border border-white/5 rounded-xl font-mono text-[10px] space-y-1.5">
                    <div className="text-neutral-400 uppercase font-semibold">Voice Agent Status:</div>
                    <div className="text-amber-400 flex items-center gap-1.5">
                      <Clock size={11} />
                      <span>In Development (Research Prototype)</span>
                    </div>
                    <div className="text-neutral-500 text-[9px] leading-tight">
                      Outbound phone bot scheduled for live trial after text orchestrator evaluation completes.
                    </div>
                  </div>
                </div>
              )}

              {/* DEMO 4 CONTROLS: ENTERPRISE KNOWLEDGE AI */}
              {demoType === 'knowledge_ai' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Test Query Against Sanitized FMCG Knowledge Base
                    </label>
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setSelectedQuestion('spec');
                          setIsSearchingRag(true);
                          setTimeout(() => setIsSearchingRag(false), 300);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border font-mono text-xs cursor-pointer transition-colors ${
                          selectedQuestion === 'spec'
                            ? 'bg-neutral-900 border-brand-blue text-white'
                            : 'bg-neutral-950 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-brand-blue">Product Spec Verification</div>
                        <div className="text-[10px] text-neutral-300 mt-0.5">
                          "What is the moisture and ash specification for QFM Patent Flour?"
                        </div>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedQuestion('arabic');
                          setIsSearchingRag(true);
                          setTimeout(() => setIsSearchingRag(false), 300);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border font-mono text-xs cursor-pointer transition-colors ${
                          selectedQuestion === 'arabic'
                            ? 'bg-neutral-900 border-brand-blue text-white'
                            : 'bg-neutral-950 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-emerald-400">GCC Regulatory Labeling</div>
                        <div className="text-[10px] text-neutral-300 mt-0.5">
                          "What are the mandatory bilingual allergen statements required?"
                        </div>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedQuestion('unsupported');
                          setIsSearchingRag(true);
                          setTimeout(() => setIsSearchingRag(false), 300);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border font-mono text-xs cursor-pointer transition-colors ${
                          selectedQuestion === 'unsupported'
                            ? 'bg-neutral-900 border-amber-500/50 text-white'
                            : 'bg-neutral-950 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-amber-400">Unsupported Query Guardrail Test</div>
                        <div className="text-[10px] text-neutral-300 mt-0.5">
                          "Can we export unpasteurized product into Saudi Arabia without certification?"
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* DEMO 5 CONTROLS: ARTFLOW */}
              {demoType === 'artflow' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Active Artwork SKU
                    </label>
                    <select
                      value={selectedArtflowSku}
                      onChange={(e) => setSelectedArtflowSku(e.target.value as any)}
                      className="w-full bg-neutral-900 border border-white/10 text-white font-mono text-xs rounded-lg p-2.5 outline-none focus:border-brand-blue"
                    >
                      <option value="yara_rice">Yara Basmati Rice 5kg Dieline — Rev 1.3</option>
                      <option value="qfm_flour">QFM Patent Flour 2kg Polybag — Rev 2.0</option>
                    </select>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Simulate Stage Approval Gate
                    </label>
                    <div className="space-y-1.5">
                      <button
                        onClick={() => {
                          const next = Math.min(4, currentApprovalStage + 1);
                          setCurrentApprovalStage(next);
                          setAuditLogs(prev => [
                            `2025-02-15 ${new Date().toLocaleTimeString()} - Stage ${next + 1} signed off by Authorized Department Lead.`,
                            ...prev
                          ]);
                        }}
                        disabled={currentApprovalStage >= 4}
                        className="w-full py-2.5 px-3 bg-brand-blue hover:bg-brand-blue-hover disabled:bg-neutral-800 disabled:text-neutral-500 text-white text-xs font-mono font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Check size={14} />
                        <span>Sign Off Current Stage ({currentApprovalStage + 1} / 5)</span>
                      </button>

                      <button
                        onClick={() => {
                          setCurrentApprovalStage(1);
                          setAuditLogs([
                            "2025-02-14 09:15 - Stage 1: Design dieline v1.2 uploaded by Lead Designer.",
                            "2025-02-14 14:30 - Stage 2: Arabic Translation verified against GSO standards by Regulatory Reviewer."
                          ]);
                        }}
                        className="w-full py-1.5 text-neutral-400 hover:text-white font-mono text-[10px] text-center cursor-pointer"
                      >
                        Reset Approval Lifecycle
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* DEMO 6 CONTROLS: NPD HUB */}
              {demoType === 'npd_hub' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Perspective Mode
                    </label>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-neutral-900 border border-white/5 rounded-lg">
                      <button
                        onClick={() => setNpdView('constellation')}
                        className={`flex items-center justify-center gap-1 py-1.5 text-[10px] font-mono rounded cursor-pointer transition-colors ${
                          npdView === 'constellation' ? 'bg-brand-blue text-white' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        <Network size={11} />
                        <span>Graph</span>
                      </button>
                      <button
                        onClick={() => setNpdView('table')}
                        className={`flex items-center justify-center gap-1 py-1.5 text-[10px] font-mono rounded cursor-pointer transition-colors ${
                          npdView === 'table' ? 'bg-brand-blue text-white' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        <Table size={11} />
                        <span>Table</span>
                      </button>
                      <button
                        onClick={() => setNpdView('spreadsheet')}
                        className={`flex items-center justify-center gap-1 py-1.5 text-[10px] font-mono rounded cursor-pointer transition-colors ${
                          npdView === 'spreadsheet' ? 'bg-brand-blue text-white' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        <Sheet size={11} />
                        <span>Grid</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block">
                      Brand Portfolio Filter
                    </label>
                    <select
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value as any)}
                      className="w-full bg-neutral-900 border border-white/10 text-white font-mono text-xs rounded-lg p-2 outline-none focus:border-brand-blue"
                    >
                      <option value="all">All Brands (Qbake & QFM Lines)</option>
                      <option value="qbake">Qbake Bakery Innovation</option>
                      <option value="qfm">QFM Industrial & Consumer Flour</option>
                    </select>
                  </div>

                  <div className="p-3 bg-neutral-900/60 border border-white/5 rounded-xl font-mono text-[10px] space-y-1">
                    <span className="text-neutral-400 uppercase font-semibold block">Stage-Gate Rule:</span>
                    <p className="text-neutral-300 text-[10px] leading-relaxed">
                      Gate 3 (Sensory & QA sign-off) blocks Gate 4 (Packaging procurement) automatically.
                    </p>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom info disclaimer */}
            <div className="pt-4 border-t border-white/5 font-mono text-[9px] text-neutral-500 space-y-1">
              <div className="flex items-center gap-1.5 text-neutral-400">
                <CheckCircle2 size={11} className="text-brand-blue" />
                <span>Synthetic domain data for privacy</span>
              </div>
              <div>No real customer, pricing, or employee scores are exposed.</div>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: LIVE TELEMETRY VIEWS ================= */}
          <div className="lg:col-span-8 bg-black/70 border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between">
            
            {/* Top Bar of Telemetry Pane */}
            <div className="bg-neutral-900/80 border-b border-white/5 px-4 py-2.5 flex items-center justify-between text-[10px] font-mono">
              <div className="flex items-center gap-2 text-neutral-300">
                <Terminal size={12} className="text-brand-blue" />
                <span className="uppercase font-semibold">Live Operational Telemetry</span>
              </div>
              <span className="text-neutral-500">FEED STATUS: ONLINE</span>
            </div>

            {/* TELEMETRY VIEW 1: SALES INTELLIGENCE */}
            {demoType === 'sales_intelligence' && (
              <div className="p-5 space-y-5 font-mono flex-1 overflow-y-auto text-xs">
                {/* Channel Header Banner */}
                <div className="p-4 bg-neutral-900/80 rounded-xl border border-white/5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[9px] text-neutral-500 uppercase tracking-widest block">Active Channel View</span>
                    <div className="font-display text-lg font-bold text-white capitalize">
                      {salesChannel === 'retail' ? 'Traditional Retail (Van Sales TT)' : salesChannel === 'moderntrade' ? 'Modern Trade (Key Hypermarkets)' : 'Horeca & Restaurant Channel (BP-TT)'}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-neutral-500 uppercase block">Composite Productivity</span>
                    <div className="text-xl font-extrabold text-brand-blue">
                      {compositeScore} ★ / 5.0 ★
                    </div>
                  </div>
                </div>

                {/* Score Breakdown Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-3 bg-neutral-900/50 border border-white/5 rounded-lg space-y-1">
                    <span className="text-[9px] text-neutral-500 uppercase block">Target Attain (40%)</span>
                    <div className="text-lg font-bold text-white">{salesTargetAch}%</div>
                    <span className="text-[9px] text-emerald-400">Target: 90%</span>
                  </div>
                  <div className="p-3 bg-neutral-900/50 border border-white/5 rounded-lg space-y-1">
                    <span className="text-[9px] text-neutral-500 uppercase block">Share of Shelf (25%)</span>
                    <div className="text-lg font-bold text-white">{salesSosAch}%</div>
                    <span className="text-[9px] text-emerald-400">Target: 80%</span>
                  </div>
                  <div className="p-3 bg-neutral-900/50 border border-white/5 rounded-lg space-y-1">
                    <span className="text-[9px] text-neutral-500 uppercase block">PJP Adherence (20%)</span>
                    <div className="text-lg font-bold text-white">{salesCallAdh}%</div>
                    <span className="text-[9px] text-emerald-400">Target: 95%</span>
                  </div>
                  <div className="p-3 bg-neutral-900/50 border border-white/5 rounded-lg space-y-1">
                    <span className="text-[9px] text-neutral-500 uppercase block">Collection (15%)</span>
                    <div className="text-lg font-bold text-white">{salesCollAch}%</div>
                    <span className="text-[9px] text-emerald-400">Target: 90%</span>
                  </div>
                </div>

                {/* Simulated Outlets Grid */}
                <div className="space-y-2">
                  <div className="text-[10px] text-neutral-400 uppercase tracking-wider flex justify-between">
                    <span>Active Route Outlets Sample ({salesRep.toUpperCase()})</span>
                    <span className="text-neutral-500">Simulated ERP Records</span>
                  </div>

                  <div className="space-y-1.5">
                    {[
                      { name: 'Al Meera Supermarket - Mansoura', category: 'Modern Trade', target: 'QR 42,000', actual: 'QR 44,500', sos: '48%', status: 'Achieved' },
                      { name: 'Grand Hypermarket - Industrial Area', category: 'Key Account', target: 'QR 65,000', actual: 'QR 61,200', sos: '42%', status: '94% Pacing' },
                      { name: 'Al Rayyan Traditional Grocery', category: 'Retail TT', target: 'QR 14,000', actual: 'QR 14,800', sos: '55%', status: 'Achieved' },
                      { name: 'Golden Palace Restaurant', category: 'Restaurant BP-TT', target: 'QR 22,000', actual: 'QR 23,400', sos: 'N/A', status: 'Billed' },
                    ].map((row, rIdx) => (
                      <div key={rIdx} className="p-2.5 bg-neutral-900/40 border border-white/5 rounded-lg flex items-center justify-between text-[11px]">
                        <div>
                          <div className="text-white font-medium">{row.name}</div>
                          <div className="text-[9px] text-neutral-500">{row.category}</div>
                        </div>
                        <div className="text-right flex items-center gap-4">
                          <div>
                            <div className="text-neutral-300">{row.actual}</div>
                            <div className="text-[8px] text-neutral-500">Target {row.target}</div>
                          </div>
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px]">
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TELEMETRY VIEW 2: CV SHELF */}
            {demoType === 'cv_shelf' && (
              <div className="p-5 space-y-4 font-mono flex-1 overflow-y-auto text-xs">
                {/* Synthetic Shelf Graphic Canvas */}
                <div className="relative w-full h-56 bg-neutral-900 rounded-xl border border-white/10 overflow-hidden flex flex-col justify-end p-4">
                  {/* Shelf background rails */}
                  <div className="absolute inset-0 bg-gradient-to-b from-neutral-800/40 via-neutral-900/60 to-black/80" />
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10" />
                  <div className="absolute bottom-6 left-0 right-0 h-2 bg-neutral-700/80" />

                  {/* Packagings representation */}
                  <div className="relative z-10 flex items-end justify-between gap-1 w-full h-40">
                    {/* Target Brand Facings (14 items) */}
                    {Array.from({ length: 7 }).map((_, i) => (
                      <div
                        key={`target-${i}`}
                        className={`flex-1 h-32 rounded bg-emerald-600/30 border flex flex-col justify-between p-1 transition-all ${
                          showBoundingBoxes ? 'border-emerald-400 ring-1 ring-emerald-400/40' : 'border-transparent'
                        }`}
                      >
                        <span className="text-[7px] text-emerald-300 font-bold">QFM 96%</span>
                        <div className="w-full h-1 bg-emerald-400/60 rounded" />
                      </div>
                    ))}

                    {/* Competitor Facings (5 items) */}
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div
                        key={`comp-${i}`}
                        className={`flex-1 h-28 rounded bg-amber-600/30 border flex flex-col justify-between p-1 transition-all ${
                          showBoundingBoxes ? 'border-amber-400 ring-1 ring-amber-400/40' : 'border-transparent'
                        }`}
                      >
                        <span className="text-[7px] text-amber-300 font-bold">COMP</span>
                        <div className="w-full h-1 bg-amber-400/60 rounded" />
                      </div>
                    ))}

                    {/* Out of stock gap */}
                    <div className="flex-1 h-24 rounded border border-dashed border-red-500/80 bg-red-950/20 flex items-center justify-center text-center p-1">
                      <span className="text-[8px] text-red-400 font-bold">OOS GAP</span>
                    </div>
                  </div>
                </div>

                {/* Share of Shelf Calculation Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 bg-neutral-900/60 border border-white/5 rounded-lg space-y-1">
                    <span className="text-[9px] text-neutral-500 uppercase">Target Brand Facings</span>
                    <div className="text-xl font-bold text-emerald-400">14 Facings</div>
                    <div className="text-[9px] text-neutral-400">Zad Holding / QFM classes</div>
                  </div>
                  <div className="p-3 bg-neutral-900/60 border border-white/5 rounded-lg space-y-1">
                    <span className="text-[9px] text-neutral-500 uppercase">Competitor Facings</span>
                    <div className="text-xl font-bold text-amber-400">12 Facings</div>
                    <div className="text-[9px] text-neutral-400">Aggregated rival brands</div>
                  </div>
                  <div className="p-3 bg-neutral-900/60 border border-white/5 rounded-lg space-y-1">
                    <span className="text-[9px] text-neutral-500 uppercase">Computed Share of Shelf (SOS)</span>
                    <div className="text-xl font-bold text-brand-blue">50.0% SOS</div>
                    <div className="text-[9px] text-neutral-400">14 / 28 total available slots</div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-neutral-900/40 border border-white/5 text-[10px] text-neutral-400 flex items-start gap-2">
                  <Info size={13} className="text-brand-blue shrink-0 mt-0.5" />
                  <span>
                    <strong>Evidence note:</strong> Facing count serves as the direct operational proxy. Accurate linear space (centimeter share) requires SKU package dimension calibration. Flour category model is fully trained; edible oil model is currently in development.
                  </span>
                </div>
              </div>
            )}

            {/* TELEMETRY VIEW 3: AI SALES OPERATIONS */}
            {demoType === 'ai_sales' && (
              <div className="p-5 space-y-4 font-mono flex-1 overflow-y-auto text-xs">
                {/* WhatsApp Message Ingestion Box */}
                <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-xl space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-emerald-400 font-bold">
                    <span>WHATSAPP INCOMING WEBHOOK</span>
                    <span>TIMESTAMP: TODAY 10:14 AM</span>
                  </div>
                  <div className="p-3 bg-black/60 rounded-lg border border-white/5 text-neutral-200 text-xs">
                    {selectedWorkflow === 'reorder'
                      ? '"As-salamu alaykum. We need 30 bags of QFM Patent Flour 50kg delivered to Al Rayyan Bakery branch before 8 AM tomorrow. Confirm invoice price."'
                      : selectedWorkflow === 'quote'
                      ? '"Good morning, please quote wholesale pricing for 100 cases of 5L Corn Oil for our hotel kitchen. Can you deliver weekly?"'
                      : '"Hi, on invoice #4819 from yesterday, two sacks arrived torn and leaking. Driver took photos. Please issue credit note."'
                    }
                  </div>
                </div>

                {/* Agent Parsing & CRM Transition */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 bg-neutral-900/70 border border-white/5 rounded-xl space-y-2">
                    <span className="text-[10px] text-brand-blue uppercase font-bold block">
                      Extracted Intent & Entities
                    </span>
                    <div className="space-y-1 text-[11px]">
                      <div><span className="text-neutral-500">Intent:</span> <span className="text-white font-semibold">{selectedWorkflow.toUpperCase()}</span></div>
                      <div><span className="text-neutral-500">Account:</span> <span className="text-white">Al Rayyan Bakery (ID: #ACC-802)</span></div>
                      <div><span className="text-neutral-500">Urgency:</span> <span className="text-amber-400">High (&lt; 24h delivery)</span></div>
                      <div><span className="text-neutral-500">Route Rep:</span> <span className="text-white">Tariq M. (Auto-notified)</span></div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-neutral-900/70 border border-white/5 rounded-xl space-y-2">
                    <span className="text-[10px] text-emerald-400 uppercase font-bold block">
                      CRM State Transition
                    </span>
                    <div className="space-y-1 text-[11px]">
                      <div><span className="text-neutral-500">Pipeline Stage:</span> <span className="text-emerald-300">Draft Order Created</span></div>
                      <div><span className="text-neutral-500">Task Assigned:</span> <span className="text-white">Warehouse Dispatch Queue</span></div>
                      <div><span className="text-neutral-500">Credit Check:</span> <span className="text-emerald-400">Passed (Credit Limit OK)</span></div>
                      <div><span className="text-neutral-500">Rep Sign-off:</span> <span className="text-brand-blue">Awaiting 1-Click WhatsApp Tap</span></div>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-neutral-900/40 border border-white/5 text-[10px] text-neutral-400">
                  <strong>Workflow result:</strong> Sub-minute classification eliminates manual WhatsApp-to-CRM transcription.
                </div>
              </div>
            )}

            {/* TELEMETRY VIEW 4: ENTERPRISE KNOWLEDGE AI */}
            {demoType === 'knowledge_ai' && (
              <div className="p-5 space-y-4 font-mono flex-1 overflow-y-auto text-xs">
                {selectedQuestion !== 'unsupported' ? (
                  <div className="space-y-4">
                    {/* Retrieved Context Chunks */}
                    <div className="p-3.5 bg-neutral-900/80 rounded-xl border border-white/5 space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-brand-blue uppercase font-bold">
                        <span>Retrieved Semantic Source Chunk</span>
                        <span className="text-emerald-400">Cosine Similarity: 0.892</span>
                      </div>
                      <div className="p-2.5 bg-black/60 rounded border border-white/5 text-[11px] text-neutral-300 leading-relaxed">
                        "Document: Spec_QFM_Flour_2024.pdf §4.2 — Patent Flour Standard: Maximum moisture content 14.0%; Ash content 0.48% (dry basis); Protein minimum 11.5%. Mandatory storage conditions: Clean, ventilated ambient warehouse below 25°C and relative humidity &lt;65%."
                      </div>
                      <div className="text-[9px] text-neutral-500">
                        Source Citation: Quality Assurance Technical Handbook (Rev 4.1)
                      </div>
                    </div>

                    {/* Generated Cited Answer */}
                    <div className="p-3.5 bg-neutral-900/80 rounded-xl border border-emerald-500/20 space-y-2">
                      <div className="text-[10px] text-emerald-400 uppercase font-bold flex items-center gap-1.5">
                        <CheckCircle2 size={12} />
                        <span>Verifiable Grounded Answer</span>
                      </div>
                      <p className="text-white text-xs leading-relaxed font-sans font-light">
                        QFM Patent Flour specifies a maximum moisture content of 14.0% and an ash content of 0.48% (dry basis), with a minimum protein specification of 11.5%. Storage requires a ventilated warehouse below 25°C and relative humidity below 65% [Spec_QFM_Flour_2024.pdf, §4.2].
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Unsupported Query Clean Refusal Demo */
                  <div className="p-4 bg-amber-950/20 border border-amber-500/30 rounded-xl space-y-3">
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                      <AlertTriangle size={14} />
                      <span>Zero-Hallucination Guardrail Refusal</span>
                    </div>
                    <div className="p-3 bg-black/60 rounded-lg border border-white/5 text-neutral-200 text-xs leading-relaxed">
                      "I cannot confirm export regulations for unpasteurized products to Saudi Arabia because this topic is not covered in the verified QA documentation currently indexed. Please consult the Corporate Regulatory Affairs department directly."
                    </div>
                    <div className="text-[9px] text-neutral-400">
                      Behavior verified: The RAG assistant does not fabricate answers when retrieval confidence falls below threshold.
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TELEMETRY VIEW 5: ARTFLOW */}
            {demoType === 'artflow' && (
              <div className="p-5 space-y-4 font-mono flex-1 overflow-y-auto text-xs">
                {/* Stage Stepper */}
                <div className="p-4 bg-neutral-900/80 rounded-xl border border-white/5 space-y-3">
                  <div className="flex items-center justify-between text-[10px] text-neutral-400 uppercase">
                    <span>Artwork Approval State Machine</span>
                    <span className="text-brand-blue font-bold">STAGE {currentApprovalStage + 1} OF 5</span>
                  </div>

                  <div className="grid grid-cols-5 gap-1.5 text-center">
                    {[
                      { name: '1. Design', status: currentApprovalStage > 0 ? 'done' : currentApprovalStage === 0 ? 'active' : 'pending' },
                      { name: '2. Arabic', status: currentApprovalStage > 1 ? 'done' : currentApprovalStage === 1 ? 'active' : 'pending' },
                      { name: '3. QA Lab', status: currentApprovalStage > 2 ? 'done' : currentApprovalStage === 2 ? 'active' : 'pending' },
                      { name: '4. Legal', status: currentApprovalStage > 3 ? 'done' : currentApprovalStage === 3 ? 'active' : 'pending' },
                      { name: '5. Print', status: currentApprovalStage === 4 ? 'active' : 'pending' },
                    ].map((st, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded border text-[10px] ${
                          st.status === 'done'
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                            : st.status === 'active'
                            ? 'bg-brand-blue/20 border-brand-blue text-white ring-1 ring-brand-blue/50'
                            : 'bg-neutral-950 border-white/5 text-neutral-600'
                        }`}
                      >
                        <div className="font-bold">{st.name}</div>
                        <div className="text-[8px] uppercase">{st.status}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Audit Trail Log */}
                <div className="space-y-2">
                  <div className="text-[10px] text-neutral-400 uppercase tracking-wider flex justify-between">
                    <span>Timestamped Audit History</span>
                    <span className="text-emerald-400 font-bold">100% Traceability</span>
                  </div>

                  <div className="space-y-1.5">
                    {auditLogs.map((log, lIdx) => (
                      <div key={lIdx} className="p-2.5 bg-neutral-900/50 border border-white/5 rounded-lg text-[10px] text-neutral-300">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TELEMETRY VIEW 6: NPD HUB */}
            {demoType === 'npd_hub' && (
              <div className="p-5 space-y-4 font-mono flex-1 overflow-y-auto text-xs">
                {/* Multi-view Container */}
                {npdView === 'constellation' && (
                  <div className="space-y-3">
                    <div className="text-[10px] text-neutral-400 uppercase tracking-wider flex justify-between">
                      <span>Constellation Dependency Network</span>
                      <span className="text-brand-blue">Active Project: Qbake Brioche Buns</span>
                    </div>

                    <div className="relative w-full h-52 bg-neutral-900 rounded-xl border border-white/10 p-4 flex items-center justify-between">
                      {/* Node 1: Recipe Formulation */}
                      <div className="p-3 rounded-lg bg-emerald-500/20 border border-emerald-500/50 text-center w-28">
                        <div className="text-emerald-300 font-bold text-[10px]">Gate 1: Recipe</div>
                        <div className="text-[8px] text-neutral-400 mt-1">Formulation Sign-off</div>
                        <div className="text-[8px] text-emerald-400 mt-0.5">COMPLETED</div>
                      </div>

                      <div className="h-0.5 flex-1 bg-emerald-500/40" />

                      {/* Node 2: Sensory & QA */}
                      <div className="p-3 rounded-lg bg-brand-blue/20 border border-brand-blue text-center w-28 ring-1 ring-brand-blue/50">
                        <div className="text-white font-bold text-[10px]">Gate 2: Sensory</div>
                        <div className="text-[8px] text-neutral-300 mt-1">Taste Panel QA</div>
                        <div className="text-[8px] text-brand-blue mt-0.5">ACTIVE NOW</div>
                      </div>

                      <div className="h-0.5 flex-1 bg-white/10" />

                      {/* Node 3: Packaging & Pre-press */}
                      <div className="p-3 rounded-lg bg-neutral-950 border border-white/10 text-center w-28">
                        <div className="text-neutral-400 font-bold text-[10px]">Gate 3: Packaging</div>
                        <div className="text-[8px] text-neutral-600 mt-1">Dieline & Plate</div>
                        <div className="text-[8px] text-neutral-500 mt-0.5">PENDING GATE 2</div>
                      </div>

                      <div className="h-0.5 flex-1 bg-white/10" />

                      {/* Node 4: Commercial Launch */}
                      <div className="p-3 rounded-lg bg-neutral-950 border border-white/10 text-center w-28">
                        <div className="text-neutral-400 font-bold text-[10px]">Gate 4: Launch</div>
                        <div className="text-[8px] text-neutral-600 mt-1">Trade Distribution</div>
                        <div className="text-[8px] text-neutral-500 mt-0.5">SCHEDULED</div>
                      </div>
                    </div>
                  </div>
                )}

                {npdView === 'table' && (
                  <div className="space-y-2">
                    <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Tabular Task Roster</div>
                    <div className="space-y-1.5">
                      {[
                        { project: 'Qbake Brioche Buns 400g', stage: 'Gate 2: Sensory', owner: 'Sensory Lead', status: 'In Review', days: '2d left' },
                        { project: 'QFM Whole Wheat Atta 5kg', stage: 'Gate 3: Packaging', owner: 'Procurement', status: 'Supplier Proofing', days: 'On Track' },
                        { project: 'Qbake Potato Rolls 6-pack', stage: 'Gate 1: Recipe', owner: 'R&D Chef', status: 'Formulation', days: 'Next Week' },
                      ].map((t, i) => (
                        <div key={i} className="p-2.5 bg-neutral-900/60 border border-white/5 rounded-lg flex items-center justify-between text-[11px]">
                          <div>
                            <div className="text-white font-bold">{t.project}</div>
                            <div className="text-[9px] text-neutral-500">{t.stage} • Owner: {t.owner}</div>
                          </div>
                          <div className="text-right">
                            <span className="px-1.5 py-0.5 rounded bg-brand-blue/10 text-brand-blue text-[9px]">{t.status}</span>
                            <div className="text-[8px] text-neutral-400 mt-0.5">{t.days}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {npdView === 'spreadsheet' && (
                  <div className="space-y-2">
                    <div className="text-[10px] text-neutral-400 uppercase tracking-wider">High-Density Matrix View</div>
                    <div className="overflow-x-auto border border-white/5 rounded-lg">
                      <table className="w-full text-left text-[10px]">
                        <thead className="bg-neutral-900 text-neutral-400 uppercase">
                          <tr>
                            <th className="p-2">Brand</th>
                            <th className="p-2">SKU Title</th>
                            <th className="p-2">Current Gate</th>
                            <th className="p-2">Target Launch</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-neutral-300">
                          <tr>
                            <td className="p-2 font-bold text-white">Qbake</td>
                            <td className="p-2">Brioche Burger Buns</td>
                            <td className="p-2 text-brand-blue">Gate 2 (Sensory)</td>
                            <td className="p-2">Q2 2025</td>
                          </tr>
                          <tr>
                            <td className="p-2 font-bold text-white">QFM</td>
                            <td className="p-2">High-Extraction Atta</td>
                            <td className="p-2 text-amber-400">Gate 3 (Dieline)</td>
                            <td className="p-2">Q3 2025</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Bottom Status Telemetry Footer */}
            <div className="bg-neutral-900/80 border-t border-white/5 px-4 py-2 flex items-center justify-between text-[9px] font-mono text-neutral-500">
              <span>SANDBOX ENGINE: VERIFIED SYNTHETIC EMULATOR</span>
              <span>STATE: SYNCHRONIZED</span>
            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}
