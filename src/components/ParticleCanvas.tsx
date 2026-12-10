import React, { useEffect, useRef } from 'react'
import type { EnvironmentType } from './HorrificEnvironmentBackground'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseRadius: number
  alpha: number
  colorRgb: string
}

interface ClickSpark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  colorRgb: string
}

interface ClickRipple {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
  colorRgb: string
}

interface ParticleCanvasProps {
  environment?: EnvironmentType
  enabled?: boolean
}

const PALETTES: Record<EnvironmentType, { primary: string; secondary: string; line: string }> = {
  graveyard: {
    primary: '249, 115, 22', // Ember Orange
    secondary: '168, 85, 247', // Spectral Purple
    line: '249, 115, 22',
  },
  mansion: {
    primary: '245, 158, 11', // Candle Gold
    secondary: '192, 132, 252', // Ectoplasm Violet
    line: '245, 158, 11',
  },
  forest: {
    primary: '16, 185, 129', // Bioluminescent Emerald
    secondary: '45, 212, 191', // Swamp Cyan
    line: '16, 185, 129',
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
    let isHovering = false

    const sparks: ClickSpark[] = []
    const ripples: ClickRipple[] = []

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      isHovering = true
    }

    const handleMouseLeave = () => {
      isHovering = false
      mouseX = -1000
      mouseY = -1000
    }

    const handleClick = (e: MouseEvent) => {
      const palette = PALETTES[envRef.current]
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 95,
        alpha: 0.55,
        colorRgb: palette.primary,
      })

      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4
        const speed = 1.8 + Math.random() * 3.4
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          life: 0,
          maxLife: 24 + Math.random() * 18,
          size: 1.5 + Math.random() * 2,
          colorRgb: i % 3 === 0 ? palette.secondary : palette.primary,
        })
      }
    }

    let lastScrollY = window.scrollY
    let scrollVelocity = 0

    const handleScroll = () => {
      const currentScroll = window.scrollY
      scrollVelocity = (currentScroll - lastScrollY) * 0.14
      lastScrollY = currentScroll
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('click', handleClick)
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Generate ambient embers & spectral motes
    const particleCount = Math.min(Math.floor((width * height) / 17000), 80)
    const particles: Particle[] = []
    const initialPalette = PALETTES[envRef.current]

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.15 - Math.random() * 0.45, // Gentle upward ember drift
        radius: Math.random() * 2 + 0.9,
        baseRadius: Math.random() * 2 + 0.9,
        alpha: Math.random() * 0.55 + 0.25,
        colorRgb: i % 3 === 0 ? initialPalette.secondary : initialPalette.primary,
      })
    }

    let time = 0
    const render = () => {
      time += 0.025
      ctx.clearRect(0, 0, width, height)
      scrollVelocity *= 0.92
      const palette = PALETTES[envRef.current]

      // 1. Update & Draw Ambient Embers + Constellation Filaments
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.colorRgb = i % 3 === 0 ? palette.secondary : palette.primary

        p.x += p.vx + Math.sin(time * 0.7 + i) * 0.12
        p.y += p.vy - scrollVelocity

        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < -10) p.y = height + 10
        if (p.y > height + 10) p.y = -10

        let nearCursorBoost = 0
        if (isHovering) {
          const dx = mouseX - p.x
          const dy = mouseY - p.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 170) {
            const force = (1 - dist / 170) * 0.75
            p.x += (dx / dist) * force
            p.y += (dy / dist) * force
            nearCursorBoost = (1 - dist / 170) * 0.5

            // Connect node directly to cursor with subtle luminous filament
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mouseX, mouseY)
            ctx.strokeStyle = `rgba(${palette.line}, ${(1 - dist / 170) * 0.22})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        p.radius = p.baseRadius + Math.sin(time + i) * 0.45

        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(p.radius, 0.5), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.colorRgb}, ${Math.min(1, p.alpha * 0.85 + nearCursorBoost)})`
        ctx.shadowBlur = 10
        ctx.shadowColor = `rgba(${p.colorRgb}, 0.6)`
        ctx.fill()
        ctx.shadowBlur = 0

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 115) {
            const edgeAlpha = (1 - dist / 115) * 0.2 * p.alpha
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(${palette.line}, ${edgeAlpha})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }
      }

      // 2. Update & Draw Click Shockwave Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        r.radius += (r.maxRadius - r.radius) * 0.12
        r.alpha *= 0.91

        ctx.beginPath()
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${r.colorRgb}, ${r.alpha})`
        ctx.lineWidth = 1.5
        ctx.stroke()

        if (r.alpha < 0.02) {
          ripples.splice(i, 1)
        }
      }

      // 3. Update & Draw Click Ember Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.life++
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.95
        s.vy = s.vy * 0.95 + 0.06 // Slight gravity
        const progress = 1 - s.life / s.maxLife

        ctx.beginPath()
        ctx.arc(s.x, s.y, Math.max(0.4, s.size * progress), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.colorRgb}, ${progress})`
        ctx.shadowBlur = 8
        ctx.shadowColor = `rgba(${s.colorRgb}, 0.8)`
        ctx.fill()
        ctx.shadowBlur = 0

        if (s.life >= s.maxLife) {
          sparks.splice(i, 1)
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('click', handleClick)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[5] opacity-85"
      style={{ willChange: 'transform' }}
    />
  )
}
