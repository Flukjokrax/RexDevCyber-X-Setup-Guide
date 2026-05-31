import React, { useState, useEffect } from 'react';
import { TranslationSet } from '../types';
import { 
  CheckCircle2, 
  Circle, 
  Trophy, 
  Star, 
  Download, 
  Upload, 
  Database, 
  RefreshCw, 
  FileSpreadsheet, 
  Link2, 
  Loader2, 
  LogOut 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { initAuth, googleSignIn, logout } from '../lib/firebaseAuth';
import { 
  createProgressSpreadsheet, 
  syncProgressToSpreadsheet, 
  pullProgressFromSpreadsheet 
} from '../lib/sheetsService';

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

  // Google Sheets integration state
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [spreadsheetId, setSpreadsheetId] = useState<string>(() => {
    try {
      return localStorage.getItem('rexdevcyber_google_sheet_id') || '';
    } catch {
      return '';
    }
  });
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [sheetsError, setSheetsError] = useState<string | null>(null);
  const [sheetsSuccess, setSheetsSuccess] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('rexdevcyber_progress_checklist', JSON.stringify(completedItems));
  }, [completedItems]);

  // Handle auto-clear feedback alerts for JSON imports
  useEffect(() => {
    if (importSuccess || importError) {
      const timer = setTimeout(() => {
        setImportSuccess(false);
        setImportError(null);
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [importSuccess, importError]);

  // Handle auto-clear feedback alerts for Google Sheets
  useEffect(() => {
    if (sheetsSuccess || sheetsError) {
      const timer = setTimeout(() => {
        setSheetsSuccess(null);
        setSheetsError(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [sheetsSuccess, sheetsError]);

  // Listen to Firebase auth state & Google access token
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, currentToken) => {
        setUser(currentUser);
        setToken(currentToken);
        setAuthLoading(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setAuthLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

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
      setSheetsError(null);
      setSheetsSuccess(null);
    }
  };

  const isEn = t.startBtn === 'Get Started';

  // Handle direct local JSON exports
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

  // Handle direct local JSON import
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);

        if (parsed && typeof parsed === 'object' && parsed.app === 'rexdevcyber_progress' && Array.isArray(parsed.completedItems)) {
          const validIds = checklistItems.map(item => item.id);
          const validatedItems = parsed.completedItems.filter((id: any) => typeof id === 'string' && validIds.includes(id));

          setCompletedItems(validatedItems);
          setImportSuccess(true);
          setImportError(null);
        } else {
          setImportError(
            isEn 
              ? 'Invalid backup file format.' 
              : 'รูปแบบไฟล์สำรองระบบไม่ถูกต้อง ไม่สามารถกู้คืนได้'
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
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  // Google Sheets Action: Sign In
  const handleGoogleSignIn = async () => {
    try {
      setSheetsError(null);
      setSheetsSuccess(null);
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setToken(res.accessToken);
        setSheetsSuccess(isEn ? 'Signed in successfully via Google!' : 'ลงชื่อใช้งานบัญชี Google สําเร็จ!');
      }
    } catch (err: any) {
      setSheetsError(err.message || 'Failed to authenticate with Google Sheets.');
    }
  };

  // Google Sheets Action: Sign Out
  const handleGoogleSignOut = async () => {
    try {
      await logout();
      setUser(null);
      setToken(null);
      setSheetsSuccess(isEn ? 'Logged out successfully.' : 'ออกจากระบบกู้คืนแล้ว');
    } catch (err: any) {
      console.error('Sign-out error:', err);
    }
  };

  // Handle sheet ID edit change
  const handleSheetIdChange = (idVal: string) => {
    setSpreadsheetId(idVal);
    localStorage.setItem('rexdevcyber_google_sheet_id', idVal);
  };

  // Google Sheets Action: Create New Spreadsheet and Sync instantly
  const handleCreateAndSync = async () => {
    if (!token) return;
    setIsSyncing(true);
    setSheetsError(null);
    setSheetsSuccess(null);
    try {
      const result = await createProgressSpreadsheet(token, 'RexDevCyber Setup Progress Tracker');
      handleSheetIdChange(result.id);
      
      // Perform immediate sync write
      await syncProgressToSpreadsheet(token, result.id, completedItems, checklistItems);

      setSheetsSuccess(
        isEn
          ? `Successfully created Spreadsheet and synced progress completed!`
          : `สร้างไฟล์สเปรดชีต Google Sheets ใหม่และอัปเดตผลงานประสานความก้าวหน้าแล้ว!`
      );
    } catch (err: any) {
      setSheetsError(err.message || 'Failed to create and sync Google Sheet.');
    } finally {
      setIsSyncing(false);
    }
  };

  // Google Sheets Action: Push progress to spreadsheet
  const handleSyncToSheet = async () => {
    if (!token) return;
    if (!spreadsheetId.trim()) {
      setSheetsError(isEn ? 'Please set/enter a valid Spreadsheet ID first.' : 'กรุณาระบุไอดีของสเปรดชีตสิทธิบัตรก่อนทำการประสานข้อมูล');
      return;
    }

    const confirmed = window.confirm(
      isEn 
        ? "Override Spreadsheet? This action will overwrite cell values in the 'Progress' range with your current local checklist state." 
        : "เขียนทับสเปรดชีต? การกระทำนี้จะเขียนข้อมูลทับในแถบช่วง 'Progress' ด้วยระดับงานปัจจุบันบนหน้าเว็บนี้"
    );
    if (!confirmed) return;

    setIsSyncing(true);
    setSheetsError(null);
    setSheetsSuccess(null);
    try {
      await syncProgressToSpreadsheet(token, spreadsheetId.trim(), completedItems, checklistItems);
      setSheetsSuccess(
        isEn 
          ? 'Successfully updated Google Sheet cells!' 
          : 'ปรับปรุงความก้าวหน้าลงบนเซลล์สเปรดชีต Google Sheets สำเร็จแล้ว!'
      );
    } catch (err: any) {
      setSheetsError(err.message || 'Failed writing data into target Google Sheet.');
    } finally {
      setIsSyncing(false);
    }
  };

  // Google Sheets Action: Pull progress from spreadsheet
  const handlePullFromSheet = async () => {
    if (!token) return;
    if (!spreadsheetId.trim()) {
      setSheetsError(isEn ? 'Please set/enter a valid Spreadsheet ID first.' : 'กรุณาระบุไอดีของไฟล์สเปรดชีตก่อนกู้คืนค่า');
      return;
    }

    setIsSyncing(true);
    setSheetsError(null);
    setSheetsSuccess(null);
    try {
      const pulledCompleted = await pullProgressFromSpreadsheet(token, spreadsheetId.trim());
      
      // Filter out invalid IDs to prevent corruption
      const validIds = checklistItems.map(item => item.id);
      const validated = pulledCompleted.filter(id => validIds.includes(id));

      setCompletedItems(validated);
      setSheetsSuccess(
        isEn
          ? `Successfully loaded progress! Restored ${validated.length} tasks.`
          : `โหลดค่าผลงานเรียบร้อย! กู้คืนสถานะเสร็จสิ้นทั้งหมด ${validated.length} งานจากคลาวด์`
      );
    } catch (err: any) {
      setSheetsError(err.message || 'Failed to read data from Google Sheet. Make sure range is written and is valid.');
    } finally {
      setIsSyncing(false);
    }
  };

  const total = checklistItems.length;
  const completedCount = completedItems.length;
  const percentChange = Math.round((completedCount / total) * 100);

  return (
    <div id="progress" className="py-10 border-t border-white/10">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-2xl">
        
        {/* Progress Header and Row controls */}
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
                className="flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs font-bold animate-pulse"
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

        {/* GOOGLE SHEETS INTEGRATION SYSTEM PANEL */}
        <div className="rounded-2xl border border-indigo-500/15 bg-indigo-950/20 p-5 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Database className="text-indigo-400 shrink-0 animate-pulse" size={16} />
                <span>{isEn ? 'Google Sheets Cloud Sync' : 'ระบบฝากข้อมูลใน Google Sheets Cloud'}</span>
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed max-w-2xl">
                {isEn 
                  ? 'Connect your Google account and save or pull your progress. It synchronizes checklist states elegantly onto a live Spreadsheet.'
                  : 'ประสานสเปรดชีต Google Sheets กับหน้าเว็บ เพื่อจัดตั้ง บันทึก และแบ่งปันข้อมูลแถบเช็คความสมบูรณ์แบบเรียลไทม์'}
              </p>
            </div>

            {user && (
              <button
                onClick={handleGoogleSignOut}
                title={isEn ? "Sign Out Google Sheets" : "ออกจากระบบ Google Sheets"}
                className="flex items-center gap-1.5 px-2 py-1 text-[10px] uppercase font-bold tracking-tight text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/15 border border-red-500/20 rounded-lg cursor-pointer transition-all duration-200"
              >
                <LogOut size={12} />
                <span>{isEn ? 'Sign Out' : 'ออกบัญชี'}</span>
              </button>
            )}
          </div>

          <AnimatePresence>
            {(sheetsSuccess || sheetsError) && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="text-xs"
              >
                {sheetsSuccess ? (
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-xl flex items-center gap-2 font-sans">
                    <CheckCircle2 size={14} className="text-indigo-400 shrink-0" />
                    <span>{sheetsSuccess}</span>
                  </div>
                ) : (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-300 rounded-xl flex items-center gap-2 font-sans">
                    <span className="text-red-400">⚠️</span>
                    <span>{sheetsError}</span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {authLoading ? (
            <div className="flex items-center gap-2 text-slate-500 text-xs py-2 font-mono">
              <Loader2 className="animate-spin text-indigo-400" size={14} />
              <span>Verifying Connection...</span>
            </div>
          ) : !user ? (
            <div className="pt-1 select-none">
              <button
                onClick={handleGoogleSignIn}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white text-slate-900 duration-200 hover:bg-slate-100 font-semibold text-xs shadow-lg shadow-indigo-500/10 active:scale-95 cursor-pointer max-xs:w-full justify-center transition-all border border-transparent"
              >
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4 shrink-0">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                </svg>
                <span>{isEn ? 'Sync via Google Sheets' : 'เชื่อมต่อผ่านบัญชี Google'}</span>
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-12 gap-4 items-end bg-slate-950/40 p-4 border border-white/5 rounded-xl">
              {/* Account details */}
              <div className="md:col-span-4 flex items-center gap-3">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName} referrerPolicy="no-referrer" className="w-10 h-10 rounded-full border border-indigo-500/30" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm">
                    {user.displayName?.charAt(0) || user.email?.charAt(0) || 'G'}
                  </div>
                )}
                <div className="space-y-0.5 min-w-0">
                  <p className="text-xs font-bold text-white truncate">{user.displayName || 'Google Account'}</p>
                  <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                </div>
              </div>

              {/* ID input and actions */}
              <div className="md:col-span-8 space-y-3">
                <div className="grid sm:grid-cols-12 gap-3 items-end">
                  {/* Input field */}
                  <div className="sm:col-span-7 space-y-1.5">
                    <label htmlFor="sheets-id-field" className="text-[10px] font-mono text-slate-400 font-bold uppercase flex items-center gap-1">
                      <Link2 size={10} className="text-indigo-400" />
                      <span>{isEn ? 'Google Sheets ID' : 'รหัสไฟล์ Google Sheet'}</span>
                    </label>
                    <input
                      id="sheets-id-field"
                      type="text"
                      value={spreadsheetId}
                      onChange={(e) => handleSheetIdChange(e.target.value)}
                      placeholder={isEn ? "Paste spreadsheet ID here..." : "วางไอดีสเปรดชีต..."}
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                    />
                  </div>

                  {/* Operational buttons */}
                  <div className="sm:col-span-5 flex gap-2 w-full">
                    <button
                      onClick={handleSyncToSheet}
                      disabled={isSyncing || !spreadsheetId.trim()}
                      className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-500 active:scale-95 disabled:scale-100 disabled:opacity-40 disabled:cursor-not-allowed duration-200 text-white rounded-xl transition-all shadow-md shadow-indigo-500/10 cursor-pointer`}
                      title={isEn ? "Send progress updates up to the sheet" : "ส่งออกข้อมูลทับสเปรดชีต"}
                    >
                      {isSyncing ? (
                        <Loader2 className="animate-spin" size={13} />
                      ) : (
                        <RefreshCw size={13} className="shrink-0" />
                      )}
                      <span>{isEn ? 'Push' : 'ส่งออกชีต'}</span>
                    </button>

                    <button
                      onClick={handlePullFromSheet}
                      disabled={isSyncing || !spreadsheetId.trim()}
                      className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 active:scale-95 disabled:scale-100 disabled:opacity-40 disabled:cursor-not-allowed duration-200 text-white rounded-xl transition-all shadow-md shadow-emerald-500/10 cursor-pointer`}
                      title={isEn ? "Fetch sheet check values to restore local checklist" : "ดึงวิวิวัฒนาการจากชีต"}
                    >
                      {isSyncing ? (
                        <Loader2 className="animate-spin" size={13} />
                      ) : (
                        <FileSpreadsheet size={13} className="shrink-0" />
                      )}
                      <span>{isEn ? 'Pull' : 'ดึงค่าฟื้น'}</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 border-t border-white/5">
                  <span className="text-[10px] text-slate-500 leading-relaxed max-w-[280px]">
                    {isEn 
                      ? "Spreadsheet ID is the key string in your Google Sheet URL" 
                      : "สามารถมองหาไอดีโค้ดสเปรดชีตได้จาก URL หลักของหน้าวิวกูเกิลสเปรดชีต"}
                  </span>
                  
                  <button
                    onClick={handleCreateAndSync}
                    disabled={isSyncing}
                    className="flex items-center gap-1 text-[10px] font-bold text-indigo-400 hover:text-indigo-300 disabled:opacity-40 cursor-pointer select-none"
                  >
                    <span>✦ {isEn ? "Create New Sheet & Sync" : "กดสร้างชีตใหม่เพื่อ Sync ด่วน"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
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
