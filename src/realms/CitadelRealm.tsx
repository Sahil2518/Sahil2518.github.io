import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Award, GraduationCap, Download, CheckCircle2, MapPin, Calendar, ExternalLink, ShieldCheck, BookOpen } from 'lucide-react'
import { EDUCATION_DATA, HONORS_AND_CERTIFICATIONS } from '../data/portfolioData'
import { sound } from '../utils/audio'

interface CitadelRealmProps {
  onBack: () => void
  onNext: () => void
}

export const CitadelRealm: React.FC<CitadelRealmProps> = ({ onBack, onNext }) => {
  return (
    <div className="space-y-12 py-6 overflow-hidden">
      {/* Navigation Breadcrumb Bar */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between border-b border-zinc-800 pb-4"
      >
        <button
          onClick={() => {
            sound.playClick()
            onBack()
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-orange-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to World Map</span>
        </button>

        <button
          onClick={() => {
            sound.playEerieChime()
            onNext()
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-orange-400 hover:text-orange-300 transition-colors cursor-pointer"
        >
          <span>Next: Zone VII (The Summoning Circle)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>

      {/* Header — Bidirectional entrance */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-500/40 text-[11px] font-mono text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.25)]">
          <Award className="w-3.5 h-3.5 text-rose-400" />
          <span>ZONE VI • THE CITADEL OF ACCOLADES &amp; CREDENTIALS</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Academic Standing &amp; Executive Honors
        </h1>

        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light max-w-2xl">
          Final-year Computer Science undergrad at Vellore Institute of Technology (VIT-AP '27), based in Kolkata, West Bengal. Certified by Oracle Cloud Infrastructure in Generative AI and formally commended by industry leaders.
        </p>
      </motion.div>

      {/* VIT-AP Degree Profile Card — Sweeps in from left */}
      <motion.div
        initial={{ opacity: 0, x: -70, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel-dark rounded-2xl p-6 sm:p-8 border border-rose-500/30 space-y-5 shadow-[0_0_30px_rgba(244,63,94,0.12)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-300 shrink-0 shadow-[0_0_20px_rgba(244,63,94,0.3)]">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-rose-950/80 border border-rose-500/30 text-[10px] font-mono text-rose-300 font-bold uppercase tracking-wider mb-1">
                Final-Year Undergraduate ('27)
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {EDUCATION_DATA.institution}
              </h2>
              <div className="text-xs text-zinc-400 font-mono">
                {EDUCATION_DATA.degree}
              </div>
              <div className="text-xs text-rose-400 font-mono mt-0.5">
                {EDUCATION_DATA.specialization}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:items-end text-xs font-mono text-zinc-400 space-y-1">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-zinc-500" />
              {EDUCATION_DATA.period}
            </span>
            <span className="flex items-center gap-1 text-zinc-300">
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              Kolkata, West Bengal (Resident)
            </span>
          </div>
        </div>

        {/* Rigorous Core Computer Science Coursework */}
        <div className="space-y-2">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-rose-400" />
            <span>Foundational Computer Science &amp; Mathematical Coursework:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-1">
            {EDUCATION_DATA.coursework.map((course) => (
              <div
                key={course}
                className="p-2.5 rounded-xl bg-black/60 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-2"
              >
                <span className="text-rose-400 font-bold">•</span>
                <span className="truncate">{course}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Professional Certifications & LOR Cards — Sweeps in from right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {HONORS_AND_CERTIFICATIONS.map((cert, index) => {
          const fromLeft = index % 2 === 0
          const initialX = fromLeft ? -60 : 60

          return (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, x: initialX, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel-dark rounded-2xl p-6 sm:p-7 border border-amber-500/40 space-y-4 shadow-[0_0_25px_rgba(245,158,11,0.15)] flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-2.5 py-1 rounded border border-amber-500/30">
                    {cert.credentialType}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">{cert.year}</span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{cert.name}</h3>
                  <div className="text-xs font-mono text-amber-300 mt-0.5">{cert.issuer}</div>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-light">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Credential
                </span>
                <a
                  href={cert.link}
                  download={cert.link.endsWith('.pdf')}
                  target={cert.link.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300 font-bold"
                >
                  <span>{cert.link.endsWith('.pdf') ? 'Download PDF' : 'Verify Certificate'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Verified Resume Download Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="glass-panel-dark p-6 rounded-2xl border border-rose-500/40 shadow-[0_0_35px_rgba(244,63,94,0.15)] flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-base font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Complete Verified Engineering Dossier Available</span>
          </h3>
          <p className="text-xs text-zinc-400 font-mono">
            Download the official resume containing complete project breakdowns, academic coursework, and verified contact coordinates.
          </p>
        </div>

        <a
          href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
          download
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 hover:opacity-90 text-zinc-950 font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(244,63,94,0.4)] cursor-pointer shrink-0 transition-transform active:scale-95"
        >
          <Download className="w-4 h-4" />
          <span>Download Resume PDF</span>
        </a>
      </motion.div>
    </div>
  )
}
