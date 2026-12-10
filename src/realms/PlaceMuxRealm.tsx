import React from 'react'
import { motion } from 'framer-motion'
import { Bot, Layers, Network, CheckCircle2, Calendar } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'
import { CursedArchivesVisual } from '../components/ThemedVisualDioramas'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import { CardTilt } from '../components/CardTilt'

interface PlaceMuxRealmProps {
  onBack: () => void
  onNext: () => void
}

export const PlaceMuxRealm: React.FC<PlaceMuxRealmProps> = ({ onBack, onNext }) => {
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
          Next Chamber: 05 · Crochet Stories Store
        </button>
      </motion.div>

      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-cyan-300"
        >
          <Bot className="w-3.5 h-3.5 text-cyan-400" />
          <span>04 · SEMANTIC ONTOLOGY &amp; KNOWLEDGE GRAPHS</span>
        </motion.div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          <MaskedReveal immediate>PlaceMux 7-Layer Candidate Matcher</MaskedReveal>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono"
        >
          <span className="text-zinc-100 font-semibold">PlaceMux 7-Layer Matching Engine</span>
          <span>·</span>
          <span className="text-cyan-300 font-medium">ESCO Skill Taxonomy</span>
          <span>·</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Zero Regex Rejections
          </span>
          <span>·</span>
          <span className="text-orange-300 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            2026 Core Release
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      >
        <CursedArchivesVisual />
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
              <Network className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-semibold text-white">ESCO Taxonomy Normalization</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Eliminated fragile regex keyword filters that reject qualified candidates simply due to varying job nomenclature. By anchoring skills to the European Standard Classification of Occupations (ESCO) multilingual taxonomy graph, terms like "CV Engineer" and "Vision Model Developer" align to the identical ontological node.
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
              <Layers className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-semibold text-white">7-Layer Multimodal Alignment</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Architected a 7-layer scoring pipeline evaluating hard technical proficiencies, project evidence, tenure trajectory, and vector cosine similarities. Integrated Gemini API for structured entity extraction with automated semantic fallback to scikit-learn embeddings.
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
          Explore the ResumeMatcher engine and taxonomy graph code on GitHub.
        </div>
        <a
          href="https://github.com/Sahil2518/ResumeMatcher_FULL_TRANSFER"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors shrink-0"
        >
          <GithubIcon className="w-4 h-4" />
          <span>View Source Code</span>
        </a>
      </motion.div>
    </div>
  )
}
