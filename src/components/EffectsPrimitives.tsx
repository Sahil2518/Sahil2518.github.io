import React, { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useSpring } from 'framer-motion'

interface MagneticWrapperProps {
  children: React.ReactNode
  strength?: number
  className?: string
}

/**
 * Pulls interactive elements subtly toward the cursor on hover with spring physics.
 */
export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  strength = 0.28,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const springConfig = { stiffness: 320, damping: 20, mass: 0.5 }
  const x = useSpring(0, springConfig)
  const y = useSpring(0, springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    x.set(offsetX * strength)
    y.set(offsetY * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

interface ScrambleTextProps {
  text: string
  className?: string
  triggerOnHover?: boolean
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*@'

/**
 * Decodes text with a crisp cyber/arcane scramble animation on mount and optional hover.
 */
export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  triggerOnHover = true,
}) => {
  const [display, setDisplay] = useState(text)
  const frameRef = useRef<number | null>(null)

  const runScramble = useCallback(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text)
      return
    }

    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    let iteration = 0
    const totalLength = text.length

    const animate = () => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' '
            if (idx < iteration) return text[idx]
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join('')
      )

      iteration += Math.max(0.45, totalLength / 26)
      if (iteration < totalLength) {
        frameRef.current = requestAnimationFrame(animate)
      } else {
        setDisplay(text)
      }
    }

    frameRef.current = requestAnimationFrame(animate)
  }, [text])

  useEffect(() => {
    runScramble()
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [runScramble])

  return (
    <span
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
    >
      {display}
    </span>
  )
}
