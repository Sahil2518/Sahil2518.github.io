import React, { useState } from 'react'
import { motion } from 'framer-motion'
import type { RoomDescriptor } from '../realms/RealmHubView'

/**
 * Shared dark walnut plank gradient with subtle vertical stiles.
 */
export const OAK_SURFACE_STYLE: React.CSSProperties = {
  backgroundImage: `
    repeating-linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.3) 0px,
      rgba(0, 0, 0, 0.3) 1px,
      transparent 1px,
      transparent 34px
    ),
    repeating-linear-gradient(
      90deg,
      rgba(255, 224, 185, 0.032) 0px,
      rgba(255, 224, 185, 0.032) 6px,
      transparent 6px,
      transparent 17px
    ),
    linear-gradient(180deg, #322018 0%, #1e120f 48%, #0e0909 100%)
  `,
}

export const BRASS_HANDLE_STYLE: React.CSSProperties = {
  background: 'linear-gradient(180deg, #fde68a 0%, #d97706 58%, #78350f 100%)',
}

interface IronHingesProps {
  side: 'left' | 'right'
  compact?: boolean
}

export const IronHinges: React.FC<IronHingesProps> = ({ side, compact = false }) => {
  const alignClass = side === 'left' ? 'left-0 rounded-r-full' : 'right-0 rounded-l-full'
  const sizeClass = compact ? 'w-3.5 h-1.5' : 'w-5 h-2.5'
  const rivetAlign = side === 'left' ? 'justify-end pr-0.5' : 'justify-start pl-0.5'

  return (
    <>
      {[18, 52, 82].map((topPct) => (
        <div
          key={topPct}
          style={{ top: `${topPct}%` }}
          className={`absolute ${alignClass} ${sizeClass} bg-gradient-to-b from-zinc-500 via-zinc-800 to-black border border-white/20 shadow-md flex items-center ${rivetAlign} pointer-events-none z-20`}
        >
          <span className="w-1 h-1 rounded-full bg-zinc-300/80" />
        </div>
      ))}
    </>
  )
}

interface InteriorCorridorBackdropProps {
  accentHex: string
  label: string
  sublabel?: string
}

/**
 * Sits at translateZ(1px) inside the preserve-3d doorway cavity so it always renders
 * strictly in front of the outer backdrop and directly behind the translateZ(380px) swinging door.
 */
export const InteriorCorridorBackdrop: React.FC<InteriorCorridorBackdropProps> = ({
  accentHex,
  label,
  sublabel,
}) => {
  return (
    <div
      className="absolute inset-0 rounded-t-[inherit] rounded-b overflow-hidden pointer-events-none select-none flex flex-col items-center justify-center"
      style={{
        transform: 'translateZ(1px)',
        background: `
          radial-gradient(ellipse at 50% 42%, ${accentHex}90 0%, rgba(28, 16, 34, 0.98) 54%, #06030a 100%)
        `,
      }}
    >
      {/* Perspective Hallway Side Walls */}
      <div
        className="absolute inset-y-0 left-0 w-1/4 border-r border-white/15"
        style={{
          background: `linear-gradient(90deg, rgba(4,2,8,0.92) 0%, ${accentHex}2a 100%)`,
          transform: 'skewY(14deg)',
          transformOrigin: 'left center',
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/4 border-l border-white/15"
        style={{
          background: `linear-gradient(270deg, rgba(4,2,8,0.92) 0%, ${accentHex}2a 100%)`,
          transform: 'skewY(-14deg)',
          transformOrigin: 'right center',
        }}
      />

      {/* Lit Floor Threshold Cone & Receding Room Steps */}
      <div
        className="absolute bottom-0 inset-x-0 h-2/5 opacity-95"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${accentHex}48 55%, rgba(0,0,0,0.94) 100%)`,
        }}
      />
      <div className="absolute bottom-4 inset-x-6 h-px bg-white/25" />
      <div className="absolute bottom-8 inset-x-10 h-px bg-white/15" />
      <div className="absolute bottom-12 inset-x-14 h-px bg-white/10" />

      {/* Sanctum Core Beacon */}
      <div
        className="relative z-10 text-center px-6 sm:px-8 space-y-1.5"
        style={{ textShadow: '0 2px 18px rgba(0,0,0,0.96)' }}
      >
        <div
          className="mx-auto w-9 h-9 sm:w-11 sm:h-11 rounded-full blur-md opacity-95"
          style={{ backgroundColor: accentHex }}
        />
        <p className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-amber-100 font-semibold">
          {label}
        </p>
        {sublabel && (
          <p className="text-[11px] sm:text-xs font-medium text-white tracking-tight max-w-[10.5rem] sm:max-w-[12.5rem] mx-auto leading-snug">
            {sublabel}
          </p>
        )}
      </div>
    </div>
  )
}

interface ManorRoomDoorProps {
  room: RoomDescriptor
  index: number
  isOpening: boolean
  onOpen: (room: RoomDescriptor) => void
}

/**
 * Full-height arched carved oak door inside Manor Hall representing each portfolio room.
 * Hovering/focusing creaks the oak door ajar (+18deg); clicking drops the brass handle cleanly and launches the big door sequence.
 */
export const ManorRoomDoor: React.FC<ManorRoomDoorProps> = ({
  room,
  index,
  isOpening,
  onOpen,
}) => {
  const [hovered, setHovered] = useState(false)

  const targetSwing = isOpening ? 24 : hovered ? 18 : 0
  const handleTilt = isOpening ? -34 : hovered ? -12 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col items-center h-full"
    >
      <button
        type="button"
        onClick={() => onOpen(room)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Open ${room.roomLabel} — ${room.title}`}
        className="group relative w-full h-full flex flex-col items-stretch text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/80 rounded-t-[2.4rem] sm:rounded-t-[3rem] rounded-b-xl p-1"
      >
        {/* Outer Carved Stone & Timber Doorway Arch */}
        <div
          className="relative w-full h-full min-h-[390px] sm:min-h-[430px] rounded-t-[2.2rem] sm:rounded-t-[2.75rem] rounded-b-lg p-2.5 sm:p-3 bg-gradient-to-b from-[#271e2a] via-[#140e18] to-[#08050b] border border-white/[0.16] group-hover:border-orange-300/50 shadow-[0_26px_65px_rgba(0,0,0,0.9)] transition-colors flex flex-col"
          style={{ perspective: 1600 }}
        >
          {/* Brass Lintel Room Badge Engraved on Top Arch */}
          <div className="relative z-30 flex items-center justify-between gap-2 px-3 py-1.5 mb-2 rounded-full bg-[#09060d]/95 border border-white/15 shadow-lg">
            <div className="flex items-center gap-2 min-w-0">
              <span className={`w-2 h-2 rounded-full shrink-0 ${room.accentDot}`} />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-200 font-semibold truncate">
                {room.roomLabel}
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-orange-300/95 group-hover:text-orange-200 shrink-0">
              {isOpening ? 'Opening...' : 'Open Door'}
            </span>
          </div>

          {/* Dedicated Preserve-3D Doorway Cavity */}
          <div
            className="relative flex-1 w-full rounded-t-[1.7rem] sm:rounded-t-[2.1rem] rounded-b-md border border-white/10 shadow-[inset_0_0_28px_rgba(0,0,0,0.95)]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Lit Room Interior at Z = +1px */}
            <InteriorCorridorBackdrop
              accentHex={room.accentHex}
              label={`Inside ${room.roomLabel}`}
              sublabel={room.title}
            />

            {/* Right Seam Candle Glow */}
            <div
              style={{
                backgroundColor: room.accentHex,
                transform: 'translateZ(2px)',
              }}
              className={`absolute inset-y-2 right-0 w-2.5 rounded-full blur-[3px] transition-opacity duration-300 pointer-events-none ${
                isOpening ? 'opacity-100' : hovered ? 'opacity-90' : 'opacity-25'
              }`}
            />

            {/* Positive-Z Door Pivot (translateZ(380px) * scale(0.7625) = 1.0x alignment under perspective 1600) */}
            <div
              className="relative w-full h-full"
              style={{
                transform: 'translateZ(380px) scale(0.7625)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Physical Carved Walnut Door Leaf Swinging Inward on Left Iron Hinges */}
              <motion.div
                animate={{ rotateY: targetSwing }}
                transition={{
                  duration: isOpening ? 0.25 : 0.34,
                  ease: [0.28, 0.06, 0.2, 1],
                }}
                style={{
                  ...OAK_SURFACE_STYLE,
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform',
                }}
                className="relative w-full h-full rounded-t-[1.6rem] sm:rounded-t-[2rem] rounded-b-md border border-amber-200/25 p-3.5 sm:p-4 flex flex-col justify-between gap-3 shadow-[8px_0_28px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,215,170,0.16)]"
              >
                {/* Solid 3D Wood Thickness Slab Edge Along Right Latch Side */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-2 right-0 w-3.5 bg-gradient-to-b from-[#553827] via-[#342016] to-[#1d110c] border-y border-r border-amber-100/25 pointer-events-none"
                  style={{
                    transform: 'rotateY(-90deg) translateX(7px)',
                    transformOrigin: 'right center',
                  }}
                />

                <IronHinges side="left" compact />

                {/* Upper Carved Recessed Panel — Door Nameplate & Description */}
                <div className="relative z-10 rounded-t-[1.1rem] rounded-b-lg bg-[#09060e]/85 border border-amber-200/15 shadow-[inset_0_2px_14px_rgba(0,0,0,0.92)] p-3.5 sm:p-4 pl-5 space-y-2">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400">
                    {room.contextLabel}
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-white group-hover:text-orange-200 transition-colors leading-snug">
                    {room.title}
                  </h2>
                  <p className="text-xs text-zinc-300/90 leading-relaxed font-normal">
                    {room.subtitle}
                  </p>
                </div>

                {/* Center Timber Cross-Rail With Brass Handle Lever & Keyhole Escutcheon */}
                <div className="relative z-10 flex items-center justify-between pl-4 pr-1 py-1.5 border-y border-black/55 bg-black/30 rounded">
                  <span
                    className="text-[10px] font-mono tracking-[0.18em] uppercase font-medium"
                    style={{ color: room.accentHex }}
                  >
                    Unlock Door
                  </span>

                  {/* Antique Brass Escutcheon & Rotating Lever Handle */}
                  <div className="relative flex items-center">
                    <div className="w-5 h-10 rounded-full bg-gradient-to-b from-amber-700/80 via-amber-950/90 to-black border border-amber-300/40 flex flex-col items-center justify-between py-2 shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-black border border-amber-200/45" />
                      <span
                        className="w-1 h-2.5 rounded-full opacity-90"
                        style={{ backgroundColor: room.accentHex }}
                      />
                    </div>
                    <motion.div
                      animate={{ rotate: handleTilt }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      style={{
                        ...BRASS_HANDLE_STYLE,
                        transformOrigin: 'right center',
                      }}
                      className="absolute right-2 top-2 w-7 h-2 rounded-full border border-amber-100/50 shadow-[0_0_12px_rgba(251,146,60,0.5)]"
                    />
                  </div>
                </div>

                {/* Lower Carved Recessed Oak Panel — Stack & Verified Metrics */}
                <div className="relative z-10 rounded-lg bg-[#09060e]/85 border border-amber-200/15 shadow-[inset_0_2px_14px_rgba(0,0,0,0.92)] p-3 pl-5 flex flex-col justify-between gap-2">
                  <div className="text-[11px] font-mono text-zinc-300 leading-snug">
                    {room.metrics}
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400 group-hover:text-orange-300 transition-colors">
                    <span>Step Across Threshold</span>
                    <span className="px-2 py-0.5 rounded border border-white/15 bg-white/[0.04] text-zinc-200 group-hover:border-orange-400/50 group-hover:text-orange-200">
                      Enter
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Stone Threshold Sill at Floor Level */}
          <div className="mt-2 h-2 w-full rounded-sm bg-gradient-to-b from-zinc-700/60 to-zinc-950 border-t border-white/15 shadow-inner" />
        </div>

        {/* Ground Floor Glow Shadow Beneath Door */}
        <div
          aria-hidden="true"
          className="w-4/5 h-3 mx-auto -mt-1 rounded-full blur-md opacity-40 group-hover:opacity-80 transition-opacity pointer-events-none"
          style={{ backgroundColor: room.accentHex }}
        />
      </button>
    </motion.div>
  )
}

interface GatewayDoubleDoorsProps {
  opening: boolean
  onOpen: () => void
}

/**
 * Grand double carved oak entrance doors for the opening Manor Gateway:
 * handle unlatch -> slow 1.15s swing wide open -> camera walks inside Manor Hall.
 */
export const GatewayDoubleDoors: React.FC<GatewayDoubleDoorsProps> = ({ opening, onOpen }) => {
  const [hovered, setHovered] = useState(false)

  const leftSwing = opening ? 82 : hovered ? 12 : 0
  const rightSwing = opening ? -82 : hovered ? -12 : 0

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label="Open front manor doors and enter Manor Hall"
      className="group relative flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/80 rounded-t-[6rem] rounded-b-xl p-1"
    >
      {/* Grand Arched Stone Portal Surround */}
      <div
        className="portal-door-frame relative w-[min(86vw,18.5rem)] h-[18.5rem] sm:w-[22rem] sm:h-[24rem] rounded-t-[5.5rem] sm:rounded-t-[7.5rem] rounded-b-xl p-2.5 sm:p-3.5 bg-gradient-to-b from-[#2b202e] via-[#150f19] to-[#08050b] border border-orange-300/40 group-hover:border-orange-300/75 shadow-[0_28px_85px_rgba(0,0,0,0.92)] transition-colors flex flex-col"
        style={{ perspective: 1600 }}
      >
        {/* Top Keystone Plaque */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 px-4 py-1 rounded-full bg-[#0a060f] border border-orange-400/45 text-[10px] font-mono uppercase tracking-[0.22em] text-orange-200 whitespace-nowrap shadow-lg">
          {opening ? 'Opening Manor Doors...' : 'Open Manor Doors'}
        </div>

        {/* Dedicated Preserve-3D Portal Cavity */}
        <div
          className="relative flex-1 w-full rounded-t-[4.8rem] sm:rounded-t-[6.6rem] rounded-b-lg border border-white/15 shadow-[inset_0_0_40px_rgba(0,0,0,0.98)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Illuminated Haunted Manor Interior at Z = +1px */}
          <InteriorCorridorBackdrop
            accentHex="#fb923c"
            label="Manor Hall"
            sublabel="9 Rooms Inside"
          />

          {/* Center Seam Golden Light Leak */}
          <motion.div
            animate={{
              opacity: opening ? 1 : hovered ? 0.85 : 0.3,
              scaleX: opening ? 2.8 : hovered ? 1.5 : 1,
            }}
            transition={{ duration: 0.35 }}
            style={{ transform: 'translateZ(2px)' }}
            className="absolute inset-y-4 left-1/2 -translate-x-1/2 w-2.5 rounded-full blur-sm pointer-events-none bg-orange-300/90"
          />

          {/* Positive-Z Pivot Container (translateZ(380px) scale(0.7625)) */}
          <div
            className="relative w-full h-full flex"
            style={{
              transform: 'translateZ(380px) scale(0.7625)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* LEFT OAK DOOR LEAF */}
            <motion.div
              animate={{ rotateY: leftSwing }}
              transition={{
                duration: opening ? 1.15 : 0.34,
                delay: opening ? 0.24 : 0,
                ease: [0.4, 0.04, 0.2, 1],
              }}
              style={{
                ...OAK_SURFACE_STYLE,
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
              className="relative w-1/2 h-full rounded-tl-[4.7rem] sm:rounded-tl-[6.5rem] rounded-bl-lg border border-amber-200/25 border-r-black/80 p-2.5 sm:p-3.5 flex flex-col justify-between shadow-2xl"
            >
              {/* Solid 3D Wood Thickness Slab on Center Edge */}
              <div
                aria-hidden="true"
                className="absolute inset-y-2 right-0 w-3.5 bg-gradient-to-b from-[#553827] via-[#352015] to-[#1a0f0a] border-y border-amber-100/25 pointer-events-none"
                style={{
                  transform: 'rotateY(-90deg) translateX(7px)',
                  transformOrigin: 'right center',
                }}
              />
              <IronHinges side="left" compact />

              <div className="mt-5 sm:mt-8 h-2/5 rounded-tl-[3.2rem] rounded-tr-md rounded-b-md bg-black/45 border border-amber-200/15 shadow-inner flex items-center justify-center pl-2">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-400/85 shadow-[0_0_12px_rgba(251,146,60,0.85)]" />
              </div>

              {/* Left Door Brass Pull & Ring Handle */}
              <div className="flex items-center justify-end pr-1">
                <motion.div
                  animate={{ rotate: opening ? -32 : hovered ? -12 : 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ ...BRASS_HANDLE_STYLE, transformOrigin: 'top center' }}
                  className="w-4 h-8 sm:h-10 rounded-full border border-amber-100/50 shadow-[0_0_14px_rgba(251,146,60,0.55)]"
                />
              </div>

              <div className="h-1/3 rounded-md bg-black/45 border border-amber-200/15 shadow-inner flex items-center justify-center pl-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-300">
                  Push
                </span>
              </div>
            </motion.div>

            {/* RIGHT OAK DOOR LEAF */}
            <motion.div
              animate={{ rotateY: rightSwing }}
              transition={{
                duration: opening ? 1.15 : 0.34,
                delay: opening ? 0.24 : 0,
                ease: [0.4, 0.04, 0.2, 1],
              }}
              style={{
                ...OAK_SURFACE_STYLE,
                transformOrigin: 'right center',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
              className="relative w-1/2 h-full rounded-tr-[4.7rem] sm:rounded-tr-[6.5rem] rounded-br-lg border border-amber-200/25 border-l-black/80 p-2.5 sm:p-3.5 flex flex-col justify-between shadow-2xl"
            >
              {/* Solid 3D Wood Thickness Slab on Center Edge */}
              <div
                aria-hidden="true"
                className="absolute inset-y-2 left-0 w-3.5 bg-gradient-to-b from-[#553827] via-[#352015] to-[#1a0f0a] border-y border-amber-100/25 pointer-events-none"
                style={{
                  transform: 'rotateY(90deg) translateX(-7px)',
                  transformOrigin: 'left center',
                }}
              />
              <IronHinges side="right" compact />

              <div className="mt-5 sm:mt-8 h-2/5 rounded-tr-[3.2rem] rounded-tl-md rounded-b-md bg-black/45 border border-amber-200/15 shadow-inner flex items-center justify-center pr-2">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-400/85 shadow-[0_0_12px_rgba(251,146,60,0.85)]" />
              </div>

              {/* Right Door Brass Pull & Ring Handle */}
              <div className="flex items-center justify-start pl-1">
                <motion.div
                  animate={{ rotate: opening ? 32 : hovered ? 12 : 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ ...BRASS_HANDLE_STYLE, transformOrigin: 'top center' }}
                  className="w-4 h-8 sm:h-10 rounded-full border border-amber-100/50 shadow-[0_0_14px_rgba(251,146,60,0.55)]"
                />
              </div>

              <div className="h-1/3 rounded-md bg-black/45 border border-amber-200/15 shadow-inner flex items-center justify-center pr-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange-200 group-hover:text-orange-100 font-semibold">
                  Enter
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Carved Stone Manor Threshold Sill */}
        <div className="mt-2 h-2.5 w-full rounded bg-gradient-to-b from-zinc-600/60 to-zinc-950 border-t border-white/20" />
      </div>

      {/* Floor Amber Reflection Beneath Gateway Doors */}
      <div
        aria-hidden="true"
        className="w-60 sm:w-80 h-4 mx-auto -mt-1.5 rounded-full blur-lg bg-orange-400/40 group-hover:bg-orange-400/70 transition-colors pointer-events-none"
      />
    </button>
  )
}
