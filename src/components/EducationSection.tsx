import React from 'react'
import { motion } from 'framer-motion'
import { EDUCATION_DATA, HONORS_AND_CERTIFICATIONS } from '../data/portfolioData'
import { GraduationCap, Award, MapPin } from 'lucide-react'

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="space-y-8 overflow-hidden">
      {/* Header — Sweeps in from Left */}
      <motion.div
        initial={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
            06 // Academic &amp; Professional Credentials
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Education &amp; Certifications
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* VIT-AP Card — Sweeps in from Left */}
        <motion.div
          initial={{ opacity: 0, x: -85, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card p-6 sm:p-7 rounded-2xl space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-700/80 text-zinc-200 shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-zinc-400 bg-zinc-900/80 px-2.5 py-1 rounded-md border border-zinc-800">
                {EDUCATION_DATA.period}
              </span>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">{EDUCATION_DATA.institution}</h3>
              <div className="text-xs sm:text-sm text-zinc-300 mt-0.5">{EDUCATION_DATA.degree}</div>
              <div className="text-xs font-mono text-emerald-400 font-semibold mt-1">
                {EDUCATION_DATA.specialization}
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed pt-1">
              Coursework: Design &amp; Analysis of Algorithms, Machine Learning &amp; Neural Networks, Database Management Systems (DBMS), Operating Systems &amp; Computer Networks, Probability &amp; Statistics.
            </p>
          </div>

          <div className="pt-3 text-[11px] font-mono text-zinc-400 flex items-center gap-1.5 border-t border-zinc-800/80">
            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
            <span>{EDUCATION_DATA.location}</span>
          </div>
        </motion.div>

        {/* Oracle Cloud Certification & Honors — Sweeps in from Right */}
        <motion.div
          initial={{ opacity: 0, x: 85, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 flex flex-col"
        >
          {HONORS_AND_CERTIFICATIONS.map((cert) => (
            <div
              key={cert.name}
              className="glass-card p-5 sm:p-6 rounded-2xl space-y-2.5 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono text-zinc-400 bg-zinc-900/80 px-2.5 py-1 rounded-md border border-zinc-800">
                    {cert.year}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white">{cert.name}</h4>
                  <div className="text-[11px] font-mono text-zinc-400">{cert.issuer}</div>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed">{cert.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
