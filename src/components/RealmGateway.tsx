import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Sparkles, Skull, Eye, Compass, ArrowRight, ShieldCheck, Zap } from 'lucide-react'
import graveyardImg from '../assets/backgrounds/night_graveyard.jpg'

interface RealmGatewayProps {
  onEnter: () => void
}

export const RealmGateway: React.FC<RealmGatewayProps> = ({ onEnter }) => {
  const handleEnter = () => {
    onEnter()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white overflow-hidden p-6 select-none"
    >
      {/* Real High-Resolution Photographic Night Graveyard Background */}
      <img
        src={graveyardImg}
        alt="Night Graveyard"
        className="absolute inset-0 w-full h-full object-cover object-center filter brightness-95 contrast-105 pointer-events-none scale-105"
      />

      {/* Atmospheric Dark Tint for Text Legibility while keeping background completely visible */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(6,3,9,0.7)_95%)] pointer-events-none" />

      {/* Background Ambient Jack-o-Lantern & Spectral Fog Glows */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-orange-600/20 blur-[140px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-purple-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-600/15 blur-[160px] rounded-full pointer-events-none" />

      {/* Rolling Ground Fog */}
      <motion.div
        animate={{ x: [-80, 80, -80] }}
        transition={{ repeat: Infinity, duration: 16, ease: 'easeInOut' }}
        className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-black/80 via-purple-950/20 to-transparent blur-3xl pointer-events-none z-6"
      />

      {/* Atmospheric Foreground Mist Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#050208_95%)] pointer-events-none" />

      <div className="relative z-10 max-w-2xl w-full text-center space-y-8">
        {/* Mysterious Emblem / Rune */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotate: -15 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-500/20 via-purple-500/20 to-emerald-500/20 border-2 border-orange-500/50 flex items-center justify-center shadow-[0_0_50px_rgba(249,115,22,0.4)] backdrop-blur-xl"
        >
          <Skull className="w-10 h-10 text-orange-400 animate-pulse" />
        </motion.div>

        {/* Cinematic Welcome Headline */}
        <div className="space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-950/60 border border-orange-500/40 text-[11px] font-mono tracking-widest uppercase text-orange-300 shadow-[0_0_20px_rgba(249,115,22,0.3)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>Interactive Engineering Realm</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight"
          >
            <span>Enter the World of </span>
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(249,115,22,0.5)]">
              Sahil Agarwal
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-xs sm:text-sm text-zinc-400 max-w-lg mx-auto leading-relaxed font-light"
          >
            A themed interactive expedition through abandoned edge vision watchtowers, psychometric bandit crypts, and low-latency quantitative sanctums.
          </motion.p>
        </div>

        {/* Realm Map Zone Preview Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-lg mx-auto text-left"
        >
          {[
            { zone: 'Zone I', title: 'Abandoned Shed', detail: 'Edge CV (96.20% F1)', color: 'border-orange-500/40 text-orange-400' },
            { zone: 'Zone II', title: 'Psychometric Crypt', detail: 'Adaptive Testing ML', color: 'border-purple-500/40 text-purple-400' },
            { zone: 'Zone III', title: 'Quant Terminal', detail: 'Markowitz MPT (<45ms)', color: 'border-emerald-500/40 text-emerald-400' },
            { zone: 'Zone IV', title: 'Cursed Archives', detail: 'ESCO Skill Taxonomy', color: 'border-cyan-500/40 text-cyan-400' },
            { zone: 'Zone V', title: 'Skill Grimoire', detail: 'PyTorch & Runtime Matrix', color: 'border-amber-500/40 text-amber-400' },
            { zone: 'Zone VI', title: 'The Citadel', detail: 'VIT-AP & Oracle OCI', color: 'border-rose-500/40 text-rose-400' },
          ].map((z) => (
            <div
              key={z.zone}
              className={`p-2.5 rounded-xl bg-black/60 border ${z.color} backdrop-blur-md space-y-0.5`}
            >
              <div className="text-[9px] font-mono uppercase tracking-wider text-zinc-500">{z.zone}</div>
              <div className="text-xs font-bold text-white">{z.title}</div>
              <div className="text-[10px] text-zinc-400 font-mono truncate">{z.detail}</div>
            </div>
          ))}
        </motion.div>

        {/* Enter The Realm Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="pt-2"
        >
          <button
            onClick={handleEnter}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-zinc-950 font-extrabold text-sm tracking-wider uppercase transition-all shadow-[0_0_50px_rgba(249,115,22,0.6)] active:scale-95 cursor-pointer"
          >
            <Flame className="w-5 h-5 text-zinc-950 animate-bounce" />
            <span>Enter The Realm</span>
            <ArrowRight className="w-5 h-5 text-zinc-950 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}
