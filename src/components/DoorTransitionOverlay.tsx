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
}

interface DoorTransitionOverlayProps {
  target: DoorTransitionTarget | null
}

/**
 * Full-viewport 4-phase 3D oak doorway walkthrough:
 * Phase 1 (0.00-0.34s): Big closed door + handle turns down + seam glow
 * Phase 2 (0.30-1.45s): Door slowly swings wide open (+82deg) showing illuminated room inside
 * Phase 3 (1.40-2.30s): Camera slowly glides forward straight through the open doorway (scale 1.0 -> 3.6)
 * Phase 4 (2.30s exit): Overlay dissolves calmly to reveal the room's details underneath
 */
export const DoorTransitionOverlay: React.FC<DoorTransitionOverlayProps> = ({ target }) => {
  return (
    <AnimatePresence>
      {target && (
        <motion.div
          key={`${target.number}-${target.title}`}
          initial={{ opacity: 0.92 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.46, ease: [0.22, 1, 0.36, 1] } }}
          transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#030207] pointer-events-auto select-none overflow-hidden px-4"
        >
          {/* Cinema Anamorphic Letterbox Bars */}
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 inset-x-0 h-6 sm:h-9 bg-black border-b border-white/[0.06] z-40 pointer-events-none"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 inset-x-0 h-6 sm:h-9 bg-black border-t border-white/[0.06] z-40 pointer-events-none"
          />

          {/* Volumetric Room Glow Swelling While Stepping Inside */}
          <motion.div
            initial={{ opacity: 0.16, scale: 0.7 }}
            animate={{
              opacity: [0.16, 0.45, 0.85, 0.95],
              scale: [0.7, 1.05, 1.8, 3.4],
            }}
            transition={{
              duration: 2.3,
              times: [0, 0.3, 0.75, 1],
              ease: [0.35, 0.05, 0.25, 1],
            }}
            className="absolute w-72 h-72 sm:w-[32rem] sm:h-[32rem] rounded-full blur-3xl pointer-events-none"
            style={{ backgroundColor: target.accentHex }}
          />

          {/* Big Architectural Doorway Waiting Closed -> Opening -> Moving Straight Through */}
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{
              scale: [0.95, 1.0, 1.04, 3.6],
            }}
            transition={{
              duration: 2.3,
              times: [0, 0.14, 0.62, 1],
              ease: [0.32, 0.04, 0.24, 1],
            }}
            className="relative flex flex-col items-center justify-center z-20 origin-center"
          >
            {/* Brass & Obsidian Lintel Plaque */}
            <div className="mb-3 px-4 py-1.5 rounded-full bg-[#090611] border border-white/15 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-200 text-center max-w-[88vw] truncate shadow-xl">
              {target.number} · {target.title}
            </div>

            {/* Grand Carved Stone & Timber Doorway Arch */}
            <div
              className="relative w-[min(84vw,20rem)] h-[min(64dvh,27rem)] sm:w-[24rem] sm:h-[min(72dvh,32rem)] rounded-t-[4.2rem] rounded-b-xl p-3 bg-gradient-to-b from-[#2b202e] via-[#140f18] to-[#08050b] border border-white/25 shadow-[0_32px_95px_rgba(0,0,0,0.98)] flex flex-col"
              style={{ perspective: 1600 }}
            >
              {/* Dedicated Preserve-3D Cavity */}
              <div
                className="relative flex-1 w-full rounded-t-[3.6rem] rounded-b-lg border border-white/15 shadow-[inset_0_0_38px_rgba(0,0,0,0.98)]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Lit Interior Hallway Backdrop at Z = +1px */}
                <InteriorCorridorBackdrop
                  accentHex={target.accentHex}
                  label={target.number}
                  sublabel="Stepping Inside Room"
                />

                {/* Vertical Latch Seam Glow */}
                <motion.div
                  initial={{ opacity: 0.18 }}
                  animate={{ opacity: [0.18, 0.95, 1, 0.85] }}
                  transition={{ duration: 1.5, times: [0, 0.2, 0.6, 1] }}
                  style={{
                    backgroundColor: target.accentHex,
                    transform: 'translateZ(2px)',
                  }}
                  className="absolute inset-y-2 right-0 w-3 rounded-full blur-sm pointer-events-none"
                />

                {/* Positive-Z Door Pivot (translateZ(380px) scale(0.7625)) */}
                <div
                  className="relative w-full h-full"
                  style={{
                    transform: 'translateZ(380px) scale(0.7625)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Physical Big Carved Walnut Door Slowly Swinging Wide Open */}
                  <motion.div
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: 82 }}
                    transition={{
                      duration: 1.16,
                      delay: 0.3,
                      ease: [0.4, 0.04, 0.2, 1],
                    }}
                    style={{
                      ...OAK_SURFACE_STYLE,
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      willChange: 'transform',
                    }}
                    className="relative w-full h-full rounded-t-[3.5rem] rounded-b-lg border border-amber-200/25 p-4 sm:p-6 flex flex-col justify-between shadow-[12px_0_38px_rgba(0,0,0,0.94),inset_0_1px_0_rgba(255,215,170,0.18)]"
                  >
                    {/* Solid 3D Wood Thickness Slab Edge Along Right Latch Side */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-2 right-0 w-4 bg-gradient-to-b from-[#553827] via-[#382217] to-[#1a0f0a] border-y border-r border-amber-100/25 pointer-events-none"
                      style={{
                        transform: 'rotateY(-90deg) translateX(8px)',
                        transformOrigin: 'right center',
                      }}
                    />

                    <IronHinges side="left" />

                    {/* Upper Carved Oak Panel */}
                    <div className="w-full h-2/5 rounded-t-[2.6rem] rounded-b-lg border border-amber-200/15 bg-black/50 shadow-[inset_0_2px_16px_rgba(0,0,0,0.92)] flex flex-col items-center justify-center p-4 pl-6 text-center gap-2">
                      <span
                        className="text-xs font-mono font-semibold tracking-[0.22em] uppercase px-3 py-1 rounded-full border border-white/15 bg-black/70"
                        style={{ color: target.accentHex }}
                      >
                        {target.number}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-white line-clamp-2 leading-snug">
                        {target.title}
                      </span>
                    </div>

                    {/* Brass Handle Escutcheon + Animated Turning Lever */}
                    <div className="flex items-center justify-between pl-6 pr-1 my-2">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                        Unlocking
                      </span>
                      <div className="relative flex items-center">
                        <div className="w-6 h-12 rounded-full bg-gradient-to-b from-amber-700/85 via-amber-950/90 to-black border border-amber-300/45 flex flex-col items-center justify-between py-2.5 shadow-lg">
                          <span className="w-2 h-2 rounded-full bg-black border border-amber-200/50" />
                          <span
                            className="w-1.5 h-3 rounded-full"
                            style={{ backgroundColor: target.accentHex }}
                          />
                        </div>
                        <motion.div
                          initial={{ rotate: 0 }}
                          animate={{ rotate: -34 }}
                          transition={{ duration: 0.24, delay: 0.06, ease: 'easeOut' }}
                          style={{
                            ...BRASS_HANDLE_STYLE,
                            transformOrigin: 'right center',
                          }}
                          className="absolute right-2.5 top-2.5 w-8 h-2.5 rounded-full border border-amber-100/55 shadow-[0_0_16px_rgba(251,146,60,0.65)]"
                        />
                      </div>
                    </div>

                    {/* Lower Carved Oak Panel */}
                    <div className="w-full h-2/5 rounded-lg border border-amber-200/15 bg-black/50 shadow-[inset_0_2px_16px_rgba(0,0,0,0.92)] flex items-center justify-center pl-6 pr-4 text-center">
                      <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-300 line-clamp-2">
                        {target.subtitle ?? 'Entering Interior'}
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
