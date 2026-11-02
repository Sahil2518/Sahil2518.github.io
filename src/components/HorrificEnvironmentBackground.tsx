import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export type EnvironmentType = 'graveyard' | 'mansion' | 'forest'

interface HorrificEnvironmentBackgroundProps {
  environment?: EnvironmentType
  onEnvironmentChange?: (env: EnvironmentType) => void
}

const BACKGROUND_CONFIGS: Record<
  EnvironmentType,
  {
    name: string
    icon: string
    image: string
    accentGlow: string
    ambientColor: string
    flashlightColor: string
  }
> = {
  graveyard: {
    name: 'Night Graveyard',
    icon: '🪦',
    image: '/backgrounds/night_graveyard.jpg',
    accentGlow: 'from-orange-500/15 via-purple-600/10 to-transparent',
    ambientColor: 'rgba(6, 3, 10, 0.65)',
    flashlightColor: 'rgba(249, 115, 22, 0.1)',
  },
  mansion: {
    name: 'Haunted House Inside',
    icon: '🏚️',
    image: '/backgrounds/haunted_mansion_inside.jpg',
    accentGlow: 'from-amber-600/15 via-purple-700/10 to-transparent',
    ambientColor: 'rgba(8, 4, 10, 0.68)',
    flashlightColor: 'rgba(245, 158, 11, 0.12)',
  },
  forest: {
    name: 'Horrific Forest',
    icon: '🌲',
    image: '/backgrounds/horrific_forest.jpg',
    accentGlow: 'from-emerald-600/15 via-teal-700/10 to-transparent',
    ambientColor: 'rgba(3, 7, 4, 0.65)',
    flashlightColor: 'rgba(16, 185, 129, 0.1)',
  },
}

export const HorrificEnvironmentBackground: React.FC<HorrificEnvironmentBackgroundProps> = ({
  environment = 'graveyard',
  onEnvironmentChange,
}) => {
  const [currentEnv, setCurrentEnv] = useState<EnvironmentType>(environment)
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })
  const [lightning, setLightning] = useState(false)

  // Synchronize with external prop
  useEffect(() => {
    setCurrentEnv(environment)
  }, [environment])

  // Track cursor for interactive flashlight effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Spooky Thunder / Lightning Flashes at random intervals (every 16-28 seconds)
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>
    const triggerLightning = () => {
      setLightning(true)
      setTimeout(() => setLightning(false), 90)
      setTimeout(() => {
        setLightning(true)
        setTimeout(() => setLightning(false), 140)
      }, 180)

      const nextDelay = 16000 + Math.random() * 12000
      timeoutId = setTimeout(triggerLightning, nextDelay)
    }

    timeoutId = setTimeout(triggerLightning, 12000)
    return () => clearTimeout(timeoutId)
  }, [])

  const setEnv = (env: EnvironmentType) => {
    setCurrentEnv(env)
    onEnvironmentChange?.(env)
  }

  const activeConfig = BACKGROUND_CONFIGS[currentEnv]

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* ── Realistic Photographic Background Image Layer with Cinematic Drift ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentEnv}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {/* Real Photo with slow Ken-Burns breathing drift */}
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 28, ease: 'easeInOut' }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
            style={{
              backgroundImage: `url('${activeConfig.image}')`,
            }}
          />

          {/* Deep Cinematic Atmosphere & Contrast Vignette */}
          <div
            className="absolute inset-0 transition-colors duration-700"
            style={{
              backgroundColor: activeConfig.ambientColor,
            }}
          />

          {/* Dark Gradient Overlay for Maximum Text Legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#060309]/80 via-[#060309]/60 to-[#060309]/90" />
        </motion.div>
      </AnimatePresence>

      {/* ── Lightning Flash Illumination ── */}
      <div
        className={`absolute inset-0 bg-white/20 transition-opacity duration-75 pointer-events-none z-20 ${
          lightning ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* ── Interactive Lantern / Flashlight Beam Following Cursor ── */}
      <div
        className="absolute pointer-events-none z-25 transition-transform duration-75 ease-out"
        style={{
          width: '750px',
          height: '750px',
          left: `${mousePos.x - 375}px`,
          top: `${mousePos.y - 375}px`,
          background: `radial-gradient(circle, ${activeConfig.flashlightColor} 0%, rgba(255, 255, 255, 0.03) 35%, transparent 70%)`,
          willChange: 'left, top',
        }}
      />

      {/* ── Low-Lying Volumetric Ground Fog Waves ── */}
      <motion.div
        animate={{ x: [-100, 100, -100] }}
        transition={{ repeat: Infinity, duration: 22, ease: 'easeInOut' }}
        className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-[#060309]/95 via-purple-950/20 to-transparent blur-3xl z-15 pointer-events-none"
      />
      <motion.div
        animate={{ x: [100, -100, 100] }}
        transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
        className="absolute -bottom-6 inset-x-0 h-36 bg-gradient-to-t from-[#060309]/90 via-orange-950/15 to-transparent blur-2xl z-16 pointer-events-none"
      />

      {/* ── Corner Gothic Spiderwebs ── */}
      <div className="absolute top-0 left-0 w-44 h-44 opacity-30 pointer-events-none z-20">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-zinc-400 stroke-[0.8]">
          <path d="M0,0 Q35,5 70,0 M0,0 Q5,35 0,70 M0,0 L70,70 M0,0 L35,80 M0,0 L80,35" />
          <path d="M0,20 Q15,18 20,0 M0,40 Q28,38 40,0 M0,60 Q42,56 60,0 M0,80 Q56,76 80,0" />
          <path d="M15,15 Q25,25 35,15 M30,30 Q45,45 60,30 M45,45 Q65,65 85,45" />
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-44 h-44 opacity-30 pointer-events-none z-20 scale-x-[-1]">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-zinc-400 stroke-[0.8]">
          <path d="M0,0 Q35,5 70,0 M0,0 Q5,35 0,70 M0,0 L70,70 M0,0 L35,80 M0,0 L80,35" />
          <path d="M0,20 Q15,18 20,0 M0,40 Q28,38 40,0 M0,60 Q42,56 60,0 M0,80 Q56,76 80,0" />
          <path d="M15,15 Q25,25 35,15 M30,30 Q45,45 60,30 M45,45 Q65,65 85,45" />
        </svg>
      </div>

      {/* ── Subtle Environmental Edge Vignette ── */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(6,3,9,0.92)_98%)] pointer-events-none z-22" />

      {/* ── Atmosphere Environment Switcher Pill (Bottom Left) ── */}
      <div className="fixed bottom-6 left-6 z-40 pointer-events-auto flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#0a0512]/90 border border-orange-500/30 backdrop-blur-xl shadow-[0_0_25px_rgba(249,115,22,0.25)]">
        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest px-2 font-bold hidden sm:inline">
          Background:
        </span>
        <button
          onClick={() => setEnv('graveyard')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
            currentEnv === 'graveyard'
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-extrabold shadow-[0_0_15px_rgba(249,115,22,0.5)]'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
          }`}
          title="Real Night Graveyard with tombstones and mist"
        >
          <span>🪦 Graveyard</span>
        </button>
        <button
          onClick={() => setEnv('mansion')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
            currentEnv === 'mansion'
              ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white font-extrabold shadow-[0_0_15px_rgba(168,85,247,0.5)]'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
          }`}
          title="Real Haunted Mansion Inside with decaying architecture"
        >
          <span>🏚️ Haunted House Inside</span>
        </button>
        <button
          onClick={() => setEnv('forest')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
            currentEnv === 'forest'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 font-extrabold shadow-[0_0_15px_rgba(16,185,129,0.5)]'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
          }`}
          title="Real Horrific Forest with ancient trees and fog"
        >
          <span>🌲 Horrific Forest</span>
        </button>
      </div>
    </div>
  )
}
