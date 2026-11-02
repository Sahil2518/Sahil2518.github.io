import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Sparkles, Filter, CheckCircle2, Search, Cpu, Terminal, ShieldAlert } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { SkillIcon } from '../components/SkillIcon'
import { sound } from '../utils/audio'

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
    <div className="space-y-12 py-6 overflow-hidden">
      {/* Navigation Breadcrumb Bar */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between border-b border-zinc-800 pb-4"
      >
        <button
          onClick={() => {
            sound.playClick()
            onBack()
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-orange-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to World Map</span>
        </button>

        <button
          onClick={() => {
            sound.playEerieChime()
            onNext()
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
        >
          <span>Next: Zone VI (The Citadel of Accolades)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>

      {/* Header — Bidirectional entrance */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-950/60 border border-amber-500/40 text-[11px] font-mono text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)]">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>ZONE V • THE ALCHEMIST'S SKILL GRIMOIRE</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Elemental Competence &amp; Proof-of-Work Matrix
        </h1>

        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light max-w-2xl">
          Every skill listed below has been demonstrated in production environments—from fine-tuning YOLOv8s on edge single-board computers at Trebirth to Thompson Sampling bandits at Meetmux. Click or filter below to inspect verifiable evidence.
        </p>
      </motion.div>

      {/* Interactive Filter & Search Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="glass-panel-dark p-4 rounded-2xl border border-amber-500/30 space-y-3"
      >
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills, models, or repos..."
              className="w-full bg-black/60 border border-zinc-800 focus:border-amber-500/60 rounded-xl pl-9 pr-3 py-2 text-xs font-mono text-white placeholder-zinc-500 outline-none transition-colors"
            />
          </div>

          <div className="text-[11px] font-mono text-zinc-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>30+ Production Verified Skills</span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat
            return (
              <button
                key={cat}
                onClick={() => {
                  sound.playClick(700, 0.03)
                  setSelectedCategory(cat)
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-zinc-950 font-bold shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                    : 'bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* Render Categorized Skills with Glowing Glyphs */}
      <div className="space-y-8">
        {filteredCategories.map((cat, catIndex) => {
          const fromLeft = catIndex % 2 === 0
          const initialX = fromLeft ? -60 : 60

          return (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, x: initialX, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel-dark rounded-2xl p-6 sm:p-7 border border-zinc-800 hover:border-amber-500/40 space-y-5 transition-all shadow-[0_0_25px_rgba(0,0,0,0.5)]"
            >
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800/80 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="text-amber-400">⚡</span>
                    <span>{cat.category}</span>
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">{cat.description}</p>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 bg-zinc-900 px-2 py-1 rounded border border-zinc-800 self-start sm:self-auto">
                  {cat.skills.length} Capabilities
                </span>
              </div>

              {/* Skills Grid with Glowing Icons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3.5 rounded-xl bg-black/60 border border-zinc-800/80 hover:border-amber-500/50 hover:bg-zinc-900/40 transition-all flex items-start gap-3 group"
                  >
                    {/* Glowing Skill Glyph */}
                    <div className="shrink-0 p-2 rounded-lg bg-zinc-950 border border-zinc-800 group-hover:scale-110 transition-transform">
                      <SkillIcon name={skill.name} className="w-5 h-5" />
                    </div>

                    {/* Skill Info */}
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors truncate">
                          {skill.name}
                        </span>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800 shrink-0">
                          {skill.level}
                        </span>
                      </div>

                      <div className="text-[10px] font-mono text-zinc-400 truncate flex items-center gap-1">
                        <span className="text-emerald-400">✓</span>
                        <span className="truncate">{skill.verifiedIn}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
