import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HauntedEntitiesCanvas, type HauntedIntensity } from './HauntedEntitiesCanvas'

export type EnvironmentType = 'graveyard' | 'mansion' | 'forest'

interface HorrificEnvironmentBackgroundProps {
  environment?: EnvironmentType
  tintClass?: string
  intensity?: HauntedIntensity
  pulseNonce?: number
}

const SCENE_GLOW: Record<EnvironmentType, string> = {
  graveyard: 'rgba(251, 146, 60, 0.11)',
  mansion: 'rgba(245, 158, 11, 0.11)',
  forest: 'rgba(52, 211, 153, 0.1)',
}

export const HorrificEnvironmentBackground: React.FC<HorrificEnvironmentBackgroundProps> = ({
  environment = 'graveyard',
  tintClass = 'from-[#060409]/50 via-[#060409]/25 to-[#060409]/75',
  intensity = 'ambient',
  pulseNonce = 0,
}) => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })

  useEffect(() => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#050309]">
      {/* Fully Animated Haunted Skeletons, Ghosts & Procedural Silhouettes (No Static BG Images) */}
      <HauntedEntitiesCanvas
        environment={environment}
        intensity={intensity}
        pulseNonce={pulseNonce}
      />

      {/* Room Atmosphere Tint & Soft Edge Vignette */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${tintClass} transition-colors duration-700 pointer-events-none`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_42%,rgba(5,3,9,0.72)_100%)] pointer-events-none" />

      {/* Interactive Cursor Lantern Light */}
      <div
        className="cursor-lantern absolute pointer-events-none z-10 transition-transform duration-100 ease-out"
        style={{
          width: '680px',
          height: '680px',
          left: `${mousePos.x - 340}px`,
          top: `${mousePos.y - 340}px`,
          background: `radial-gradient(circle, ${SCENE_GLOW[environment]} 0%, rgba(255, 255, 255, 0.025) 38%, transparent 70%)`,
          willChange: 'left, top',
        }}
      />

      {/* Subtle Ground Mist */}
      <motion.div
        animate={{ x: [-50, 50, -50] }}
        transition={{ repeat: Infinity, duration: 26, ease: 'easeInOut' }}
        className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#050309]/85 via-zinc-950/20 to-transparent blur-2xl z-10 pointer-events-none"
      />

      {/* Fine Film Grain */}
      <div className="absolute inset-0 film-grain opacity-20 pointer-events-none z-10" />
    </div>
  )
}
