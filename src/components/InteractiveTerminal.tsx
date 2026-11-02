import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { INTERACTIVE_TERMINAL_COMMANDS, PERSONAL_INFO } from '../data/portfolioData'
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, Copy, Check, RotateCcw } from 'lucide-react'
import { sound } from '../utils/audio'
import { CardTilt } from './CardTilt'

interface HistoryEntry {
  command: string
  output: string
  isError?: boolean
}

export const InteractiveTerminal: React.FC = () => {
  const [inputVal, setInputVal] = useState('')
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      command: 'whoami',
      output: INTERACTIVE_TERMINAL_COMMANDS['whoami']
    },
    {
      command: 'skills',
      output: INTERACTIVE_TERMINAL_COMMANDS['skills']
    }
  ])
  const terminalEndRef = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)

  const quickCommands = ['help', 'ethics', 'trebirth', 'meetmux', 'northgate', 'deadchick', 'lor', 'contact', 'resume']

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    sound.playClick(600)

    if (trimmed === 'clear') {
      setHistory([])
      setInputVal('')
      return
    }

    let output = INTERACTIVE_TERMINAL_COMMANDS[trimmed]
    let isError = false

    if (!output) {
      output = `Command not recognized: '${trimmed}'. Type 'help' for available commands.`
      isError = true
    }

    setHistory(prev => [...prev, { command: trimmed, output, isError }])
    setInputVal('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal)
    }
  }

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const copyTerminalOutput = () => {
    sound.playSuccess()
    const text = history.map(h => `$ ${h.command}\n${h.output}`).join('\n\n')
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="terminal" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono text-xs mb-3">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>CHAPTER 06 // INTERACTIVE SHELL</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Inspect My Architecture via Terminal
          </h2>
          <p className="text-slate-400 text-xs font-mono mt-2">
            Type commands or click quick prompts below to query production facts and systems.
          </p>
        </motion.div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <span className="text-xs font-mono text-slate-400 mr-2">Quick chips:</span>
          {quickCommands.map((cmd) => (
            <button
              key={cmd}
              onClick={() => executeCommand(cmd)}
              data-cursor-text="RUN"
              className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-500/40 hover:bg-cyan-500/10 text-cyan-300 text-xs font-mono transition-all hover:scale-105 active:scale-95"
            >
              ${cmd}
            </button>
          ))}
        </div>

        {/* Terminal Window Box with 3D Tilt */}
        <CardTilt maxTilt={4}>
          <div className="glass-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
            
            {/* Terminal Window Header Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0a0d14] border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="font-mono text-xs text-slate-400 ml-2">
                  sahil@vit-ap:~/portfolio (zsh)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyTerminalOutput}
                  className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1 px-2 py-0.5 rounded hover:bg-white/5 transition-colors"
                  title="Copy terminal session"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  onClick={() => setHistory([])}
                  className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1 px-2 py-0.5 rounded hover:bg-white/5 transition-colors"
                  title="Reset terminal"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            <div className="p-5 font-mono text-xs sm:text-sm bg-[#06080d]/95 min-h-[300px] max-h-[460px] overflow-y-auto space-y-4">
              
              {/* History Output */}
              {history.map((item, idx) => (
                <div key={idx} className="space-y-1.5 animate-in fade-in duration-150">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-cyan-400 font-bold">sahil@vit-ap:~$</span>
                    <span className="text-white font-medium">{item.command}</span>
                  </div>
                  <div className={`whitespace-pre-wrap leading-relaxed pl-4 border-l-2 ${
                    item.isError 
                      ? 'border-rose-500/50 text-rose-300' 
                      : 'border-cyan-500/30 text-slate-300'
                  }`}>
                    {item.output}
                  </div>
                </div>
              ))}

              {/* Active Command Input Line */}
              <div className="flex items-center gap-2 pt-2">
                <span className="text-cyan-400 font-bold shrink-0">sahil@vit-ap:~$</span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type command (e.g. 'help', 'trebirth', 'deadchick')..."
                  className="w-full bg-transparent text-white focus:outline-none placeholder-slate-600 font-mono"
                  autoComplete="off"
                  spellCheck="false"
                />
                <button
                  onClick={() => executeCommand(inputVal)}
                  className="p-1 rounded bg-white/5 hover:bg-cyan-500/20 text-cyan-300 transition-colors"
                >
                  <CornerDownLeft className="w-3.5 h-3.5" />
                </button>
              </div>

              <div ref={terminalEndRef} />
            </div>

          </div>
        </CardTilt>

      </div>
    </section>
  )
}
