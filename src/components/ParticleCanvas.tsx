import React, { useEffect, useRef } from 'react'
import type { EnvironmentType } from './HorrificEnvironmentBackground'

interface EmberMote {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseAlpha: number
  phase: number
  swayAmp: number
  swaySpeed: number
  depth: number // 0.3 (distant bokeh) to 1.0 (foreground sharp)
  isAccent: boolean
}

interface ParticleCanvasProps {
  environment?: EnvironmentType
  enabled?: boolean
}

const PALETTES: Record<EnvironmentType, { accent: string; warm: string }> = {
  graveyard: {
    accent: '251, 146, 60', // Warm ember orange
    warm: '228, 228, 231', // Pale moonlit ash
  },
  mansion: {
    accent: '245, 158, 11', // Candlelight gold
    warm: '254, 243, 199', // Dust mote ivory
  },
  forest: {
    accent: '52, 211, 153', // Subtle bioluminescent mist
    warm: '209, 250, 229', // Soft spore
  },
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  environment = 'graveyard',
  enabled = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const envRef = useRef<EnvironmentType>(environment)

  useEffect(() => {
    envRef.current = environment
  }, [environment])

  useEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)

    let mouseX = -1000
    let mouseY = -1000
    let mouseVx = 0
    let mouseVy = 0
    let lastMouseX = -1000
    let lastMouseY = -1000
    let isHovering = false

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (lastMouseX > -999) {
        mouseVx = (mouseX - lastMouseX) * 0.08
        mouseVy = (mouseY - lastMouseY) * 0.08
      }
      lastMouseX = mouseX
      lastMouseY = mouseY
      isHovering = true
    }

    const handleMouseLeave = () => {
      isHovering = false
      mouseX = -1000
      mouseY = -1000
      lastMouseX = -1000
      lastMouseY = -1000
    }

    let lastScrollY = window.scrollY
    let scrollVelocity = 0

    const handleScroll = () => {
      const currentScroll = window.scrollY
      scrollVelocity += (currentScroll - lastScrollY) * 0.09
      lastScrollY = currentScroll
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Layered depth-of-field atmospheric embers & drifting dust motes
    const moteCount = Math.min(Math.floor((width * height) / 22000), 65)
    const motes: EmberMote[] = []

    for (let i = 0; i < moteCount; i++) {
      const depth = 0.35 + Math.random() * 0.65
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25 * depth,
        vy: (-0.18 - Math.random() * 0.42) * depth,
        radius: (0.9 + Math.random() * 1.9) * depth,
        baseAlpha: (0.14 + Math.random() * 0.42) * depth,
        phase: Math.random() * Math.PI * 2,
        swayAmp: 0.15 + Math.random() * 0.35,
        swaySpeed: 0.4 + Math.random() * 0.7,
        depth,
        isAccent: i % 3 !== 0,
      })
    }

    let time = 0
    const render = () => {
      time += 0.016
      ctx.clearRect(0, 0, width, height)
      scrollVelocity *= 0.9
      mouseVx *= 0.88
      mouseVy *= 0.88
      const palette = PALETTES[envRef.current]

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i]

        // Organic rising drift + sinusoidal breeze
        m.x += m.vx + Math.sin(time * m.swaySpeed + m.phase) * m.swayAmp
        m.y += m.vy - scrollVelocity * m.depth

        // Gentle aerodynamic displacement near cursor (feels like air turbulence)
        if (isHovering) {
          const dx = m.x - mouseX
          const dy = m.y - mouseY
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 140 && dist > 1) {
            const falloff = 1 - dist / 140
            m.x += (dx / dist) * falloff * 0.65 + mouseVx * falloff * 0.45
            m.y += (dy / dist) * falloff * 0.65 + mouseVy * falloff * 0.45
          }
        }

        // Seamless screen wrap
        if (m.x < -15) m.x = width + 15
        if (m.x > width + 15) m.x = -15
        if (m.y < -15) m.y = height + 15
        if (m.y > height + 15) m.y = -15

        const flicker = 0.72 + Math.sin(time * 2.1 + m.phase) * 0.28
        const alpha = m.baseAlpha * flicker
        const rgb = m.isAccent ? palette.accent : palette.warm

        // Soft volumetric radial halo for realistic bokeh depth
        const glowRadius = m.radius * (m.depth < 0.6 ? 4.5 : 3.2)
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, glowRadius)
        grad.addColorStop(0, `rgba(${rgb}, ${alpha})`)
        grad.addColorStop(0.45, `rgba(${rgb}, ${alpha * 0.35})`)
        grad.addColorStop(1, `rgba(${rgb}, 0)`)

        ctx.beginPath()
        ctx.arc(m.x, m.y, glowRadius, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[5]"
      style={{ willChange: 'transform' }}
    />
  )
}
