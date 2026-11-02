import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { CheckCircle2, Sparkles } from 'lucide-react'
import { sound } from '../utils/audio'

export const SkillMatrix: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0)

  const activeCategory = SKILL_CATEGORIES[activeCategoryIndex]

  return (
    <section id="skills" className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 font-semibold">
            Engineering Competence
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Technical Skills &amp; Proof-of-Work
        </h2>
        <p className="text-xs text-zinc-400 mt-1 max-w-xl">
          Verified tools and mathematical methods applied across production internships and tested GitHub repositories.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pt-1 border-b border-zinc-800/80 pb-3">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const isActive = idx === activeCategoryIndex
          return (
            <button
              key={cat.category}
              onClick={() => {
                sound.playClick(680, 0.02)
                setActiveCategoryIndex(idx)
              }}
              className={`relative px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSkillTab"
                  className="absolute inset-0 bg-zinc-800 rounded-lg -z-10"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span>{cat.category}</span>
            </button>
          )
        })}
      </div>

      {/* Description of Category */}
      <div className="text-xs text-zinc-400 font-mono">
        {activeCategory.description}
      </div>

      {/* Skills Grid */}
      <motion.div
        key={activeCategory.category}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {activeCategory.skills.map((skill, sIdx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: sIdx * 0.035, ease: [0.16, 1, 0.3, 1] }}
            className="p-3.5 rounded-lg bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col justify-between space-y-2 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-100 group-hover:text-white transition-colors">
                {skill.name}
              </span>
              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                {skill.type}
              </span>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono pt-1 border-t border-zinc-800/40">
              <span className="text-zinc-500">
                Level: <span className="text-zinc-300 font-medium">{skill.level}</span>
              </span>
              <span className="text-emerald-400/90 flex items-center gap-1 text-[10px] truncate max-w-[170px]" title={skill.verifiedIn}>
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span className="truncate">{skill.verifiedIn}</span>
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
