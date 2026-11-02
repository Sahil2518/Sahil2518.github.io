import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Activity, Database, Workflow, Bot, Calendar, MapPin, Zap } from 'lucide-react'
import { PsychometricCryptVisual } from '../components/ThemedVisualDioramas'
import { sound } from '../utils/audio'

interface MeetmuxRealmProps {
  onBack: () => void
  onNext: () => void
}

export const MeetmuxRealm: React.FC<MeetmuxRealmProps> = ({ onBack, onNext }) => {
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
          <span>Next: Zone III (The Quantitative Sanctum)</span>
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/40 text-[11px] font-mono text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.25)]">
          <Activity className="w-3.5 h-3.5 text-purple-400" />
          <span>ZONE II • ADAPTIVE ML ENGINES &amp; PSYCHOMETRICS</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          The Psychometric Crypt
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono">
          <span className="text-white font-semibold">Meetmux</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
            Remote Microservices
          </span>
          <span>•</span>
          <span className="text-purple-400 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Jun 2025 – Sep 2025
          </span>
        </div>
      </motion.div>

      {/* Interactive Probability Chamber Visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <PsychometricCryptVisual />
      </motion.div>

      {/* Technical Breakdown Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-dark p-6 rounded-2xl border border-purple-500/30 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">Thompson Sampling &amp; 2PL IRT</h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Formulated dynamic difficulty adaptation through Contextual Thompson Sampling Bandits and 2PL Item Response Theory rather than relying on naive heuristics or raw LLM prompting. Benchmarked student estimators across XGBoost, LightGBM, and CatBoost to maximize question discrimination.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-dark p-6 rounded-2xl border border-cyan-500/30 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white">FastAPI &amp; PostgreSQL (Neon)</h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Engineered asynchronous FastAPI microservices backed by Neon PostgreSQL with Alembic schema migrations. Designed idempotent attempt persistence and replay-protected proctoring verification to ensure student test states withstand sudden connection drops.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
