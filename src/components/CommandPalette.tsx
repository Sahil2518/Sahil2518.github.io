import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ArrowUpRight, Download, Mail, ExternalLink, Code2, Award, Briefcase, Sparkles, X } from 'lucide-react'
import { sound } from '../utils/audio'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  onCopyEmail: () => void
}

interface CommandItem {
  id: string
  title: string
  subtitle: string
  icon: React.ReactNode
  category: 'Navigation' | 'Actions' | 'Projects' | 'Social'
  action: () => void
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onCopyEmail }) => {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollTo = (id: string) => {
    onClose()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const items: CommandItem[] = [
    {
      id: 'nav-about',
      title: 'About Sahil',
      subtitle: 'Background, education at VIT-AP, and core focus',
      icon: <Sparkles className="w-4 h-4 text-zinc-400" />,
      category: 'Navigation',
      action: () => scrollTo('about'),
    },
    {
      id: 'nav-experience',
      title: 'Work Experience',
      subtitle: 'Trebirth CV internship, Meetmux adaptive ML, and LOR',
      icon: <Briefcase className="w-4 h-4 text-zinc-400" />,
      category: 'Navigation',
      action: () => scrollTo('experience'),
    },
    {
      id: 'nav-principles',
      title: 'Engineering Principles',
      subtitle: 'Data pipelines, mathematical bounds, edge constraints',
      icon: <Code2 className="w-4 h-4 text-zinc-400" />,
      category: 'Navigation',
      action: () => scrollTo('principles'),
    },
    {
      id: 'nav-projects',
      title: 'Selected Projects',
      subtitle: 'Northgate Quant, DeadChickDetector, PlaceMux, and more',
      icon: <Code2 className="w-4 h-4 text-zinc-400" />,
      category: 'Navigation',
      action: () => scrollTo('projects'),
    },
    {
      id: 'nav-skills',
      title: 'Technical Skills Matrix',
      subtitle: 'PyTorch, YOLOv8s, ONNX, FastAPI, Thompson Sampling',
      icon: <Sparkles className="w-4 h-4 text-zinc-400" />,
      category: 'Navigation',
      action: () => scrollTo('skills'),
    },
    {
      id: 'action-resume',
      title: 'Download Verified Resume (PDF)',
      subtitle: 'Contains full verified internship & project record',
      icon: <Download className="w-4 h-4 text-emerald-400" />,
      category: 'Actions',
      action: () => {
        onClose()
        const link = document.createElement('a')
        link.href = '/Sahil_Agarwal_AI_Engineer_Resume.pdf'
        link.download = 'Sahil_Agarwal_AI_Engineer_Resume.pdf'
        link.click()
      },
    },
    {
      id: 'action-email',
      title: 'Copy Email Address',
      subtitle: 'sahilagarwal1691@gmail.com',
      icon: <Mail className="w-4 h-4 text-cyan-400" />,
      category: 'Actions',
      action: () => {
        onClose()
        onCopyEmail()
      },
    },
    {
      id: 'proj-deadchick',
      title: 'DeadChickDetector (Trebirth)',
      subtitle: '96.20% F1 industrial edge CV pipeline on YOLOv8s',
      icon: <Award className="w-4 h-4 text-amber-400" />,
      category: 'Projects',
      action: () => {
        window.open('https://github.com/Sahil2518/DeadChickDetector', '_blank')
        onClose()
      },
    },
    {
      id: 'proj-northgate',
      title: 'Northgate AI Quant Terminal',
      subtitle: '8-model benchmark & Markowitz portfolio optimization (<45ms)',
      icon: <Code2 className="w-4 h-4 text-purple-400" />,
      category: 'Projects',
      action: () => {
        window.open('https://github.com/Sahil2518/Northgate-AI-Stock-Predictor', '_blank')
        onClose()
      },
    },
    {
      id: 'social-github',
      title: 'GitHub Profile',
      subtitle: '18+ public machine learning and systems repositories',
      icon: <ExternalLink className="w-4 h-4 text-zinc-400" />,
      category: 'Social',
      action: () => {
        window.open('https://github.com/Sahil2518', '_blank')
        onClose()
      },
    },
    {
      id: 'social-linkedin',
      title: 'LinkedIn Profile',
      subtitle: 'Professional network and academic background',
      icon: <ExternalLink className="w-4 h-4 text-zinc-400" />,
      category: 'Social',
      action: () => {
        window.open('https://linkedin.com/in/sahil-agarwal-733347273', '_blank')
        onClose()
      },
    },
  ]

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1))
        sound.playClick(650, 0.02)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1))
        sound.playClick(650, 0.02)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (filteredItems[selectedIndex]) {
          sound.playSuccess()
          filteredItems[selectedIndex].action()
        }
      } else if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filteredItems, selectedIndex, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Card with Cyber-Gothic Border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#0a0510] border border-orange-500/40 rounded-2xl shadow-[0_0_50px_rgba(249,115,22,0.25)] overflow-hidden z-10 flex flex-col max-h-[75vh]"
          >
            {/* Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-orange-500/20 bg-orange-950/20">
              <Search className="w-4 h-4 text-orange-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                autoFocus
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none font-mono"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="text-zinc-500 hover:text-orange-400 p-1 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <span className="text-[10px] font-mono text-orange-400 border border-orange-500/40 px-2 py-0.5 rounded shrink-0 bg-orange-950/40 font-bold">
                ESC
              </span>
            </div>

            {/* List */}
            <div className="overflow-y-auto p-2.5 divide-y divide-zinc-900/60">
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-xs text-zinc-500 font-mono">
                  No matching commands found.
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const isSelected = idx === selectedIndex
                  return (
                    <div
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        sound.playSuccess()
                        item.action()
                      }}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-orange-950/80 via-purple-950/60 to-zinc-950 text-white border border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.2)]'
                          : 'text-zinc-300 hover:bg-zinc-900/40'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 shrink-0 shadow-sm">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{item.title}</div>
                          <div className="text-[11px] text-zinc-400 truncate">{item.subtitle}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-orange-400/90 ml-3 shrink-0 font-semibold bg-orange-950/40 px-2 py-0.5 rounded border border-orange-500/30">
                        {item.category}
                      </span>
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 bg-black/80 border-t border-orange-500/20 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
              <div className="flex items-center gap-3">
                <span className="text-orange-400 font-semibold">↑↓ Navigate</span>
                <span className="text-purple-400 font-semibold">↵ Select</span>
                <span className="text-zinc-500">ESC Close</span>
              </div>
              <div className="text-orange-400/80 font-bold">Sahil Agarwal · Portfolio</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
