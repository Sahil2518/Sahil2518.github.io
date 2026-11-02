import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import graveyardImg from '../assets/backgrounds/night_graveyard.jpg'
import mansionImg from '../assets/backgrounds/haunted_mansion_inside.jpg'
import forestImg from '../assets/backgrounds/horrific_forest.jpg'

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
    badge: string
    flashlightColor: string
  }
> = {
  graveyard: {
    name: 'Night Graveyard',
    icon: '🪦',
    image: graveyardImg,
    badge: 'Ancient Cemetery & Moonlit Tombstones',
    flashlightColor: 'rgba(249, 115, 22, 0.15)',
  },
  mansion: {
    name: 'Haunted House Inside',
    icon: '🏚️',
    image: mansionImg,
    badge: 'Decaying Victorian Hall & Peeling Walls',
    flashlightColor: 'rgba(245, 158, 11, 0.16)',
  },
  forest: {
    name: 'Horrific Forest',
    icon: '🌲',
    image: forestImg,
    badge: 'Ancient Twisted Jungle & Creeping Fog',
    flashlightColor: 'rgba(16, 185, 129, 0.15)',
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

  // Lightning flashes occasionally (every 18-28 seconds)
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>
    const triggerLightning = () => {
      setLightning(true)
      setTimeout(() => setLightning(false), 90)
      setTimeout(() => {
        setLightning(true)
        setTimeout(() => setLightning(false), 140)
      }, 180)

      const nextDelay = 18000 + Math.random() * 12000
      timeoutId = setTimeout(triggerLightning, nextDelay)
    }

    timeoutId = setTimeout(triggerLightning, 14000)
    return () => clearTimeout(timeoutId)
  }, [])

  const setEnv = (env: EnvironmentType) => {
    setCurrentEnv(env)
    onEnvironmentChange?.(env)
  }

  const activeConfig = BACKGROUND_CONFIGS[currentEnv]

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* ── Real High-Definition Photographic Background Image ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentEnv}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Real Photo Element with subtle cinematic drift */}
          <motion.img
            src={activeConfig.image}
            alt={activeConfig.name}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ repeat: Infinity, duration: 25, ease: 'easeInOut' }}
            className="w-full h-full object-cover object-center filter brightness-95 contrast-105"
          />

          {/* Gentle cinematic tint so the real photo is completely visible while text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/50 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(6,3,9,0.6)_98%)] pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* ── Lightning Strike Ambient Sky Illumination ── */}
      <div
        className={`absolute inset-0 bg-white/25 transition-opacity duration-75 pointer-events-none z-10 ${
          lightning ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* ── Interactive Lantern / Flashlight Beam Tracking Cursor ── */}
      <div
        className="absolute pointer-events-none z-15 transition-transform duration-75 ease-out"
        style={{
          width: '800px',
          height: '800px',
          left: `${mousePos.x - 400}px`,
          top: `${mousePos.y - 400}px`,
          background: `radial-gradient(circle, ${activeConfig.flashlightColor} 0%, rgba(255, 255, 255, 0.04) 40%, transparent 75%)`,
          willChange: 'left, top',
        }}
      />

      {/* ── Low-Lying Atmospheric Ground Fog ── */}
      <motion.div
        animate={{ x: [-80, 80, -80] }}
        transition={{ repeat: Infinity, duration: 20, ease: 'easeInOut' }}
        className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black/80 via-purple-950/20 to-transparent blur-2xl z-12 pointer-events-none"
      />

      {/* ── Corner Gothic Spiderwebs ── */}
      <div className="absolute top-0 left-0 w-44 h-44 opacity-40 pointer-events-none z-20">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-zinc-300 stroke-[0.9]">
          <path d="M0,0 Q35,5 70,0 M0,0 Q5,35 0,70 M0,0 L70,70 M0,0 L35,80 M0,0 L80,35" />
          <path d="M0,20 Q15,18 20,0 M0,40 Q28,38 40,0 M0,60 Q42,56 60,0 M0,80 Q56,76 80,0" />
          <path d="M15,15 Q25,25 35,15 M30,30 Q45,45 60,30 M45,45 Q65,65 85,45" />
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-44 h-44 opacity-40 pointer-events-none z-20 scale-x-[-1]">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-zinc-300 stroke-[0.9]">
          <path d="M0,0 Q35,5 70,0 M0,0 Q5,35 0,70 M0,0 L70,70 M0,0 L35,80 M0,0 L80,35" />
          <path d="M0,20 Q15,18 20,0 M0,40 Q28,38 40,0 M0,60 Q42,56 60,0 M0,80 Q56,76 80,0" />
          <path d="M15,15 Q25,25 35,15 M30,30 Q45,45 60,30 M45,45 Q65,65 85,45" />
        </svg>
      </div>

      {/* ── Real Background Environment Switcher Pill (Bottom Left) ── */}
      <div className="fixed bottom-6 left-6 z-40 pointer-events-auto flex items-center gap-1.5 p-1.5 rounded-2xl bg-black/85 border border-orange-500/40 backdrop-blur-xl shadow-[0_0_30px_rgba(249,115,22,0.35)]">
        <span className="text-[10px] font-mono text-zinc-300 uppercase tracking-widest px-2 font-bold hidden sm:inline">
          Real Scene:
        </span>
        <button
          onClick={() => setEnv('graveyard')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
            currentEnv === 'graveyard'
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-extrabold shadow-[0_0_15px_rgba(249,115,22,0.6)]'
              : 'text-zinc-300 hover:text-white hover:bg-zinc-900/80'
          }`}
          title="Real Night Graveyard with tombstones and moonlit fog"
        >
          <span>🪦 Graveyard</span>
        </button>
        <button
          onClick={() => setEnv('mansion')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
            currentEnv === 'mansion'
              ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white font-extrabold shadow-[0_0_15px_rgba(168,85,247,0.6)]'
              : 'text-zinc-300 hover:text-white hover:bg-zinc-900/80'
          }`}
          title="Real Haunted House Inside with decaying staircase and wallpaper"
        >
          <span>🏚️ Haunted House Inside</span>
        </button>
        <button
          onClick={() => setEnv('forest')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
            currentEnv === 'forest'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 font-extrabold shadow-[0_0_15px_rgba(16,185,129,0.6)]'
              : 'text-zinc-300 hover:text-white hover:bg-zinc-900/80'
          }`}
          title="Real Horrific Forest with massive ancient trees and thick fog"
        >
          <span>🌲 Horrific Forest</span>
        </button>
      </div>
    </div>
  )
}
