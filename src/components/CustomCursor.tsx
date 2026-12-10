import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

interface CustomCursorProps {
  enabled?: boolean
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ enabled = true }) => {
  const [visible, setVisible] = useState(false)
  const [isPointer, setIsPointer] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springOuter = { damping: 28, stiffness: 320, mass: 0.45 }
  const x = useSpring(cursorX, springOuter)
  const y = useSpring(cursorY, springOuter)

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

  const ringSize = isPointer ? 38 : 22

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[60]">
      {/* Precision Hairline Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
          width: ringSize,
          height: ringSize,
          scale: isPressed ? 0.8 : 1,
          border: isPointer
            ? '1px solid rgba(251, 146, 60, 0.55)'
            : '1px solid rgba(255, 255, 255, 0.22)',
          backgroundColor: isPointer ? 'rgba(251, 146, 60, 0.06)' : 'transparent',
          transition: 'width 0.22s cubic-bezier(0.22, 1, 0.36, 1), height 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s, background-color 0.2s',
        }}
      />

      {/* Exact Focal Point Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          scale: isPressed ? 1.4 : isPointer ? 0.7 : 1,
          backgroundColor: isPointer ? '#fb923c' : '#fafafa',
          transition: 'background-color 0.2s ease',
        }}
      />
    </div>
  )
}
