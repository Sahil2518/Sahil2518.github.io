import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  OAK_SURFACE_STYLE,
  BRASS_HANDLE_STYLE,
  IronHinges,
  InteriorCorridorBackdrop,
} from './ManorDoor'

export interface DoorTransitionTarget {
  number: string
  title: string
  subtitle?: string
  accentHex: string
  initialSwingDeg?: number
}

interface DoorTransitionOverlayProps {
  target: DoorTransitionTarget | null
}

/**
 * Full-viewport 3D carved oak doorway sequence:
 * opaque room backdrop -> latch/handle turn -> inward oak door swing strictly in front of lit threshold -> walk-through.
 */
export const DoorTransitionOverlay: React.FC<DoorTransitionOverlayProps> = ({ target }) => {
  const startAngle = target?.initialSwingDeg ?? 0
  const hasHallHeadStart = startAngle > 0
  const stageDuration = hasHallHeadStart ? 1.1 : 1.48
  const swingDelay = hasHallHeadStart ? 0 : 0.2
  const swingDuration = hasHallHeadStart ? 0.65 : 0.85

  return (
    <AnimatePresence>
      {target && (
        <motion.div
          key={`${target.number}-${target.title}`}
          initial={{ opacity: hasHallHeadStart ? 0.82 : 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#030207] pointer-events-auto select-none overflow-hidden px-4"
        >
          {/* Cinema Anamorphic Letterbox Bars */}
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 inset-x-0 h-6 sm:h-9 bg-black border-b border-white/[0.06] z-40 pointer-events-none"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 inset-x-0 h-6 sm:h-9 bg-black border-t border-white/[0.06] z-40 pointer-events-none"
          />

          {/* Volumetric Room Light Flooding Around the Frame */}
          <motion.div
            initial={{ opacity: 0.18, scale: 0.65 }}
            animate={{ opacity: [0.22, 0.85, 1], scale: [0.7, 1.35, 2.7] }}
            transition={{ duration: stageDuration, ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-72 h-72 sm:w-[30rem] sm:h-[30rem] rounded-full blur-3xl pointer-events-none"
            style={{ backgroundColor: target.accentHex }}
          />

          {/* Horizontal Atmospheric Flare Across Threshold */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.25 }}
            animate={{ opacity: [0, 0.65, 0], scaleX: [0.3, 1.2, 1.65] }}
            transition={{ duration: stageDuration * 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 h-36 sm:h-52 blur-2xl pointer-events-none"
            style={{
              background: `linear-gradient(90deg, transparent 8%, ${target.accentHex}38 50%, transparent 92%)`,
            }}
          />

          {/* 3D Architectural Doorway Dolly-Forward */}
          <motion.div
            initial={{ scale: hasHallHeadStart ? 0.97 : 0.95, opacity: 1 }}
            animate={{
              scale: hasHallHeadStart ? [0.97, 1.02, 2.02] : [0.95, 1.0, 2.02],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: stageDuration,
              times: hasHallHeadStart ? [0, 0.52, 1] : [0, 0.68, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex flex-col items-center justify-center z-20"
          >
            {/* Carved Brass & Obsidian Lintel Plaque */}
            <div className="mb-3 px-4 py-1.5 rounded-full bg-[#090611] border border-white/15 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-200 text-center max-w-[85vw] truncate shadow-xl">
              {target.number} · {target.title}
            </div>

            {/* Grand Carved Stone & Timber Doorway Arch */}
            <div
              className="relative w-[min(78vw,17.5rem)] h-[24rem] sm:w-80 sm:h-[28rem] rounded-t-[3.6rem] rounded-b-xl p-2.5 sm:p-3 bg-gradient-to-b from-[#2a202d] via-[#140f18] to-[#08050b] border border-white/25 shadow-[0_32px_95px_rgba(0,0,0,0.98)] flex flex-col"
              style={{ perspective: 1400 }}
            >
              {/* Dedicated Preserve-3D Cavity */}
              <div
                className="relative flex-1 w-full rounded-t-[3rem] rounded-b-lg border border-white/15 shadow-[inset_0_0_38px_rgba(0,0,0,0.98)]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Lit Interior Hallway Backdrop at Z = +1px */}
                <InteriorCorridorBackdrop
                  accentHex={target.accentHex}
                  label={target.number}
                  sublabel="Stepping Inside"
                />

                {/* Vertical Latch Seam Glow */}
                <motion.div
                  initial={{ opacity: hasHallHeadStart ? 0.9 : 0.25 }}
                  animate={{ opacity: [0.4, 1, 0.95] }}
                  transition={{ duration: 0.45 }}
                  style={{
                    backgroundColor: target.accentHex,
                    transform: 'translateZ(2px)',
                  }}
                  className="absolute inset-y-2 right-0 w-2.5 rounded-full blur-sm pointer-events-none"
                />

                {/* Positive-Z Door Pivot (translateZ(280px) scale(0.80)) */}
                <div
                  className="relative w-full h-full"
                  style={{
                    transform: 'translateZ(280px) scale(0.80)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Physical Carved Walnut Door Swinging Inward on Left Hinges */}
                  <motion.div
                    initial={{ rotateY: startAngle }}
                    animate={{ rotateY: 76 }}
                    transition={{
                      duration: swingDuration,
                      delay: swingDelay,
                      ease: [0.28, 0.06, 0.2, 1],
                    }}
                    style={{
                      ...OAK_SURFACE_STYLE,
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      willChange: 'transform',
                    }}
                    className="relative w-full h-full rounded-t-[2.9rem] rounded-b-lg border border-amber-200/25 p-4 sm:p-5 flex flex-col justify-between shadow-[12px_0_38px_rgba(0,0,0,0.94),inset_0_1px_0_rgba(255,215,170,0.18)]"
                  >
                    {/* Solid 3D Wood Thickness Slab Edge Along Right Latch Side */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-2 right-0 w-3.5 bg-gradient-to-b from-[#553827] via-[#382217] to-[#1a0f0a] border-y border-r border-amber-100/25 pointer-events-none"
                      style={{
                        transform: 'rotateY(-90deg) translateX(7px)',
                        transformOrigin: 'right center',
                      }}
                    />

                    <IronHinges side="left" />

                    {/* Upper Carved Oak Panel */}
                    <div className="w-full h-2/5 rounded-t-[2.2rem] rounded-b-lg border border-amber-200/15 bg-black/50 shadow-[inset_0_2px_16px_rgba(0,0,0,0.92)] flex flex-col items-center justify-center p-4 pl-6 text-center gap-1.5">
                      <span
                        className="text-xs font-mono font-semibold tracking-[0.22em] uppercase px-3 py-1 rounded-full border border-white/15 bg-black/70"
                        style={{ color: target.accentHex }}
                      >
                        {target.number}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white line-clamp-2 leading-snug">
                        {target.title}
                      </span>
                    </div>

                    {/* Brass Handle Escutcheon + Animated Turning Lever */}
                    <div className="flex items-center justify-end pr-1 my-2">
                      <div className="relative flex items-center">
                        <div className="w-6 h-12 rounded-full bg-gradient-to-b from-amber-700/85 via-amber-950/90 to-black border border-amber-300/45 flex flex-col items-center justify-between py-2.5 shadow-lg">
                          <span className="w-2 h-2 rounded-full bg-black border border-amber-200/50" />
                          <span
                            className="w-1.5 h-3 rounded-full"
                            style={{ backgroundColor: target.accentHex }}
                          />
                        </div>
                        <motion.div
                          initial={{ rotate: hasHallHeadStart ? -32 : 0 }}
                          animate={{ rotate: -34 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          style={{
                            ...BRASS_HANDLE_STYLE,
                            transformOrigin: 'right center',
                          }}
                          className="absolute right-2.5 top-2.5 w-8 h-2.5 rounded-full border border-amber-100/55 shadow-[0_0_16px_rgba(251,146,60,0.65)]"
                        />
                      </div>
                    </div>

                    {/* Lower Carved Oak Panel */}
                    <div className="w-full h-2/5 rounded-lg border border-amber-200/15 bg-black/50 shadow-[inset_0_2px_16px_rgba(0,0,0,0.92)] flex items-center justify-center pl-5 pr-3 text-center">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-300">
                        {target.subtitle ? 'Opening Threshold' : 'Stepping Inside'}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Stone Floor Threshold Sill */}
              <div className="mt-2 h-2.5 w-full rounded bg-gradient-to-b from-zinc-600/60 to-zinc-950 border-t border-white/20" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
