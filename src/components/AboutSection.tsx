import React from 'react'
import { motion } from 'framer-motion'
import { PERSONAL_INFO } from '../data/portfolioData'

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="space-y-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 font-semibold">
            Background &amp; Focus
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          About
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="text-xs sm:text-sm text-zinc-300 leading-relaxed space-y-3.5"
      >
        <p>
          I am a <strong className="text-white font-semibold">final-year Computer Science undergrad</strong> at Vellore Institute of Technology (VIT-AP, graduating 2027) specializing in Artificial Intelligence and Machine Learning.
        </p>
        <p>
          Most of my recent engineering focuses on making machine learning systems perform reliably under real-world hardware and latency constraints—fine-tuning and quantizing computer vision models to INT8 ONNX Runtime and TFLite for low-power edge surveillance in poultry sheds, engineering dynamic psychometric evaluation engines with 2PL Item Response Theory and Contextual Thompson Sampling Bandits, and architecting asynchronous quantitative forecast backends in FastAPI with sub-45ms response budgets.
        </p>
        <p>
          I prioritize resilient data preprocessing pipelines, deterministic statistical bounds over blind prompt wrappers, and shipping typed, transactional code that is maintainable and auditable in production.
        </p>
      </motion.div>
    </section>
  )
}
