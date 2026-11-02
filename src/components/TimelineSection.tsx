import React, { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { Award, CheckCircle2, ChevronDown, ChevronUp, Download, ExternalLink, Calendar, MapPin } from 'lucide-react'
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
    <section id="experience" className="space-y-8 relative" ref={containerRef}>
      {/* Section Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 font-semibold">
            Career &amp; Production Proof
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Work Experience
        </h2>
        <p className="text-xs text-zinc-400 mt-1 max-w-xl">
          Real models running in real poultry sheds and distributed test engines — engineered to function under hardware and network constraints.
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative pl-6 sm:pl-8 space-y-16">
        {/* Background Line */}
        <div className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-px bg-zinc-800" />

        {/* Animated Laser Progress Line */}
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
          className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-[0_0_8px_rgba(255,255,255,0.4)]"
        />

        {EXPERIENCES.map((exp, index) => {
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative space-y-4"
            >
              {/* Timeline Node Dot */}
              <div className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-4 h-4 rounded-full bg-[#0a0b0e] border-2 border-zinc-500 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
              </div>

              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                    <span className="font-semibold text-zinc-200">{exp.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-zinc-500">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 bg-zinc-900/60 border border-zinc-800 px-2.5 py-1 rounded-md self-start sm:self-auto">
                  <Calendar className="w-3 h-3 text-zinc-500" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Summary */}
              <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                {exp.summary}
              </p>

              {/* Bullets with subtle stagger */}
              <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed pl-1">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="text-zinc-600 font-mono select-none pt-0.5">›</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono text-zinc-400 bg-zinc-900/40 border border-zinc-800/80 px-2 py-0.5 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Trebirth Special LOR Card */}
              {exp.id === 'trebirth' && (
                <div className="pt-2">
                  <div className="rounded-xl border border-zinc-700/70 bg-zinc-900/30 overflow-hidden">
                    <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-zinc-900/60 border-b border-zinc-800/60">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-200 shrink-0">
                          <Award className="w-4 h-4 text-amber-400" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white">
                            Letter of Recommendation (LOR) for Engineering Impact
                          </div>
                          <div className="text-[11px] text-zinc-400 font-mono">
                            Awarded by Executive Directors Mukund Choudhary &amp; Maitree Dedhia (March 2026)
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        <button
                          onClick={() => {
                            sound.playClick()
                            setLorExpanded(!lorExpanded)
                          }}
                          className="px-3 py-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono transition-colors flex items-center gap-1 border border-zinc-700"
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
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="p-5 space-y-3.5 text-xs text-zinc-300 border-t border-zinc-800/80 bg-zinc-950/60 font-sans"
                        >
                          <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider pb-2 border-b border-zinc-800 flex justify-between">
                            <span>Official Recommendation Excerpt</span>
                            <span className="text-emerald-400 flex items-center gap-1 font-mono">
                              <CheckCircle2 className="w-3 h-3" /> Formally Verified
                            </span>
                          </div>

                          <p className="italic text-zinc-200 leading-relaxed">
                            "Sahil spearheaded the industrial DeadChickDetector pipeline from initial dataset curation to ONNX/TFLite edge deployment. Fine-tuning YOLOv8s across 110 epochs to achieve a 96.20% F1-score on difficult surveillance footage demonstrated high-caliber machine learning craft, engineering rigor, and production reliability."
                          </p>

                          <div className="pt-2 flex flex-col sm:flex-row justify-between text-[11px] font-mono text-zinc-400 border-t border-zinc-800/50 gap-2">
                            <div>
                              <span className="text-zinc-200 font-semibold">Mukund Choudhary &amp; Maitree Dedhia</span>
                              <div>Executive Directors, Trebirth Pvt. Ltd</div>
                            </div>
                            <a
                              href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
                              download
                              className="text-zinc-400 hover:text-white underline-link inline-flex items-center gap-1 self-start sm:self-auto"
                            >
                              Verified in Resume PDF <Download className="w-3 h-3" />
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
