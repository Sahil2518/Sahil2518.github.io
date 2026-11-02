import React, { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseRadius: number
  alpha: number
  pulseSpeed: number
}

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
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

    // Mouse coordinates
    let mouseX = -1000
    let mouseY = -1000
    let isHovering = false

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

    // Scroll speed reaction
    let lastScrollY = window.scrollY
    let scrollVelocity = 0

    const handleScroll = () => {
      const currentScroll = window.scrollY
      scrollVelocity = (currentScroll - lastScrollY) * 0.15
      lastScrollY = currentScroll
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Generate nodes
    const particleCount = Math.min(Math.floor((width * height) / 18000), 75)
    const particles: Particle[] = []

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        baseRadius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      })
    }

    // Main Render Loop
    let time = 0
    const render = () => {
      time += 0.02
      ctx.clearRect(0, 0, width, height)

      // Decay scroll velocity smoothly
      scrollVelocity *= 0.92

      // Draw and update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Natural floating + scroll drift
        p.x += p.vx
        p.y += p.vy - scrollVelocity

        // Screen boundary wrap
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        // Mouse gravity interaction
        if (isHovering) {
          const dx = mouseX - p.x
          const dy = mouseY - p.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            const force = (1 - dist / 150) * 0.8
            p.x += (dx / dist) * force
            p.y += (dy / dist) * force
          }
        }

        // Pulse radius slightly
        p.radius = p.baseRadius + Math.sin(time + i) * 0.5

        // Draw particle node
        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(p.radius, 0.5), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha * 0.8})`
        ctx.shadowBlur = 8
        ctx.shadowColor = 'rgba(56, 189, 248, 0.5)'
        ctx.fill()
        ctx.shadowBlur = 0

        // Connect nearby nodes with glowing filaments
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 120) {
            const edgeAlpha = (1 - dist / 120) * 0.25 * p.alpha
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(34, 211, 238, ${edgeAlpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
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
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
      style={{ willChange: 'transform' }}
    />
  )
}
