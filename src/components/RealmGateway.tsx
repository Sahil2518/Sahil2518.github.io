import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Sparkles, Skull, Eye, Compass, ArrowRight, ShieldCheck, Zap } from 'lucide-react'
import { sound } from '../utils/audio'

interface RealmGatewayProps {
  onEnter: () => void
}

export const RealmGateway: React.FC<RealmGatewayProps> = ({ onEnter }) => {
  const handleEnter = () => {
    sound.playPortalEnter()
    onEnter()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050208] text-white overflow-hidden p-6 select-none"
    >
      {/* Background Ambient Jack-o-Lantern & Spectral Fog Glows */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-orange-600/15 blur-[140px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-purple-600/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-600/10 blur-[160px] rounded-full pointer-events-none" />

      {/* Realistic Full Moon with Craters & Eerie Glow */}
      <div className="absolute top-10 right-10 sm:right-24 w-36 h-36 sm:w-52 sm:h-52 rounded-full bg-gradient-to-br from-[#ffe7ba] via-[#f97316] to-[#7c2d12] shadow-[0_0_80px_rgba(249,115,22,0.45)] pointer-events-none overflow-hidden">
        <div className="absolute top-6 left-8 w-8 h-8 rounded-full bg-[#7c2d12]/30 blur-[2px]" />
        <div className="absolute bottom-8 right-10 w-10 h-10 rounded-full bg-[#7c2d12]/30 blur-[2px]" />
      </div>

      {/* Flying Bats Silhouette */}
      <motion.div
        animate={{ x: ['-20vw', '120vw'], y: ['40vh', '15vh'] }}
        transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
        className="absolute z-5 pointer-events-none"
      >
        <svg viewBox="0 0 100 50" className="w-14 h-7 fill-black opacity-80">
          <path d="M50,25 Q35,5 20,20 Q10,15 0,25 Q15,40 30,30 Q45,45 50,25 Q55,45 70,30 Q85,40 100,25 Q90,15 80,20 Q65,5 50,25 Z" />
        </svg>
      </motion.div>

      {/* Horrific Forest & Graveyard Silhouette on Bottom */}
      <div className="absolute bottom-0 inset-x-0 h-64 z-5 pointer-events-none opacity-60">
        <svg viewBox="0 0 1600 300" preserveAspectRatio="none" className="w-full h-full fill-black">
          <path d="M0,300 L0,240 Q300,200 650,250 T1300,230 T1600,220 L1600,300 Z" />
          {/* Twisted dead trees */}
          <path d="M120,260 Q130,160 160,110 Q130,70 100,40 M160,110 Q190,60 230,20 M160,150 Q200,130 240,110" stroke="black" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M1480,260 Q1460,170 1430,120 Q1470,70 1510,30 M1430,120 Q1390,70 1350,40" stroke="black" strokeWidth="16" strokeLinecap="round" fill="none" />
          {/* Gravestones */}
          <path d="M320,250 L320,195 Q335,180 350,195 L350,250 Z" />
          <path d="M920,255 L920,190 L905,190 L905,180 L920,180 L920,160 L930,160 L930,180 L945,180 L945,190 L930,190 L930,255 Z" />
          <path d="M1220,250 L1215,200 Q1230,185 1245,198 L1250,250 Z" />
        </svg>
      </div>

      {/* Rolling Ground Fog */}
      <motion.div
        animate={{ x: [-80, 80, -80] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
        className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-orange-950/40 via-purple-950/20 to-transparent blur-3xl pointer-events-none z-6"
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
