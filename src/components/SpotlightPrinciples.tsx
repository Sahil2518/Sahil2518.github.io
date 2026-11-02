import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WORK_ETHICS_PRINCIPLES } from '../data/portfolioData'
import { ChevronDown, ChevronUp, Code2, ShieldCheck, Zap, Database, Flame, Swords } from 'lucide-react'
import { sound } from '../utils/audio'

const PRINCIPLE_THEMES = [
  {
    icon: Database,
    color: 'text-orange-400',
    border: 'border-orange-500/30 hover:border-orange-500/70',
    badge: 'bg-orange-950/60 border-orange-500/40 text-orange-400',
    glow: 'rgba(249, 115, 22, 0.15)',
  },
  {
    icon: Zap,
    color: 'text-purple-400',
    border: 'border-purple-500/30 hover:border-purple-500/70',
    badge: 'bg-purple-950/60 border-purple-500/40 text-purple-400',
    glow: 'rgba(168, 85, 247, 0.15)',
  },
  {
    icon: ShieldCheck,
    color: 'text-emerald-400',
    border: 'border-emerald-500/30 hover:border-emerald-500/70',
    badge: 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400',
    glow: 'rgba(16, 185, 129, 0.15)',
  },
  {
    icon: Code2,
    color: 'text-cyan-400',
    border: 'border-cyan-500/30 hover:border-cyan-500/70',
    badge: 'bg-cyan-950/60 border-cyan-500/40 text-cyan-400',
    glow: 'rgba(6, 182, 212, 0.15)',
  },
]

export const SpotlightPrinciples: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    sound.playClick()
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="principles" className="space-y-8 overflow-hidden">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, x: -70, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] text-orange-400 font-bold bg-orange-950/40 border border-orange-500/40 px-2.5 py-0.5 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.25)]">
            <Flame className="w-3 h-3 text-orange-400" />
            03 // Battle-Hardened Operating Rules
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          How I Think About Engineering
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 max-w-xl">
          Four battle-tested operating rules forged across edge CV deployments and high-concurrency microservices.
        </p>
      </motion.div>

      {/* Grid of Spotlight Cards with Alternating Side Entrances */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
        {WORK_ETHICS_PRINCIPLES.map((principle, index) => {
          const theme = PRINCIPLE_THEMES[index % PRINCIPLE_THEMES.length]
          const isExpanded = expandedId === principle.id
          const fromLeft = index % 2 === 0
          const IconComponent = theme.icon

          return (
            <SpotlightCard
              key={principle.id}
              principle={principle}
              index={index}
              fromLeft={fromLeft}
              isExpanded={isExpanded}
              onToggle={() => toggleExpand(principle.id)}
              theme={theme}
              icon={<IconComponent className={`w-4 h-4 ${theme.color}`} />}
            />
          )
        })}
      </div>
    </section>
  )
}

interface SpotlightCardProps {
  principle: (typeof WORK_ETHICS_PRINCIPLES)[0]
  index: number
  fromLeft: boolean
  isExpanded: boolean
  onToggle: () => void
  theme: (typeof PRINCIPLE_THEMES)[0]
  icon: React.ReactNode
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({
  principle,
  index,
  fromLeft,
  isExpanded,
  onToggle,
  theme,
  icon,
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, x: fromLeft ? -80 : 80, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-panel-dark relative rounded-2xl p-6 overflow-hidden flex flex-col justify-between border ${theme.border}`}
    >
      {/* Dynamic Cursor Spotlight Radial Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, ${theme.glow}, transparent 70%)`,
        }}
      />

      <div className="relative z-10 space-y-3.5">
        {/* Card Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className={`text-xs font-mono font-extrabold px-2 py-0.5 rounded border ${theme.badge}`}>
              {principle.number}
            </span>
            <div className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800">{icon}</div>
          </div>
          <span className={`text-[10px] font-mono uppercase tracking-widest font-bold ${theme.color}`}>
            Rule {principle.number}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
          {principle.title}
        </h3>

        {/* Subtitle / Quote */}
        <p className="text-xs text-zinc-400 leading-relaxed font-light italic">
          "{principle.quote}"
        </p>

        {/* Expandable Deep Dive */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3 pt-3 border-t border-zinc-800/80 text-xs text-zinc-300 leading-relaxed font-sans"
            >
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider font-semibold block mb-1 ${theme.color}`}>
                  Architectural Rationale
                </span>
                <p className="text-zinc-300">{principle.deepDive}</p>
              </div>

              <div className="bg-zinc-950/80 p-3.5 rounded-xl border border-zinc-800">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold block mb-1">
                  Verified Production Evidence
                </span>
                <p className="text-[11px] font-mono text-zinc-300">
                  {principle.realWorldEvidence}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {principle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Toggle Expand Trigger */}
      <div className="relative z-10 pt-4 mt-3 border-t border-zinc-800/60 flex justify-between items-center text-xs">
        <button
          onClick={onToggle}
          className="text-zinc-400 hover:text-white font-mono text-[11px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <span>{isExpanded ? 'Hide deep dive' : 'Inspect rationale & evidence'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>
    </motion.div>
  )
}
