import React, { useState } from 'react'
import { PROJECTS, Project } from '../data/portfolioData'
import { ArrowUpRight, Cpu, ExternalLink, Code2 } from 'lucide-react'
import { sound } from '../utils/audio'
import { GithubIcon } from './SocialIcons'
import { InteractiveQuantLab } from './InteractiveQuantLab'

type CategoryFilter = 'All' | 'Edge AI & Vision' | 'Quant & Time-Series' | 'LLM & NLP' | 'Full-Stack & Web'

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All')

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

  return (
    <section id="projects" className="py-24 border-b border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 block mb-2">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight">
            Systems I've built &amp; open-sourced.
          </h2>
          <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            Real implementations solving edge computer vision constraints, quantitative time-series forecasting, and semantic ontology matching.
          </p>
        </div>

        {/* Interactive Quant Terminal Studio Simulator */}
        <div className="mb-14">
          <InteractiveQuantLab />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sound.playClick()
                setSelectedCategory(cat)
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-zinc-100 text-zinc-950 font-bold'
                  : 'bg-zinc-900 text-zinc-400 border border-white/5 hover:text-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="surface-card surface-hover rounded-2xl p-6 sm:p-7 border border-white/[0.08] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="text-zinc-500">{project.category}</span>
                  <span className="text-zinc-500">{project.year}</span>
                </div>

                <h3 className="text-lg font-bold text-zinc-100 leading-snug">
                  {project.title}
                </h3>

                <p className="text-xs text-zinc-400 mt-2 mb-4 leading-relaxed font-normal">
                  {project.tagline}
                </p>

                <div className="space-y-1.5 mb-5 text-xs text-zinc-300">
                  {project.highlights.slice(0, 3).map((hl, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-zinc-500 font-mono">›</span>
                      <span className="leading-relaxed">{hl}</span>
                    </div>
                  ))}
                </div>

                {project.architectureNotes && (
                  <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-zinc-400 mb-5 leading-relaxed">
                    <span className="text-zinc-500 block text-[10px] uppercase">Pipeline:</span>
                    {project.architectureNotes}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/[0.06] mt-2">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-white/5"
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
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-200 hover:text-white transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  {project.badge && (
                    <span className="text-[10px] font-mono text-zinc-400 bg-white/[0.03] px-2 py-0.5 rounded border border-white/5">
                      {project.badge}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Total Callout */}
        <div className="mt-12 p-5 rounded-2xl bg-zinc-900/60 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-300 shrink-0">
              <GithubIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-zinc-100">
                18+ Public Repositories on GitHub
              </div>
              <div className="text-xs text-zinc-400 font-mono">
                Inspect other projects: poetic text generators, news summarizers, exam portals, and sentiment analyzers.
              </div>
            </div>
          </div>

          <a
            href="https://github.com/Sahil2518?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playClick()}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono transition-all shrink-0 flex items-center gap-1.5"
          >
            <span>Browse Repositories</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  )
}
