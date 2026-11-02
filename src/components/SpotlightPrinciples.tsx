import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WORK_ETHICS_PRINCIPLES } from '../data/portfolioData'
import { ChevronDown, ChevronUp, Code2, ShieldCheck, Zap, Database } from 'lucide-react'
import { sound } from '../utils/audio'

const ICONS = [Database, Zap, ShieldCheck, Code2]

export const SpotlightPrinciples: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    sound.playClick()
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="principles" className="space-y-6">
      {/* Section Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 font-semibold">
            Work Ethics &amp; Philosophy
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          How I Think About Engineering
        </h2>
        <p className="text-xs text-zinc-400 mt-1 max-w-xl">
          Four battle-tested operating rules forged across edge CV deployments and high-concurrency microservices.
        </p>
      </div>

      {/* Grid of Spotlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {WORK_ETHICS_PRINCIPLES.map((principle, index) => {
          const IconComponent = ICONS[index % ICONS.length]
          const isExpanded = expandedId === principle.id

          return (
            <SpotlightCard
              key={principle.id}
              principle={principle}
              index={index}
              isExpanded={isExpanded}
              onToggle={() => toggleExpand(principle.id)}
              icon={<IconComponent className="w-4 h-4 text-zinc-400" />}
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
  isExpanded: boolean
  onToggle: () => void
  icon: React.ReactNode
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({
  principle,
  index,
  isExpanded,
  onToggle,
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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-xl border border-zinc-800/80 bg-[#0d0f14] p-5 overflow-hidden transition-colors hover:border-zinc-700/80 flex flex-col justify-between"
    >
      {/* Dynamic Cursor Spotlight Radial Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.06), transparent 70%)`,
        }}
      />

      <div className="relative z-10 space-y-3">
        {/* Card Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-zinc-500 font-bold">{principle.number}</span>
            <div className="p-1 rounded bg-zinc-900 border border-zinc-800">{icon}</div>
          </div>
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
            Principle
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold text-white tracking-tight leading-snug">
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
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3 pt-3 border-t border-zinc-800/80 text-xs text-zinc-300 leading-relaxed"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-1">
                  Architectural Rationale
                </span>
                <p className="text-zinc-300">{principle.deepDive}</p>
              </div>

              <div className="bg-zinc-900/60 p-3 rounded-lg border border-zinc-800/60">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 block mb-1">
                  Verified Production Evidence
                </span>
                <p className="text-[11px] font-mono text-zinc-300">
                  {principle.realWorldEvidence}
                </p>
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {principle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded"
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
      <div className="relative z-10 pt-4 mt-2 border-t border-zinc-900 flex justify-between items-center text-xs">
        <button
          onClick={onToggle}
          className="text-zinc-400 hover:text-white font-mono text-[11px] inline-flex items-center gap-1 transition-colors"
        >
          <span>{isExpanded ? 'Hide deep dive' : 'Inspect rationale & evidence'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>
    </motion.div>
  )
}
