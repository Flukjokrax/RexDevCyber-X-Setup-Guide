import React, { useState } from 'react';
import { TranslationSet } from '../types';
import { Languages, Menu, X, Terminal, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentLang: 'th' | 'en';
  setLang: (lang: 'th' | 'en') => void;
  t: TranslationSet;
}

export default function Navbar({ currentLang, setLang, t }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  const selectLanguage = (lang: 'th' | 'en') => {
    setLang(lang);
    setShowLangMenu(false);
    // Trigger checklist redraw
    localStorage.setItem('rexdevcyber_lang', lang);
  };

  return (
    <header className="sticky top-0 z-50 h-20 border-b border-white/10 bg-slate-900/40 backdrop-blur-xl select-none flex items-center">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-10">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center font-black text-xl text-slate-950 font-display shadow-lg shadow-indigo-500/10 shrink-0">
              RX
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white font-display">
                {t.brand}
              </h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">
                {t.subtitle}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400 font-sans">
            <button
              onClick={() => scrollToSection('overview')}
              className="hover:text-emerald-400 transition-colors uppercase tracking-wider text-xs cursor-pointer"
            >
              {t.navOverview}
            </button>
            <button
              onClick={() => scrollToSection('steps')}
              className="hover:text-emerald-400 transition-colors uppercase tracking-wider text-xs cursor-pointer"
            >
              {t.navSteps}
            </button>
            <button
              onClick={() => scrollToSection('commands')}
              className="hover:text-emerald-400 transition-colors uppercase tracking-wider text-xs cursor-pointer"
            >
              {t.navCommands}
            </button>
            <button
              onClick={() => scrollToSection('deploy')}
              className="hover:text-emerald-400 transition-colors uppercase tracking-wider text-xs cursor-pointer"
            >
              {t.navDeploy}
            </button>

            {/* Language dropdown button */}
            <div className="relative border-l border-white/10 pl-4 flex items-center h-5">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white transition-all hover:bg-white/10 font-mono text-xs cursor-pointer"
              >
                <Languages size={13} className="text-indigo-400" />
                <span>{currentLang === 'th' ? 'TH' : 'EN'}</span>
                <ChevronDown size={12} className={`transition-transform duration-200 ${showLangMenu ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showLangMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-36 w-32 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/10 p-1.5 shadow-2xl z-50 text-xs font-mono"
                    >
                      <button
                        onClick={() => selectLanguage('th')}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-white/5 transition flex items-center justify-between cursor-pointer ${
                          currentLang === 'th' ? 'text-emerald-400 font-bold' : 'text-slate-300'
                        }`}
                      >
                        <span>ภาษาไทย</span>
                        {currentLang === 'th' && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>}
                      </button>
                      <button
                        onClick={() => selectLanguage('en')}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-white/5 transition flex items-center justify-between cursor-pointer ${
                          currentLang === 'en' ? 'text-emerald-400 font-bold' : 'text-slate-300'
                        }`}
                      >
                        <span>English</span>
                        {currentLang === 'en' && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>}
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Right Controls */}
          <div className="md:hidden flex items-center gap-2">
            {/* Direct lang switcher for quick screen sizes */}
            <button
              onClick={() => selectLanguage(currentLang === 'th' ? 'en' : 'th')}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white flex items-center gap-1 text-[11px] font-mono cursor-pointer"
            >
              <Languages size={12} />
              <span>{currentLang === 'th' ? 'TH' : 'EN'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-white/10 bg-slate-950 px-4 py-4 space-y-2 text-sm select-none"
          >
            <button
              onClick={() => scrollToSection('overview')}
              className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 transition cursor-pointer"
            >
              {t.navOverview}
            </button>
            <button
              onClick={() => scrollToSection('steps')}
              className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 transition cursor-pointer"
            >
              {t.navSteps}
            </button>
            <button
              onClick={() => scrollToSection('commands')}
              className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 transition cursor-pointer"
            >
              {t.navCommands}
            </button>
            <button
              onClick={() => scrollToSection('deploy')}
              className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 transition cursor-pointer"
            >
              {t.navDeploy}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
