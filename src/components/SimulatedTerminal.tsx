import React, { useState, useRef, useEffect } from 'react';
import { Command, TranslationSet } from '../types';
import { Play, Copy, Check, Terminal as TerminalIcon, RotateCcw, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SimulatedTerminalProps {
  commands: Command[];
  t: TranslationSet;
}

export default function SimulatedTerminal({ commands, t }: SimulatedTerminalProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'check' | 'install' | 'firebase'>('all');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentRunningCmd, setCurrentRunningCmd] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Terminal session command history states
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [tempInput, setTempInput] = useState<string>('');
  const [commandInput, setCommandInput] = useState<string>('');

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredCommands = commands.filter(cmd => {
    if (activeTab === 'all') return true;
    return cmd.category === activeTab;
  });

  const addCommandToHistory = (commandText: string) => {
    if (!commandText.trim()) return;
    setCommandHistory(prev => {
      // Avoid duplicate consecutive entries to match standard unix shell behavior
      if (prev.length > 0 && prev[prev.length - 1] === commandText.trim()) {
        return prev;
      }
      return [...prev, commandText.trim()];
    });
  };

  const executeCommandString = (commandText: string) => {
    const trimmed = commandText.trim();
    if (!trimmed) return;

    if (isRunning) return;
    setIsRunning(true);

    // Save running command to history and clear cursors
    addCommandToHistory(trimmed);
    setHistoryIndex(-1);
    setTempInput('');

    // Append command invocation prompt log
    setTerminalLogs(prev => [...prev, `rx-developer@cyber-x:~ $ ${trimmed}`]);

    // Attempt matching with existing mock database
    const matchedCmd = commands.find(c => c.command.trim().toLowerCase() === trimmed.toLowerCase());

    setTimeout(() => {
      const lower = trimmed.toLowerCase();
      if (lower === 'clear') {
        setTerminalLogs([]);
        setIsRunning(false);
        return;
      }

      if (lower === 'help') {
        const helpLines = [
          'RexDevCyber Sim-Terminal v1.0.4 - Command Help Registry',
          '======================================================',
          'You can run any of the following interactive commands:',
          ...commands.map(c => `  - ${c.command} : ${c.description}`),
          'Other simulator utilities:',
          '  - clear : Clear the terminal logs',
          '  - help  : Display this helper menu',
          ''
        ];
        setTerminalLogs(prev => [...prev, ...helpLines]);
        setIsRunning(false);
        return;
      }

      if (matchedCmd) {
        setCurrentRunningCmd(matchedCmd.id);
        if (matchedCmd.mockOutput) {
          const lines = matchedCmd.mockOutput.split('\n');
          setTerminalLogs(prev => [...prev, ...lines, '']);
        } else {
          setTerminalLogs(prev => [...prev, 'Command executed successfully.', '']);
        }
        setCurrentRunningCmd(null);
      } else {
        const fallbackLines = [
          `bash: command not found: ${trimmed}`,
          `Type 'help' to check the list of simulated commands.`,
          ''
        ];
        setTerminalLogs(prev => [...prev, ...fallbackLines]);
      }
      setIsRunning(false);
    }, 850);
  };

  const runCommand = (cmd: Command) => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentRunningCmd(cmd.id);

    // Add command to navigation history as well for quick accessibility
    addCommandToHistory(cmd.command);
    setHistoryIndex(-1);
    setTempInput('');

    // Add command input log
    setTerminalLogs(prev => [...prev, `rx-developer@cyber-x:~ $ ${cmd.command}`]);

    // Simulate thinking/running delay
    setTimeout(() => {
      if (cmd.mockOutput) {
        // Split output by newline and push dynamically or all at once
        const lines = cmd.mockOutput.split('\n');
        setTerminalLogs(prev => [...prev, ...lines, '']);
      } else {
        setTerminalLogs(prev => [...prev, 'Command executed successfully.', '']);
      }
      setIsRunning(false);
      setCurrentRunningCmd(null);
    }, 850);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Auto-scroll terminal to bottom when logs are added
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs, commandInput]);

  const clearTerminal = () => {
    setTerminalLogs([]);
    setHistoryIndex(-1);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim() || isRunning) return;
    const textToExecute = commandInput;
    setCommandInput('');
    executeCommandString(textToExecute);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;

      let newIndex = historyIndex;
      if (historyIndex === -1) {
        setTempInput(commandInput);
        newIndex = commandHistory.length - 1;
      } else if (historyIndex > 0) {
        newIndex = historyIndex - 1;
      } else {
        newIndex = 0;
      }

      setHistoryIndex(newIndex);
      setCommandInput(commandHistory[newIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;

      if (historyIndex === commandHistory.length - 1) {
        setHistoryIndex(-1);
        setCommandInput(tempInput);
      } else {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setCommandInput(commandHistory[newIndex]);
      }
    }
  };

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div id="commands" className="py-12 border-t border-white/10">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 text-xs font-mono mb-3">
          <TerminalIcon size={12} />
          <span>Interactive Playground</span>
        </div>
        <h2 className="text-3xl font-extrabold font-display tracking-tight text-white">
          {t.cmdPlaygroundTitle}
        </h2>
        <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
          {t.cmdPlaygroundDesc}
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Commands Selection Shelf (Left Column - 5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Tab Categories */}
          <div className="flex flex-wrap gap-1 p-1 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 text-xs text-slate-400 font-mono">
            {(['all', 'check', 'install', 'firebase'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-2.5 py-1.5 rounded-lg transition-all capitalize cursor-pointer ${
                  activeTab === tab
                    ? 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-500/15'
                    : 'hover:text-slate-200 hover:bg-white/10'
                }`}
              >
                {tab === 'all' ? 'All' : tab === 'check' ? 'Verify' : tab === 'install' ? 'Setup' : 'FB CLI'}
              </button>
            ))}
          </div>

          {/* Command Cards List */}
          <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1 select-none scrollbar-thin scrollbar-thumb-slate-800">
            {filteredCommands.map(cmd => (
              <div
                key={cmd.id}
                className="group relative rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 transition-all duration-200 hover:bg-white/10 hover:border-indigo-500/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono bg-white/5 text-slate-400 border border-white/10 mb-1">
                      {cmd.category}
                    </span>
                    <h4 className="text-emerald-400 font-mono text-xs sm:text-sm font-semibold select-all mt-1">
                      {cmd.command}
                    </h4>
                    <p className="text-slate-400 text-xs mt-1 font-sans">
                      {cmd.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => copyToClipboard(cmd.command, cmd.id)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
                      title={t.copyBtn}
                    >
                      {copiedId === cmd.id ? (
                        <Check size={14} className="text-emerald-400" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>

                    <button
                      onClick={() => runCommand(cmd)}
                      disabled={isRunning}
                      className={`p-2 rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        isRunning
                          ? 'bg-white/5 text-slate-600 cursor-not-allowed'
                          : 'bg-indigo-500/20 hover:bg-indigo-500/35 text-indigo-300 hover:text-white'
                      }`}
                      title={t.runBtn}
                    >
                      {currentRunningCmd === cmd.id ? (
                        <span className="h-3.5 w-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></span>
                      ) : (
                        <Play size={13} fill="currentColor" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Micro instructions overlay */}
                <div className="absolute right-3 bottom-1.5 opacity-0 group-hover:opacity-100 transition-opacity text-[9px] text-slate-500 font-mono">
                  Double-click CLI text to select
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Interactive Terminal (Right Column - 7 cols) */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden shadow-2xl">
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10 font-mono text-xs select-none">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500 inline-block"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500 inline-block"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-green-500 inline-block"></span>
              <span className="text-slate-400 font-medium ml-2">{t.terminalHeader}</span>
            </div>

            <div className="flex items-center gap-3">
              {isRunning && (
                <div className="flex items-center gap-1 text-[11px] text-indigo-400 font-mono">
                  <span className="animate-pulse">Processing...</span>
                </div>
              )}
              {terminalLogs.length > 0 && (
                <button
                  onClick={clearTerminal}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <RotateCcw size={11} />
                  <span>Clear logs</span>
                </button>
              )}
            </div>
          </div>

          {/* Terminal Shell Body - Frosted Overlay */}
          <div
            onClick={handleTerminalClick}
            className="p-5 font-mono text-xs overflow-y-auto h-[480px] bg-slate-950/40 backdrop-blur-md scrollbar-thin scrollbar-thumb-slate-800 flex flex-col justify-between cursor-text"
          >
            <div className="space-y-1.5 flex-1 flex flex-col justify-between">
              <div>
                {terminalLogs.length === 0 ? (
                  <div className="text-slate-500 italic py-8 flex flex-col items-center justify-center text-center gap-3 h-full select-none">
                    <TerminalIcon size={40} className="text-slate-800 opacity-80" />
                    <p className="max-w-md font-sans text-sm">
                      {t.terminalPlaceholder}
                    </p>
                  </div>
                ) : (
                  terminalLogs.map((log, idx) => {
                    let textStyle = 'text-slate-300';
                    if (log.startsWith('rx-developer')) {
                      textStyle = 'text-white font-medium mt-3 first:mt-0';
                    } else if (log.startsWith('✔ ') || log.includes('Success!') || log.includes('complete!')) {
                      textStyle = 'text-emerald-400 font-medium';
                    } else if (log.startsWith('✖ ') || log.includes('Error:')) {
                      textStyle = 'text-red-400 font-medium animate-pulse';
                    } else if (log.startsWith('> ') || log.startsWith('  ➜')) {
                      textStyle = 'text-indigo-400 font-bold';
                    } else if (log.startsWith('(')) {
                      textStyle = 'text-slate-500 italic';
                      log = `  ${log}`;
                    }
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.15 }}
                        className={`whitespace-pre-wrap leading-relaxed ${textStyle}`}
                      >
                        {log}
                      </motion.div>
                    );
                  })
                )}
                {isRunning && (
                  <div className="flex items-center gap-1 text-indigo-400 mt-2">
                    <span className="animate-ping h-1.5 w-1.5 rounded-full bg-indigo-400 inline-block mr-1"></span>
                    <span>$ running script operations...</span>
                  </div>
                )}
              </div>

              {/* Active command line interface */}
              <form onSubmit={handleCommandSubmit} className="flex items-center gap-1.5 mt-4 pt-2 border-t border-white/5 font-mono text-xs text-white">
                <span className="text-emerald-400 font-bold shrink-0">rx-developer@cyber-x:~ $</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isRunning}
                  className="flex-1 bg-transparent border-none outline-none text-emerald-300 font-mono focus:ring-0 focus:border-transparent focus:outline-none shadow-none p-0 text-xs placeholder:text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed selection:bg-emerald-500/20"
                  placeholder={isRunning ? "Running pipeline..." : "Type command (e.g. npm install) or press ↑/↓..."}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                />
              </form>

              <div ref={terminalEndRef} />
            </div>

            {terminalLogs.length > 0 && !isRunning && (
              <div className="border-t border-white/5 pt-3 mt-4 text-[10px] text-slate-500 flex items-center justify-between font-sans select-none">
                <span>SIMULATOR CONSOLE IS INTEGRATED</span>
                <span>UTC RECORDED</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
