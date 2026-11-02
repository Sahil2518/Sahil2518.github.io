import React, { useState } from 'react'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { Check, Search } from 'lucide-react'
import { sound } from '../utils/audio'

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
    <section id="skills" className="py-24 border-b border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 block mb-2">
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight">
            Tools &amp; models I actually use.
          </h2>
          <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            No bloated buzzword lists. Every tool below has been deployed in a tested codebase, edge device, or production service.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 items-stretch sm:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                sound.playClick()
                setActiveCategory('All')
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeCategory === 'All'
                  ? 'bg-zinc-100 text-zinc-950 font-bold'
                  : 'bg-zinc-900 text-zinc-400 border border-white/5 hover:text-zinc-200'
              }`}
            >
              All Tools
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.category}
                onClick={() => {
                  sound.playClick()
                  setActiveCategory(cat.category)
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeCategory === cat.category
                    ? 'bg-zinc-100 text-zinc-950 font-bold'
                    : 'bg-zinc-900 text-zinc-400 border border-white/5 hover:text-zinc-200'
                }`}
              >
                {cat.category.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="relative min-w-[220px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools or projects..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-white/30"
            />
          </div>
        </div>

        {/* Categories Stack */}
        <div className="space-y-8">
          {filteredCategories.map((group, idx) => (
            <div key={idx} className="surface-card rounded-2xl p-6 border border-white/[0.08]">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-5">
                <div>
                  <h3 className="text-sm font-bold text-zinc-100">{group.category}</h3>
                  <div className="text-xs text-zinc-500 font-mono mt-0.5">{group.description}</div>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  {group.skills.length} skills
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {group.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 rounded-xl bg-black/40 border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-1 mb-2">
                      <span className="text-xs font-semibold text-zinc-200">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500">
                        {skill.type}
                      </span>
                    </div>

                    <div className="text-[10px] font-mono text-zinc-400 flex items-center gap-1.5 pt-2 border-t border-white/5 truncate">
                      <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className="truncate" title={`Verified in ${skill.verifiedIn}`}>
                        {skill.verifiedIn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
