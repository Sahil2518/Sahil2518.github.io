import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export interface DoorTransitionTarget {
  number: string
  title: string
  accentHex: string
}

interface DoorTransitionOverlayProps {
  target: DoorTransitionTarget | null
}

/**
 * Cinematic full-viewport 3D doorway swing-open and camera push-through sequence.
 */
export const DoorTransitionOverlay: React.FC<DoorTransitionOverlayProps> = ({ target }) => {
  return (
    <AnimatePresence>
      {target && (
        <motion.div
          key={`${target.number}-${target.title}`}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          aria-hidden="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#030207]/92 backdrop-blur-md pointer-events-auto select-none overflow-hidden px-4"
        >
          {/* Cinema Anamorphic Letterbox Bars */}
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 inset-x-0 h-6 sm:h-9 bg-black/95 border-b border-white/[0.06] z-30 pointer-events-none"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 inset-x-0 h-6 sm:h-9 bg-black/95 border-t border-white/[0.06] z-30 pointer-events-none"
          />

          {/* Volumetric Room Light Flooding Out as Door Swings Open */}
          <motion.div
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: [0.1, 0.85, 1], scale: [0.65, 1.2, 2.5] }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full blur-3xl pointer-events-none"
            style={{ backgroundColor: target.accentHex }}
          />

          {/* Diagonal Cinema God-Ray Flare Behind Open Threshold */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.2 }}
            animate={{ opacity: [0, 0.65, 0], scaleX: [0.25, 1.15, 1.6] }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 h-32 sm:h-48 blur-2xl pointer-events-none"
            style={{
              background: `linear-gradient(90deg, transparent 10%, ${target.accentHex}33 50%, transparent 90%)`,
            }}
          />

          {/* 3D Architectural Doorway Dolly-Forward */}
          <motion.div
            initial={{ scale: 0.94, opacity: 1 }}
            animate={{ scale: [0.94, 1.0, 1.82], opacity: [1, 1, 0] }}
            transition={{
              duration: 0.85,
              times: [0, 0.5, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex flex-col items-center justify-center z-20"
            style={{ perspective: 1300 }}
          >
            {/* Brass/Obsidian Lintel Plaque */}
            <div className="mb-3 px-4 py-1.5 rounded-full bg-[#090611]/95 border border-white/15 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-200 text-center max-w-[85vw] truncate shadow-xl">
              {target.number} · {target.title}
            </div>

            {/* Carved Arch Obsidian Doorframe */}
            <div
              className="relative w-52 h-80 sm:w-64 sm:h-96 rounded-t-3xl rounded-b-lg p-2 bg-gradient-to-b from-zinc-700/75 via-zinc-900/95 to-zinc-950 border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.98)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Illuminated Interior Sanctum Threshold */}
              <div
                className="relative w-full h-full rounded-t-2xl rounded-b overflow-hidden border border-white/10 flex items-center justify-center"
                style={{
                  background: `radial-gradient(circle at 50% 42%, ${target.accentHex}66 0%, #090612 72%)`,
                }}
              >
                <div className="text-center px-4 space-y-1.5">
                  <div className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/80">
                    {target.number}
                  </div>
                  <div className="text-sm sm:text-base font-semibold tracking-tight text-white">
                    Stepping Inside
                  </div>
                </div>

                {/* Heavy Hinged 3D Door Leaf Swinging Open */}
                <motion.div
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -96 }}
                  transition={{ duration: 0.52, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                  }}
                  className="absolute inset-0 rounded-t-2xl rounded-b bg-gradient-to-br from-[#1d1626] via-[#100b17] to-[#07040b] border border-white/20 p-4 flex flex-col justify-between shadow-2xl"
                >
                  <div className="w-full h-2/5 rounded-t-xl border border-white/[0.09] bg-black/40 flex items-center justify-center relative">
                    <span
                      className="text-xs font-mono font-semibold tracking-[0.2em] uppercase px-2.5 py-1 rounded-full border border-white/15 bg-black/60"
                      style={{ color: target.accentHex }}
                    >
                      {target.number}
                    </span>
                  </div>

                  <div className="flex items-center justify-end pr-2 my-2">
                    <div
                      className="w-2.5 h-8 rounded-full border border-amber-200/45 shadow-[0_0_16px_rgba(251,146,60,0.55)]"
                      style={{
                        background:
                          'linear-gradient(180deg, #fde68a 0%, #d97706 60%, #78350f 100%)',
                      }}
                    />
                  </div>

                  <div className="w-full h-2/5 rounded border border-white/[0.09] bg-black/40" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
