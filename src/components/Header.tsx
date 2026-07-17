import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, FileCode2, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  onToggleSpec: () => void;
  showSpec: boolean;
}

export default function Header({ onToggleSpec, showSpec }: HeaderProps) {
  const [time, setTime] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      // Formatted in UTC or PDT
      const options: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short',
        hour12: false,
      };
      setTime(new Date().toLocaleTimeString('en-US', options));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/80 backdrop-blur-md border-b border-white/5 py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 bg-white flex items-center justify-center font-bold text-black text-xs tracking-tighter">
            SA
          </div>
          <div>
            <div className="font-display font-semibold text-sm tracking-wide">SAFWAN ASIF</div>
            <div className="font-mono text-[9px] text-neutral-500 tracking-wider">PM / AI BUILDER</div>
          </div>
        </div>

        {/* Real-time Telemetry (Systems Thinker Vibe) */}
        <div className="hidden lg:flex items-center gap-8 font-mono text-[10px] text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
            <span>SYS: ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={11} className="text-neutral-500" />
            <span>{time || '07:04:09 PDT'}</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={11} className="text-neutral-500" />
            <span>SECURE PROXY</span>
          </div>
        </div>

        {/* Navigation CTAs */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => scrollToSection('products')}
            className="text-xs font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer hidden md:block"
          >
            Products
          </button>
          <button
            onClick={() => scrollToSection('ecosystem')}
            className="text-xs font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer hidden md:block"
          >
            System Map
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="text-xs font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer hidden md:block"
          >
            Capabilities
          </button>

          {/* Interactive Spec Control Button */}
          <button
            id="toggle-spec-btn"
            onClick={onToggleSpec}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider transition-all duration-300 ${
              showSpec 
                ? 'bg-brand-blue text-white border border-brand-blue' 
                : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20'
            }`}
          >
            <FileCode2 size={12} className={showSpec ? "animate-pulse" : ""} />
            <span>{showSpec ? 'Close Spec' : 'Blueprint Spec'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
