import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Bot, Sparkles, Layers, Network, CheckCircle2, Calendar } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'
import { CursedArchivesVisual } from '../components/ThemedVisualDioramas'
import { sound } from '../utils/audio'

interface PlaceMuxRealmProps {
  onBack: () => void
  onNext: () => void
}

export const PlaceMuxRealm: React.FC<PlaceMuxRealmProps> = ({ onBack, onNext }) => {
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
          className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
        >
          <span>Next: Zone V (The Alchemist's Grimoire)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>

      {/* Header — Bidirectional Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-[11px] font-mono text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.25)]">
          <Bot className="w-3.5 h-3.5 text-cyan-400" />
          <span>ZONE IV • SEMANTIC ONTOLOGY &amp; KNOWLEDGE GRAPHS</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          The Cursed Archives
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono">
          <span className="text-white font-semibold">PlaceMux 7-Layer Matching Engine</span>
          <span>•</span>
          <span className="text-cyan-400 font-bold">ESCO Skill Taxonomy</span>
          <span>•</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Zero Regex Rejections
          </span>
          <span>•</span>
          <span className="text-orange-400 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            2026 Core Release
          </span>
        </div>
      </motion.div>

      {/* Interactive Diorama */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <CursedArchivesVisual />
      </motion.div>

      {/* Architectural Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-dark p-6 rounded-2xl border border-cyan-500/30 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white">ESCO Taxonomy Normalization</h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Eliminated fragile regex keyword filters that reject qualified candidates simply due to varying job nomenclature. By anchoring skills to the European Standard Classification of Occupations (ESCO) multilingual taxonomy graph, terms like "CV Engineer" and "Vision Model Developer" align to the identical ontological node.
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
            <Layers className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">7-Layer Multimodal Alignment</h3>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Architected a 7-layer scoring pipeline evaluating hard technical proficiencies, project evidence, tenure trajectory, and vector cosine similarities. Integrated Gemini API for structured entity extraction with automated semantic fallback to scikit-learn embeddings.
          </p>
        </motion.div>
      </div>

      {/* Repository Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="glass-panel-dark p-5 rounded-xl border border-cyan-500/30 flex items-center justify-between"
      >
        <div className="text-xs font-mono text-zinc-300">
          Explore the ResumeMatcher engine and taxonomy graph code on GitHub.
        </div>
        <a
          href="https://github.com/Sahil2518/ResumeMatcher_FULL_TRANSFER"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer"
        >
          <GithubIcon className="w-4 h-4 text-zinc-950" />
          <span>View Source Code</span>
        </a>
      </motion.div>
    </div>
  )
}
