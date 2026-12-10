import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MaskedReveal, EDITORIAL_EASE } from './EffectsPrimitives'
import { GatewayDoubleDoors } from './ManorDoor'

interface RealmGatewayProps {
  onEnter: () => void
}

export const RealmGateway: React.FC<RealmGatewayProps> = ({ onEnter }) => {
  const [openingDoor, setOpeningDoor] = useState(false)

  const handleOpenThreshold = () => {
    if (openingDoor) return
    setOpeningDoor(true)
    window.setTimeout(() => {
      onEnter()
    }, 1150)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.24,
      }}
      transition={{ duration: 0.58, ease: EDITORIAL_EASE }}
      className="fixed inset-0 h-[100dvh] z-40 flex items-center justify-center bg-transparent text-white overflow-y-auto overflow-x-hidden px-4 sm:px-6 py-6 select-none"
    >
      {/* Portal Center Floating Over Live Skeletons & Ghosts Canvas */}
      <div className="relative z-10 max-w-xl lg:max-w-2xl w-full text-center space-y-4 sm:space-y-5 portal-safe-stack my-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
          className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] sm:tracking-[0.26em] uppercase text-zinc-300"
        >
          AI &amp; Machine Learning Systems · VIT-AP &apos;27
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
          transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
          className="text-xs sm:text-sm md:text-base text-zinc-300 max-w-md mx-auto leading-relaxed font-normal px-2"
        >
          Open the carved oak manor doors below to step inside the corridor of rooms.
        </motion.p>

        {/* Grand Carved Oak Double Doors */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: EDITORIAL_EASE }}
          className="pt-2 flex flex-col items-center gap-3"
        >
          <GatewayDoubleDoors opening={openingDoor} onOpen={handleOpenThreshold} />

          <p className="text-[11px] font-mono text-zinc-400/90 tracking-wide">
            Hover or click the manor doors to swing them open · Click around to disturb ghosts &amp; skeletons
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
