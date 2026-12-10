import React from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Compass } from 'lucide-react'
import graveyardImg from '../assets/backgrounds/night_graveyard.jpg'
import { MagneticWrapper, MaskedReveal, EDITORIAL_EASE } from './EffectsPrimitives'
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
}[] = [
  { id: 'trebirth', zone: '01 · Trebirth', title: 'DeadChickDetector', detail: 'Edge CV · 96.20% F1' },
  { id: 'meetmux', zone: '02 · Meetmux', title: 'Adaptive Exam ML', detail: 'Bandits · 2PL IRT' },
  { id: 'northgate', zone: '03 · Quant', title: 'Northgate AI Terminal', detail: 'Markowitz · <45ms' },
  { id: 'placemux', zone: '04 · NLP', title: 'PlaceMux Matcher', detail: 'ESCO Skill Ontology' },
  { id: 'skills', zone: '05 · Stack', title: 'Technical Skills', detail: 'PyTorch · ONNX · FastAPI' },
  { id: 'citadel', zone: '06 · Honors', title: 'Education & LOR', detail: "VIT-AP '27 · OCI GenAI" },
]

export const RealmGateway: React.FC<RealmGatewayProps> = ({ onEnter }) => {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const bgX = useSpring(rawX, { stiffness: 35, damping: 24 })
  const bgY = useSpring(rawY, { stiffness: 35, damping: 24 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    rawX.set((e.clientX / window.innerWidth - 0.5) * -20)
    rawY.set((e.clientY / window.innerHeight - 0.5) * -14)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        clipPath: 'inset(0% 0% 100% 0%)',
      }}
      transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060409] text-white overflow-y-auto overflow-x-hidden px-4 py-4 sm:p-6 select-none"
    >
      {/* Real High-Resolution Photographic Night Graveyard Background with Mouse Parallax */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="fixed -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] pointer-events-none"
      >
        <motion.img
          src={graveyardImg}
          alt="Night Graveyard"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.03 }}
          transition={{ duration: 2.0, ease: EDITORIAL_EASE }}
          className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.06]"
        />
      </motion.div>

      {/* Balanced Cinematic Wash with Soft Center Readability Scrim */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#060409]/70 via-[#060409]/45 to-[#060409]/85 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,4,9,0.52)_0%,rgba(6,4,9,0.82)_96%)] pointer-events-none" />
      <div className="fixed inset-0 film-grain opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-2xl w-full text-center space-y-4 sm:space-y-6 my-auto py-3 sm:py-5">
        {/* Compact Non-Breaking Monogram Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-[10px] sm:text-[11px] font-mono tracking-[0.12em] sm:tracking-[0.2em] uppercase text-zinc-200 whitespace-nowrap"
        >
          <Compass className="w-3.5 h-3.5 text-orange-400 shrink-0" />
          <span>AI &amp; ML Systems Engineer · VIT-AP '27</span>
        </motion.div>

        {/* Editorial Display Typography — Guaranteed Immediate Reveal */}
        <div className="space-y-2.5 sm:space-y-3.5">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            <MaskedReveal delay={0.12} immediate>
              <span className="block text-zinc-100">Enter the World of</span>
            </MaskedReveal>
            <MaskedReveal delay={0.22} immediate>
              <span className="font-serif-editorial italic font-normal text-4xl sm:text-6xl md:text-7xl bg-gradient-to-r from-orange-300 via-amber-200 to-orange-400 bg-clip-text text-transparent text-shimmer inline-block pr-2 pb-1">
                Sahil Agarwal
              </span>
            </MaskedReveal>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
            className="text-xs sm:text-sm text-zinc-200 max-w-lg mx-auto leading-relaxed font-normal drop-shadow-[0_1px_12px_rgba(0,0,0,0.9)]"
          >
            An interactive engineering expedition spanning edge computer vision watchtowers, adaptive psychometric crypts, and sub-45ms quantitative terminals.
          </motion.p>
        </div>

        {/* Obsidian Quick-Jump Zone Grid */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: EDITORIAL_EASE }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 max-w-xl mx-auto text-left"
        >
          {PREVIEW_ZONES.map((z) => (
            <CardTilt
              key={z.zone}
              onClick={() => onEnter(z.id)}
              maxTilt={3}
              glareColor="rgba(255, 255, 255, 0.06)"
              borderGlowColor="rgba(251, 146, 60, 0.45)"
              className="p-2.5 sm:p-3.5 rounded-xl bg-[#09070d]/78 border border-white/12 backdrop-blur-md cursor-pointer group hover:bg-[#0e0b14]/90 transition-colors"
            >
              <div className="space-y-0.5 sm:space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span>{z.zone}</span>
                  <ArrowRight className="w-3 h-3 text-zinc-400 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all" />
                </div>
                <div className="text-xs font-semibold text-zinc-100 group-hover:text-white transition-colors truncate">
                  {z.title}
                </div>
                <div className="text-[10px] text-zinc-400 font-mono truncate">{z.detail}</div>
              </div>
            </CardTilt>
          ))}
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.54, ease: EDITORIAL_EASE }}
          className="pt-1"
        >
          <MagneticWrapper strength={0.2}>
            <button
              onClick={() => onEnter('hub')}
              className="group inline-flex items-center gap-3 px-7 sm:px-8 py-3 sm:py-3.5 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-semibold text-xs font-mono tracking-[0.16em] uppercase transition-colors shadow-[0_12px_40px_rgba(0,0,0,0.65)] active:scale-[0.98] cursor-pointer"
            >
              <span>Enter The Realm</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </MagneticWrapper>
        </motion.div>
      </div>
    </motion.div>
  )
}
