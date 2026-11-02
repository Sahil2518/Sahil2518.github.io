import React from 'react'
import { motion } from 'framer-motion'

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="space-y-5 overflow-hidden">
      {/* Header — Glides in from Left */}
      <motion.div
        initial={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
            01 // Background &amp; Focus
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          About Sahil
        </h2>
      </motion.div>

      {/* Main Content Box — Sweeps in from the Left with Glassmorphic Depth */}
      <motion.div
        initial={{ opacity: 0, x: -90, filter: 'blur(12px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden border-l-2 border-l-zinc-300"
      >
        <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed space-y-4">
          <p>
            I am a <strong className="text-white font-semibold">final-year Computer Science undergrad</strong> at Vellore Institute of Technology (VIT-AP, graduating 2027) specializing in Artificial Intelligence and Machine Learning, based in Kolkata.
          </p>
          <p>
            Most of my recent engineering focuses on making machine learning systems perform reliably under real-world hardware and latency constraints—fine-tuning and quantizing computer vision models to INT8 ONNX Runtime and TFLite for low-power edge surveillance in poultry sheds, engineering dynamic psychometric evaluation engines with 2PL Item Response Theory and Contextual Thompson Sampling Bandits, and architecting asynchronous quantitative forecast backends in FastAPI with sub-45ms response budgets.
          </p>
          <p>
            I prioritize resilient data preprocessing pipelines, deterministic statistical bounds over blind prompt wrappers, and shipping typed, transactional code that is maintainable and auditable in production.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
