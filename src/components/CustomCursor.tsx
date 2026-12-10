import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

interface CustomCursorProps {
  enabled?: boolean
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ enabled = true }) => {
  const [visible, setVisible] = useState(false)
  const [hoveredText, setHoveredText] = useState<string | null>(null)
  const [isPointer, setIsPointer] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springOuter = { damping: 24, stiffness: 260 }
  const springTrail = { damping: 18, stiffness: 130 }
  const x = useSpring(cursorX, springOuter)
  const y = useSpring(cursorY, springOuter)
  const trailX = useSpring(cursorX, springTrail)
  const trailY = useSpring(cursorY, springTrail)

  useEffect(() => {
    if (!enabled) {
      setVisible(false)
      return
    }
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setVisible(true)

      const target = e.target as HTMLElement | null
      if (!target) return
      const clickable = target.closest('a, button, input, textarea, [data-cursor], [data-cursor-text]')
      setIsPointer(!!clickable)

      const customText = target.closest('[data-cursor-text]')?.getAttribute('data-cursor-text')
      setHoveredText(customText || null)
    }

    const handleMouseLeave = () => setVisible(false)
    const handleMouseEnter = () => setVisible(true)
    const handleMouseDown = () => setIsPressed(true)
    const handleMouseUp = () => setIsPressed(false)

    window.addEventListener('mousemove', moveCursor, { passive: true })
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [cursorX, cursorY, enabled])

  if (!enabled || !visible) return null

  const ringSize = hoveredText ? 84 : isPointer ? 46 : 30

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[60]">
      {/* Lagging Spectral Aura Halo */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-purple-500/35 pointer-events-none"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          width: ringSize + 14,
          height: ringSize + 14,
          scale: isPressed ? 0.85 : 1,
          transition: 'width 0.22s ease, height 0.22s ease',
        }}
      />

      {/* Primary Ember Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-orange-400/70 flex items-center justify-center pointer-events-none backdrop-blur-[1px]"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          width: ringSize,
          height: ringSize,
          scale: isPressed ? 0.78 : 1,
          backgroundColor: hoveredText
            ? 'rgba(249, 115, 22, 0.16)'
            : isPointer
            ? 'rgba(249, 115, 22, 0.1)'
            : 'transparent',
          boxShadow: isPointer
            ? '0 0 24px rgba(249, 115, 22, 0.35)'
            : '0 0 12px rgba(249, 115, 22, 0.15)',
          transition: 'width 0.2s, height 0.2s, background-color 0.2s, box-shadow 0.2s',
        }}
      >
        {hoveredText && (
          <span className="text-[9px] font-mono font-extrabold tracking-wider text-orange-200 text-center uppercase px-1 leading-tight">
            {hoveredText}
          </span>
        )}
      </motion.div>

      {/* Inner Pin-point Glowing Ember Core */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-orange-400 pointer-events-none shadow-[0_0_12px_#f97316]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          scale: isPressed ? 1.5 : 1,
        }}
      />
    </div>
  )
}
