import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Sparkles, Flame } from 'lucide-react'

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="space-y-6 overflow-hidden">
      {/* Header — Glides in from Left */}
      <motion.div
        initial={{ opacity: 0, x: -70, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] text-orange-400 font-bold bg-orange-950/40 border border-orange-500/40 px-2.5 py-0.5 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.25)]">
            <Brain className="w-3 h-3 text-orange-400" />
            01 // Engineering DNA &amp; Core Focus
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <span>About Sahil</span>
        </h2>
      </motion.div>

      {/* Main Content Box — Sweeps in from the Left with Neon Ember Border */}
      <motion.div
        initial={{ opacity: 0, x: -90, filter: 'blur(12px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel-dark p-6 sm:p-8 rounded-2xl relative overflow-hidden border border-orange-500/30 border-l-4 border-l-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.12)]"
      >
        <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed space-y-4 font-normal">
          <p>
            I am a <strong className="text-white font-bold bg-orange-950/40 px-2 py-0.5 rounded border border-orange-500/30 text-orange-200">final-year Computer Science undergrad</strong> at Vellore Institute of Technology (VIT-AP, graduating 2027) specializing in Artificial Intelligence and Machine Learning, based in Kolkata.
          </p>
          <p>
            Most of my recent engineering focuses on making machine learning systems perform reliably under uncooperative hardware and latency constraints—fine-tuning and quantizing computer vision models to INT8 ONNX Runtime and TFLite for low-power edge surveillance in poultry sheds, engineering dynamic psychometric evaluation engines with 2PL Item Response Theory and Contextual Thompson Sampling Bandits, and architecting asynchronous quantitative forecast backends in FastAPI with sub-45ms response budgets.
          </p>
          <p>
            I prioritize resilient data preprocessing pipelines, deterministic statistical bounds over blind prompt wrappers, and shipping typed, transactional code that is maintainable and auditable in production.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
