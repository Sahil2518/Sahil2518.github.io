import React, { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

interface AnimatedCounterProps {
  value: string
  className?: string
  duration?: number
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  className = '',
  duration = 1400
}) => {
  const ref = useRef<HTMLSpanElement | null>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [displayValue, setDisplayValue] = useState('0')

  useEffect(() => {
    if (!isInView) return

    // Extract numeric portion and prefix/suffix
    const match = value.match(/^([^0-9.]*)([0-9.]+)(.*)$/)
    if (!match) {
      setDisplayValue(value)
      return
    }

    const prefix = match[1] || ''
    const targetNum = parseFloat(match[2])
    const suffix = match[3] || ''
    const isDecimal = match[2].includes('.')
    const decimalPlaces = isDecimal ? match[2].split('.')[1].length : 0

    let startTimestamp: number | null = null

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      
      // EaseOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      const current = targetNum * ease

      setDisplayValue(
        `${prefix}${current.toFixed(decimalPlaces)}${suffix}`
      )

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setDisplayValue(value)
      }
    }

    requestAnimationFrame(step)
  }, [isInView, value, duration])

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  )
}
