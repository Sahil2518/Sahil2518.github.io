import React from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Flame, Sparkles, Skull, ArrowRight } from 'lucide-react'
import graveyardImg from '../assets/backgrounds/night_graveyard.jpg'
import { MagneticWrapper, ScrambleText } from './EffectsPrimitives'
import { CardTilt } from './CardTilt'
import type { RealmId } from '../realms/RealmHubView'

interface RealmGatewayProps {
  onEnter: (initialRealm?: RealmId) => void
}

const PREVIEW_ZONES: {
  id: RealmId
  zone: string
  title: string
  detail: string
  color: string
  glare: string
}[] = [
  { id: 'trebirth', zone: 'Zone I', title: 'Abandoned Shed', detail: 'Edge CV (96.20% F1)', color: 'border-emerald-500/40 text-emerald-400', glare: 'rgba(16, 185, 129, 0.2)' },
  { id: 'meetmux', zone: 'Zone II', title: 'Psychometric Crypt', detail: 'Adaptive Testing ML', color: 'border-purple-500/40 text-purple-400', glare: 'rgba(168, 85, 247, 0.2)' },
  { id: 'northgate', zone: 'Zone III', title: 'Quant Terminal', detail: 'Markowitz MPT (<45ms)', color: 'border-orange-500/40 text-orange-400', glare: 'rgba(249, 115, 22, 0.2)' },
  { id: 'placemux', zone: 'Zone IV', title: 'Cursed Archives', detail: 'ESCO Skill Taxonomy', color: 'border-cyan-500/40 text-cyan-400', glare: 'rgba(6, 182, 212, 0.2)' },
  { id: 'skills', zone: 'Zone V', title: 'Skill Grimoire', detail: 'PyTorch & Runtime Matrix', color: 'border-amber-500/40 text-amber-400', glare: 'rgba(245, 158, 11, 0.2)' },
  { id: 'citadel', zone: 'Zone VI', title: 'The Citadel', detail: 'VIT-AP & Oracle OCI', color: 'border-rose-500/40 text-rose-400', glare: 'rgba(244, 63, 94, 0.2)' },
]

export const RealmGateway: React.FC<RealmGatewayProps> = ({ onEnter }) => {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const bgX = useSpring(rawX, { stiffness: 45, damping: 20 })
  const bgY = useSpring(rawY, { stiffness: 45, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    rawX.set((e.clientX / window.innerWidth - 0.5) * -26)
    rawY.set((e.clientY / window.innerHeight - 0.5) * -18)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(12px)' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white overflow-y-auto overflow-x-hidden p-6 select-none"
    >
      {/* Real High-Resolution Photographic Night Graveyard Background with Mouse Parallax */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="fixed -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] pointer-events-none"
      >
        <img
          src={graveyardImg}
          alt="Night Graveyard"
          className="w-full h-full object-cover object-center filter brightness-95 contrast-105 scale-105"
        />
      </motion.div>

      {/* Atmospheric Dark Tint for Text Legibility while keeping background completely visible */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/65 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(6,3,9,0.78)_95%)] pointer-events-none" />

      {/* Background Ambient Jack-o-Lantern & Spectral Fog Glows */}
      <div className="fixed -top-40 -left-40 w-[600px] h-[600px] bg-orange-600/20 blur-[140px] rounded-full pointer-events-none animate-pulse" />
      <div className="fixed -bottom-40 -right-40 w-[600px] h-[600px] bg-purple-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-600/15 blur-[160px] rounded-full pointer-events-none" />

      {/* Rolling Ground Fog */}
      <motion.div
        animate={{ x: [-80, 80, -80] }}
        transition={{ repeat: Infinity, duration: 16, ease: 'easeInOut' }}
        className="fixed bottom-0 inset-x-0 h-48 bg-gradient-to-t from-black/80 via-purple-950/20 to-transparent blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-2xl w-full text-center space-y-7 my-auto">
        {/* Mysterious Emblem / Rune with Orbiting Rings */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotate: -15 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-24 h-24 flex items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full border border-dashed border-orange-500/45 animate-spin-slow" />
          <div className="absolute inset-1.5 rounded-full border border-dotted border-purple-400/45 animate-spin-reverse-slow" />
          <div className="w-18 h-18 rounded-2xl bg-gradient-to-br from-orange-500/25 via-purple-500/20 to-emerald-500/20 border-2 border-orange-500/60 flex items-center justify-center shadow-[0_0_50px_rgba(249,115,22,0.45)] backdrop-blur-xl">
            <Skull className="w-9 h-9 text-orange-400 animate-pulse" />
          </div>
        </motion.div>

        {/* Cinematic Welcome Headline */}
        <div className="space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-950/70 border border-orange-500/40 text-[11px] font-mono tracking-widest uppercase text-orange-300 shadow-[0_0_20px_rgba(249,115,22,0.3)] backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <ScrambleText text="Interactive Engineering Realm" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight"
          >
            <span>Enter the World of </span>
            <span className="bg-gradient-to-r from-orange-400 via-amber-200 to-purple-400 bg-clip-text text-transparent text-shimmer drop-shadow-[0_0_35px_rgba(249,115,22,0.55)] glitch-hover inline-block">
              <ScrambleText text="Sahil Agarwal" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="text-xs sm:text-sm text-zinc-300 max-w-lg mx-auto leading-relaxed font-light"
          >
            A themed interactive expedition through abandoned edge vision watchtowers, psychometric bandit crypts, and low-latency quantitative sanctums.
          </motion.p>
        </div>

        {/* Clickable 3D-Tilt Realm Map Zone Preview Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-xl mx-auto text-left"
        >
          {PREVIEW_ZONES.map((z) => (
            <CardTilt
              key={z.zone}
              onClick={() => onEnter(z.id)}
              glareColor={z.glare}
              maxTilt={10}
              data-cursor-text="JUMP"
              className={`p-3 rounded-xl bg-black/65 border ${z.color} backdrop-blur-md cursor-pointer group hover:bg-black/80`}
            >
              <div className="space-y-0.5">
                <div className="text-[9px] font-mono uppercase tracking-wider text-zinc-400 group-hover:text-zinc-300">{z.zone}</div>
                <div className="text-xs font-bold text-white group-hover:text-orange-300 transition-colors">{z.title}</div>
                <div className="text-[10px] text-zinc-400 font-mono truncate">{z.detail}</div>
              </div>
            </CardTilt>
          ))}
        </motion.div>

        {/* Magnetic Enter The Realm Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="pt-2"
        >
          <MagneticWrapper strength={0.32}>
            <button
              onClick={() => onEnter('hub')}
              data-cursor-text="ENTER"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 text-shimmer hover:brightness-110 text-zinc-950 font-extrabold text-sm tracking-wider uppercase transition-all shadow-[0_0_50px_rgba(249,115,22,0.65)] active:scale-95 cursor-pointer"
            >
              <Flame className="w-5 h-5 text-zinc-950 animate-bounce" />
              <span>Enter The Realm</span>
              <ArrowRight className="w-5 h-5 text-zinc-950 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </MagneticWrapper>
        </motion.div>
      </div>
    </motion.div>
  )
}
