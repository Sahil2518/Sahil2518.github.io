import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS, Project } from '../data/portfolioData'
import { ArrowUpRight, ExternalLink, Workflow, CheckCircle, ChevronDown, ChevronUp, Eye, Activity, Bot, Flame, Zap, Boxes } from 'lucide-react'
import { GithubIcon } from './SocialIcons'
import { sound } from '../utils/audio'

type CategoryFilter = 'All' | 'Edge AI & Vision' | 'Quant & Time-Series' | 'LLM & NLP' | 'Full-Stack & Web'

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All')
  const [expandedPipelineId, setExpandedPipelineId] = useState<string | null>(null)

  const categories: { label: CategoryFilter; icon: React.ReactNode; color: string }[] = [
    { label: 'All', icon: <Boxes className="w-3.5 h-3.5" />, color: 'text-zinc-200' },
    { label: 'Edge AI & Vision', icon: <Eye className="w-3.5 h-3.5 text-emerald-400" />, color: 'text-emerald-400' },
    { label: 'Quant & Time-Series', icon: <Activity className="w-3.5 h-3.5 text-purple-400" />, color: 'text-purple-400' },
    { label: 'LLM & NLP', icon: <Bot className="w-3.5 h-3.5 text-cyan-400" />, color: 'text-cyan-400' },
    { label: 'Full-Stack & Web', icon: <Flame className="w-3.5 h-3.5 text-orange-400" />, color: 'text-orange-400' },
  ]

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const togglePipeline = (id: string) => {
    sound.playClick()
    setExpandedPipelineId((prev) => (prev === id ? null : id))
  }

  const getProjectBorderColor = (category: string) => {
    switch (category) {
      case 'Edge AI & Vision':
        return 'border-emerald-500/30 hover:border-emerald-500/70 shadow-[0_0_30px_rgba(16,185,129,0.12)]'
      case 'Quant & Time-Series':
        return 'border-purple-500/30 hover:border-purple-500/70 shadow-[0_0_30px_rgba(168,85,247,0.12)]'
      case 'LLM & NLP':
        return 'border-cyan-500/30 hover:border-cyan-500/70 shadow-[0_0_30px_rgba(6,182,212,0.12)]'
      default:
        return 'border-orange-500/30 hover:border-orange-500/70 shadow-[0_0_30px_rgba(249,115,22,0.12)]'
    }
  }

  return (
    <section id="projects" className="space-y-8 overflow-hidden">
      {/* Header — Sweeps in from Left */}
      <motion.div
        initial={{ opacity: 0, x: -70, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] text-orange-400 font-bold bg-orange-950/40 border border-orange-500/40 px-2.5 py-0.5 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.25)]">
              <Zap className="w-3 h-3 text-orange-400" />
              04 // Weaponized Systems &amp; Code
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Selected Projects
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 max-w-xl">
            Real implementations solving edge deployment bottlenecks, quantitative execution budgets, and ontology-aligned semantic extraction.
          </p>
        </div>

        <a
          href="https://github.com/Sahil2518?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono text-orange-300 hover:text-white inline-flex items-center gap-1.5 transition-all self-start sm:self-auto glass-panel-dark px-3.5 py-2 rounded-xl border border-orange-500/30 hover:border-orange-500/70 shadow-[0_0_20px_rgba(249,115,22,0.15)]"
        >
          <span>All 18+ repos on GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-orange-400" />
        </a>
      </motion.div>

      {/* Filter Tabs with Glowing Icons */}
      <div className="flex flex-wrap gap-2.5 pt-1 pb-1 border-b border-zinc-800/80">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.label
          return (
            <button
              key={cat.label}
              onClick={() => {
                sound.playClick(700, 0.02)
                setActiveCategory(cat.label)
              }}
              className={`relative px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer flex items-center gap-2 border ${
                isActive
                  ? 'border-orange-500/60 bg-gradient-to-r from-orange-950/60 to-purple-950/60 text-white shadow-[0_0_20px_rgba(249,115,22,0.3)]'
                  : 'border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 bg-zinc-950/60'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
              {cat.label === 'All' && <span className="text-[10px] text-zinc-500 ml-1">({PROJECTS.length})</span>}
            </button>
          )
        })}
      </div>

      {/* Projects Cards — Alternating Side Slide In (Left / Right) with Domain Glow */}
      <motion.div layout className="space-y-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const isPipelineExpanded = expandedPipelineId === project.id
            const fromLeft = idx % 2 === 0
            const initialX = fromLeft ? -90 : 90
            const borderGlow = getProjectBorderColor(project.category)

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, x: initialX, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`glass-panel-dark p-6 sm:p-7 rounded-2xl space-y-4 group border ${borderGlow}`}
              >
                {/* Meta Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-200 bg-zinc-900 border border-zinc-700 px-2.5 py-0.5 rounded-md font-semibold">
                        {project.category}
                      </span>
                      {project.badge && (
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-500/50 px-2.5 py-0.5 rounded-md font-bold shadow-[0_0_12px_rgba(16,185,129,0.3)]">
                          {project.badge}
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-zinc-500">{project.year}</span>
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg sm:text-2xl font-extrabold text-white hover:text-orange-300 inline-flex items-center gap-2 group/link transition-colors"
                    >
                      <span className="underline-link">{project.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-orange-400 group-hover/link:text-white transition-colors" />
                    </a>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                      {project.tagline}
                    </p>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 text-zinc-400 hover:text-orange-400 transition-all border border-zinc-800 hover:border-orange-500/40 shrink-0 shadow-sm"
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>

                {/* Highlights List */}
                <div className="space-y-1.5 pl-1">
                  {project.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="text-xs text-zinc-300 flex items-start gap-2">
                      <span className="text-orange-500 font-mono select-none pt-0.5">›</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-800/70">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-zinc-300 bg-zinc-950/90 border border-zinc-800 px-2.5 py-0.5 rounded-md hover:border-zinc-600 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Interactive Pipeline Drawer Trigger */}
                {project.architectureNotes && (
                  <div className="pt-2">
                    <button
                      onClick={() => togglePipeline(project.id)}
                      className="inline-flex items-center gap-2 text-[11px] font-mono text-orange-300 hover:text-white transition-colors bg-orange-950/30 hover:bg-orange-950/50 border border-orange-500/40 px-3.5 py-1.5 rounded-xl cursor-pointer shadow-[0_0_15px_rgba(249,115,22,0.15)]"
                    >
                      <Workflow className="w-3.5 h-3.5 text-orange-400" />
                      <span>{isPipelineExpanded ? 'Hide Architecture Pipeline' : 'Inspect Pipeline Architecture Flow'}</span>
                      {isPipelineExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <AnimatePresence>
                      {isPipelineExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-3 p-4 sm:p-5 rounded-xl bg-black/80 border border-orange-500/30 text-xs text-zinc-300 font-mono space-y-2.5 overflow-x-auto shadow-[0_0_25px_rgba(249,115,22,0.1)]"
                        >
                          <div className="text-[10px] text-orange-400 uppercase tracking-widest font-bold">
                            End-to-End System Pipeline
                          </div>
                          <div className="flex items-center gap-2.5 text-zinc-200 whitespace-nowrap overflow-x-auto py-1">
                            {project.architectureNotes.split('->').map((step, sIdx, arr) => (
                              <React.Fragment key={sIdx}>
                                <div className="px-3.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-[11px] text-orange-200 shadow-sm font-semibold">
                                  {step.trim()}
                                </div>
                                {sIdx < arr.length - 1 && (
                                  <span className="text-orange-500 font-bold select-none text-base">➔</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
