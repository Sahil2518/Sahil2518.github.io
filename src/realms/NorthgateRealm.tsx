import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Zap, TrendingUp, Activity, ShieldCheck, Database, Calendar } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'
import { QuantSanctumVisual } from '../components/ThemedVisualDioramas'
import { sound } from '../utils/audio'

interface NorthgateRealmProps {
  onBack: () => void
  onNext: () => void
}

export const NorthgateRealm: React.FC<NorthgateRealmProps> = ({ onBack, onNext }) => {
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
          className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
        >
          <span>Next: Zone IV (The Cursed Archives)</span>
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-950/60 border border-orange-500/40 text-[11px] font-mono text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.25)]">
          <Zap className="w-3.5 h-3.5 text-orange-400" />
          <span>ZONE III • HIGH-FREQUENCY QUANTITATIVE SYSTEMS</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          The Quantitative Sanctum
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono">
          <span className="text-white font-semibold">Northgate AI Quant Terminal</span>
          <span>•</span>
          <span className="text-emerald-400 font-bold">&lt;45ms P95 Latency</span>
          <span>•</span>
          <span className="text-orange-400 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            2026 Production Build
          </span>
        </div>
      </motion.div>

      {/* Quantitative Sanctum Diorama */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <QuantSanctumVisual />
      </motion.div>

      {/* Core Architectural Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-dark p-6 rounded-2xl border border-orange-500/30 space-y-3"
        >
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-orange-400" />
            <h3 className="text-base font-bold text-white">8-Model Time-Series Benchmark</h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Engineered an 8-model competitive benchmarking suite comparing PyTorch sequential architectures (LSTM, GRU) against gradient-boosted decision trees (XGBoost) and moving averages to forecast asset price action and volatility bands.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-dark p-6 rounded-2xl border border-purple-500/30 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">Markowitz MPT &amp; FinBERT Ablation</h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Formulated Markowitz Modern Portfolio Theory (MPT) optimization for Sharpe ratio maximization. Integrated FinBERT sentiment ablation over streaming financial news to dynamically balance portfolio variance against macroeconomic headline shifts.
          </p>
        </motion.div>
      </div>

      {/* Repository Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="glass-panel-dark p-5 rounded-xl border border-orange-500/30 flex items-center justify-between"
      >
        <div className="text-xs font-mono text-zinc-300">
          Source code available on GitHub with automated tests and FastAPI microservices.
        </div>
        <a
          href="https://github.com/Sahil2518/Northgate-AI-Stock-Predictor"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(249,115,22,0.4)] cursor-pointer"
        >
          <GithubIcon className="w-4 h-4 text-zinc-950" />
          <span>Inspect Repository</span>
        </a>
      </motion.div>
    </div>
  )
}
