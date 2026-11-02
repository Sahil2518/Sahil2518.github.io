import React, { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { WORK_ETHICS_PRINCIPLES } from '../data/portfolioData'
import { CheckCircle2, ChevronRight, Compass, Sparkles, Layers, ShieldCheck, Terminal, Cpu } from 'lucide-react'
import { sound } from '../utils/audio'
import { CardTilt } from './CardTilt'

export const WorkEthics: React.FC = () => {
  const [selectedPrinciple, setSelectedPrinciple] = useState<string>(WORK_ETHICS_PRINCIPLES[0].id)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const active = WORK_ETHICS_PRINCIPLES.find(p => p.id === selectedPrinciple) || WORK_ETHICS_PRINCIPLES[0]

  return (
    <section id="philosophy" ref={containerRef} className="py-24 relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Stagger Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/[0.08] pb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono text-xs mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>CHAPTER 02 // WORK ETHICS &amp; PHILOSOPHY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Engineering Mindset in the Wild
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md mt-4 md:mt-0 leading-relaxed font-normal">
            True engineering isn't writing hypothetical demos. It is surviving edge constraints, erratic sensor feeds, and tight latency budgets.
          </p>
        </motion.div>

        {/* Scroll-Linked Grid with Left Pin & Right Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Principle Navigation Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            {WORK_ETHICS_PRINCIPLES.map((principle, index) => {
              const isSelected = principle.id === selectedPrinciple
              return (
                <motion.div
                  key={principle.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <button
                    onClick={() => {
                      sound.playClick(isSelected ? 900 : 700)
                      setSelectedPrinciple(principle.id)
                    }}
                    data-cursor-text={`0${index + 1}`}
                    className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border relative overflow-hidden group ${
                      isSelected
                        ? 'bg-gradient-to-r from-cyan-950/40 via-slate-900/80 to-slate-900 border-cyan-400/60 shadow-xl shadow-cyan-500/10 scale-[1.02]'
                        : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/20'
                    }`}
                  >
                    {/* Active Edge Glow Line */}
                    {isSelected && (
                      <motion.div 
                        layoutId="activePrincipleLine"
                        className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-cyan-400 to-sky-400" 
                      />
                    )}

                    <div className="flex items-start justify-between pl-2">
                      <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded border transition-colors ${
                        isSelected 
                          ? 'text-cyan-300 bg-cyan-900/50 border-cyan-500/40' 
                          : 'text-slate-400 bg-black/40 border-white/5 group-hover:text-slate-200'
                      }`}>
                        PRINCIPLE {principle.number}
                      </span>
                      {isSelected ? (
                        <span className="text-[11px] font-mono text-cyan-400 flex items-center gap-1 font-semibold">
                          VIEWING <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <span className="text-[11px] font-mono text-slate-500 group-hover:text-slate-300">
                          Click to inspect
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-white mt-2.5 pl-2 leading-snug group-hover:text-cyan-300 transition-colors">
                      {principle.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 pl-2 font-mono">
                      {principle.subtitle}
                    </p>
                  </button>
                </motion.div>
              )
            })}
          </div>

          {/* Right Column: 3D Tilt Deep Dive Manifesto Box */}
          <div className="lg:col-span-7">
            <CardTilt maxTilt={5}>
              <motion.div 
                key={active.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl p-6 sm:p-8 border border-cyan-500/40 relative overflow-hidden shadow-2xl"
              >
                <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-44 h-44 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

                {/* Header Inside Deep Dive */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-6">
                  <span className="font-mono text-xs text-cyan-400 flex items-center gap-2 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    DEEP DIVE: PRINCIPLE {active.number}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Production Case Study
                  </span>
                </div>

                {/* Developer Quote */}
                <blockquote className="p-4 rounded-xl bg-black/60 border-l-4 border-cyan-400 text-slate-200 text-sm italic leading-relaxed mb-6 shadow-inner">
                  "{active.quote}"
                </blockquote>

                {/* Technical Reasoning */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                    Technical Reasoning &amp; Execution
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {active.deepDive}
                  </p>
                </div>

                {/* Real World Measurable Evidence */}
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 mb-6">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-semibold mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>MEASURABLE OUTCOME / EMPIRICAL EVIDENCE:</span>
                  </div>
                  <p className="text-xs text-emerald-200/90 leading-relaxed font-mono">
                    {active.realWorldEvidence}
                  </p>
                </div>

                {/* Applied Technologies */}
                <div>
                  <span className="text-xs font-mono text-slate-400 block mb-2">
                    Methodologies &amp; Frameworks Grounded Here:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {active.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300 hover:border-cyan-400/40 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            </CardTilt>
          </div>

        </div>

      </div>
    </section>
  )
}
