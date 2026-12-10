import React, { useState, useRef } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Award, CheckCircle2, ChevronDown, ChevronUp, Download, Calendar, MapPin, Eye, Activity, Sparkles, Briefcase } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolioData'
import { sound } from '../utils/audio'

export const TimelineSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [lorExpanded, setLorExpanded] = useState(false)

  // Scroll tracking specifically for the timeline track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 50%'],
  })

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section id="experience" className="space-y-10 relative overflow-hidden" ref={containerRef}>
      {/* Section Header — Sweeps in from Left with Burning Orange Badge */}
      <motion.div
        initial={{ opacity: 0, x: -70, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] text-orange-400 font-bold bg-orange-950/40 border border-orange-500/40 px-2.5 py-0.5 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.25)]">
            <Briefcase className="w-3 h-3 text-orange-400" />
            02 // Battle-Tested Production Experience
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Work Experience
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 max-w-xl">
          Real models running in real poultry sheds and distributed test engines — engineered under strict hardware, memory, and network constraints.
        </p>
      </motion.div>

      {/* Timeline Container */}
      <div className="relative pl-6 sm:pl-10 space-y-16">
        {/* Background Vertical Line */}
        <div className="absolute left-[7px] sm:left-[11px] top-4 bottom-4 w-px bg-zinc-800" />

        {/* Animated Laser Progress Line with Fiery Gradient */}
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
          className="absolute left-[7px] sm:left-[11px] top-4 bottom-4 w-[2.5px] bg-gradient-to-b from-orange-500 via-purple-500 to-emerald-400 shadow-[0_0_16px_rgba(249,115,22,0.8)]"
        />

        {EXPERIENCES.map((exp, index) => {
          // Alternating side entrance: Trebirth from LEFT (-90px), Meetmux from RIGHT (+90px)
          const isEven = index % 2 === 0
          const initialX = isEven ? -90 : 90
          const isTrebirth = exp.id === 'trebirth'
          const borderStyle = isTrebirth
            ? 'border-orange-500/30 hover:border-orange-500/60 shadow-[0_0_25px_rgba(249,115,22,0.1)]'
            : 'border-purple-500/30 hover:border-purple-500/60 shadow-[0_0_25px_rgba(168,85,247,0.1)]'

          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: initialX, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative space-y-4"
            >
              {/* Timeline Node Icon with Glowing Aura */}
              <div
                className={`absolute -left-[27px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-[#060309] border-2 flex items-center justify-center ${
                  isTrebirth ? 'border-orange-500 shadow-[0_0_12px_#f97316]' : 'border-purple-500 shadow-[0_0_12px_#a855f7]'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${isTrebirth ? 'bg-orange-400' : 'bg-purple-400'}`} />
              </div>

              {/* Glass Card for Job Content */}
              <div className={`glass-panel-dark p-6 sm:p-7 rounded-2xl space-y-4 border ${borderStyle}`}>
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isTrebirth ? 'text-emerald-400 bg-emerald-950/60 border border-emerald-500/30' : 'text-purple-400 bg-purple-950/60 border border-purple-500/30'
                      }`}>
                        {isTrebirth ? 'Edge Computer Vision' : 'Adaptive ML Systems'}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight mt-1">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                      <span className="font-semibold text-zinc-100">{exp.company}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-zinc-400">
                        <MapPin className="w-3 h-3 text-zinc-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-orange-300 bg-orange-950/40 border border-orange-500/40 px-3 py-1 rounded-lg self-start sm:self-auto shadow-sm">
                    <Calendar className="w-3.5 h-3.5 text-orange-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                  {exp.summary}
                </p>

                {/* Bullets with subtle stagger */}
                <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className={`font-mono select-none pt-0.5 ${isTrebirth ? 'text-orange-500' : 'text-purple-500'}`}>›</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-800/80">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-zinc-300 bg-zinc-950/90 border border-zinc-800 px-2.5 py-0.5 rounded-md hover:border-zinc-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Trebirth Special LOR Card — Unfurls from Blank with Flame Ambience */}
                {exp.id === 'trebirth' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
                    whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ delay: 0.25, duration: 0.55 }}
                    className="pt-2"
                  >
                    <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-950/30 via-orange-950/20 to-zinc-950/90 overflow-hidden shadow-[0_0_35px_rgba(245,158,11,0.15)]">
                      <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-amber-500/20">
                        <div className="flex items-center gap-3.5">
                          <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.35)]">
                            <Award className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                                Executive Commendation
                              </span>
                              <span className="text-[11px] font-mono text-zinc-400">
                                March 2026
                              </span>
                            </div>
                            <h4 className="text-sm sm:text-base font-bold text-white mt-1">
                              Letter of Recommendation (LOR) for Engineering Impact
                            </h4>
                            <div className="text-[11px] text-zinc-400 font-mono mt-0.5">
                              Trebirth Pvt. Ltd • Executive Directors Mukund Choudhary &amp; Maitree Dedhia
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-auto">
                          <button
                            onClick={() => {
                              sound.playClick()
                              setLorExpanded(!lorExpanded)
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-mono font-semibold transition-all flex items-center gap-1.5 border border-amber-500/40 cursor-pointer shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                          >
                            <span>{lorExpanded ? 'Close Citation' : 'Read Commendation'}</span>
                            {lorExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      <AnimatePresence>
                        {lorExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="p-5 sm:p-6 space-y-4 text-xs text-zinc-300 border-t border-amber-500/20 bg-black/70 font-sans"
                          >
                            <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider pb-2 border-b border-zinc-800 flex justify-between">
                              <span>Official Recommendation Excerpt</span>
                              <span className="text-emerald-400 flex items-center gap-1 font-mono font-bold">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Formally Verified
                              </span>
                            </div>

                            <p className="italic text-zinc-200 leading-relaxed text-sm">
                              "Sahil spearheaded the industrial DeadChickDetector pipeline from initial dataset curation to ONNX/TFLite edge deployment. Fine-tuning YOLOv8s across 110 epochs to achieve a 96.20% F1-score on difficult surveillance footage demonstrated high-caliber machine learning craft, engineering rigor, and production reliability."
                            </p>

                            <div className="pt-3 flex flex-col sm:flex-row justify-between text-[11px] font-mono text-zinc-400 border-t border-zinc-800/60 gap-2">
                              <div>
                                <span className="text-zinc-100 font-semibold block">Mukund Choudhary &amp; Maitree Dedhia</span>
                                <span>Executive Directors, Trebirth Pvt. Ltd</span>
                              </div>
                              <a
                                href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
                                download
                                className="text-amber-300 hover:text-white underline-link inline-flex items-center gap-1 self-start sm:self-auto"
                              >
                                Verified in Resume PDF <Download className="w-3 h-3" />
                              </a>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
