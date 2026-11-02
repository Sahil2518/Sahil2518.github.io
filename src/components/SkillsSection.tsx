import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { Check, CheckCircle2, Cpu, Filter, Layers, Search, Sparkles } from 'lucide-react'
import { sound } from '../utils/audio'
import { CardTilt } from './CardTilt'

export const SkillsSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string>('All')

  const filteredCategories = SKILL_CATEGORIES.map(cat => {
    const matchingSkills = cat.skills.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.verifiedIn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.type.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCat = activeCategory === 'All' || cat.category === activeCategory
      return matchesSearch && matchesCat
    })
    return { ...cat, skills: matchingSkills }
  }).filter(cat => cat.skills.length > 0)

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/[0.08] pb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono text-xs mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>CHAPTER 05 // VERIFIED TAXONOMY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Technical Competencies &amp; Proof of Work
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md mt-4 md:mt-0 leading-relaxed font-normal">
            No placeholder buzzwords. Every tool and model listed below has been implemented in verified codebases, edge deployments, or production microservices.
          </p>
        </motion.div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 items-stretch sm:items-center justify-between">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                sound.playClick()
                setActiveCategory('All')
              }}
              data-cursor-text="ALL"
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeCategory === 'All'
                  ? 'bg-cyan-500 text-slate-950 font-bold scale-105'
                  : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.category}
                onClick={() => {
                  sound.playClick()
                  setActiveCategory(cat.category)
                }}
                data-cursor-text={cat.category.split(' ')[0]}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeCategory === cat.category
                    ? 'bg-cyan-500 text-slate-950 font-bold scale-105'
                    : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:text-white'
                }`}
              >
                {cat.category.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill or project..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
          </div>
        </div>

        {/* Skills Grid Grouped by Category */}
        <div className="space-y-10">
          {filteredCategories.map((group, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-white/[0.08] mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span>{group.category}</span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {group.skills.length} skills
                    </span>
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    {group.description}
                  </p>
                </div>
              </div>

              {/* Skills Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {group.skills.map((skill, sIdx) => (
                  <CardTilt key={sIdx} maxTilt={5}>
                    <div className="p-3.5 rounded-xl bg-black/50 border border-white/[0.06] hover:border-cyan-500/50 hover:bg-white/[0.04] transition-all group h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1 mb-2">
                          <span className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.05] text-slate-400 shrink-0">
                            {skill.type}
                          </span>
                        </div>
                      </div>

                      <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5 pt-2 border-t border-white/5">
                        <Check className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span className="truncate" title={`Verified in: ${skill.verifiedIn}`}>
                          {skill.verifiedIn}
                        </span>
                      </div>
                    </div>
                  </CardTilt>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
