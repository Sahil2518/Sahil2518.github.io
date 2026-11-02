import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { EXPERIENCES, EDUCATION_DATA, HONORS_AND_CERTIFICATIONS, PERSONAL_INFO } from '../data/portfolioData'
import { Award, Briefcase, Calendar, CheckCircle2, ChevronRight, FileText, GraduationCap, MapPin, Sparkles, ExternalLink } from 'lucide-react'
import { sound } from '../utils/audio'
import { CardTilt } from './CardTilt'

export const ExperienceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  // Laser beam progress
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section id="experience" ref={containerRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/[0.08] pb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono text-xs mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>CHAPTER 03 // INDUSTRY TRACK RECORD &amp; LOR</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Production Experience &amp; Impact
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md mt-4 md:mt-0 leading-relaxed font-normal">
            Direct internship roles delivering production edge computer vision, quantitative time-series systems, and adaptive psychometric ML engines.
          </p>
        </motion.div>

        {/* Executive Letter of Recommendation Spotlight Banner with 3D Tilt */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <CardTilt maxTilt={4} glareColor="rgba(245, 158, 11, 0.2)">
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-600/5 to-slate-900/90 border border-amber-500/40 relative overflow-hidden shadow-2xl">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-300 shadow-xl shadow-amber-500/20">
                    <Award className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                        EXECUTIVE COMMENDATION
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        Issued March 2026
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mt-1">
                      Letter of Recommendation (LOR) for Engineering Impact
                    </h3>
                    <p className="text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
                      Formally commended by Executive Directors <span className="text-white font-semibold">Mukund Choudhary &amp; Maitree Dedhia</span> (Trebirth Pvt. Ltd) for exceptional technical execution, attaining a <span className="text-emerald-300 font-mono font-bold">96.20% F1-score</span> on the DeadChickDetector pipeline, and successfully quantizing model weights to INT8 ONNX and TFLite for resource-constrained edge surveillance.
                    </p>
                  </div>
                </div>

                <a
                  href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick(900)}
                  data-cursor-text="VERIFY"
                  className="px-5 py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-mono text-xs font-medium transition-all flex items-center gap-2 shrink-0 self-start sm:self-auto hover:scale-105 active:scale-95 shadow-md shadow-amber-500/10"
                >
                  <FileText className="w-4 h-4" />
                  <span>Verify in Official Resume</span>
                </a>
              </div>
            </div>
          </CardTilt>
        </motion.div>

        {/* Experience Timeline Grid with Scroll-Drawn Laser Track */}
        <div className="relative pl-0 md:pl-8 space-y-10">
          {/* Vertical Laser Beam Track for Desktops */}
          <div className="hidden md:block absolute left-2 top-4 bottom-4 w-0.5 bg-slate-800">
            <motion.div 
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-cyan-400 via-sky-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
            />
          </div>

          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Timeline Node Orb on Desktop */}
              <div className="hidden md:flex absolute -left-[30px] top-8 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-400 items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.6)]">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-ping" />
              </div>

              <CardTilt maxTilt={4}>
                <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 shadow-xl">
                  
                  {/* Card Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl sm:text-2xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono text-xs font-semibold">
                          {exp.company}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-xs font-mono text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {exp.lorMention && (
                      <div className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-medium">
                        ★ {exp.lorMention}
                      </div>
                    )}
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-slate-300 my-5 italic leading-relaxed">
                    "{exp.summary}"
                  </p>

                  {/* Bullets */}
                  <div className="space-y-3 mb-6">
                    {exp.bullets.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                        <p className="text-sm text-slate-300 leading-relaxed font-normal">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                    <span className="text-xs font-mono text-slate-400 self-center mr-1">
                      Engineered With:
                    </span>
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/10 text-xs font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </CardTilt>
            </motion.div>
          ))}
        </div>

        {/* Education & Certifications Row with Scroll Reveal */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Education Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <CardTilt maxTilt={4} className="h-full">
              <div className="glass-card rounded-2xl p-6 sm:p-7 border border-white/10 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400">
                        FORMAL ACADEMICS
                      </span>
                      <h3 className="text-lg font-bold text-white">
                        {EDUCATION_DATA.institution}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="text-sm font-semibold text-slate-200">
                      {EDUCATION_DATA.degree}
                    </div>
                    <div className="text-xs text-cyan-300 font-mono">
                      {EDUCATION_DATA.specialization}
                    </div>
                    <div className="flex items-center gap-4 text-xs font-mono text-slate-400 pt-1">
                      <span>{EDUCATION_DATA.period}</span>
                      <span>•</span>
                      <span>{EDUCATION_DATA.location}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <span className="text-xs font-mono text-slate-400 block mb-2">
                    Core Rigor &amp; Foundations:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {EDUCATION_DATA.coursework.map((course, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-black/40 border border-white/5 text-[11px] font-mono text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </CardTilt>
          </motion.div>

          {/* OCI Certification Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <CardTilt maxTilt={4} className="h-full">
              <div className="glass-card rounded-2xl p-6 sm:p-7 border border-white/10 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                        GLOBAL INDUSTRY CREDENTIAL
                      </span>
                      <h3 className="text-lg font-bold text-white">
                        Oracle Cloud Infrastructure (OCI)
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="text-sm font-semibold text-slate-200">
                      2025 Certified Generative AI Professional
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      Credential Issued: 2025 • Official Oracle Credential
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed pt-1">
                      Demonstrated competencies in enterprise LLM architectures, fine-tuning protocols, vector embeddings, RAG semantic stores, and orchestration pipelines on Oracle Cloud Infrastructure.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified Global Credential
                  </span>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick()}
                    className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    <span>View on GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </CardTilt>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
