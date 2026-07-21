import React, { useState } from 'react';
import { Mail, Linkedin, Github, Copy, Check, ExternalLink, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { getFirebaseDb } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function ContactFooter() {
  const email = "safwanasif197@gmail.com";
  const linkedin = "https://linkedin.com";
  const github = "https://github.com";

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    type: 'Consultation',
    message: ''
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setFormError('Please fill in all required fields.');
      return;
    }
    
    setFormSubmitting(true);
    setFormError('');

    const createdAt = new Date().toISOString();
    const payload = {
      spreadsheetUrl: "https://docs.google.com/spreadsheets/d/1fQV32cDp5ua6ukjASzP3B742mKxiGXwezcIxiTe4_EQ/edit?gid=0#gid=0",
      name: contactForm.name.trim(),
      email: contactForm.email.trim(),
      type: contactForm.type,
      message: contactForm.message.trim(),
      createdAt
    };

    try {
      const db = getFirebaseDb();
      if (db) {
        // Real Firestore Storage
        await addDoc(collection(db, 'inquiries'), {
          name: payload.name,
          email: payload.email,
          type: payload.type,
          message: payload.message,
          createdAt: payload.createdAt
        });
        console.log('Successfully saved to Firestore');
      } else {
        // Fallback simulation when Firebase env keys are missing
        console.warn('Firebase configuration missing. Simulated saving inquiry locally.');
        const localInquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
        localInquiries.push(payload);
        localStorage.setItem('inquiries', JSON.stringify(localInquiries));
      }

      // Google Sheet Integration via Apps Script Web App
      const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
      if (scriptUrl) {
        try {
          // Use mode: 'no-cors' so that browser redirects by Google Apps Script do not trigger CORS preflight blocks
          await fetch(scriptUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });
          console.log('Successfully posted inquiry to Google Sheets integration.');
        } catch (sheetErr) {
          console.error('Error posting to Google Sheets:', sheetErr);
        }
      } else {
        console.warn('VITE_GOOGLE_SCRIPT_URL is not set. Google Sheets integration skipped. Please see deployment instructions.');
      }

      setFormSubmitting(false);
      setContactSuccess(true);
      setContactForm({
        name: '',
        email: '',
        type: 'Consultation',
        message: ''
      });
      // success notification autohides after some time
      setTimeout(() => setContactSuccess(false), 6000);
    } catch (err: any) {
      console.error('Error submitting inquiry:', err);
      setFormSubmitting(false);
      setFormError(err?.message || 'Failed to submit inquiry. Please try again.');
    }
  };

  return (
    <footer 
      id="contact" 
      className="py-24 bg-black border-t border-white/10 relative overflow-hidden"
    >
      {/* Soft blue glowing core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-brand-blue/[0.02] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Content Grid: Text Info (Left) and Form Box (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Context & Direct Links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="font-mono text-[10px] text-brand-blue uppercase tracking-[0.2em] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
                <span>Availability Trace</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.1] uppercase italic">
                LET&apos;S BUILD SOMETHING<br />
                <span className="text-neutral-500">THAT MATTERS.</span>
              </h2>
              <p className="text-neutral-400 font-sans text-sm font-light leading-relaxed max-w-md">
                Open to discussing advisory roles, enterprise product architecture audits, or leadership positions within high-growth machine intelligence organizations. Let’s connect and discuss how we can build better systems for sales, operations, and growth.
              </p>
            </div>

            {/* Direct Contact Buttons (Email & LinkedIn) matching Elegant Dark Theme */}
            <div className="space-y-3 max-w-md">
              {/* Email Card */}
              <div className="bg-[#0A0A0A] p-4 rounded-xl border border-white/5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-black border border-white/10 flex items-center justify-center text-brand-blue">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider">EMAIL</span>
                    <a href={`mailto:${email}`} className="text-white font-semibold text-xs hover:underline block truncate max-w-[200px]">{email}</a>
                  </div>
                </div>
                <button 
                  id="btn-copy-email"
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-black border border-white/10 hover:border-white/20 text-neutral-400 transition-all hover:text-white cursor-pointer"
                  title="Copy to clipboard"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-brand-blue" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* LinkedIn Card */}
              <div className="bg-[#0A0A0A] p-4 rounded-xl border border-white/5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-black border border-white/10 flex items-center justify-center text-brand-blue">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider">LINKEDIN</span>
                    <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-white font-semibold text-xs hover:underline block">Safwan Asif</a>
                  </div>
                </div>
                <a 
                  id="link-linkedin-external"
                  href={linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-black border border-white/10 hover:border-white/20 text-neutral-400 transition-all hover:text-brand-blue cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form in a professional, beautiful Box matching the theme */}
          <div className="lg:col-span-7">
            <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/5 pb-4">
                <span className="text-[10px] font-mono text-brand-blue uppercase tracking-widest font-semibold block">GET IN TOUCH</span>
                <h3 className="text-xl font-display font-bold text-white mt-1">Send a Message</h3>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-neutral-400 font-mono block mb-1">Your Name</label>
                    <input 
                      id="input-contact-name"
                      type="text" 
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Hiring Manager"
                      className="w-full bg-black border border-white/10 text-white rounded-lg text-xs p-2.5 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-neutral-400 font-mono block mb-1">Your Email</label>
                    <input 
                      id="input-contact-email"
                      type="email" 
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="e.g. manager@company.com"
                      className="w-full bg-black border border-white/10 text-white rounded-lg text-xs p-2.5 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-neutral-400 font-mono block mb-1">Query Intent Type</label>
                  <select 
                    id="select-contact-type"
                    value={contactForm.type}
                    onChange={(e) => setContactForm({ ...contactForm, type: e.target.value })}
                    className="w-full bg-black border border-white/10 text-white rounded-lg text-xs p-2.5 focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  >
                    <option value="Consultation">Schedule Interview / Consultation</option>
                    <option value="QFM Connect+">Inquire about QFM Connect+</option>
                    <option value="Collaboration">Collaboration / Project</option>
                    <option value="Feedback">System Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-neutral-400 font-mono block mb-1">Your Message</label>
                  <textarea 
                    id="textarea-contact-message"
                    required
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Provide your message or project requirements here..."
                    className="w-full bg-black border border-white/10 text-white rounded-lg text-xs p-2.5 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-brand-blue resize-none"
                  />
                </div>

                {formError && (
                  <div className="p-3 bg-red-950/20 border border-red-900/30 text-red-400 rounded-lg text-[11px] font-sans flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <button 
                  id="btn-submit-contact"
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full bg-brand-blue hover:bg-brand-blue-hover disabled:bg-neutral-900 disabled:text-neutral-500 disabled:cursor-not-allowed font-bold text-xs text-white py-3 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-blue/10"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{formSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>



                {contactSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 bg-brand-blue/10 border border-brand-blue/30 text-brand-blue rounded-lg text-xs font-sans flex flex-col gap-2 shadow-lg"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                      <span className="font-semibold">Message Sent Successfully!</span>
                    </div>
                    <p className="text-[11px] text-neutral-400 leading-relaxed">
                      Thank you! Your query has been received. I will review and get back to you as soon as possible.
                    </p>
                  </motion.div>
                )}
              </form>
            </div>
          </div>

        </div>

        {/* Brand bottom footer trademark and specs */}
        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 text-neutral-500 font-mono text-[10px]">
          <div className="flex items-center gap-4">
            <span>&copy; 2026 SAFWAN ASIF. SHIPPED INTELLECTUAL RECORD.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-6 text-neutral-400">
            <a href={`mailto:${email}`} className="hover:text-white transition-colors">Email</a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href={github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-brand-blue transition-colors text-brand-blue">Resume (PDF)</a>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-600 font-mono text-[9px]">
          <div>
            <span>CURRENTLY: DOHA, QATAR</span>
          </div>
          <div className="flex items-center gap-4">
            <span>ENG: REACT V19</span>
            <span>•</span>
            <span>STYLING: TAILWIND V4</span>
            <span>•</span>
            <span>THEME: ELEGANT DARK</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
