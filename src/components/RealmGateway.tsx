import React from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import graveyardImg from '../assets/backgrounds/night_graveyard.jpg'
import { MaskedReveal, EDITORIAL_EASE } from './EffectsPrimitives'

interface RealmGatewayProps {
  onEnter: () => void
}

export const RealmGateway: React.FC<RealmGatewayProps> = ({ onEnter }) => {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const bgX = useSpring(rawX, { stiffness: 32, damping: 24 })
  const bgY = useSpring(rawY, { stiffness: 32, damping: 24 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    rawX.set((e.clientX / window.innerWidth - 0.5) * -18)
    rawY.set((e.clientY / window.innerHeight - 0.5) * -12)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.18,
      }}
      transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 h-[100dvh] z-50 flex items-center justify-center bg-[#060409] text-white overflow-y-auto overflow-x-hidden px-4 sm:px-6 py-6 select-none"
    >
      {/* Night Estate Portal Background */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="fixed -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] pointer-events-none"
      >
        <motion.img
          src={graveyardImg}
          alt="Portal Threshold"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 2.2, ease: EDITORIAL_EASE }}
          className="w-full h-full object-cover object-center filter brightness-[0.86] contrast-[1.06]"
        />
      </motion.div>

      <div className="fixed inset-0 bg-gradient-to-b from-[#060409]/65 via-[#060409]/40 to-[#060409]/85 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,4,9,0.45)_0%,rgba(6,4,9,0.85)_96%)] pointer-events-none" />
      <div className="fixed inset-0 film-grain opacity-20 pointer-events-none" />

      {/* Minimal Calm Portal Center */}
      <div className="relative z-10 max-w-xl lg:max-w-2xl w-full text-center space-y-5 sm:space-y-6 portal-safe-stack my-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
          className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] sm:tracking-[0.26em] uppercase text-zinc-300"
        >
          AI &amp; Machine Learning Systems · VIT-AP '27
        </motion.p>

        <h1 className="portal-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06]">
          <MaskedReveal delay={0.14} immediate>
            <span className="block text-zinc-100">Welcome to the World of</span>
          </MaskedReveal>
          <MaskedReveal delay={0.26} immediate>
            <span className="portal-subheading font-serif-editorial italic font-normal text-4xl sm:text-6xl md:text-7xl bg-gradient-to-r from-orange-300 via-amber-200 to-orange-400 bg-clip-text text-transparent text-shimmer inline-block pr-1 sm:pr-2 pb-1">
              Sahil Agarwal
            </span>
          </MaskedReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38, ease: EDITORIAL_EASE }}
          className="text-xs sm:text-sm md:text-base text-zinc-300 max-w-md mx-auto leading-relaxed font-normal px-2"
        >
          Step inside to explore edge computer vision pipelines, adaptive ML engines, and quantitative systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48, ease: EDITORIAL_EASE }}
          className="pt-2"
        >
          <button
            onClick={onEnter}
            className="px-9 py-3.5 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs tracking-[0.2em] uppercase transition-all shadow-[0_12px_40px_rgba(0,0,0,0.6)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            Enter
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}
