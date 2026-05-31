import React, { useState } from 'react';
import { TranslationSet } from '../types';
import { FileCode, Copy, Check, Info, Library } from 'lucide-react';
import { motion } from 'motion/react';

interface CrowdinGeneratorProps {
  t: TranslationSet;
}

export default function CrowdinGenerator({ t }: CrowdinGeneratorProps) {
  const [projectId, setProjectId] = useState('rexdevcyber-x');
  const [tokenEnv, setTokenEnv] = useState('CROWDIN_PERSONAL_TOKEN');
  const [sourcePath, setSourcePath] = useState('/src/locales/th.json');
  const [translationPattern, setTranslationPattern] = useState('/src/locales/%three_letters_code%.json');
  const [copied, setCopied] = useState(false);

  // Generate perfect crowdin.yml syntax
  const generatedYml = `# Crowdin CLI configuration file
# Generated interactively via RexDevCyber X Setup Guide Assistant

project_id: "${projectId || 'rexdevcyber-x'}"
api_token_env: "${tokenEnv || 'CROWDIN_PERSONAL_TOKEN'}"
base_path: "."

files:
  - source: "${sourcePath || '/src/locales/th.json'}"
    translation: "${translationPattern || '/src/locales/%two_letters_code%.json'}"
    languages_mapping:
      two_letters_code:
        th: "th"
        en: "en"
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedYml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-2xl">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-indigo-500/15 text-indigo-400 rounded-2xl border border-indigo-500/20">
          <Library size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white font-display">{t.configGeneratorTab}</h3>
          <p className="text-slate-400 text-sm mt-1">{t.crowdinGuideDesc}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        {/* Input Parameters Form */}
        <div className="space-y-4 font-sans">
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.projectNameLabel}
            </label>
            <input
              type="text"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              placeholder="e.g. rexdevcyber-x"
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 text-white font-mono text-sm focus:outline-none focus:border-indigo-500 transition-all duration-200"
              id="crowdin-project-id"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.projectApiKeyLabel}
            </label>
            <input
              type="text"
              value={tokenEnv}
              onChange={(e) => setTokenEnv(e.target.value)}
              placeholder="e.g. CROWDIN_API_KEY"
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 text-white font-mono text-sm focus:outline-none focus:border-indigo-500 transition-all duration-200"
              id="crowdin-token-env"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.sourceFilesLabel}
            </label>
            <input
              type="text"
              value={sourcePath}
              onChange={(e) => setSourcePath(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 text-white font-mono text-sm focus:outline-none focus:border-indigo-500 transition-all duration-200"
              id="crowdin-source-path"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              Translation Pattern (รหัสจัดเก็บรหัสแปล)
            </label>
            <input
              type="text"
              value={translationPattern}
              onChange={(e) => setTranslationPattern(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 text-white font-mono text-sm focus:outline-none focus:border-indigo-500 transition-all duration-200"
              id="crowdin-translation-pattern"
            />
          </div>

          <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 text-xs text-indigo-300 leading-relaxed flex items-start gap-3">
            <Info size={16} className="shrink-0 mt-0.5 text-indigo-400" />
            <div>
              <strong>Quick Tip:</strong> Use <code className="bg-indigo-950/60 px-1 py-0.5 rounded text-emerald-400 font-mono">%two_letters_code%</code> or <code className="bg-indigo-950/60 px-1 py-0.5 rounded text-emerald-400 font-mono">%three_letters_code%</code>. Crowdin CLI replaces it dynamically with downloaded target language codes.
            </div>
          </div>
        </div>

        {/* Dynamic code preview */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 font-sans">
              crowdin.yml Preview
            </span>
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-medium transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={12} />
                  <span>{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy Configuration</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-2xl bg-slate-950/50 backdrop-blur-md border border-white/10 p-5 font-mono text-xs text-emerald-300 overflow-x-auto min-h-[290px] leading-relaxed select-all shadow-inner">
            {generatedYml.split('\n').map((line, idx) => (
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
