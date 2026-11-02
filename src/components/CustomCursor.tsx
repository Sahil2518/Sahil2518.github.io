import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export const CustomCursor: React.FC = () => {
  const [visible, setVisible] = useState(false)
  const [hoveredText, setHoveredText] = useState<string | null>(null)
  const [isPointer, setIsPointer] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 280 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    // Only enable custom cursor for non-touch devices with fine pointers
    if (window.matchMedia('(pointer: coarse)').matches) {
      return
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement
      const clickable = target.closest('a, button, input, textarea, [data-cursor]')
      setIsPointer(!!clickable)

      const customText = target.closest('[data-cursor-text]')?.getAttribute('data-cursor-text')
      setHoveredText(customText || null)
    }

    const handleMouseLeave = () => setVisible(false)
    const handleMouseEnter = () => setVisible(true)

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [cursorX, cursorY, visible])

  if (!visible) return null

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-50">
      {/* Outer Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-cyan-400/50 flex items-center justify-center pointer-events-none"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          width: hoveredText ? 80 : isPointer ? 48 : 28,
          height: hoveredText ? 80 : isPointer ? 48 : 28,
          backgroundColor: isPointer ? 'rgba(34, 211, 238, 0.08)' : 'transparent',
          boxShadow: isPointer ? '0 0 20px rgba(6, 182, 212, 0.25)' : 'none',
          transition: 'width 0.2s, height 0.2s, background-color 0.2s, box-shadow 0.2s'
        }}
      >
        {hoveredText && (
          <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-300 text-center uppercase">
            {hoveredText}
          </span>
        )}
      </motion.div>

      {/* Inner Pin-point Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-cyan-400 pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </div>
  )
}
