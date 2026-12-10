import React from 'react'
import { motion } from 'framer-motion'
import { Zap, TrendingUp, Activity, Calendar } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'
import { QuantSanctumVisual } from '../components/ThemedVisualDioramas'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import { CardTilt } from '../components/CardTilt'

interface NorthgateRealmProps {
  onBack: () => void
  onNext: () => void
}

export const NorthgateRealm: React.FC<NorthgateRealmProps> = ({ onBack, onNext }) => {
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
          Next Chamber: 04 · PlaceMux Candidate Matcher
        </button>
      </motion.div>

      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-orange-300"
        >
          <Zap className="w-3.5 h-3.5 text-orange-400" />
          <span>03 · QUANTITATIVE FINANCE &amp; PORTFOLIO SYSTEMS</span>
        </motion.div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          <MaskedReveal immediate>Northgate AI Quant Terminal</MaskedReveal>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono"
        >
          <span className="text-zinc-100 font-semibold">Northgate AI Quant Terminal</span>
          <span>·</span>
          <span className="text-emerald-400 font-medium">&lt;45ms P95 Latency</span>
          <span>·</span>
          <span className="text-orange-300 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            2026 Production Build
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      >
        <QuantSanctumVisual />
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
              <TrendingUp className="w-5 h-5 text-orange-400" />
              <h3 className="text-base font-semibold text-white">8-Model Time-Series Benchmark</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Engineered an 8-model competitive benchmarking suite comparing PyTorch sequential architectures (LSTM, GRU) against gradient-boosted decision trees (XGBoost) and moving averages to forecast asset price action and volatility bands.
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
              <Activity className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-semibold text-white">Markowitz MPT &amp; FinBERT Ablation</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Formulated Markowitz Modern Portfolio Theory (MPT) optimization for Sharpe ratio maximization. Integrated FinBERT sentiment ablation over streaming financial news to dynamically balance portfolio variance against macroeconomic headline shifts.
            </p>
          </CardTilt>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="glass-panel-dark p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="text-xs font-mono text-zinc-300">
          Source code available on GitHub with automated tests and FastAPI microservices.
        </div>
        <a
          href="https://github.com/Sahil2518/Northgate-AI-Stock-Predictor"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors shrink-0"
        >
          <GithubIcon className="w-4 h-4" />
          <span>Inspect Repository</span>
        </a>
      </motion.div>
    </div>
  )
}
