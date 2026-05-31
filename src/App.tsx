/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SimulatedTerminal from './components/SimulatedTerminal';
import CrowdinGenerator from './components/CrowdinGenerator';
import FirebaseGenerator from './components/FirebaseGenerator';
import ProgressTracker from './components/ProgressTracker';
import { translations, progressSteps, commands } from './data';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2, ChevronDown, ChevronUp, Clock, BookOpen, Layers, Settings, Globe, Github } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'th' | 'en'>(() => {
    try {
      const saved = localStorage.getItem('rexdevcyber_lang');
      return (saved === 'en' || saved === 'th') ? saved : 'th';
    } catch {
      return 'th';
    }
  });

  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  const [selectedToolsTab, setSelectedToolsTab] = useState<'crowdin' | 'firebase'>('crowdin');

  useEffect(() => {
    localStorage.setItem('rexdevcyber_lang', lang);
  }, [lang]);

  const t = translations[lang];

  const handleToggleStep = (stepId: string) => {
    setExpandedStep(prev => (prev === stepId ? null : stepId));
  };

  const currentLocalTime = "2026-05-31T20:07:18Z"; // Locked system date representing operation date

  return (
    <div className="bg-slate-950 text-slate-100 antialiased min-h-screen relative font-sans leading-relaxed selection:bg-indigo-500/30 selection:text-white">
      {/* Visual background grids & glowing nebulas matching Frosted Glass Theme */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.15),_transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.1),_transparent_40%)] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-20" />

      {/* Styled Top Navbar */}
      <Navbar currentLang={lang} setLang={setLang} t={t} />

      {/* Primary Layout Wrapper */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 font-sans">
        
        {/* HERO SECTION / SUMMARY (ภาพรวม) */}
        <section id="overview" className="pt-16 pb-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>{t.badgeText}</span>
              </motion.div>

              <div className="space-y-4">
                <motion.h2 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl sm:text-5xl font-black font-display leading-[1.15] tracking-tight text-white animate-fade-in"
                >
                  {t.heroTitle1}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">
                    {t.heroTitleHighlight}
                  </span>
                </motion.h2>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl font-sans"
                >
                  {t.heroDesc}
                </motion.p>
              </div>

              {/* Instant interactions button triggers */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-3.5 pt-2"
              >
                <button 
                  onClick={() => document.getElementById('steps')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-800 text-white font-bold transition-transform hover:scale-105 shadow-lg shadow-indigo-500/20 text-sm cursor-pointer"
                >
                  {t.startBtn}
                </button>
                <button 
                  onClick={() => document.getElementById('commands')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-semibold transition-all duration-200 text-sm cursor-pointer"
                >
                  {t.viewCmdBtn}
                </button>
              </motion.div>
            </div>

            {/* Right Accent Block (Bento Grid cards) - Styled fully as Frosted Glass */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 blur-3xl bg-indigo-500/10 rounded-full" />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 }}
                className="relative p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl hover:bg-white/15 transition-all">
                    <p className="text-[10px] uppercase text-slate-500 font-bold">{t.envTitle}</p>
                    <p className="text-lg font-mono font-bold text-white mt-1">v20.12+</p>
                  </div>
                  
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl hover:bg-white/15 transition-all">
                    <p className="text-[10px] uppercase text-slate-500 font-bold">{t.devTitle}</p>
                    <p className="text-lg font-mono font-bold text-white mt-1">Port 3000</p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl hover:bg-white/15 transition-all">
                    <p className="text-[10px] uppercase text-slate-500 font-bold">{t.locTitle}</p>
                    <p className="text-lg font-mono font-bold text-white mt-1">Crowdin</p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl hover:bg-white/15 transition-all">
                    <p className="text-[10px] uppercase text-slate-500 font-bold">{t.depTitle}</p>
                    <p className="text-lg font-mono font-bold text-emerald-400 mt-1">Firebase Ready</p>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/5 pt-4 flex items-center justify-between font-mono text-[11px] text-slate-500">
                  <span>SYSTEM ONLINE</span>
                  <span>{currentLocalTime.slice(0, 10)}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* PROGRESS MILESTONES CHECKLIST COMPONENT */}
        <ProgressTracker t={t} />

        {/* SEQUENCE STEPS SECTION (ขั้นตอน) */}
        <section id="steps" className="py-12 border-t border-white/10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-400/20 bg-pink-500/10 text-pink-300 text-xs font-mono mb-3">
              <Layers size={12} />
              <span>Step-by-Step Walkthrough</span>
            </div>
            <h2 className="text-3xl font-extrabold font-display text-white tracking-tight">
              {t.stepsTitle}
            </h2>
            <p className="text-slate-400 mt-2 text-sm sm:text-base">
              {t.stepsSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {progressSteps.map((step, index) => {
              const isExpanded = expandedStep === step.id;
              
              // Custom color gradient borders for each card
              const accentColorClass = 
                index === 0 ? 'group-hover:border-indigo-500/40' :
                index === 1 ? 'group-hover:border-amber-500/40' :
                index === 2 ? 'group-hover:border-pink-500/40' :
                'group-hover:border-emerald-500/40';

              const badgeGradientTh = 
                index === 0 ? 'from-indigo-500 to-indigo-600 text-white' :
                index === 1 ? 'from-amber-400 to-amber-500 text-slate-950' :
                index === 2 ? 'from-pink-500 to-pink-600 text-white' :
                'from-emerald-400 to-emerald-500 text-slate-950';

              return (
                <div 
                  key={step.id}
                  className={`group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 transition-all duration-300 cursor-pointer select-none flex flex-col justify-between hover:bg-white/10 ${accentColorClass} ${isExpanded ? 'ring-1 ring-indigo-500/30 border-indigo-500/30 bg-white/10' : ''}`}
                  onClick={() => handleToggleStep(step.id)}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${badgeGradientTh} flex items-center justify-center font-bold text-sm font-mono shadow-md`}>
                        {index + 1}
                      </div>

                      <div className="flex items-center gap-2 text-slate-500 font-mono text-xs">
                        <Clock size={12} />
                        <span>{step.duration}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Expandable instruction drawer with detailed text */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="pt-4 border-t border-white/5 mt-4 text-xs text-slate-300 space-y-2.5 font-sans"
                        >
                          {step.detailedText.map((p, pIdx) => (
                            <p key={pIdx} className="leading-relaxed flex items-start gap-2">
                              <span className="text-indigo-400 inline-block font-bold">▪</span>
                              <span>{p}</span>
                            </p>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 group-hover:text-slate-300 transition-colors font-medium mt-5 pt-3 border-t border-white/5">
                    <span>{isExpanded ? t.collapseHint : t.expandHint}</span>
                    {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* LIVE SIMULATED TERMINAL PLAYGROUND (คำสั่ง) */}
        <SimulatedTerminal commands={commands} t={t} />

        {/* DEVELOPER GENERATOR TOOLS SECTION (คราวน์ดิน & ไฟล์เบสคราวเวิร์กบล็อก) */}
        <section id="generators" className="py-12 border-t border-white/10">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-400/20 bg-emerald-500/10 text-emerald-300 text-xs font-mono mb-3">
              <Settings size={12} />
              <span>Interactive Utility Builders</span>
            </div>
            <h2 className="text-3xl font-extrabold font-display tracking-tight text-white">
              {t.navTools}
            </h2>
            <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
              Generate exact syntax files for Crowdin and Firebase projects on the fly. Input your metrics on the left, copy files on the right!
            </p>
          </div>

          <div className="space-y-6">
            {/* Tab Switches between Crowdin and Firebase Builders */}
            <div className="flex border-b border-white/10">
              <button
                onClick={() => setSelectedToolsTab('crowdin')}
                className={`py-3 px-6 text-sm font-medium border-b-2 transition-all cursor-pointer ${
                  selectedToolsTab === 'crowdin'
                    ? 'border-indigo-500 text-white font-bold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                1. Crowdin YAML config setup
              </button>
              <button
                onClick={() => setSelectedToolsTab('firebase')}
                className={`py-3 px-6 text-sm font-medium border-b-2 transition-all cursor-pointer ${
                  selectedToolsTab === 'firebase'
                    ? 'border-emerald-500 text-white font-bold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                2. Firebase json config setup
              </button>
            </div>

            <AnimatePresence mode="wait">
              {selectedToolsTab === 'crowdin' ? (
                <motion.div
                  key="crowdin-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.15 }}
                >
                  <CrowdinGenerator t={t} />
                </motion.div>
              ) : (
                <motion.div
                  key="firebase-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.15 }}
                >
                  <FirebaseGenerator t={t} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* FIREBASE DEPLOY SEQUENCE SUMMARY / DEPLOY DETAILS (Deploy) */}
        <section id="deploy" className="py-12 border-t border-white/10">
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 sm:p-8 lg:p-10 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-5 font-mono select-none text-[12vw] tracking-tighter leading-none text-white pointer-events-none">
              FIREBASE
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start relative z-10">
              <div className="lg:col-span-8 space-y-5">
                <h3 className="text-3xl font-black font-display text-white tracking-tight">
                  {t.firebaseTitle}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                  {t.firebaseDesc}
                </p>

                <div className="flex flex-wrap gap-3.5 pt-2">
                  <button 
                    onClick={() => {
                      document.getElementById('commands')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold max-sm:w-full tracking-wide text-xs uppercase cursor-pointer"
                  >
                    View Deploy CLI Commands ({t.navCommands})
                  </button>
                  <button 
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold max-sm:w-full text-xs uppercase border border-white/10 cursor-pointer"
                  >
                    Back to Top
                  </button>
                </div>
              </div>

              {/* Order Guideline Card */}
              <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-slate-950/70 p-5 space-y-4 font-mono select-none">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2">
                  Recommended order (ลำดับแนะนำ)
                </div>
                
                <ol className="space-y-3.5 text-[11px] sm:text-xs">
                  <li className="flex items-center gap-3">
                    <span className="text-indigo-400 font-bold bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">01</span>
                    <span className="text-slate-200">global firebase install</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-indigo-400 font-bold bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">02</span>
                    <span className="text-slate-200">firebase login & authorize</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-indigo-400 font-bold bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">03</span>
                    <span className="text-slate-200">configure config via CLI (init)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-indigo-400 font-bold bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">04</span>
                    <span className="text-slate-200">npm run build target</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-indigo-400 font-bold bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">05</span>
                    <span className="text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">06</span>
                    <span className="text-emerald-300 font-medium">firebase hosting deploy!</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-slate-500 text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <p className="font-mono text-[11px] tracking-wide text-slate-400">
            {t.footerText}
          </p>
          <p className="text-[10px] text-slate-600">
            RexDevCyber Setup Systems • All Content Strictly Locked • Responsive Layout Built in Cloud Workspace
          </p>
        </div>
      </footer>
    </div>
  );
}
