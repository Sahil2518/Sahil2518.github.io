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

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#0f1115] border border-zinc-800 rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[75vh]"
          >
            {/* Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800/80">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                autoFocus
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="text-zinc-500 hover:text-zinc-300 p-1 rounded"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <span className="text-[10px] font-mono text-zinc-500 border border-zinc-800 px-1.5 py-0.5 rounded shrink-0">
                ESC
              </span>
            </div>

            {/* List */}
            <div className="overflow-y-auto p-2 divide-y divide-zinc-900">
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
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-zinc-800/90 text-white'
                          : 'text-zinc-300 hover:bg-zinc-800/40'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-1.5 rounded-md bg-zinc-900 border border-zinc-800 shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-medium truncate">{item.title}</div>
                          <div className="text-[11px] text-zinc-500 truncate">{item.subtitle}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 ml-3 shrink-0">
                        {item.category}
                      </span>
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-zinc-950 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <div className="text-zinc-400">Sahil Agarwal · Portfolio</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
