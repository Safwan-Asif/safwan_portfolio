import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Cpu, Send, AlertTriangle, Sparkles, CheckCircle, RefreshCw, BarChart2, MessageSquare, Terminal } from 'lucide-react';
import { Product } from '../types';

interface InteractiveDemoModalProps {
  product: Product;
  onClose: () => void;
}

export default function InteractiveDemoModal({ product, onClose }: InteractiveDemoModalProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Shelf Intelligence State
  const [selectedShelf, setSelectedShelf] = useState<'beverages' | 'cereals' | 'snacks'>('beverages');
  const [detectedItems, setDetectedItems] = useState<{ id: string; name: string; conf: number; x: number; y: number; w: number; h: number; status: 'ok' | 'out_of_stock' | 'misplaced' }[]>([]);

  // AI Sales Agent State
  const [industry, setIndustry] = useState('fintech');
  const [companySize, setCompanySize] = useState('f500');
  const [offering, setOffering] = useState('ledger');
  const [generatedEmail, setGeneratedEmail] = useState({ subject: '', body: '', metadata: '' });

  // KPI Intelligence Dashboard State
  const [kpiTab, setKpiTab] = useState<'analytics' | 'querybot'>('analytics');
  const [selectedSupervisor, setSelectedSupervisor] = useState<string>('Ahmed');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'flour' | 'oils' | 'rice'>('all');
  const [kpiChannel, setKpiChannel] = useState<'traditional' | 'modern' | 'wholesale'>('traditional');
  const [queryInput, setQueryInput] = useState('');
  const [isQueryTyping, setIsQueryTyping] = useState(false);
  const [isKpiConnecting, setIsKpiConnecting] = useState(false);
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'bot'; text: string; chartType?: 'sales' | 'pjp' | 'coverage' | 'summary'; chartData?: any }[]>([
    {
      sender: 'bot',
      text: 'Welcome to the AI QueryBot conversational layer. I parse live raw transactional schemas to answer immediate supervisor performance queries. Click a predefined prompt below or ask your own question.',
    }
  ]);

  const handleQuerySubmit = (e?: React.FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();
    const text = customPrompt || queryInput;
    if (!text.trim()) return;

    // Add user query
    setChatHistory(prev => [...prev, { sender: 'user', text }]);
    setQueryInput('');
    setIsQueryTyping(true);

    setTimeout(() => {
      setIsQueryTyping(false);
      let responseText = "";
      let chartType: 'sales' | 'pjp' | 'coverage' | 'summary' | undefined;
      let chartData: any;

      const lowerText = text.toLowerCase();
      if (lowerText.includes('ranking') || lowerText.includes('supervisor') || lowerText.includes('sales')) {
        responseText = "I have extracted the supervisor sales and billed outlet data for the current cycle. Ahmed Al-Sulaiti remains the top-performing node, followed closely by Fatima Al-Thani. Omar Farooq has a coverage gap due to PJP deviations.";
        chartType = 'sales';
        chartData = [
          { name: 'Ahmed', volume: 92, pjp: 98 },
          { name: 'Fatima', volume: 85, pjp: 96 },
          { name: 'Rajesh', volume: 78, pjp: 91 },
          { name: 'Omar', volume: 64, pjp: 84 }
        ];
      } else if (lowerText.includes('pjp') || lowerText.includes('adherence') || lowerText.includes('trend')) {
        responseText = "PJP Adherence tracks field team compliance with their Permanent Journey Plans. Overall field team adherence is highly stable at 94.2%, with a slight mid-week drop on Wednesdays due to wholesale delivery congestion.";
        chartType = 'pjp';
        chartData = [
          { day: 'Mon', adherence: 96 },
          { day: 'Tue', adherence: 97 },
          { day: 'Wed', adherence: 89 },
          { day: 'Thu', adherence: 94 },
          { day: 'Fri', adherence: 95 }
        ];
      } else if (lowerText.includes('category') || lowerText.includes('contribution') || lowerText.includes('mix')) {
        responseText = "Here is the volume distribution across our major product verticals. QFM Patent Flour contributes the largest sales flow segment, followed closely by Yara Rice and Yara Oils.";
        chartType = 'coverage';
        chartData = [
          { category: 'QFM Flour', percentage: 42, color: 'bg-brand-blue' },
          { category: 'Yara Oils', percentage: 28, color: 'bg-emerald-500' },
          { category: 'Yara Rice', percentage: 18, color: 'bg-amber-500' },
          { category: 'Pasta & Sugar', percentage: 12, color: 'bg-neutral-500' }
        ];
      } else {
        responseText = "Understood. Analyzing the active schema. Total lifetime revenue processed stands at $12.4M across all traditional trade terminals, with an active billed outlet density of 81.8% across Qatar.";
        chartType = 'summary';
      }

      setChatHistory(prev => [...prev, { sender: 'bot', text: responseText, chartType, chartData }]);
    }, 1200);
  };

  // Trigger CV analysis mock
  const runVisionAnalysis = () => {
    setIsRunning(true);
    setCurrentStep(1);
    
    setTimeout(() => setCurrentStep(2), 1000);
    setTimeout(() => {
      setCurrentStep(3);
      setIsRunning(false);
      
      // Populate detections based on shelf
      if (selectedShelf === 'beverages') {
        setDetectedItems([
          { id: '1', name: 'Cola Can A', conf: 99.4, x: 20, y: 15, w: 15, h: 35, status: 'ok' },
          { id: '2', name: 'Cola Can B', conf: 98.1, x: 40, y: 15, w: 15, h: 35, status: 'ok' },
          { id: '3', name: 'Water Bottle A', conf: 96.5, x: 60, y: 12, w: 18, h: 42, status: 'misplaced' },
          { id: '4', name: 'Energy Drink A', conf: 99.1, x: 80, y: 18, w: 12, h: 32, status: 'ok' },
          { id: '5', name: 'EMPTY SPACE - RESTOCK', conf: 94.2, x: 20, y: 55, w: 15, h: 35, status: 'out_of_stock' }
        ]);
      } else if (selectedShelf === 'cereals') {
        setDetectedItems([
          { id: '1', name: 'Oats Box A', conf: 99.8, x: 15, y: 10, w: 22, h: 40, status: 'ok' },
          { id: '2', name: 'Oats Box B', conf: 99.5, x: 42, y: 10, w: 22, h: 40, status: 'ok' },
          { id: '3', name: 'EMPTY SPACE - RESTOCK', conf: 97.2, x: 68, y: 10, w: 22, h: 40, status: 'out_of_stock' },
          { id: '4', name: 'Granola Pack A', conf: 94.1, x: 15, y: 58, w: 20, h: 32, status: 'ok' },
          { id: '5', name: 'Soda Bottle - MISPLACED', conf: 98.6, x: 45, y: 58, w: 16, h: 32, status: 'misplaced' }
        ]);
      } else {
        setDetectedItems([
          { id: '1', name: 'Choco Chips A', conf: 99.2, x: 15, y: 15, w: 18, h: 30, status: 'ok' },
          { id: '2', name: 'EMPTY SPACE - RESTOCK', conf: 95.0, x: 38, y: 15, w: 18, h: 30, status: 'out_of_stock' },
          { id: '3', name: 'EMPTY SPACE - RESTOCK', conf: 95.2, x: 60, y: 15, w: 18, h: 30, status: 'out_of_stock' },
          { id: '4', name: 'Pretzels Bag A', conf: 98.4, x: 15, y: 52, w: 22, h: 38, status: 'ok' },
          { id: '5', name: 'Pretzels Bag B', conf: 97.9, x: 42, y: 52, w: 22, h: 38, status: 'ok' }
        ]);
      }
    }, 2000);
  };

  // Trigger SDR agent workflow simulation
  const runSdrSimulation = () => {
    setIsRunning(true);
    setCurrentStep(1); // lead ingest
    
    setTimeout(() => setCurrentStep(2), 800); // vector context mapping
    setTimeout(() => setCurrentStep(3), 1600); // copywriting
    setTimeout(() => {
      setCurrentStep(4); // validation
      setIsRunning(false);

      // Generate context-rich emails based on parameters
      let compName = industry === 'fintech' ? 'ApexPay Global' : industry === 'healthcare' ? 'MedVitals Health' : 'LogiMove Carriers';
      let recipientRole = companySize === 'f500' ? 'VP of Financial Infrastructure' : 'Head of Core Infrastructure';
      
      let subject = "";
      let body = "";
      
      if (offering === 'ledger') {
        subject = `Consolidating high-throughput ledger entries for ${compName}`;
        body = `Hi Sarah,\n\nI was reviewing ${compName}'s recent SEC reporting and noticed you handled $400M+ in gross transactional flow last quarter. Managing that volume on traditional databases often creates micro-latency anomalies in invoice reconciliations.\n\nAt Stripe, we engineered a scalable real-time ledger synchronization model that integrates directly into big data queries. It resolves double-entry ledger mismatches automatically, recovering an average of 4.2% of otherwise un-reconciled operational capital.\n\nI've generated a specific network mapping showing how this routes into ${compName}'s current stack. Let me know if you have 10 minutes next Tuesday for a high-level systems audit.\n\nBest,\nAutonomous Outreach Node #84`;
      } else {
        subject = `Edge computer vision feasibility for ${compName}'s physical terminals`;
        body = `Hi Marcus,\n\nCongratulations on expanding ${compName}'s regional footprint. As you scale physical operations, manual terminal audit times become a principal operational cost driver.\n\nWe recently deployed edge-inference CV networks that analyze physical camera telemetry in under 400ms. It tracks item flow on physical shelves or counters automatically, keeping digital CRM inventories synced dynamically without manual barcodes.\n\nWe modeled a custom test framework for ${compName}. I can share the visual feasibility results on a short call this Thursday if you are open to reviewing the datasets.\n\nBest,\nAutonomous Outreach Node #84`;
      }

      setGeneratedEmail({
        subject,
        body,
        metadata: `Lead Tier: ${companySize.toUpperCase()} • Confidence Scoring: 98.2% • Spam Compliance: SAFE (0.04/10) • Ingest Vectors: 14`
      });

    }, 2400);
  };

  useEffect(() => {
    if (product.demoType === 'cv_shelf') {
      runVisionAnalysis();
    } else if (product.demoType === 'ai_sales') {
      runSdrSimulation();
    } else if (product.demoType === 'kpi_dashboard') {
      setIsKpiConnecting(true);
      const timer = setTimeout(() => setIsKpiConnecting(false), 900);
      return () => clearTimeout(timer);
    }
  }, [selectedShelf, product.demoType]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
      />

      {/* Modal Dialog container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl h-[90vh] md:h-[80vh] bg-neutral-950 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl z-10"
      >
        
        {/* Header telemetry band */}
        <div className="bg-neutral-900 border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-blue animate-ping" />
            <div>
              <span className="font-mono text-[10px] text-white font-bold tracking-widest uppercase">
                {product.name} — ACTIVE SIMULATOR
              </span>
              <span className="font-mono text-[9px] text-neutral-500 ml-3 hidden md:inline">
                STATION ID: LOCAL_SANDBOX_DEV_01
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-white/10 hover:border-white/20 hover:bg-white/5 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>

        {/* Content body Split */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-neutral-950">
          
          {/* Left Column: Parameter configuration panel */}
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-between h-full">
            <div className="space-y-6">
              <div>
                <h4 className="font-display text-sm font-semibold text-white uppercase tracking-wider mb-2">
                  System Parameter Config
                </h4>
                <p className="text-neutral-500 font-sans text-xs font-light leading-normal">
                  Toggle variables below to evaluate how the system architecture dynamically processes and models operational datasets in real time.
                </p>
              </div>

              {/* CV shelf selectors */}
              {product.demoType === 'cv_shelf' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">Select Telemetry Camera Stream</label>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { id: 'beverages', label: 'Cam 04: Beverage Endcap' },
                        { id: 'cereals', label: 'Cam 08: Cereal Shelves' },
                        { id: 'snacks', label: 'Cam 11: Salty Snacks' }
                      ].map((shelf) => (
                        <button
                          key={shelf.id}
                          onClick={() => {
                            setSelectedShelf(shelf.id as any);
                          }}
                          disabled={isRunning}
                          className={`w-full text-left p-3 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                            selectedShelf === shelf.id 
                              ? 'bg-brand-blue/10 border-brand-blue text-white' 
                              : 'bg-neutral-900 border-white/5 text-neutral-400 hover:border-white/15'
                          }`}
                        >
                          {shelf.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Operational status logs */}
                  <div className="space-y-1 bg-black p-3 rounded-lg border border-white/5 font-mono text-[10px]">
                    <div className="text-neutral-500 uppercase tracking-widest text-[8px] mb-2 font-bold">EDGE CORRELATOR LOGS</div>
                    <div className="text-neutral-300">⚡ model: YOLOv10-Edge-X</div>
                    <div className="text-neutral-300">⚡ fps: 31.4 | latency: 32ms</div>
                    <div className="text-neutral-300">⚡ frames: analyzed 14,291</div>
                  </div>
                </div>
              )}

              {/* SDR Agent configuration selectors */}
              {product.demoType === 'ai_sales' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">Target Industry Node</label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      disabled={isRunning}
                      className="w-full p-2.5 rounded-lg bg-neutral-900 border border-white/10 text-white text-xs font-mono"
                    >
                      <option value="fintech">Fintech Global Inc</option>
                      <option value="healthcare">Enterprise MedTech</option>
                      <option value="logistics">Multi-national Logistics</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">Corporate Target Scale</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'f500', label: 'F-500' },
                        { id: 'mid', label: 'MID' },
                        { id: 'startup', label: 'PLG' }
                      ].map((size) => (
                        <button
                          key={size.id}
                          onClick={() => setCompanySize(size.id)}
                          disabled={isRunning}
                          className={`p-2 rounded-lg border text-xs font-mono transition-all text-center cursor-pointer ${
                            companySize === size.id 
                              ? 'bg-brand-blue/10 border-brand-blue text-white' 
                              : 'bg-neutral-900 border-white/5 text-neutral-400'
                          }`}
                        >
                          {size.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">Product Vector Match</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'ledger', label: 'Stripe Ledger Sync' },
                        { id: 'cv_sdk', label: 'YOLO Edge Vision' }
                      ].map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setOffering(p.id)}
                          disabled={isRunning}
                          className={`p-2 rounded-lg border text-xs font-mono transition-all text-center cursor-pointer ${
                            offering === p.id 
                              ? 'bg-brand-blue/10 border-brand-blue text-white' 
                              : 'bg-neutral-900 border-white/5 text-neutral-400'
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* KPI Intelligence Dashboard selectors */}
              {product.demoType === 'kpi_dashboard' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">Select Module View</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setKpiTab('analytics')}
                        className={`p-2 rounded-lg border text-xs font-mono transition-all text-center cursor-pointer ${
                          kpiTab === 'analytics'
                            ? 'bg-brand-blue/10 border-brand-blue text-white font-semibold'
                            : 'bg-neutral-900 border-white/5 text-neutral-400 hover:border-white/10'
                        }`}
                      >
                        📊 Metrics & KPI
                      </button>
                      <button
                        onClick={() => setKpiTab('querybot')}
                        className={`p-2 rounded-lg border text-xs font-mono transition-all text-center cursor-pointer ${
                          kpiTab === 'querybot'
                            ? 'bg-brand-blue/10 border-brand-blue text-white font-semibold'
                            : 'bg-neutral-900 border-white/5 text-neutral-400 hover:border-white/10'
                        }`}
                      >
                        💬 AI QueryBot
                      </button>
                    </div>
                  </div>

                  {kpiTab === 'analytics' ? (
                    <>
                      <div className="space-y-2">
                        <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">Sales Channel Context</label>
                        <select
                          value={kpiChannel}
                          onChange={(e) => setKpiChannel(e.target.value as any)}
                          className="w-full p-2.5 rounded-lg bg-neutral-900 border border-white/10 text-white text-xs font-mono cursor-pointer"
                        >
                          <option value="traditional">Traditional Trade (RP-TT)</option>
                          <option value="modern">Modern Trade (BP-TT)</option>
                          <option value="wholesale">Wholesale & Key Accounts</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">Product Group Filter</label>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { id: 'all', label: 'All Products' },
                            { id: 'flour', label: 'QFM Flour' },
                            { id: 'oils', label: 'Yara Oils' },
                            { id: 'rice', label: 'Yara Rice' }
                          ].map((cat) => (
                            <button
                              key={cat.id}
                              onClick={() => setSelectedCategory(cat.id as any)}
                              className={`p-2 rounded-lg border text-[10px] font-mono transition-all text-center cursor-pointer ${
                                selectedCategory === cat.id
                                  ? 'bg-brand-blue/10 border-brand-blue text-white'
                                  : 'bg-neutral-900 border-white/5 text-neutral-400 hover:border-white/10'
                              }`}
                            >
                              {cat.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">Predefined Queries</label>
                        <div className="flex flex-col gap-2">
                          {[
                            "Rank supervisors by sales coverage",
                            "Show supervisor PJP adherence trends",
                            "What is current category sales mix?"
                          ].map((question, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleQuerySubmit(undefined, question)}
                              disabled={isQueryTyping}
                              className="w-full text-left p-2.5 bg-neutral-900 border border-white/5 hover:border-brand-blue/30 rounded-lg text-[11px] font-sans text-neutral-300 hover:text-white transition-all cursor-pointer disabled:opacity-50"
                            >
                              💬 {question}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Run CTA action */}
            {product.demoType === 'ai_sales' && (
              <button
                onClick={runSdrSimulation}
                disabled={isRunning}
                className="w-full py-3 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isRunning ? (
                  <>
                    <RefreshCw size={13} className="animate-spin" />
                    <span>Executing LangGraph...</span>
                  </>
                ) : (
                  <>
                    <Send size={12} />
                    <span>Run Outbound Engine</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Right Column: Visual Telemetry Sandbox Screen */}
          <div className="lg:col-span-8 flex flex-col justify-between h-full min-h-[300px]">
            
            {/* Visual Screen Frame */}
            <div className="flex-1 relative rounded-xl border border-white/10 bg-black overflow-hidden flex flex-col">
              
              {/* Dynamic Overlay logs if loading */}
              <AnimatePresence>
                {isRunning && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 z-20 flex flex-col items-center justify-center space-y-4"
                  >
                    <RefreshCw size={36} className="text-brand-blue animate-spin" />
                    <div className="text-center">
                      <div className="font-mono text-xs text-white uppercase tracking-widest font-bold">
                        {product.demoType === 'cv_shelf' ? 'COMPUTING RETAIL OVERLAYS' : 'ORCHESTRATING AUTO AGENT WORKFLOW'}
                      </div>
                      <div className="font-mono text-[9px] text-neutral-500 mt-1 uppercase tracking-wider">
                        {currentStep === 1 && 'Ingesting parameters...'}
                        {currentStep === 2 && 'Executing core inference model...'}
                        {currentStep === 3 && 'Validating context outputs...'}
                        {currentStep === 4 && 'Consolidating schema structure...'}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {product.demoType === 'cv_shelf' && (
                /* Computer Vision Interactive Box Screen */
                <div className="flex-1 flex flex-col p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Cpu size={12} className="text-brand-blue" />
                      <span>TELEMETRY OVERLAYS: ACTIVE</span>
                    </span>
                    <span className="font-mono text-[9px] text-emerald-500 uppercase">FEED STABLE (100%)</span>
                  </div>

                  <div className="flex-1 relative border border-white/5 rounded-lg bg-neutral-900/40 overflow-hidden flex items-center justify-center">
                    
                    {/* Simulated Retail shelf canvas background */}
                    <div className="absolute inset-0 flex flex-col justify-around py-4 px-6 opacity-30 select-none">
                      <div className="h-6 bg-neutral-800 rounded border border-white/5 flex justify-between px-4 items-center">
                        <span className="font-mono text-[8px] text-neutral-600">SHELF TIER 1 - BEVERAGES</span>
                        <div className="w-12 h-2 bg-neutral-700 rounded-full" />
                      </div>
                      <div className="h-6 bg-neutral-800 rounded border border-white/5 flex justify-between px-4 items-center">
                        <span className="font-mono text-[8px] text-neutral-600">SHELF TIER 2 - CEREALS</span>
                        <div className="w-16 h-2 bg-neutral-700 rounded-full" />
                      </div>
                      <div className="h-6 bg-neutral-800 rounded border border-white/5 flex justify-between px-4 items-center">
                        <span className="font-mono text-[8px] text-neutral-600">SHELF TIER 3 - SNACKS</span>
                        <div className="w-8 h-2 bg-neutral-700 rounded-full" />
                      </div>
                    </div>

                    {/* Plot detections dynamically */}
                    <div className="absolute inset-0 p-6 z-10">
                      {detectedItems.map((item) => {
                        const isOutOfStock = item.status === 'out_of_stock';
                        const isMisplaced = item.status === 'misplaced';
                        return (
                          <motion.div
                            key={item.id}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            style={{
                              position: 'absolute',
                              left: `${item.x}%`,
                              top: `${item.y}%`,
                              width: `${item.w}%`,
                              height: `${item.h}%`
                            }}
                            className={`border rounded-md flex flex-col justify-between p-1 md:p-2 transition-all ${
                              isOutOfStock 
                                ? 'border-brand-red bg-brand-red/10 text-brand-red' 
                                : isMisplaced 
                                  ? 'border-yellow-500 bg-yellow-500/10 text-yellow-500' 
                                  : 'border-brand-blue bg-brand-blue/10 text-white'
                            }`}
                          >
                            <div className="font-mono text-[7px] md:text-[9px] uppercase tracking-wide truncate">
                              {item.name}
                            </div>
                            <div className="flex justify-between items-center mt-1">
                              <span className="font-mono text-[6px] md:text-[8px] opacity-75">
                                {item.conf}% conf
                              </span>
                              {isOutOfStock && (
                                <AlertTriangle size={8} className="text-brand-red animate-pulse" />
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Summary grid */}
                  <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/5 font-mono text-[10px]">
                    <div className="p-2 bg-neutral-900 border border-white/5 rounded">
                      <div className="text-neutral-500 text-[8px] uppercase">Shelf Occupancy</div>
                      <div className="text-white font-bold mt-0.5">
                        {selectedShelf === 'beverages' ? '80.0%' : selectedShelf === 'cereals' ? '75.0%' : '60.0%'}
                      </div>
                    </div>
                    <div className="p-2 bg-neutral-900 border border-brand-red/10 rounded">
                      <div className="text-neutral-500 text-[8px] uppercase">Alert Signals</div>
                      <div className="text-brand-red font-bold mt-0.5">
                        {detectedItems.filter(i => i.status === 'out_of_stock').length} Out-of-Stock
                      </div>
                    </div>
                    <div className="p-2 bg-neutral-900 border border-yellow-500/15 rounded">
                      <div className="text-neutral-500 text-[8px] uppercase">Anomalies Detected</div>
                      <div className="text-yellow-500 font-bold mt-0.5">
                        {detectedItems.filter(i => i.status === 'misplaced').length} Misplaced
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {product.demoType === 'ai_sales' && (
                /* AI SDR Output console screen */
                <div className="flex-1 flex flex-col p-4 font-mono text-[11px] leading-relaxed overflow-y-auto">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
                    <span className="text-[9px] text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                      <MessageSquare size={12} className="text-brand-blue" />
                      <span>AUTONOMOUS OUTBOX GENERATOR</span>
                    </span>
                    <span className="text-[9px] text-brand-blue">NODE ENRICHED</span>
                  </div>

                  {generatedEmail.subject ? (
                    <div className="space-y-4 flex-1 flex flex-col justify-between">
                      {/* Email Fields */}
                      <div className="space-y-3 bg-neutral-900/20 p-4 rounded-xl border border-white/5">
                        <div>
                          <span className="text-neutral-500">Subject: </span>
                          <span className="text-white font-bold">{generatedEmail.subject}</span>
                        </div>
                        <div className="h-[1px] bg-white/5 w-full" />
                        <div className="text-neutral-300 font-sans text-xs whitespace-pre-wrap max-w-2xl font-light">
                          {generatedEmail.body}
                        </div>
                      </div>

                      {/* Technical specifications */}
                      <div className="bg-neutral-900 border border-brand-blue/20 p-3 rounded-lg flex items-center gap-2">
                        <Sparkles size={14} className="text-brand-blue animate-pulse" />
                        <span className="text-[10px] text-neutral-300 tracking-tight leading-tight">
                          {generatedEmail.metadata}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
                      <Terminal size={32} className="text-neutral-600 animate-pulse" />
                      <div>
                        <div className="text-white font-bold text-xs uppercase tracking-wider">Awaiting Execution Input</div>
                        <p className="text-neutral-500 text-[10px] max-w-sm mt-1">
                          Configure target variables on the left panel, and click &quot;Run Outbound Engine&quot; to prompt the LangGraph SDR system.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {product.demoType === 'kpi_dashboard' && (
                /* KPI Analytics & AI QueryBot visual screen */
                <div className="flex-1 flex flex-col p-4 md:p-6 overflow-hidden">
                  {isKpiConnecting ? (
                    <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                      <RefreshCw size={36} className="text-brand-blue animate-spin" />
                      <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
                        Connecting QFM Core Sales Schemas...
                      </div>
                    </div>
                  ) : kpiTab === 'analytics' ? (
                    <div className="flex-1 flex flex-col space-y-4 overflow-y-auto pr-1">
                      {/* Telemetry Indicator */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                        <div>
                          <span className="font-mono text-[9px] text-brand-blue uppercase tracking-widest flex items-center gap-1.5">
                            <Cpu size={12} className="text-brand-blue" />
                            <span>ZAD TELEMETRY FEED (RP-TT & BP-TT)</span>
                          </span>
                          <h4 className="text-base font-display font-bold text-white mt-0.5">
                            Real-Time Sales KPI Console
                          </h4>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-wider">LIVE TELEMETRY ACTIVE</span>
                        </div>
                      </div>

                      {/* Scorecards */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="p-3 bg-neutral-900/60 border border-white/5 rounded-xl">
                          <div className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider">Outlet Coverage</div>
                          <div className="text-lg font-bold text-white mt-1">94.2%</div>
                          <div className="font-mono text-[8px] text-brand-blue mt-0.5">9,412 / 10,000 OUTLETS</div>
                        </div>
                        <div className="p-3 bg-neutral-900/60 border border-white/5 rounded-xl">
                          <div className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider">Billed Outlets</div>
                          <div className="text-lg font-bold text-white mt-1">81.8%</div>
                          <div className="font-mono text-[8px] text-emerald-400 mt-0.5">+2.4% PERFORMANCE GAP CLOSED</div>
                        </div>
                        <div className="p-3 bg-neutral-900/60 border border-white/5 rounded-xl">
                          <div className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider">Avg PJP Adherence</div>
                          <div className="text-lg font-bold text-white mt-1">94.2%</div>
                          <div className="font-mono text-[8px] text-neutral-500 mt-0.5">TARGET ADHERENCE ACCURED</div>
                        </div>
                      </div>

                      {/* Supervisor rankings and details */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                        {/* Supervisors */}
                        <div className="lg:col-span-7 bg-neutral-950 border border-white/5 rounded-xl p-4 space-y-3">
                          <div className="flex items-center justify-between border-b border-white/5 pb-2">
                            <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider">Field Supervisor rankings</span>
                            <span className="font-mono text-[8px] text-neutral-500">CLICK TO DRILL DOWN</span>
                          </div>

                          <div className="space-y-2">
                            {[
                              { name: 'Ahmed Al-Sulaiti', pjp: 98.5, coverage: 95, billed: 85, status: 'EXCELLENT', color: 'border-emerald-500/10 bg-emerald-950/5' },
                              { name: 'Fatima Al-Thani', pjp: 96.2, coverage: 91, billed: 81, status: 'SECURE', color: 'border-white/5 bg-neutral-900/20' },
                              { name: 'Rajesh Kumar', pjp: 91.0, coverage: 88, billed: 78, status: 'SECURE', color: 'border-white/5 bg-neutral-900/20' },
                              { name: 'Omar Farooq', pjp: 84.5, coverage: 82, billed: 74, status: 'RE-ROUTE', color: 'border-brand-red/10 bg-brand-red/5' }
                            ].map((sup) => (
                              <div
                                key={sup.name}
                                onClick={() => setSelectedSupervisor(sup.name.split(' ')[0])}
                                className={`p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                                  selectedSupervisor === sup.name.split(' ')[0]
                                    ? 'border-brand-blue bg-brand-blue/10 text-white'
                                    : sup.color + ' text-neutral-400 hover:border-white/10'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-medium font-sans">{sup.name}</span>
                                  <span className={`font-mono text-[8px] px-1.5 py-0.5 rounded ${
                                    sup.status === 'EXCELLENT' ? 'bg-emerald-500/10 text-emerald-400' :
                                    sup.status === 'RE-ROUTE' ? 'bg-brand-red/10 text-brand-red animate-pulse' :
                                    'bg-neutral-800 text-neutral-400'
                                  }`}>{sup.status}</span>
                                </div>
                                <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-white/5 font-mono text-[9px]">
                                  <div>PJP: <span className="text-white font-bold">{sup.pjp}%</span></div>
                                  <div>Coverage: <span className="text-white font-bold">{sup.coverage}%</span></div>
                                  <div>Billed: <span className="text-white font-bold">{sup.billed}%</span></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Category Sales progress */}
                        <div className="lg:col-span-5 bg-neutral-950 border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-4">
                          <div className="space-y-4">
                            <div className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider border-b border-white/5 pb-2">
                              {selectedSupervisor}&apos;s Category Sales
                            </div>

                            <div className="space-y-3.5">
                              {[
                                { name: 'QFM Patent Flour', share: selectedSupervisor === 'Ahmed' ? 45 : selectedSupervisor === 'Fatima' ? 40 : selectedSupervisor === 'Rajesh' ? 42 : 35, amt: selectedSupervisor === 'Ahmed' ? '$580k' : selectedSupervisor === 'Fatima' ? '$480k' : selectedSupervisor === 'Rajesh' ? '$450k' : '$380k', barColor: 'bg-brand-blue' },
                                { name: 'Yara Sunflower Oils', share: selectedSupervisor === 'Ahmed' ? 28 : selectedSupervisor === 'Fatima' ? 30 : selectedSupervisor === 'Rajesh' ? 26 : 25, amt: selectedSupervisor === 'Ahmed' ? '$360k' : selectedSupervisor === 'Fatima' ? '$340k' : selectedSupervisor === 'Rajesh' ? '$310k' : '$290k', barColor: 'bg-emerald-500' },
                                { name: 'Yara Basmati Rice', share: selectedSupervisor === 'Ahmed' ? 17 : selectedSupervisor === 'Fatima' ? 20 : selectedSupervisor === 'Rajesh' ? 18 : 15, amt: selectedSupervisor === 'Ahmed' ? '$219k' : selectedSupervisor === 'Fatima' ? '$230k' : selectedSupervisor === 'Rajesh' ? '$210k' : '$190k', barColor: 'bg-amber-500' },
                                { name: 'Pasta & Sugar', share: selectedSupervisor === 'Ahmed' ? 10 : selectedSupervisor === 'Fatima' ? 10 : selectedSupervisor === 'Rajesh' ? 14 : 25, amt: selectedSupervisor === 'Ahmed' ? '$129k' : selectedSupervisor === 'Fatima' ? '$110k' : selectedSupervisor === 'Rajesh' ? '$140k' : '$250k', barColor: 'bg-neutral-600' }
                              ].map((cat) => (
                                <div key={cat.name} className="space-y-1">
                                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400">
                                    <span className="truncate max-w-[120px]">{cat.name}</span>
                                    <span className="text-white font-bold">{cat.amt} ({cat.share}%)</span>
                                  </div>
                                  <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                                    <motion.div
                                      initial={{ width: 0 }}
                                      animate={{ width: `${cat.share}%` }}
                                      className={`h-full ${cat.barColor} rounded-full`}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-neutral-900 border border-white/5 rounded-lg font-mono text-[9px] text-neutral-500 leading-normal">
                            <span className="text-brand-blue block font-bold mb-0.5">SUPERVISOR PROFILE ANALYTICS</span>
                             احمد Al-Sulaiti maintains optimal PJP route adherence of 98.5%. His QFM Flour delivery streams are fully secured with zero target gaps.
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* AI QueryBot panel */
                    <div className="flex-1 flex flex-col justify-between overflow-hidden">
                      <div className="border-b border-white/5 pb-2 mb-3 flex items-center justify-between">
                        <span className="font-mono text-[9px] text-brand-blue uppercase tracking-widest flex items-center gap-1.5">
                          <MessageSquare size={12} className="text-brand-blue" />
                          <span>AI QUERYBOT INTERFACE</span>
                        </span>
                        <span className="font-mono text-[9px] text-neutral-500 uppercase">MODEL: COPROCESSOR V1</span>
                      </div>

                      {/* Messages */}
                      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1 font-sans text-xs">
                        {chatHistory.map((msg, idx) => (
                          <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] rounded-xl p-3 border ${
                              msg.sender === 'user'
                                ? 'bg-brand-blue/10 border-brand-blue text-white'
                                : 'bg-neutral-900 border-white/5 text-neutral-300'
                            }`}>
                              <div className="font-mono text-[8px] text-neutral-500 uppercase tracking-wider mb-1">
                                {msg.sender === 'user' ? 'USER INQUIRY' : 'AI QUERYBOT'}
                              </div>
                              <p className="leading-relaxed whitespace-pre-wrap font-light">{msg.text}</p>

                              {/* Graph widgets */}
                              {msg.chartType === 'sales' && msg.chartData && (
                                <div className="mt-4 p-3 bg-black border border-white/10 rounded-lg space-y-2">
                                  <div className="font-mono text-[8px] text-brand-blue uppercase tracking-widest border-b border-white/5 pb-1 mb-2">AUTO-GENERATED GRAPH (RANKING)</div>
                                  <div className="space-y-2 font-mono text-[9px]">
                                    {msg.chartData.map((d: any) => (
                                      <div key={d.name} className="space-y-1">
                                        <div className="flex justify-between text-neutral-400 text-[8px]">
                                          <span>{d.name}</span>
                                          <span>Sales: {d.volume}% | PJP: {d.pjp}%</span>
                                        </div>
                                        <div className="h-1 bg-neutral-900 rounded-full overflow-hidden flex gap-0.5">
                                          <div className="bg-brand-blue h-full" style={{ width: `${d.volume}%` }} />
                                          <div className="bg-emerald-500 h-full" style={{ width: `${d.pjp / 5}%` }} />
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {msg.chartType === 'pjp' && msg.chartData && (
                                <div className="mt-4 p-3 bg-black border border-white/10 rounded-lg">
                                  <div className="font-mono text-[8px] text-emerald-500 uppercase tracking-widest border-b border-white/5 pb-1 mb-3">PJP ADHERENCE WEEKLY TRENDS</div>
                                  <div className="flex items-end justify-between h-20 px-2 font-mono text-[9px] pt-4">
                                    {msg.chartData.map((d: any) => (
                                      <div key={d.day} className="flex flex-col items-center gap-1 w-1/5">
                                        <div className="text-[7px] text-neutral-400">{d.adherence}%</div>
                                        <div className="w-3 bg-emerald-500 rounded-t" style={{ height: `${d.adherence / 2}px` }} />
                                        <span className="text-neutral-500 text-[8px] mt-1">{d.day}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {msg.chartType === 'coverage' && msg.chartData && (
                                <div className="mt-4 p-3 bg-black border border-white/10 rounded-lg space-y-2">
                                  <div className="font-mono text-[8px] text-amber-500 uppercase tracking-widest border-b border-white/5 pb-1 mb-2">CATEGORY VOLUMETRIC MIX</div>
                                  <div className="space-y-2 font-mono text-[9px]">
                                    {msg.chartData.map((d: any) => (
                                      <div key={d.category} className="space-y-1">
                                        <div className="flex justify-between text-neutral-400 text-[8px]">
                                          <span>{d.category}</span>
                                          <span>{d.percentage}% Contribution</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                                          <div className={`h-full ${d.color}`} style={{ width: `${d.percentage}%` }} />
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}

                        {isQueryTyping && (
                          <div className="flex justify-start">
                            <div className="bg-neutral-900 border border-white/5 text-neutral-500 rounded-xl p-3 font-mono text-[9px]">
                              AI QueryBot is compiling SQL query and generating charts...
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Chat form */}
                      <form onSubmit={(e) => handleQuerySubmit(e)} className="flex gap-2">
                        <input
                          type="text"
                          value={queryInput}
                          onChange={(e) => setQueryInput(e.target.value)}
                          disabled={isQueryTyping}
                          placeholder="Type a query, e.g. 'rank supervisors'..."
                          className="flex-1 bg-neutral-900 border border-white/10 rounded-lg px-3 py-2 text-xs font-sans text-white placeholder-neutral-500 focus:outline-none focus:border-brand-blue"
                        />
                        <button
                          type="submit"
                          disabled={isQueryTyping}
                          className="px-4 py-2 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center cursor-pointer disabled:opacity-50"
                        >
                          <Send size={12} />
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              )}

            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}
