import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Download,
  Mail,
  ExternalLink,
  Code2,
  Award,
  Briefcase,
  Sparkles,
  X,
  Compass,
  Eye,
  Activity,
  Zap,
  Bot,
  Send,
  Trees,
} from 'lucide-react'
import type { RealmId } from '../realms/RealmHubView'
import type { EnvironmentType } from './HorrificEnvironmentBackground'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  onCopyEmail: () => void
  viewMode?: 'realm' | 'classic'
  onSelectRealm?: (realm: RealmId) => void
  onToggleViewMode?: () => void
  onChangeEnvironment?: (env: EnvironmentType) => void
  onToggleFx?: () => void
}

interface CommandItem {
  id: string
  title: string
  subtitle: string
  icon: React.ReactNode
  category: 'Realms' | 'Atmosphere' | 'Navigation' | 'Actions' | 'Projects' | 'Social'
  action: () => void
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onCopyEmail,
  viewMode = 'realm',
  onSelectRealm,
  onToggleViewMode,
  onChangeEnvironment,
  onToggleFx,
}) => {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollTo = (id: string) => {
    onClose()
    if (viewMode !== 'classic' && onToggleViewMode) {
      onToggleViewMode()
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 220)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const jumpToRealm = (realm: RealmId) => {
    onClose()
    onSelectRealm?.(realm)
  }

  const items: CommandItem[] = [
    {
      id: 'realm-hub',
      title: 'Realm World Map',
      subtitle: 'Overview of all 7 interactive zones in Sahil’s world',
      icon: <Compass className="w-4 h-4 text-orange-400" />,
      category: 'Realms',
      action: () => jumpToRealm('hub'),
    },
    {
      id: 'realm-trebirth',
      title: 'Zone I · Abandoned Poultry Shed (Trebirth)',
      subtitle: 'YOLOv8s Edge CV (96.20% F1), INT8 ONNX/TFLite & LOR',
      icon: <Eye className="w-4 h-4 text-emerald-400" />,
      category: 'Realms',
      action: () => jumpToRealm('trebirth'),
    },
    {
      id: 'realm-meetmux',
      title: 'Zone II · Psychometric Crypt (Meetmux)',
      subtitle: 'Thompson Sampling Bandits, 2PL IRT & Neon PostgreSQL',
      icon: <Activity className="w-4 h-4 text-purple-400" />,
      category: 'Realms',
      action: () => jumpToRealm('meetmux'),
    },
    {
      id: 'realm-northgate',
      title: 'Zone III · Quantitative Sanctum (Northgate AI)',
      subtitle: '<45ms P95 latency, 8-model benchmark & Markowitz MPT',
      icon: <Zap className="w-4 h-4 text-orange-400" />,
      category: 'Realms',
      action: () => jumpToRealm('northgate'),
    },
    {
      id: 'realm-placemux',
      title: 'Zone IV · Cursed Archives (PlaceMux)',
      subtitle: '7-Layer ESCO Ontology semantic candidate matching',
      icon: <Bot className="w-4 h-4 text-cyan-400" />,
      category: 'Realms',
      action: () => jumpToRealm('placemux'),
    },
    {
      id: 'realm-skills',
      title: "Zone V · Alchemist's Skill Grimoire",
      subtitle: '30+ production-verified skills with glowing glyphs',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      category: 'Realms',
      action: () => jumpToRealm('skills'),
    },
    {
      id: 'realm-citadel',
      title: 'Zone VI · Citadel of Accolades',
      subtitle: "VIT-AP '27, Oracle OCI GenAI Cert & Trebirth LOR",
      icon: <Award className="w-4 h-4 text-rose-400" />,
      category: 'Realms',
      action: () => jumpToRealm('citadel'),
    },
    {
      id: 'realm-contact',
      title: 'Zone VII · The Summoning Circle',
      subtitle: 'Direct email, phone, dispatch console & resume PDF',
      icon: <Send className="w-4 h-4 text-orange-400" />,
      category: 'Realms',
      action: () => jumpToRealm('contact'),
    },
    {
      id: 'env-graveyard',
      title: 'Scene: Night Graveyard',
      subtitle: 'Switch real backdrop to moonlit gothic cemetery',
      icon: <Trees className="w-4 h-4 text-orange-400" />,
      category: 'Atmosphere',
      action: () => {
        onChangeEnvironment?.('graveyard')
        onClose()
      },
    },
    {
      id: 'env-mansion',
      title: 'Scene: Haunted House Inside',
      subtitle: 'Switch real backdrop to decaying Victorian mansion interior',
      icon: <Trees className="w-4 h-4 text-purple-400" />,
      category: 'Atmosphere',
      action: () => {
        onChangeEnvironment?.('mansion')
        onClose()
      },
    },
    {
      id: 'env-forest',
      title: 'Scene: Horrific Forest',
      subtitle: 'Switch real backdrop to misty ancient jungle woods',
      icon: <Trees className="w-4 h-4 text-emerald-400" />,
      category: 'Atmosphere',
      action: () => {
        onChangeEnvironment?.('forest')
        onClose()
      },
    },
    {
      id: 'fx-toggle',
      title: 'Toggle Visual Effects (FX)',
      subtitle: 'Enable/disable 3D card tilt, embers, click sparks & cursor',
      icon: <Sparkles className="w-4 h-4 text-amber-300" />,
      category: 'Atmosphere',
      action: () => {
        onToggleFx?.()
        onClose()
      },
    },
    {
      id: 'nav-about',
      title: 'Dossier · About Sahil',
      subtitle: 'Background, VIT-AP final-year standing & Kolkata focus',
      icon: <Sparkles className="w-4 h-4 text-zinc-400" />,
      category: 'Navigation',
      action: () => scrollTo('about'),
    },
    {
      id: 'nav-experience',
      title: 'Dossier · Work Experience',
      subtitle: 'Trebirth CV internship, Meetmux adaptive ML & LOR',
      icon: <Briefcase className="w-4 h-4 text-zinc-400" />,
      category: 'Navigation',
      action: () => scrollTo('experience'),
    },
    {
      id: 'nav-projects',
      title: 'Dossier · Selected Projects',
      subtitle: 'Northgate Quant, DeadChickDetector, PlaceMux & more',
      icon: <Code2 className="w-4 h-4 text-zinc-400" />,
      category: 'Navigation',
      action: () => scrollTo('projects'),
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
      subtitle: 'sahilagarwal1691@gmail.com (with celebratory burst)',
      icon: <Mail className="w-4 h-4 text-orange-400" />,
      category: 'Actions',
      action: () => {
        onClose()
        onCopyEmail()
      },
    },
    {
      id: 'proj-deadchick',
      title: 'DeadChickDetector (GitHub)',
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
      title: 'Northgate AI Quant Terminal (GitHub)',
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
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (filteredItems[selectedIndex]) {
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
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Card with Cyber-Gothic Border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#0a0510]/95 backdrop-blur-xl border border-orange-500/40 rounded-2xl shadow-[0_0_50px_rgba(249,115,22,0.25)] overflow-hidden z-10 flex flex-col max-h-[75vh]"
          >
            {/* Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-orange-500/20 bg-orange-950/20">
              <Search className="w-4 h-4 text-orange-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Teleport to a zone, switch scene, or search..."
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
                      onClick={() => item.action()}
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
