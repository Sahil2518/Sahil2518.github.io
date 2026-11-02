import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS, Project } from '../data/portfolioData'
import { ArrowUpRight, ExternalLink, Workflow, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { GithubIcon } from './SocialIcons'
import { sound } from '../utils/audio'

type CategoryFilter = 'All' | 'Edge AI & Vision' | 'Quant & Time-Series' | 'LLM & NLP' | 'Full-Stack & Web'

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All')
  const [expandedPipelineId, setExpandedPipelineId] = useState<string | null>(null)

  const categories: CategoryFilter[] = [
    'All',
    'Edge AI & Vision',
    'Quant & Time-Series',
    'LLM & NLP',
    'Full-Stack & Web',
  ]

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const togglePipeline = (id: string) => {
    sound.playClick()
    setExpandedPipelineId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="projects" className="space-y-8 overflow-hidden">
      {/* Header — Sweeps in from Left */}
      <motion.div
        initial={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
              04 // Systems &amp; Machine Learning
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Selected Projects
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
            Real implementations solving edge deployment bottlenecks, quantitative execution budgets, and ontology-aligned semantic extraction.
          </p>
        </div>

        <a
          href="https://github.com/Sahil2518?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono text-zinc-400 hover:text-white inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto glass-card px-3 py-1.5 rounded-lg"
        >
          <span>All 18+ repos on GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
        </a>
      </motion.div>

      {/* Filter Tabs with Shared Layout Pill */}
      <div className="flex flex-wrap gap-2 pt-1 pb-1 border-b border-zinc-800/80">
        {categories.map((cat) => {
          const isActive = activeCategory === cat
          return (
            <button
              key={cat}
              onClick={() => {
                sound.playClick(700, 0.02)
                setActiveCategory(cat)
              }}
              className={`relative px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeProjectPill"
                  className="absolute inset-0 bg-zinc-800/90 rounded-lg -z-10 shadow-sm border border-zinc-700/60"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span>{cat}</span>
              {cat === 'All' && <span className="text-[10px] text-zinc-500 ml-1">({PROJECTS.length})</span>}
            </button>
          )
        })}
      </div>

      {/* Projects Cards — Alternating Side Slide In (Left / Right) */}
      <motion.div layout className="space-y-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const isPipelineExpanded = expandedPipelineId === project.id
            // Alternating side entrance: even index from LEFT, odd index from RIGHT
            const fromLeft = idx % 2 === 0
            const initialX = fromLeft ? -85 : 85

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, x: initialX, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card p-6 sm:p-7 rounded-2xl space-y-4 group"
              >
                {/* Meta Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-300 bg-zinc-900 border border-zinc-700/80 px-2.5 py-0.5 rounded-md font-medium">
                        {project.category}
                      </span>
                      {project.badge && (
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-md font-medium">
                          {project.badge}
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-zinc-500">{project.year}</span>
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base sm:text-xl font-bold text-white hover:text-zinc-200 inline-flex items-center gap-2 group/link"
                    >
                      <span className="underline-link">{project.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover/link:text-white transition-colors" />
                    </a>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                      {project.tagline}
                    </p>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all border border-zinc-800 hover:border-zinc-700 shrink-0"
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>

                {/* Highlights List */}
                <div className="space-y-1.5 pl-1">
                  {project.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="text-xs text-zinc-400 flex items-start gap-2">
                      <span className="text-zinc-500 font-mono select-none pt-0.5">•</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-800/70">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-zinc-400 bg-zinc-950/80 border border-zinc-800 px-2.5 py-0.5 rounded-md"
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
                      className="inline-flex items-center gap-2 text-[11px] font-mono text-zinc-300 hover:text-white transition-colors bg-zinc-900 hover:bg-zinc-850 border border-zinc-700/80 px-3 py-1.5 rounded-lg cursor-pointer shadow-sm"
                    >
                      <Workflow className="w-3.5 h-3.5 text-zinc-400" />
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
                          className="mt-3 p-4 sm:p-5 rounded-xl bg-zinc-950/90 border border-zinc-800 text-xs text-zinc-300 font-mono space-y-2.5 overflow-x-auto shadow-inner"
                        >
                          <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">
                            End-to-End System Pipeline
                          </div>
                          <div className="flex items-center gap-2.5 text-zinc-200 whitespace-nowrap overflow-x-auto py-1">
                            {project.architectureNotes.split('->').map((step, sIdx, arr) => (
                              <React.Fragment key={sIdx}>
                                <div className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700/80 text-[11px] text-zinc-200 shadow-sm font-medium">
                                  {step.trim()}
                                </div>
                                {sIdx < arr.length - 1 && (
                                  <span className="text-zinc-600 font-bold select-none text-sm">➔</span>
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
