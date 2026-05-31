import React, { useState, useEffect } from 'react';
import { TranslationSet } from '../types';
import { CheckCircle2, Circle, Trophy, Star, CheckSquare, Square, Download, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProgressTrackerProps {
  t: TranslationSet;
}

interface ChecklistItem {
  id: string;
  category: 'env' | 'dev' | 'crowdin' | 'firebase';
  textTh: string;
  textEn: string;
}

const checklistItems: ChecklistItem[] = [
  { id: 'env-1', category: 'env', textTh: 'ดาวน์โหลดและติดตั้ง Node.js & npm บนเครื่อง', textEn: 'Install stable Node.js & npm environment' },
  { id: 'env-2', category: 'env', textTh: 'รันตรวจสอบรุ่นสัญญาด้วย node -v / npm -v', textEn: 'Validate CLI versions (node -v, npm -v)' },
  { id: 'dev-1', category: 'dev', textTh: 'เรียกประมวลติดตั้งแพจเกจด้วย npm install', textEn: 'Restore dependencies with npm install' },
  { id: 'dev-2', category: 'dev', textTh: 'เปิดใช้เซิร์ฟเวอร์ด้วย npm run dev สรุปเสร็จสิ่่น', textEn: 'Launch local dev server using npm run dev' },
  { id: 'crowdin-1', category: 'crowdin', textTh: 'ลงบัญชี Crowdin และเปิดโฟลเดอร์สำหรับภาษาคู่กรณี', textEn: 'Create accounts and directory paths in Crowdin' },
  { id: 'crowdin-2', category: 'crowdin', textTh: 'จัดเตรียมโครงสร้างไฟล์ crowdin.yml สู่โปรเจ็กต์', textEn: 'Generate and integrate crowdin.yml into root' },
  { id: 'firebase-1', category: 'firebase', textTh: 'เชื่อมผู้ดูบัญชีผ่าน firebase login', textEn: 'Execute global credential sync via firebase login' },
  { id: 'firebase-2', category: 'firebase', textTh: 'คอมไพล์ซอร์สโค้ดสำเร็จด้วย npm run build', textEn: 'Compile static assets with npm run build' },
  { id: 'firebase-3', category: 'firebase', textTh: 'ดำเนินการ deploy ขึ้นอินเตอร์เน็ตด้วย firebase deploy', textEn: 'Upload to secure Hosting with firebase deploy' }
];

export default function ProgressTracker({ t }: ProgressTrackerProps) {
  // Safe initialization using localStorage for persistence
  const [completedItems, setCompletedItems] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('rexdevcyber_progress_checklist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('rexdevcyber_progress_checklist', JSON.stringify(completedItems));
  }, [completedItems]);

  // Handle auto-clear feedback alerts
  useEffect(() => {
    if (importSuccess || importError) {
      const timer = setTimeout(() => {
        setImportSuccess(false);
        setImportError(null);
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [importSuccess, importError]);

  const toggleItem = (id: string) => {
    setCompletedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const resetAll = () => {
    if (window.confirm('Reset progress?')) {
      setCompletedItems([]);
      setImportError(null);
      setImportSuccess(false);
    }
  };

  const isEn = t.startBtn === 'Get Started';

  const handleExport = () => {
    try {
      const dataStr = JSON.stringify({
        app: 'rexdevcyber_progress',
        version: '1.0.0',
        exportedAt: new Date().toISOString(),
        completedItems: completedItems
      }, null, 2);

      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `rexdevcyber_progress_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to export progress', err);
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);

        if (parsed && typeof parsed === 'object' && parsed.app === 'rexdevcyber_progress' && Array.isArray(parsed.completedItems)) {
          // Validate that imported items match valid ids from our checklist
          const validIds = checklistItems.map(item => item.id);
          const validatedItems = parsed.completedItems.filter((id: any) => typeof id === 'string' && validIds.includes(id));

          setCompletedItems(validatedItems);
          setImportSuccess(true);
          setImportError(null);
        } else {
          setImportError(
            isEn 
              ? 'Invalid backup file format.' 
              : 'รูปแบบไฟล์สำรองระบบไม่ถูกต้อง ไม่สามารกู้คืนได้'
          );
          setImportSuccess(false);
        }
      } catch (err) {
        setImportError(
          isEn 
            ? 'Failed to parse JSON file structure.' 
            : 'กู้คืนพาร์สข้อมูลไฟล์ JSON ผิดพลาด'
        );
        setImportSuccess(false);
      }
      // Reset input element value to allow subsequent imports of same file if wanted
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  const total = checklistItems.length;
  const completedCount = completedItems.length;
  const percentChange = Math.round((completedCount / total) * 100);

  return (
    <div id="progress" className="py-10 border-t border-white/10">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-2xl">
        {/* Progress Header and Progress Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-white flex items-center gap-2 font-display">
              <Trophy className="text-yellow-400 shrink-0" size={24} />
              <span>{t.progressTitle}</span>
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              {t.progressDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {completedCount === total ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs font-bold"
              >
                <Star size={13} fill="currentColor" />
                <span>100% Configured</span>
              </motion.div>
            ) : null}

            {/* JSON Export Button */}
            <button
              id="btn-export-progress"
              onClick={handleExport}
              title={isEn ? "Export Progress as JSON" : "ส่งออกประวัติความก้าวหน้าเป็นไฟล์ JSON"}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/15 border border-indigo-500/20 hover:border-indigo-500/30 rounded-xl transition duration-200 cursor-pointer"
            >
              <Download size={13} />
              <span>{isEn ? "Export JSON" : "ส่งออก JSON"}</span>
            </button>

            {/* JSON Import Button */}
            <label
              id="btn-import-progress"
              title={isEn ? "Import JSON file to restore" : "นำเข้าไฟล์ JSON เพื่อกู้คืนความก้าวหน้า"}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 hover:border-emerald-500/30 rounded-xl transition duration-200 cursor-pointer"
            >
              <Upload size={13} strokeWidth={2.5} />
              <span>{isEn ? "Import JSON" : "นำเข้า JSON"}</span>
              <input
                id="input-import-progress-file"
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>

            <button
              onClick={resetAll}
              className="text-xs text-slate-500 hover:text-slate-300 underline font-medium transition cursor-pointer ml-1"
            >
              Reset Guide
            </button>
          </div>
        </div>

        {/* Import Notification Banner Row */}
        <AnimatePresence>
          {(importSuccess || importError) && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: -8 }}
              animate={{ height: 'auto', opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -8 }}
              className="overflow-hidden"
            >
              {importSuccess ? (
                <div role="alert" className="flex items-center gap-2.5 p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-xs text-emerald-300">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>
                    {isEn 
                      ? `Success! Progress restored with ${completedCount} / ${total} tasks completed.` 
                      : `นำเข้าผลสำเร็จ! กู้คืนความก้าวหน้าเรียบร้อยทั้งหมด ${completedCount} จากทั้งหมด ${total} งาน`}
                  </span>
                </div>
              ) : (
                <div role="alert" className="flex items-center gap-2.5 p-3.5 bg-red-500/10 border border-red-500/20 rounded-2xl text-xs text-red-300">
                  <span className="shrink-0 text-red-400">⚠️</span>
                  <span>{importError}</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Progress Indicator */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">Task Completion</span>
            <span className="text-emerald-400 font-bold">{completedCount} / {total} Completed ({percentChange}%)</span>
          </div>
          <div className="h-2.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentChange}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 rounded-full"
            />
          </div>
        </div>

        {/* Organized Checklist Board */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
          {(['env', 'dev', 'crowdin', 'firebase'] as const).map(group => {
            const items = checklistItems.filter(i => i.category === group);
            const groupTitle =
              group === 'env'
                ? '01 - Environment'
                : group === 'dev'
                ? '02 - Local Dev'
                : group === 'crowdin'
                ? '03 - Translations'
                : '04 - Cloud Deploy';

            const activeTextClass =
              group === 'env'
                ? 'text-indigo-400'
                : group === 'dev'
                ? 'text-amber-400'
                : group === 'crowdin'
                ? 'text-pink-400'
                : 'text-emerald-400';

            return (
              <div
                key={group}
                className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-5 flex flex-col justify-between hover:border-white/20 hover:bg-white/10 transition-all duration-300 shadow-md"
              >
                <div>
                  <h4 className={`text-xs font-mono font-bold uppercase tracking-wider mb-3 ${activeTextClass}`}>
                    {groupTitle}
                  </h4>
                  <div className="space-y-2.5">
                    {items.map(item => {
                      const isChecked = completedItems.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleItem(item.id)}
                          className="group flex items-start gap-2.5 cursor-pointer text-xs leading-relaxed select-none"
                        >
                          <div className="shrink-0 mt-0.5 text-slate-500 group-hover:text-white transition-all">
                            {isChecked ? (
                              <CheckCircle2 size={15} className="text-emerald-400" />
                            ) : (
                              <Circle size={15} />
                            )}
                          </div>
                          <span
                            className={`font-sans transition-all ${
                              isChecked
                                ? 'line-through text-slate-500 italic'
                                : 'text-slate-300 group-hover:text-white'
                            }`}
                          >
                            {/* Determine language dynamically */}
                            {localStorage.getItem('rexdevcyber_lang') === 'en' ? item.textEn : item.textTh}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
