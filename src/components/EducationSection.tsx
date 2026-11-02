import React from 'react'
import { motion } from 'framer-motion'
import { EDUCATION_DATA, HONORS_AND_CERTIFICATIONS } from '../data/portfolioData'
import { GraduationCap, Award, CheckCircle2, Calendar, MapPin } from 'lucide-react'

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 font-semibold">
            Academic &amp; Professional Credentials
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Education &amp; Certifications
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* VIT-AP Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800/80 space-y-3 flex flex-col justify-between hover:border-zinc-700 transition-colors"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-zinc-500">{EDUCATION_DATA.period}</span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">{EDUCATION_DATA.institution}</h3>
              <div className="text-xs text-zinc-400 mt-0.5">{EDUCATION_DATA.degree}</div>
              <div className="text-[11px] font-mono text-emerald-400/90 mt-1">
                {EDUCATION_DATA.specialization}
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed pt-1">
              Relevant coursework: Design &amp; Analysis of Algorithms, Machine Learning, Neural Networks, DBMS, Operating Systems, Probability &amp; Statistics.
            </p>
          </div>

          <div className="pt-2 text-[11px] font-mono text-zinc-500 flex items-center gap-1 border-t border-zinc-800/60">
            <MapPin className="w-3 h-3" />
            <span>{EDUCATION_DATA.location}</span>
          </div>
        </motion.div>

        {/* Oracle Cloud Certification & Honors */}
        <div className="space-y-4 flex flex-col">
          {HONORS_AND_CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800/80 space-y-2 hover:border-zinc-700 transition-colors flex-1"
            >
              <div className="flex items-center justify-between">
                <div className="p-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-amber-400">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono text-zinc-500">{cert.year}</span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white">{cert.name}</h4>
                <div className="text-[11px] font-mono text-zinc-400">{cert.issuer}</div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">{cert.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
