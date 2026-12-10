import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion'
import graveyardImg from '../assets/backgrounds/night_graveyard.jpg'
import mansionImg from '../assets/backgrounds/haunted_mansion_inside.jpg'
import forestImg from '../assets/backgrounds/horrific_forest.jpg'

export type EnvironmentType = 'graveyard' | 'mansion' | 'forest'

interface HorrificEnvironmentBackgroundProps {
  environment?: EnvironmentType
  tintClass?: string
}

const SCENE_IMAGES: Record<EnvironmentType, { name: string; image: string; glowColor: string }> = {
  graveyard: {
    name: 'Moonlit Estate Grounds',
    image: graveyardImg,
    glowColor: 'rgba(251, 146, 60, 0.09)',
  },
  mansion: {
    name: 'Inside the Old Hall',
    image: mansionImg,
    glowColor: 'rgba(245, 158, 11, 0.1)',
  },
  forest: {
    name: 'Deep Misty Woods',
    image: forestImg,
    glowColor: 'rgba(52, 211, 153, 0.09)',
  },
}

export const HorrificEnvironmentBackground: React.FC<HorrificEnvironmentBackgroundProps> = ({
  environment = 'graveyard',
  tintClass = 'from-[#060409]/65 via-[#060409]/35 to-[#060409]/80',
}) => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })

  const { scrollY } = useScroll()
  const scrollShiftY = useTransform(scrollY, [0, 1200], [0, -28])

  const rawParallaxX = useMotionValue(0)
  const rawParallaxY = useMotionValue(0)
  const parallaxX = useSpring(rawParallaxX, { stiffness: 32, damping: 24 })
  const parallaxY = useSpring(rawParallaxY, { stiffness: 32, damping: 24 })

  useEffect(() => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      rawParallaxX.set((e.clientX / window.innerWidth - 0.5) * -16)
      rawParallaxY.set((e.clientY / window.innerHeight - 0.5) * -12)
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [rawParallaxX, rawParallaxY])

  const activeConfig = SCENE_IMAGES[environment]

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Real Photographic Chamber Backdrop with Entering-Room Scale Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={environment}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <motion.div
            style={{ x: parallaxX, y: parallaxY }}
            className="absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)]"
          >
            <motion.img
              src={activeConfig.image}
              alt={activeConfig.name}
              style={{ y: scrollShiftY }}
              animate={{ scale: [1.02, 1.05, 1.02] }}
              transition={{ repeat: Infinity, duration: 32, ease: 'easeInOut' }}
              className="w-full h-full object-cover object-center filter brightness-[0.86] contrast-[1.06]"
            />
          </motion.div>

          {/* Chamber Atmosphere Tint & Vignette */}
          <div className={`absolute inset-0 bg-gradient-to-b ${tintClass} transition-colors duration-700 pointer-events-none`} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_36%,rgba(6,4,9,0.78)_98%)] pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Soft Cursor Lantern Light */}
      <div
        className="cursor-lantern absolute pointer-events-none z-10 transition-transform duration-100 ease-out"
        style={{
          width: '680px',
          height: '680px',
          left: `${mousePos.x - 340}px`,
          top: `${mousePos.y - 340}px`,
          background: `radial-gradient(circle, ${activeConfig.glowColor} 0%, rgba(255, 255, 255, 0.02) 38%, transparent 70%)`,
          willChange: 'left, top',
        }}
      />

      {/* Subtle Ground Mist */}
      <motion.div
        animate={{ x: [-50, 50, -50] }}
        transition={{ repeat: Infinity, duration: 26, ease: 'easeInOut' }}
        className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#060409]/85 via-zinc-950/20 to-transparent blur-2xl z-10 pointer-events-none"
      />

      {/* Fine Film Grain */}
      <div className="absolute inset-0 film-grain opacity-20 pointer-events-none z-10" />
    </div>
  )
}
