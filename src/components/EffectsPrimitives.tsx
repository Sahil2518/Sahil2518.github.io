import React, { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useSpring, useInView } from 'framer-motion'

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface MagneticWrapperProps {
  children: React.ReactNode
  strength?: number
  className?: string
}

/**
 * Refined magnetic pull toward pointer with taut spring tension.
 */
export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  strength = 0.2,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const springConfig = { stiffness: 360, damping: 24, mass: 0.45 }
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

interface MaskedRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  bidirectional?: boolean
  immediate?: boolean
}

/**
 * Editorial baseline clip reveal.
 * Observes the stationary outer wrapper so IntersectionObserver never gets
 * trapped by the translated child inside `overflow-hidden`.
 */
export const MaskedReveal: React.FC<MaskedRevealProps> = ({
  children,
  delay = 0,
  className = '',
  bidirectional = true,
  immediate = false,
}) => {
  const outerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(outerRef, {
    once: !bidirectional,
    amount: 0.05,
  })
  const shouldShow = immediate || isInView

  return (
    <div ref={outerRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0.001 }}
        animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0.001 }}
        transition={{
          duration: 0.72,
          delay: shouldShow ? delay : 0,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}

interface ScrambleTextProps {
  text: string
  className?: string
  triggerOnHover?: boolean
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

/**
 * Crisp technical coordinate decode effect for labels/metadata.
 */
export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  triggerOnHover = false,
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
            if (char === ' ' || char === '·' || char === '/') return char
            if (idx < iteration) return text[idx]
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join('')
      )

      iteration += Math.max(0.75, totalLength / 18)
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
