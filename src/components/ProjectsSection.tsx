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
    <section id="projects" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 font-semibold">
              Code &amp; Systems Architecture
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Selected Projects
          </h2>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl">
            Real implementations solving edge deployment bottlenecks, quantitative execution budgets, and ontology-aligned semantic extraction.
          </p>
        </div>

        <a
          href="https://github.com/Sahil2518?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors self-start sm:self-auto"
        >
          <span>All 18+ repos on GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
        </a>
      </div>

      {/* Filter Tabs with Shared Layout Pill */}
      <div className="flex flex-wrap gap-2 pt-2 pb-1 border-b border-zinc-800/80">
        {categories.map((cat) => {
          const isActive = activeCategory === cat
          return (
            <button
              key={cat}
              onClick={() => {
                sound.playClick(700, 0.02)
                setActiveCategory(cat)
              }}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeProjectPill"
                  className="absolute inset-0 bg-zinc-800 rounded-lg -z-10"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span>{cat}</span>
              {cat === 'All' && <span className="text-[10px] text-zinc-500 ml-1">({PROJECTS.length})</span>}
            </button>
          )
        })}
      </div>

      {/* Projects List */}
      <motion.div layout className="divide-y divide-zinc-800/60 border-b border-zinc-800/60">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const isPipelineExpanded = expandedPipelineId === project.id

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="py-6 space-y-3 group"
              >
                {/* Meta Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                        {project.category}
                      </span>
                      {project.badge && (
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded">
                          {project.badge}
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-zinc-500">{project.year}</span>
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base sm:text-lg font-bold text-white hover:text-zinc-200 inline-flex items-center gap-1.5 group/link"
                    >
                      <span className="underline-link">{project.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover/link:text-zinc-200 transition-colors" />
                    </a>

                    <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                      {project.tagline}
                    </p>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800 shrink-0"
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>

                {/* Highlights List */}
                <div className="space-y-1 pl-1">
                  {project.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="text-xs text-zinc-400 flex items-start gap-2">
                      <span className="text-zinc-600 font-mono select-none pt-0.5">•</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-zinc-400 bg-zinc-900/60 border border-zinc-800 px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Interactive Pipeline Drawer Trigger (if architecture notes exist) */}
                {project.architectureNotes && (
                  <div className="pt-2">
                    <button
                      onClick={() => togglePipeline(project.id)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-md"
                    >
                      <Workflow className="w-3.5 h-3.5 text-zinc-400" />
                      <span>{isPipelineExpanded ? 'Hide Architecture Flow' : 'Inspect Pipeline Flow'}</span>
                      {isPipelineExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <AnimatePresence>
                      {isPipelineExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-3 p-4 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 font-mono space-y-2 overflow-x-auto"
                        >
                          <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                            End-to-End System Pipeline
                          </div>
                          <div className="flex items-center gap-2 text-zinc-200 whitespace-nowrap overflow-x-auto py-1">
                            {project.architectureNotes.split('->').map((step, sIdx, arr) => (
                              <React.Fragment key={sIdx}>
                                <div className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-200">
                                  {step.trim()}
                                </div>
                                {sIdx < arr.length - 1 && (
                                  <span className="text-zinc-600 font-bold select-none">➔</span>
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
