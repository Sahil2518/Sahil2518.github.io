import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { SkillIcon } from './SkillIcon'
import { CheckCircle2, Flame, Bot, Zap, Server, Code2, Sparkles, Activity } from 'lucide-react'
import { sound } from '../utils/audio'

const CATEGORY_ICONS = [Flame, Bot, Zap, Server, Code2]

export const SkillMatrix: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0)

  const activeCategory = SKILL_CATEGORIES[activeCategoryIndex]

  const getCategoryColor = (index: number) => {
    switch (index) {
      case 0:
        return { text: 'text-orange-400', border: 'border-orange-500/40', bg: 'bg-orange-500/20', glow: 'shadow-[0_0_20px_rgba(249,115,22,0.3)]' }
      case 1:
        return { text: 'text-purple-400', border: 'border-purple-500/40', bg: 'bg-purple-500/20', glow: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]' }
      case 2:
        return { text: 'text-emerald-400', border: 'border-emerald-500/40', bg: 'bg-emerald-500/20', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]' }
      case 3:
        return { text: 'text-cyan-400', border: 'border-cyan-500/40', bg: 'bg-cyan-500/20', glow: 'shadow-[0_0_20px_rgba(6,182,212,0.3)]' }
      default:
        return { text: 'text-amber-400', border: 'border-amber-500/40', bg: 'bg-amber-500/20', glow: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]' }
    }
  }

  const activeTheme = getCategoryColor(activeCategoryIndex)

  return (
    <section id="skills" className="space-y-8 overflow-hidden">
      {/* Header — Sweeps in from Left with Glowing Flame Badge */}
      <motion.div
        initial={{ opacity: 0, x: -70, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] text-orange-400 font-bold bg-orange-950/40 border border-orange-500/40 px-2.5 py-0.5 rounded-full shadow-[0_0_12px_rgba(249,115,22,0.25)]">
            <Sparkles className="w-3 h-3 text-orange-400 animate-pulse" />
            05 // Combat Engineering Matrix
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <span>Technical Skills &amp; Proof-of-Work</span>
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 max-w-xl">
          Verified architectures and production toolsets deployed across low-power edge surveillance and high-frequency backend services.
        </p>
      </motion.div>

      {/* Category Tabs with Dynamic Glowing Icons */}
      <div className="flex flex-wrap gap-2.5 pt-1 border-b border-zinc-800/80 pb-3.5">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const isActive = idx === activeCategoryIndex
          const IconComp = CATEGORY_ICONS[idx % CATEGORY_ICONS.length]
          const catTheme = getCategoryColor(idx)

          return (
            <button
              key={cat.category}
              onClick={() => {
                sound.playClick(680, 0.02)
                setActiveCategoryIndex(idx)
              }}
              className={`relative px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer flex items-center gap-2 border ${
                isActive
                  ? `${catTheme.border} ${catTheme.bg} ${catTheme.text} ${catTheme.glow} shadow-md`
                  : 'border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 bg-zinc-950/60'
              }`}
            >
              <IconComp className={`w-3.5 h-3.5 ${isActive ? catTheme.text : 'text-zinc-500'}`} />
              <span>{cat.category}</span>
            </button>
          )
        })}
      </div>

      {/* Description of Category with Glowing Pill */}
      <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
        <Activity className={`w-3.5 h-3.5 ${activeTheme.text}`} />
        <span>{activeCategory.description}</span>
      </div>

      {/* Skills Grid — Colorful, Aggressive Cards with Animated Glow & Icons */}
      <motion.div
        key={activeCategory.category}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {activeCategory.skills.map((skill, sIdx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.88, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: sIdx * 0.045, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel-dark p-4 sm:p-4.5 rounded-2xl flex flex-col justify-between space-y-3 group border hover:border-orange-500/40 transition-all"
          >
            {/* Top Row: Icon + Skill Name + Type Tag */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <SkillIcon name={skill.name} className="w-4 h-4" />
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-orange-300 transition-colors truncate">
                    {skill.name}
                  </h4>
                  <span className="text-[10px] font-mono text-zinc-400 block">
                    {skill.type}
                  </span>
                </div>
              </div>

              <span className="text-[10px] font-mono uppercase tracking-wider text-orange-400 bg-orange-950/60 border border-orange-500/30 px-2 py-0.5 rounded-md font-semibold shrink-0">
                {skill.level}
              </span>
            </div>

            {/* Bottom Row: Verified Proof Tag */}
            <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono">
              <span className="text-zinc-500">Verified In:</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1 text-[11px] truncate max-w-[200px]" title={skill.verifiedIn}>
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                <span className="truncate">{skill.verifiedIn}</span>
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
