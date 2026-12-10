import React from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  GraduationCap,
  Download,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  BookOpen,
} from 'lucide-react'
import { EDUCATION_DATA, HONORS_AND_CERTIFICATIONS } from '../data/portfolioData'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import { CardTilt } from '../components/CardTilt'

interface CitadelRealmProps {
  onBack: () => void
  onNext: () => void
}

export const CitadelRealm: React.FC<CitadelRealmProps> = ({ onBack, onNext }) => {
  return (
    <div className="space-y-8 sm:space-y-12 py-4 sm:py-6 chamber-shell">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-4"
      >
        <button
          type="button"
          onClick={onBack}
          className="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          Back to World Hub
        </button>

        <button
          type="button"
          onClick={onNext}
          className="px-3.5 py-1.5 rounded-full bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-xs font-mono text-orange-300 hover:text-orange-200 transition-colors cursor-pointer"
        >
          Next Chamber: 09 · Contact &amp; Resume
        </button>
      </motion.div>

      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-rose-300"
        >
          <Award className="w-3.5 h-3.5 text-rose-400" />
          <span>08 · ACADEMIC CREDENTIALS &amp; EXECUTIVE HONORS</span>
        </motion.div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          <MaskedReveal immediate>Education, Certifications &amp; LOR</MaskedReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
          className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal max-w-2xl"
        >
          Final-year Computer Science undergrad at Vellore Institute of Technology (VIT-AP '27), certified by Oracle Cloud Infrastructure in Generative AI and formally commended by Trebirth Executive Directors.
        </motion.p>
      </div>

      {/* VIT-AP Degree Card */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="glass-panel-dark rounded-2xl p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-orange-300 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono text-orange-300 font-medium uppercase tracking-wider mb-1.5">
                Final-Year Undergraduate ('27)
              </div>
              <h2 className="text-lg sm:text-xl font-semibold text-white">
                {EDUCATION_DATA.institution}
              </h2>
              <div className="text-xs text-zinc-400 font-mono">{EDUCATION_DATA.degree}</div>
              <div className="text-xs text-orange-300 font-mono mt-0.5">
                {EDUCATION_DATA.specialization}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:items-end text-xs font-mono text-zinc-400 space-y-1">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-zinc-500" />
              {EDUCATION_DATA.period}
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-orange-400" />
            <span>Core Computer Science &amp; Mathematical Coursework</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-2.5">
            {EDUCATION_DATA.coursework.map((course) => (
              <div
                key={course}
                className="p-2.5 rounded-xl bg-black/45 border border-white/[0.06] text-xs font-mono text-zinc-300 flex items-center gap-2"
              >
                <span className="text-orange-400 font-bold">·</span>
                <span className="truncate">{course}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Certifications & LOR */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {HONORS_AND_CERTIFICATIONS.map((cert, index) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: EDITORIAL_EASE }}
            className="h-full"
          >
            <CardTilt className="glass-panel-dark rounded-2xl p-6 sm:p-7 space-y-4 h-full">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-orange-300 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/10">
                    {cert.credentialType}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">{cert.year}</span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-white">{cert.name}</h3>
                  <div className="text-xs font-mono text-zinc-400 mt-0.5">{cert.issuer}</div>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between">
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Credential
                </span>
                <a
                  href={cert.link}
                  download={cert.link.endsWith('.pdf') ? 'Sahil_Agarwal_AI_Engineer_Resume.pdf' : undefined}
                  target={cert.link.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-orange-300 hover:text-white font-medium transition-colors"
                >
                  <span>{cert.link.endsWith('.pdf') ? 'Download PDF' : 'View Profile & Repos'}</span>
                </a>
              </div>
            </CardTilt>
          </motion.div>
        ))}
      </div>

      {/* Resume Dossier Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="glass-panel-dark p-5 sm:p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left"
      >
        <div className="space-y-1 text-center md:text-left">
          <h3 className="text-base font-semibold text-white flex items-center gap-2 justify-center md:justify-start">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Complete Verified Engineering Dossier Available</span>
          </h3>
          <p className="text-xs text-zinc-400 font-mono">
            Official resume containing complete project benchmarks, coursework, and verified contact coordinates.
          </p>
        </div>

        <a
          href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
          download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
          className="px-6 py-2.5 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shrink-0 transition-colors active:scale-95"
        >
          <Download className="w-4 h-4" />
          <span>Download Resume</span>
        </a>
      </motion.div>
    </div>
  )
}
