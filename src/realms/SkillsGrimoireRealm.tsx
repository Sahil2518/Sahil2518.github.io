import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Search, CheckCircle2, X } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { SkillIcon } from '../components/SkillIcon'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'

interface SkillsGrimoireRealmProps {
  onBack: () => void
  onNext: () => void
}

export const SkillsGrimoireRealm: React.FC<SkillsGrimoireRealmProps> = ({ onBack, onNext }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')

  const categories = ['All', ...SKILL_CATEGORIES.map((c) => c.category)]

  const filteredCategories = SKILL_CATEGORIES.map((cat) => {
    const isCatMatch = selectedCategory === 'All' || selectedCategory === cat.category
    if (!isCatMatch) return null

    const matchedSkills = cat.skills.filter((s) => {
      if (!searchQuery) return true
      const q = searchQuery.toLowerCase()
      return (
        s.name.toLowerCase().includes(q) ||
        s.level.toLowerCase().includes(q) ||
        s.type.toLowerCase().includes(q) ||
        s.verifiedIn.toLowerCase().includes(q)
      )
    })

    if (matchedSkills.length === 0) return null
    return { ...cat, skills: matchedSkills }
  }).filter(Boolean) as typeof SKILL_CATEGORIES

  return (
    <div className="space-y-8 sm:space-y-12 py-4 sm:py-6 chamber-shell">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-4"
      >
        <button
          type="button"
          onClick={onBack}
          className="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          Back to World Hub
        </button>

        <button
          type="button"
          onClick={onNext}
          className="px-3.5 py-1.5 rounded-full bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-xs font-mono text-orange-300 hover:text-orange-200 transition-colors cursor-pointer"
        >
          Next Chamber: 08 · Education, Certs &amp; LOR
        </button>
      </motion.div>

      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-amber-300"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>07 · VERIFIED TECHNICAL MATRIX &amp; STACK</span>
        </motion.div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          <MaskedReveal immediate>Technical Skills &amp; Proof-of-Work</MaskedReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
          className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal max-w-2xl"
        >
          Every capability below is verified in production deployments — from YOLOv8s INT8 quantization on edge single-board computers at Trebirth to Thompson Sampling bandits at Meetmux.
        </motion.p>
      </div>

      {/* Filter & Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="glass-panel-dark p-4 sm:p-5 rounded-2xl space-y-3.5"
      >
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills, models, or repos..."
              className="w-full bg-black/50 border border-white/10 focus:border-orange-400/50 rounded-full pl-9 pr-9 py-2 text-xs font-mono text-white placeholder-zinc-500 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="text-[11px] font-mono text-zinc-400 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Production Verified Matrix</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                  isSelected
                    ? 'text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="grimoireCategoryTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* Categorized Skills Grid */}
      <div className="space-y-6">
        {filteredCategories.length === 0 ? (
          <div className="glass-panel-dark rounded-2xl p-8 text-center space-y-3 border border-white/10">
            <p className="text-sm font-mono text-zinc-300">
              No skills matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All')
                setSearchQuery('')
              }}
              className="px-4 py-2 rounded-full bg-white text-zinc-950 hover:bg-orange-400 text-xs font-mono font-semibold transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredCategories.map((cat, catIndex) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.55, delay: catIndex * 0.04, ease: EDITORIAL_EASE }}
            className="glass-panel-dark rounded-2xl p-6 sm:p-7 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
              <div>
                <h3 className="text-lg font-semibold text-white">{cat.category}</h3>
                <p className="text-xs text-zinc-400 font-mono mt-0.5">{cat.description}</p>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/[0.07] self-start sm:self-auto">
                {cat.skills.length} Capabilities
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-3.5">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-3.5 rounded-xl bg-black/45 border border-white/[0.06] hover:border-orange-400/35 hover:bg-white/[0.03] transition-all flex items-start gap-3 group"
                >
                  <div className="shrink-0 p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] group-hover:scale-105 transition-transform">
                    <SkillIcon name={skill.name} className="w-5 h-5" />
                  </div>

                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-100 group-hover:text-orange-300 transition-colors leading-snug">
                        {skill.name}
                      </span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.07] shrink-0">
                        {skill.level}
                      </span>
                    </div>

                    <div className="text-[10px] font-mono text-zinc-400 leading-relaxed flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className="truncate">{skill.verifiedIn}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))
        )}
      </div>
    </div>
  )
}
