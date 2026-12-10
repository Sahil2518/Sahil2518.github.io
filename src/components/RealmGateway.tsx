import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MaskedReveal, EDITORIAL_EASE } from './EffectsPrimitives'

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
    }, 520)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.16,
      }}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className="fixed inset-0 h-[100dvh] z-40 flex items-center justify-center bg-transparent text-white overflow-y-auto overflow-x-hidden px-4 sm:px-6 py-6 select-none"
    >
      {/* Minimal Portal Center Floating Over Live Skeletons & Ghosts Canvas */}
      <div className="relative z-10 max-w-xl lg:max-w-2xl w-full text-center space-y-5 sm:space-y-6 portal-safe-stack my-auto">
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
          transition={{ duration: 0.65, delay: 0.36, ease: EDITORIAL_EASE }}
          className="text-xs sm:text-sm md:text-base text-zinc-300 max-w-md mx-auto leading-relaxed font-normal px-2"
        >
          Open the front manor door to step inside the rooms—explore production AI pipelines, adaptive systems, and full-stack builds.
        </motion.p>

        {/* Interactive Clickable Manor Front Doorway */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.44, ease: EDITORIAL_EASE }}
          className="pt-1 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={handleOpenThreshold}
            aria-label="Enter"
            className="group relative flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/70 rounded-t-3xl rounded-b-xl p-1"
            style={{ perspective: 900 }}
          >
            {/* Glowing Arched Outer Frame */}
            <div className="relative w-36 h-44 sm:w-44 sm:h-52 rounded-t-3xl rounded-b-xl p-1.5 bg-gradient-to-b from-orange-400/35 via-white/15 to-white/5 border border-white/20 shadow-[0_18px_60px_rgba(0,0,0,0.85)] group-hover:border-orange-300/60 transition-colors">
              {/* Warm Interior Hall Glow Behind Door */}
              <div
                className="relative w-full h-full rounded-t-2xl rounded-b-lg overflow-hidden flex flex-col items-center justify-center"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(251, 146, 60, 0.55) 0%, rgba(16, 10, 22, 0.96) 76%)',
                }}
              >
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-orange-100 font-semibold">
                  Step Inside
                </span>

                {/* Swinging Front Door Leaf */}
                <motion.div
                  animate={openingDoor ? { rotateY: -92 } : undefined}
                  whileHover={!openingDoor ? { rotateY: -18 } : undefined}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute inset-0 rounded-t-2xl rounded-b-lg bg-gradient-to-b from-[#171120] via-[#0e0a15] to-[#08050d] border border-white/15 p-3 flex flex-col justify-between items-center shadow-xl"
                >
                  <div className="w-full h-14 sm:h-16 rounded-t-xl border border-white/[0.08] bg-black/35 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-orange-400/90 shadow-[0_0_12px_rgba(251,146,60,0.9)]" />
                  </div>

                  <div className="w-full flex items-center justify-between px-1">
                    <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-[0.24em] uppercase text-white group-hover:text-orange-300 transition-colors pl-1">
                      Enter
                    </span>
                    <span
                      className="w-2 h-5 rounded-full border border-amber-200/40 shadow-[0_0_10px_rgba(251,146,60,0.5)]"
                      style={{
                        background:
                          'linear-gradient(180deg, #fde68a 0%, #d97706 65%, #78350f 100%)',
                      }}
                    />
                  </div>

                  <div className="w-full h-14 sm:h-16 rounded border border-white/[0.08] bg-black/35" />
                </motion.div>
              </div>
            </div>
          </button>

          <p className="text-[11px] font-mono text-zinc-400/90 tracking-wide">
            Click the door to open · Move cursor or tap around to disturb ghosts &amp; skeletons
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
