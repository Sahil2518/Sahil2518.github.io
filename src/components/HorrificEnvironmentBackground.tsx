import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion'
import { Sparkles, Moon, Landmark, Trees } from 'lucide-react'
import graveyardImg from '../assets/backgrounds/night_graveyard.jpg'
import mansionImg from '../assets/backgrounds/haunted_mansion_inside.jpg'
import forestImg from '../assets/backgrounds/horrific_forest.jpg'

export type EnvironmentType = 'graveyard' | 'mansion' | 'forest'

interface HorrificEnvironmentBackgroundProps {
  environment?: EnvironmentType
  onEnvironmentChange?: (env: EnvironmentType) => void
  fxEnabled?: boolean
  onToggleFx?: () => void
}

const BACKGROUND_CONFIGS: Record<
  EnvironmentType,
  {
    name: string
    shortLabel: string
    image: string
    flashlightColor: string
    auroraLeft: string
    auroraRight: string
  }
> = {
  graveyard: {
    name: 'Night Graveyard',
    shortLabel: 'Graveyard',
    image: graveyardImg,
    flashlightColor: 'rgba(251, 146, 60, 0.11)',
    auroraLeft: 'bg-orange-600/10',
    auroraRight: 'bg-stone-500/10',
  },
  mansion: {
    name: 'Haunted Mansion',
    shortLabel: 'Mansion',
    image: mansionImg,
    flashlightColor: 'rgba(245, 158, 11, 0.12)',
    auroraLeft: 'bg-amber-600/10',
    auroraRight: 'bg-zinc-600/10',
  },
  forest: {
    name: 'Horrific Forest',
    shortLabel: 'Forest',
    image: forestImg,
    flashlightColor: 'rgba(52, 211, 153, 0.1)',
    auroraLeft: 'bg-emerald-700/10',
    auroraRight: 'bg-teal-700/10',
  },
}

const SCENE_OPTIONS: { id: EnvironmentType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'graveyard', label: 'Graveyard', icon: Moon },
  { id: 'mansion', label: 'Mansion', icon: Landmark },
  { id: 'forest', label: 'Forest', icon: Trees },
]

export const HorrificEnvironmentBackground: React.FC<HorrificEnvironmentBackgroundProps> = ({
  environment = 'graveyard',
  onEnvironmentChange,
  fxEnabled = true,
  onToggleFx,
}) => {
  const [currentEnv, setCurrentEnv] = useState<EnvironmentType>(environment)
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })
  const [lightning, setLightning] = useState(false)

  const { scrollY } = useScroll()
  const scrollShiftY = useTransform(scrollY, [0, 1200], [0, -36])

  const rawParallaxX = useMotionValue(0)
  const rawParallaxY = useMotionValue(0)
  const parallaxX = useSpring(rawParallaxX, { stiffness: 35, damping: 24 })
  const parallaxY = useSpring(rawParallaxY, { stiffness: 35, damping: 24 })

  useEffect(() => {
    setCurrentEnv(environment)
  }, [environment])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      if (fxEnabled) {
        const normX = (e.clientX / window.innerWidth - 0.5) * -18
        const normY = (e.clientY / window.innerHeight - 0.5) * -14
        rawParallaxX.set(normX)
        rawParallaxY.set(normY)
      } else {
        rawParallaxX.set(0)
        rawParallaxY.set(0)
      }
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [fxEnabled, rawParallaxX, rawParallaxY])

  // Subtle distant lightning flicker
  useEffect(() => {
    if (!fxEnabled) {
      setLightning(false)
      return
    }
    let timeoutId: ReturnType<typeof setTimeout>
    const triggerLightning = () => {
      setLightning(true)
      setTimeout(() => setLightning(false), 75)
      setTimeout(() => {
        setLightning(true)
        setTimeout(() => setLightning(false), 110)
      }, 170)

      const nextDelay = 18000 + Math.random() * 14000
      timeoutId = setTimeout(triggerLightning, nextDelay)
    }

    timeoutId = setTimeout(triggerLightning, 14000)
    return () => clearTimeout(timeoutId)
  }, [fxEnabled])

  const setEnv = (env: EnvironmentType) => {
    setCurrentEnv(env)
    onEnvironmentChange?.(env)
  }

  const activeConfig = BACKGROUND_CONFIGS[currentEnv]

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* ── Real Photographic Background with Scroll + Pointer Parallax ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentEnv}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <motion.div
            style={fxEnabled ? { x: parallaxX, y: parallaxY } : undefined}
            className="absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)]"
          >
            <motion.img
              src={activeConfig.image}
              alt={activeConfig.name}
              style={fxEnabled ? { y: scrollShiftY } : undefined}
              animate={fxEnabled ? { scale: [1.03, 1.06, 1.03] } : { scale: 1.03 }}
              transition={{ repeat: Infinity, duration: 30, ease: 'easeInOut' }}
              className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.06]"
            />
          </motion.div>

          {/* Architectural Dark Wash */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#060409]/60 via-[#060409]/35 to-[#060409]/75 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(6,4,9,0.72)_98%)] pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* ── Subtle Ambient Lighting Orbs ── */}
      {fxEnabled && (
        <>
          <motion.div
            animate={{ opacity: [0.35, 0.6, 0.35] }}
            transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
            className={`absolute -top-32 -left-24 w-[480px] h-[480px] ${activeConfig.auroraLeft} blur-[140px] rounded-full pointer-events-none`}
          />
          <motion.div
            animate={{ opacity: [0.3, 0.55, 0.3] }}
            transition={{ repeat: Infinity, duration: 13, ease: 'easeInOut' }}
            className={`absolute -bottom-32 -right-24 w-[480px] h-[480px] ${activeConfig.auroraRight} blur-[140px] rounded-full pointer-events-none`}
          />
        </>
      )}

      {/* ── Subtle Sky Lightning Wash ── */}
      <div
        className={`absolute inset-0 bg-white/15 transition-opacity duration-75 pointer-events-none z-10 ${
          lightning ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* ── Soft Cursor Lantern Glow ── */}
      {fxEnabled && (
        <div
          className="absolute pointer-events-none z-15 transition-transform duration-100 ease-out"
          style={{
            width: '720px',
            height: '720px',
            left: `${mousePos.x - 360}px`,
            top: `${mousePos.y - 360}px`,
            background: `radial-gradient(circle, ${activeConfig.flashlightColor} 0%, rgba(255, 255, 255, 0.025) 38%, transparent 72%)`,
            willChange: 'left, top',
          }}
        />
      )}

      {/* ── Subtle Ground Mist ── */}
      {fxEnabled && (
        <motion.div
          animate={{ x: [-60, 60, -60] }}
          transition={{ repeat: Infinity, duration: 24, ease: 'easeInOut' }}
          className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#060409]/85 via-zinc-950/25 to-transparent blur-2xl z-12 pointer-events-none"
        />
      )}

      {/* ── Fine Cinematic Film Grain ── */}
      <div className="absolute inset-0 film-grain opacity-25 pointer-events-none z-14" />
      </div>

      {/* ── Sleek Scene & FX Switcher Dock (Top-Level z-40 Stacking Context) ── */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 pointer-events-auto flex items-center gap-1 p-1 rounded-full bg-[#09070d]/90 border border-white/12 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.75)] select-none">
        {SCENE_OPTIONS.map((opt) => {
          const Icon = opt.icon
          const isActive = currentEnv === opt.id
          return (
            <button
              key={opt.id}
              onClick={() => setEnv(opt.id)}
              className={`relative px-3 py-1.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1.5 ${
                isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title={`Switch scene to ${opt.label}`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSceneTab"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                />
              )}
              <Icon className={`w-3.5 h-3.5 relative z-10 ${isActive ? 'text-orange-400' : 'text-zinc-500'}`} />
              <span className="relative z-10 hidden sm:inline">{opt.label}</span>
            </button>
          )
        })}

        {onToggleFx && (
          <>
            <div className="w-px h-4 bg-white/10 mx-0.5" />
            <button
              onClick={onToggleFx}
              className={`px-2.5 py-1.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1.5 ${
                fxEnabled
                  ? 'text-orange-300 bg-orange-500/10'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title="Toggle parallax, atmospheric embers, and 3D tilt"
            >
              <Sparkles className="w-3 h-3" />
              <span className="hidden sm:inline">{fxEnabled ? 'Motion' : 'Static'}</span>
            </button>
          </>
        )}
      </div>
    </>
  )
}
