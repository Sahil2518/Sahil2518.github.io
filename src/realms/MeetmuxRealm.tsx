import React from 'react'
import { motion } from 'framer-motion'
import { Activity, Database, Calendar, MapPin, Globe } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'
import { PsychometricCryptVisual } from '../components/ThemedVisualDioramas'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import { CardTilt } from '../components/CardTilt'

interface MeetmuxRealmProps {
  onBack: () => void
  onNext: () => void
}

export const MeetmuxRealm: React.FC<MeetmuxRealmProps> = ({ onBack, onNext }) => {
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
          Next Chamber: 03 · Northgate AI Quant Terminal
        </button>
      </motion.div>

      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-purple-300"
        >
          <Activity className="w-3.5 h-3.5 text-purple-400" />
          <span>02 · MEETMUX · ADAPTIVE ML &amp; PSYCHOMETRICS</span>
        </motion.div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          <MaskedReveal immediate>Adaptive Exam Engine — Meetmux</MaskedReveal>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono"
        >
          <span className="text-zinc-100 font-semibold">Meetmux</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
            Remote Microservices
          </span>
          <span>·</span>
          <span className="text-orange-300 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Jun 2025 – Sep 2025
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      >
        <PsychometricCryptVisual />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          <CardTilt className="glass-panel-dark p-6 rounded-2xl space-y-3 h-full">
            <div className="flex items-center gap-2.5">
              <Activity className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-semibold text-white">Thompson Sampling &amp; 2PL IRT</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Formulated dynamic difficulty adaptation through Contextual Thompson Sampling Bandits and 2PL Item Response Theory rather than relying on naive heuristics or raw LLM prompting. Benchmarked student estimators across XGBoost, LightGBM, and CatBoost to maximize question discrimination.
            </p>
          </CardTilt>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
        >
          <CardTilt className="glass-panel-dark p-6 rounded-2xl space-y-3 h-full">
            <div className="flex items-center gap-2.5">
              <Database className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-semibold text-white">FastAPI &amp; PostgreSQL (Neon)</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Engineered asynchronous FastAPI microservices backed by Neon PostgreSQL with Alembic schema migrations. Designed idempotent attempt persistence and replay-protected proctoring verification to ensure student test states withstand sudden connection drops.
            </p>
          </CardTilt>
        </motion.div>
      </div>

      {/* Visiting Info Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="glass-panel-dark p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
      >
        <div className="space-y-1 text-xs font-mono text-zinc-300">
          <div className="text-white font-semibold">Visiting Info · Live Portal &amp; GitHub Repository</div>
          <div className="text-zinc-400 break-all">
            URL: <span className="text-zinc-200">https://student-exam-portal-seven.vercel.app/</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
          <a
            href="https://student-exam-portal-seven.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="touch-target px-4 py-2 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors flex-1 sm:flex-initial whitespace-nowrap"
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span>Visit Portal</span>
          </a>

          <a
            href="https://github.com/Sahil2518/StudentExamPortal"
            target="_blank"
            rel="noopener noreferrer"
            className="touch-target px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-100 border border-white/15 font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors flex-1 sm:flex-initial whitespace-nowrap"
          >
            <GithubIcon className="w-4 h-4 shrink-0" />
            <span>GitHub Repo</span>
          </a>
        </div>
      </motion.div>
    </div>
  )
}
