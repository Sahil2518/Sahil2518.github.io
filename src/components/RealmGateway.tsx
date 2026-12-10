import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { MaskedReveal, EDITORIAL_EASE } from './EffectsPrimitives'
import { GatewayDoubleDoors } from './ManorDoor'

interface RealmGatewayProps {
  onEnter: () => void
}

/**
 * Opening Manor Gateway:
 * 1. Click big double carved oak doors
 * 2. Header clears upward while doors slowly swing open (0.24s - 1.39s)
 * 3. Door portal slowly glides toward viewer & enters interior (1.35s - 2.35s)
 * 4. Manor Hall details fade in cleanly after stepping inside
 */
export const RealmGateway: React.FC<RealmGatewayProps> = ({ onEnter }) => {
  const [openingDoor, setOpeningDoor] = useState(false)
  const [movingInside, setMovingInside] = useState(false)
  const timersRef = useRef<number[]>([])

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id))
      timersRef.current = []
    }
  }, [])

  const handleOpenThreshold = () => {
    if (openingDoor) return
    setOpeningDoor(true)

    const moveTimer = window.setTimeout(() => {
      setMovingInside(true)
    }, 1320)

    const enterTimer = window.setTimeout(() => {
      onEnter()
    }, 2300)

    timersRef.current.push(moveTimer, enterTimer)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className="fixed inset-0 h-[100dvh] z-40 flex items-center justify-center bg-transparent text-white overflow-y-auto overflow-x-hidden px-4 sm:px-6 py-6 select-none"
    >
      {/* Portal Center Floating Over Live Skeletons & Ghosts Canvas */}
      <div className="relative z-10 max-w-xl lg:max-w-2xl w-full text-center space-y-4 sm:space-y-5 portal-safe-stack my-auto">
        <motion.div
          animate={
            openingDoor
              ? { opacity: 0, y: -28, scale: 0.96 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
          className="space-y-3"
        >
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
            Open the big carved oak doors below to slowly step inside the rooms.
          </motion.p>
        </motion.div>

        {/* Big Carved Oak Double Doors -> Center & Dolly Forward Inside */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={
            movingInside
              ? { opacity: [1, 1, 0], y: -96, scale: [1, 1.35, 3.5] }
              : openingDoor
                ? { opacity: 1, y: -48, scale: 1.05 }
                : { opacity: 1, y: 0, scale: 1 }
          }
          transition={
            movingInside
              ? { duration: 0.98, times: [0, 0.65, 1], ease: [0.35, 0.04, 0.24, 1] }
              : { duration: 0.55, delay: openingDoor ? 0 : 0.42, ease: EDITORIAL_EASE }
          }
          className="pt-1 flex flex-col items-center gap-3 origin-center"
        >
          <GatewayDoubleDoors opening={openingDoor} onOpen={handleOpenThreshold} />

          <motion.p
            animate={{ opacity: openingDoor ? 0 : 1 }}
            transition={{ duration: 0.25 }}
            className="text-[11px] font-mono text-zinc-400/90 tracking-wide"
          >
            Hover or click the big manor doors to watch them open · Disturb ghosts &amp; skeletons around the scene
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  )
}
