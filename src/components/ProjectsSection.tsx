import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { PROJECTS, Project } from '../data/portfolioData'
import { ExternalLink, Layers, Sparkles, Terminal, Activity, ArrowUpRight, Cpu } from 'lucide-react'
import { sound } from '../utils/audio'
import { GithubIcon } from './SocialIcons'
import { CardTilt } from './CardTilt'

type CategoryFilter = 'All' | 'Edge AI & Vision' | 'Quant & Time-Series' | 'LLM & NLP' | 'Full-Stack & Web'

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All')
  const [expandedPipeline, setExpandedPipeline] = useState<string | null>(null)

  const categories: CategoryFilter[] = [
    'All',
    'Edge AI & Vision',
    'Quant & Time-Series',
    'LLM & NLP',
    'Full-Stack & Web'
  ]

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory)

  const togglePipeline = (id: string) => {
    sound.playClick()
    setExpandedPipeline(prev => prev === id ? null : id)
  }

  return (
    <section id="projects" className="py-24 relative overflow-hidden tech-grid-bg">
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
              <Cpu className="w-3.5 h-3.5" />
              <span>CHAPTER 04 // PRODUCTION &amp; OPEN-SOURCE CODE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured Systems &amp; Architectures
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md mt-4 md:mt-0 leading-relaxed font-normal">
            Real implementations solving edge computer vision constraints, high-frequency financial forecasting, and ontology-grounded semantic parsing.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sound.playClick(800)
                setSelectedCategory(cat)
              }}
              data-cursor-text="FILTER"
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20 scale-105'
                  : 'bg-white/[0.03] text-slate-300 border border-white/10 hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid with Stagger & CardTilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="h-full"
            >
              <CardTilt maxTilt={6} className="h-full rounded-2xl">
                <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between hover:border-cyan-500/50 transition-all duration-300 group h-full">
                  <div>
                    {/* Card Top: Category & Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.05] text-slate-300 border border-white/10">
                        {project.category}
                      </span>
                      {project.badge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 truncate max-w-[180px]">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    {/* Tagline */}
                    <p className="text-xs text-slate-400 font-mono mt-1 mb-4 leading-relaxed">
                      {project.tagline}
                    </p>

                    {/* Highlights List */}
                    <div className="space-y-2 mb-5">
                      {project.highlights.slice(0, 3).map((hl, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                          <span className="text-cyan-400 font-bold shrink-0">›</span>
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Architecture Pipeline Drawer Toggle */}
                    {project.architectureNotes && (
                      <div className="mb-5">
                        <button
                          onClick={() => togglePipeline(project.id)}
                          className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors font-semibold"
                        >
                          <Activity className="w-3.5 h-3.5 animate-pulse" />
                          <span>{expandedPipeline === project.id ? 'Hide Pipeline Flow' : 'Inspect Pipeline Flow'}</span>
                        </button>
                        
                        {expandedPipeline === project.id && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            transition={{ duration: 0.3 }}
                            className="mt-2.5 p-3 rounded-xl bg-black/70 border border-cyan-500/30 text-[11px] font-mono text-cyan-200/90 leading-relaxed shadow-inner"
                          >
                            {project.architectureNotes}
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Bottom: Tech Stack & Actions */}
                  <div className="pt-4 border-t border-white/[0.08] mt-2">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-slate-300 border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sound.playClick(900)}
                        data-cursor-text="CODE"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-200 hover:text-cyan-400 transition-colors group/link"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>View Repository</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>

                      <span className="text-[11px] font-mono text-slate-400">
                        {project.year}
                      </span>
                    </div>
                  </div>

                </div>
              </CardTilt>
            </motion.div>
          ))}
        </div>

        {/* GitHub Total Repositories CTA Callout with Tilt */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14"
        >
          <CardTilt maxTilt={3}>
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/20 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-slate-300 shrink-0 shadow-inner">
                  <GithubIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-base font-bold text-white">
                    18+ Open Source Repositories on GitHub
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    Explore additional implementations: poetic generators, student exam portals, sentiment analyzers, and classification pipelines.
                  </div>
                </div>
              </div>

              <a
                href="https://github.com/Sahil2518?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick(850)}
                data-cursor-text="REPOS"
                className="px-5 py-3 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-medium transition-all flex items-center gap-2 shrink-0 hover:scale-105 active:scale-95 shadow-md shadow-cyan-500/10"
              >
                <span>Browse All Repositories</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </CardTilt>
        </motion.div>

      </div>
    </section>
  )
}
