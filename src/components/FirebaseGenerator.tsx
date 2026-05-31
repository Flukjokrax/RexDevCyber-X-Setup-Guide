import React, { useState } from 'react';
import { TranslationSet } from '../types';
import { Settings, Copy, Check, Info, Server } from 'lucide-react';
import { motion } from 'motion/react';

interface FirebaseGeneratorProps {
  t: TranslationSet;
}

export default function FirebaseGenerator({ t }: FirebaseGeneratorProps) {
  const [publicDir, setPublicDir] = useState('dist');
  const [isSpa, setIsSpa] = useState(true);
  const [projectId, setProjectId] = useState('rexdevcyber-prod-9a');
  const [activeTab, setActiveTab] = useState<'firebase' | 'firebaserc'>('firebase');
  const [copied, setCopied] = useState(false);

  // Generate perfect firebase.json structure
  const firebaseJson = JSON.stringify({
    hosting: {
      public: publicDir || 'dist',
      ignore: [
        'firebase.json',
        '**/.*',
        '**/node_modules/**'
      ],
      rewrites: isSpa ? [
        {
          source: '**',
          destination: '/index.html'
        }
      ] : []
    }
  }, null, 2);

  // Generate .firebaserc structure
  const firebasercJson = JSON.stringify({
    projects: {
      default: projectId || 'rexdevcyber-prod-9a'
    }
  }, null, 2);

  const getActiveCode = () => {
    return activeTab === 'firebase' ? firebaseJson : firebasercJson;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getActiveCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-2xl">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-emerald-500/15 text-emerald-400 rounded-2xl border border-emerald-500/20">
          <Server size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white font-display">{t.firebaseGeneratorTitle}</h3>
          <p className="text-slate-400 text-sm mt-1">{t.firebaseGeneratorDesc}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        {/* Input Parameters Form */}
        <div className="space-y-4 font-sans">
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.firebaseProjectLabel}
            </label>
            <input
              type="text"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              placeholder="e.g. rexdevcyber-prod-9a"
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 text-white font-mono text-sm focus:outline-none focus:border-indigo-500 transition-all duration-200"
              id="fb-project-id"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.firebaseHostingDirLabel}
            </label>
            <input
              type="text"
              value={publicDir}
              onChange={(e) => setPublicDir(e.target.value)}
              placeholder="e.g. dist"
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 text-white font-mono text-sm focus:outline-none focus:border-indigo-500 transition-all duration-200"
              id="fb-public-dir"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl">
            <div>
              <span className="block text-sm font-semibold text-white">
                Single Page Application (SPA)
              </span>
              <span className="text-xs text-slate-400 block mt-0.5">
                {t.firebaseSpaLabel}
              </span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isSpa}
                onChange={(e) => setIsSpa(e.target.checked)}
                className="sr-only peer"
                id="spa-toggle"
              />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white peer-checked:after:border-white"></div>
            </label>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-xs text-emerald-300 leading-relaxed flex items-start gap-3">
            <Info size={16} className="shrink-0 mt-0.5 text-emerald-400" />
            <div>
              <strong>Production Rule:</strong> Under standard Firebase builds, directories like <code className="bg-indigo-950/60 px-1 py-0.5 rounded text-emerald-400 font-mono">dist</code> contain index.html, JS resources, and CSS styling elements compiled by Vite.
            </div>
          </div>
        </div>

        {/* Dynamic code preview */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl text-xs text-slate-400 font-mono">
              <button
                onClick={() => { setActiveTab('firebase'); setCopied(false); }}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'firebase'
                    ? 'bg-emerald-600 text-white font-bold'
                    : 'hover:text-slate-200 hover:bg-white/10'
                }`}
              >
                firebase.json
              </button>
              <button
                onClick={() => { setActiveTab('firebaserc'); setCopied(false); }}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'firebaserc'
                    ? 'bg-emerald-600 text-white font-bold'
                    : 'hover:text-slate-200 hover:bg-white/10'
                }`}
              >
                .firebaserc
              </button>
            </div>

            <button
              onClick={copyToClipboard}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-mono text-xs font-bold transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={12} />
                  <span>{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy file</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-2xl bg-slate-950/50 backdrop-blur-md border border-white/10 p-5 font-mono text-xs text-emerald-300 overflow-x-auto min-h-[200px] leading-relaxed select-all shadow-inner">
            {getActiveCode().split('\n').map((line, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2">
                <span className="col-span-1 text-slate-600 text-right select-none">{idx + 1}</span>
                <span className="col-span-11 whitespace-pre">{line}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
