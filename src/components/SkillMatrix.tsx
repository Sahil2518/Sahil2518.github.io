import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { CheckCircle2 } from 'lucide-react'
import { sound } from '../utils/audio'

export const SkillMatrix: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0)

  const activeCategory = SKILL_CATEGORIES[activeCategoryIndex]

  return (
    <section id="skills" className="space-y-8 overflow-hidden">
      {/* Header — Sweeps in from Left */}
      <motion.div
        initial={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
            05 // Engineering Competence
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Technical Skills &amp; Proof-of-Work
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
          Verified tools and mathematical methods applied across production internships and tested GitHub repositories.
        </p>
      </motion.div>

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
              className={`relative px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSkillTab"
                  className="absolute inset-0 bg-zinc-800/90 rounded-lg -z-10 border border-zinc-700/60 shadow-sm"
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

      {/* Skills Grid — Blank to Visible Pop In with Blur Unmask */}
      <motion.div
        key={activeCategory.category}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
      >
        {activeCategory.skills.map((skill, sIdx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.88, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: sIdx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card p-4 rounded-xl flex flex-col justify-between space-y-2.5 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-semibold text-zinc-100 group-hover:text-white transition-colors">
                {skill.name}
              </span>
              <span className="text-[10px] font-mono text-zinc-300 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                {skill.type}
              </span>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono pt-2 border-t border-zinc-800/60">
              <span className="text-zinc-500">
                Level: <span className="text-zinc-200 font-semibold">{skill.level}</span>
              </span>
              <span className="text-emerald-400 flex items-center gap-1 text-[10px] font-medium truncate max-w-[170px]" title={skill.verifiedIn}>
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
