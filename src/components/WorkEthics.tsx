import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { WORK_ETHICS_PRINCIPLES } from '../data/portfolioData'
import { CheckCircle2, ChevronRight, Terminal, Cpu } from 'lucide-react'
import { sound } from '../utils/audio'

export const WorkEthics: React.FC = () => {
  const [selectedId, setSelectedId] = useState(WORK_ETHICS_PRINCIPLES[0].id)
  const active = WORK_ETHICS_PRINCIPLES.find(p => p.id === selectedId) || WORK_ETHICS_PRINCIPLES[0]

  return (
    <section id="notes" className="py-24 border-b border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 block mb-2">
            Engineering Notes &amp; Mindset
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight">
            How I approach real systems.
          </h2>
          <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            Four operating principles formed while debugging models in noisy agricultural environments, building high-concurrency microservices, and optimizing edge runtimes.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Principle Nav */}
          <div className="lg:col-span-5 space-y-2">
            {WORK_ETHICS_PRINCIPLES.map((principle, index) => {
              const isSelected = principle.id === selectedId
              return (
                <button
                  key={principle.id}
                  onClick={() => {
                    sound.playClick()
                    setSelectedId(principle.id)
                  }}
                  className={`w-full text-left p-4 rounded-xl transition-all border ${
                    isSelected
                      ? 'bg-zinc-900 border-white/20 text-white shadow-md'
                      : 'bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className={isSelected ? 'text-zinc-300 font-bold' : 'text-zinc-600'}>
                      0{index + 1}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] text-zinc-400 font-semibold uppercase">
                        Active Note
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold leading-snug">
                    {principle.title}
                  </h3>
                </button>
              )
            })}
          </div>

          {/* Right Column: Deep Note Content */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8 border border-white/[0.08]">
              
              <div className="font-mono text-xs text-zinc-500 pb-3 border-b border-white/[0.06] mb-5 flex items-center justify-between">
                <span>NOTE 0{WORK_ETHICS_PRINCIPLES.findIndex(p => p.id === active.id) + 1}</span>
                <span className="text-zinc-400">{active.subtitle}</span>
              </div>

              {/* Personal quote */}
              <blockquote className="p-4 rounded-xl bg-black/40 border-l-2 border-zinc-400 text-zinc-200 text-sm leading-relaxed mb-6 italic">
                "{active.quote}"
              </blockquote>

              {/* Deep dive */}
              <div className="space-y-4 text-sm text-zinc-300 leading-relaxed font-normal">
                <p>{active.deepDive}</p>
              </div>

              {/* Evidence */}
              <div className="mt-6 p-4 rounded-xl bg-zinc-900/80 border border-white/5">
                <div className="text-xs font-mono font-semibold text-zinc-300 mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Outcome:</span>
                </div>
                <p className="text-xs text-zinc-400 font-mono leading-relaxed">
                  {active.realWorldEvidence}
                </p>
              </div>

              {/* Methodologies */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                {active.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/40 text-zinc-400 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
