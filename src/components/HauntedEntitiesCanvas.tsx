import React, { useEffect, useRef } from 'react'
import type { EnvironmentType } from './HorrificEnvironmentBackground'

export type HauntedIntensity = 'ambient' | 'surge'

interface HauntedEntitiesCanvasProps {
  environment: EnvironmentType
  intensity?: HauntedIntensity
  pulseNonce?: number
}

interface ThemeSpec {
  skyTop: string
  skyMid: string
  skyBottom: string
  moonGlow: string
  rayColor: string
  silhouetteColor: string
  silhouetteEdge: string
  ghostHead: string
  ghostTrail: string
  boneLit: string
  boneShadow: string
  eyeGlow: string
  wispRgb: string
}

const THEMES: Record<EnvironmentType, ThemeSpec> = {
  graveyard: {
    skyTop: '#040208',
    skyMid: '#0e0716',
    skyBottom: '#06030a',
    moonGlow: 'rgba(251, 146, 60, 0.14)',
    rayColor: 'rgba(251, 191, 36, 0.032)',
    silhouetteColor: '#07040d',
    silhouetteEdge: 'rgba(251, 146, 60, 0.14)',
    ghostHead: 'rgba(241, 245, 249, 0.5)',
    ghostTrail: '251, 146, 60',
    boneLit: '#f3ece2',
    boneShadow: '#42334d',
    eyeGlow: '#fb923c',
    wispRgb: '251, 146, 60',
  },
  mansion: {
    skyTop: '#050209',
    skyMid: '#130812',
    skyBottom: '#050309',
    moonGlow: 'rgba(245, 158, 11, 0.13)',
    rayColor: 'rgba(245, 158, 11, 0.036)',
    silhouetteColor: '#09050e',
    silhouetteEdge: 'rgba(245, 158, 11, 0.15)',
    ghostHead: 'rgba(248, 250, 252, 0.46)',
    ghostTrail: '192, 132, 252',
    boneLit: '#f5ede2',
    boneShadow: '#45304a',
    eyeGlow: '#f59e0b',
    wispRgb: '245, 158, 11',
  },
  forest: {
    skyTop: '#020709',
    skyMid: '#061417',
    skyBottom: '#030709',
    moonGlow: 'rgba(52, 211, 153, 0.12)',
    rayColor: 'rgba(52, 211, 153, 0.03)',
    silhouetteColor: '#040b0c',
    silhouetteEdge: 'rgba(52, 211, 153, 0.14)',
    ghostHead: 'rgba(220, 252, 238, 0.46)',
    ghostTrail: '52, 211, 153',
    boneLit: '#e5f0eb',
    boneShadow: '#223a3d',
    eyeGlow: '#34d399',
    wispRgb: '52, 211, 153',
  },
}

interface SpineNode {
  x: number
  y: number
}

interface GhostEntity {
  x: number
  y: number
  vx: number
  vy: number
  baseY: number
  scale: number
  depth: number
  phase: number
  reactBoost: number
  clothSpine: SpineNode[]
}

interface SkeletonEntity {
  anchorXRatio: number
  anchorYRatio: number
  patrolAmp: number
  scale: number
  depth: number
  phase: number
  facing: 1 | -1
  hoverGlow: number
  rattleTimer: number
  currentX: number
  currentY: number
}

interface RippleWave {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
}

interface BurstWisp {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
}

/**
 * Renders a flowing silk/mist apparition using a kinematic damped spine chain
 * rather than flat static shapes.
 */
function drawCinematicWraith(
  ctx: CanvasRenderingContext2D,
  g: GhostEntity,
  t: number,
  theme: ThemeSpec
) {
  const s = g.scale
  const head = g.clothSpine[0]
  if (!head) return

  // Soft outer ectoplasm bloom
  const haloR = 72 * s * (1 + g.reactBoost * 0.45)
  const halo = ctx.createRadialGradient(head.x, head.y, 2 * s, head.x, head.y, haloR)
  halo.addColorStop(0, `rgba(${theme.ghostTrail}, ${0.22 * g.depth + g.reactBoost * 0.18})`)
  halo.addColorStop(0.45, `rgba(${theme.ghostTrail}, ${0.06 * g.depth})`)
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.beginPath()
  ctx.arc(head.x, head.y, haloR, 0, Math.PI * 2)
  ctx.fillStyle = halo
  ctx.fill()

  // Layered flowing shroud along kinematic cloth nodes
  const layers = [
    { widthScale: 1.24, alpha: 0.28 * g.depth + g.reactBoost * 0.16 },
    { widthScale: 0.82, alpha: 0.46 * g.depth + g.reactBoost * 0.22 },
  ]

  for (const layer of layers) {
    const leftPts: SpineNode[] = []
    const rightPts: SpineNode[] = []
    const n = g.clothSpine.length

    for (let i = 0; i < n; i++) {
      const node = g.clothSpine[i]
      const progress = i / (n - 1)
      const flare = Math.sin(progress * Math.PI * 0.85) * 18 + (1 - progress) * 10
      const widthAtNode = (flare + Math.sin(t * 2.8 + g.phase + i * 0.7) * 3.5 * progress) * s * layer.widthScale
      leftPts.push({ x: node.x - widthAtNode, y: node.y + progress * 12 * s })
      rightPts.push({ x: node.x + widthAtNode, y: node.y + progress * 12 * s })
    }

    ctx.beginPath()
    ctx.moveTo(head.x, head.y - 18 * s * layer.widthScale)
    for (let i = 0; i < rightPts.length; i++) {
      ctx.lineTo(rightPts[i].x, rightPts[i].y)
    }
    const tail = g.clothSpine[n - 1]
    ctx.quadraticCurveTo(
      tail.x + Math.sin(t * 3.4 + g.phase) * 8 * s,
      tail.y + 24 * s,
      leftPts[leftPts.length - 1].x,
      leftPts[leftPts.length - 1].y
    )
    for (let i = leftPts.length - 1; i >= 0; i--) {
      ctx.lineTo(leftPts[i].x, leftPts[i].y)
    }
    ctx.closePath()

    const cloakGrad = ctx.createLinearGradient(head.x, head.y - 20 * s, tail.x, tail.y + 22 * s)
    cloakGrad.addColorStop(0, theme.ghostHead)
    cloakGrad.addColorStop(0.55, `rgba(${theme.ghostTrail}, ${layer.alpha})`)
    cloakGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = cloakGrad
    ctx.fill()
  }

  // Hood shadow & faint glowing spectral eye slits
  const tilt = Math.max(-0.2, Math.min(0.2, g.vx * 0.06))
  ctx.save()
  ctx.translate(head.x, head.y)
  ctx.rotate(tilt)

  ctx.fillStyle = 'rgba(4, 2, 9, 0.78)'
  ctx.beginPath()
  ctx.ellipse(0, -4 * s, 6.2 * s, 8.2 * s, 0, 0, Math.PI * 2)
  ctx.fill()

  const eyeGlowAlpha = (0.55 + g.reactBoost * 0.45) * g.depth
  ctx.shadowColor = theme.eyeGlow
  ctx.shadowBlur = 9 * s
  ctx.fillStyle = `rgba(${theme.wispRgb}, ${eyeGlowAlpha})`
  ctx.beginPath()
  ctx.ellipse(-2.5 * s, -4.5 * s, 1.5 * s, 0.9 * s, 0.2, 0, Math.PI * 2)
  ctx.ellipse(2.5 * s, -4.5 * s, 1.5 * s, 0.9 * s, -0.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

/**
 * Renders a chiaroscuro-lit articulated skeleton with rim shading, breathing ribs,
 * cursor-tracking skull, and chattering mandible on pulse/lantern approach.
 */
function drawCinematicSkeleton(
  ctx: CanvasRenderingContext2D,
  sk: SkeletonEntity,
  t: number,
  theme: ThemeSpec,
  mouseX: number,
  mouseY: number,
  viewportW: number,
  viewportH: number
) {
  const baseX = sk.anchorXRatio * viewportW + Math.sin(t * 0.38 + sk.phase) * sk.patrolAmp
  const rattleOffset = sk.rattleTimer > 0 ? Math.sin(t * 50) * 2.8 * sk.rattleTimer : 0
  const breath = Math.sin(t * 1.35 + sk.phase) * 2.8
  const x = baseX + rattleOffset
  const y = sk.anchorYRatio * viewportH + breath
  sk.currentX = x
  sk.currentY = y

  const s = sk.scale
  const lean = Math.sin(t * 0.9 + sk.phase) * 0.04 + sk.facing * 0.05
  const jawDrop =
    sk.rattleTimer > 0
      ? Math.abs(Math.sin(t * 36)) * 5.2 * s
      : sk.hoverGlow * 2.5 * s + (Math.sin(t * 1.9 + sk.phase) * 0.5 + 0.5) * 0.9 * s

  const lookAngle = mouseX > -500 ? Math.atan2(mouseY - (y - 36 * s), mouseX - x) : 0
  const skullTilt =
    mouseX > -500
      ? Math.max(-0.22, Math.min(0.22, Math.sin(lookAngle) * 0.11 * (0.4 + sk.hoverGlow)))
      : Math.sin(t * 0.8 + sk.phase) * 0.05

  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(lean)

  // Cinema rim-gradient from shadow-slate to moonlit ivory
  const lit = Math.min(1, 0.25 + sk.hoverGlow * 0.55 + sk.rattleTimer * 0.45)
  const boneGrad = ctx.createLinearGradient(-22 * s, -48 * s, 22 * s, 50 * s)
  if (sk.facing === 1) {
    boneGrad.addColorStop(0, theme.boneShadow)
    boneGrad.addColorStop(0.58, theme.boneLit)
    boneGrad.addColorStop(1, theme.boneShadow)
  } else {
    boneGrad.addColorStop(0, theme.boneShadow)
    boneGrad.addColorStop(0.42, theme.boneLit)
    boneGrad.addColorStop(1, theme.boneShadow)
  }

  ctx.globalAlpha = Math.min(0.95, 0.54 * sk.depth + lit * 0.44)

  // Rim aura when lantern light catches bones
  if (sk.hoverGlow > 0.06 || sk.rattleTimer > 0.06) {
    const rimR = 76 * s
    const rim = ctx.createRadialGradient(0, -14 * s, 4 * s, 0, -14 * s, rimR)
    rim.addColorStop(0, `rgba(${theme.wispRgb}, ${0.22 * (sk.hoverGlow + sk.rattleTimer)})`)
    rim.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.beginPath()
    ctx.arc(0, -14 * s, rimR, 0, Math.PI * 2)
    ctx.fillStyle = rim
    ctx.fill()
  }

  ctx.strokeStyle = boneGrad
  ctx.fillStyle = boneGrad
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  // Spine
  ctx.lineWidth = 3.1 * s
  ctx.beginPath()
  ctx.moveTo(0, -24 * s)
  ctx.quadraticCurveTo(sk.facing * 2.5 * s, 0, 0, 20 * s)
  ctx.stroke()

  // Clavicles
  ctx.lineWidth = 3 * s
  ctx.beginPath()
  ctx.moveTo(-16.5 * s, -18 * s)
  ctx.quadraticCurveTo(0, -21.5 * s, 16.5 * s, -18 * s)
  ctx.stroke()

  // Ribcage (4 curved pairs)
  ctx.lineWidth = 2.0 * s
  for (let r = 0; r < 4; r++) {
    const ry = -13 * s + r * 5.2 * s
    const rw = (13.5 - r * 1.4) * s
    ctx.beginPath()
    ctx.moveTo(-2 * s, ry)
    ctx.bezierCurveTo(-rw, ry - 2 * s, -rw, ry + 5 * s, -2.5 * s, ry + 4.5 * s)
    ctx.moveTo(2 * s, ry)
    ctx.bezierCurveTo(rw, ry - 2 * s, rw, ry + 5 * s, 2.5 * s, ry + 4.5 * s)
    ctx.stroke()
  }

  // Pelvis
  ctx.beginPath()
  ctx.ellipse(-6 * s, 20 * s, 6.4 * s, 4.1 * s, -0.25, 0, Math.PI * 2)
  ctx.ellipse(6 * s, 20 * s, 6.4 * s, 4.1 * s, 0.25, 0, Math.PI * 2)
  ctx.fill()

  // Femurs & Tibias fading naturally into floor mist
  const legSway = Math.sin(t * 1.2 + sk.phase) * 2.5 * s
  ctx.lineWidth = 2.8 * s
  for (const side of [-1, 1] as const) {
    const hipX = side * 7.5 * s
    const kneeX = side * 9.2 * s + side * legSway * 0.3
    const footX = side * 8.5 * s + side * legSway * 0.65
    ctx.beginPath()
    ctx.moveTo(hipX, 23 * s)
    ctx.lineTo(kneeX, 42 * s)
    ctx.lineTo(footX, 62 * s)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(kneeX, 42 * s, 2.1 * s, 0, Math.PI * 2)
    ctx.fill()
  }

  // Articulated Arms
  const armWaveL = Math.sin(t * 1.6 + sk.phase) * 0.2 + (sk.hoverGlow + sk.rattleTimer) * 0.42
  const armWaveR = Math.cos(t * 1.5 + sk.phase) * 0.18 + (sk.hoverGlow + sk.rattleTimer) * 0.5

  const drawArm = (side: -1 | 1, wave: number) => {
    const shX = side * 16 * s
    const shY = -17 * s
    const elbowAngle = side * (0.42 + wave * 0.38)
    const elX = shX + Math.sin(elbowAngle) * 16 * s
    const elY = shY + Math.cos(elbowAngle) * 16 * s
    const handAngle = elbowAngle - side * (0.32 + wave * 0.52)
    const handX = elX + Math.sin(handAngle) * 14 * s
    const handY = elY + Math.cos(handAngle) * 14 * s * (1 - wave * 0.5)

    ctx.lineWidth = 2.5 * s
    ctx.beginPath()
    ctx.moveTo(shX, shY)
    ctx.lineTo(elX, elY)
    ctx.lineTo(handX, handY)
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(elX, elY, 2 * s, 0, Math.PI * 2)
    ctx.fill()

    ctx.lineWidth = 1.15 * s
    for (let f = -1; f <= 1; f++) {
      ctx.beginPath()
      ctx.moveTo(handX, handY)
      ctx.lineTo(handX + (side * 2.8 + f * 2.3) * s, handY + 4.4 * s)
      ctx.stroke()
    }
  }
  drawArm(-1, armWaveL)
  drawArm(1, armWaveR)

  // Sculpted Skull + Chattering Jaw
  ctx.save()
  ctx.translate(0, -34 * s)
  ctx.rotate(skullTilt)

  ctx.fillStyle = boneGrad
  ctx.beginPath()
  ctx.arc(0, -4 * s, 11.4 * s, Math.PI * 0.88, Math.PI * 2.12)
  ctx.lineTo(9 * s, 6 * s)
  ctx.lineTo(6.4 * s, 8.5 * s)
  ctx.lineTo(-6.4 * s, 8.5 * s)
  ctx.lineTo(-9 * s, 6 * s)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(-6 * s, 8 * s + jawDrop)
  ctx.lineTo(6 * s, 8 * s + jawDrop)
  ctx.lineTo(4.6 * s, 13.5 * s + jawDrop)
  ctx.lineTo(-4.6 * s, 13.5 * s + jawDrop)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = 'rgba(5, 3, 9, 0.82)'
  ctx.lineWidth = 1 * s
  for (let tx = -4; tx <= 4; tx += 2) {
    ctx.beginPath()
    ctx.moveTo(tx * s, 7.2 * s)
    ctx.lineTo(tx * s, 9.8 * s + jawDrop * 0.4)
    ctx.stroke()
  }

  ctx.fillStyle = '#050308'
  ctx.beginPath()
  ctx.ellipse(-4.3 * s, -2 * s, 3.2 * s, 3.6 * s, -0.1, 0, Math.PI * 2)
  ctx.ellipse(4.3 * s, -2 * s, 3.2 * s, 3.6 * s, 0.1, 0, Math.PI * 2)
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(0, 1.5 * s)
  ctx.lineTo(-1.8 * s, 5 * s)
  ctx.lineTo(1.8 * s, 5 * s)
  ctx.closePath()
  ctx.fill()

  // Intense pinpoint spectral eyes inside socket cavity
  const eyeIntensity = 0.55 + sk.hoverGlow * 0.45 + sk.rattleTimer * 0.4
  ctx.shadowColor = theme.eyeGlow
  ctx.shadowBlur = 12 * s * eyeIntensity
  ctx.fillStyle = theme.eyeGlow
  const pupilShiftX = Math.cos(lookAngle) * 0.9 * s * (mouseX > -500 ? 1 : 0)
  ctx.beginPath()
  ctx.arc(-4.3 * s + pupilShiftX, -2 * s, (1.1 + sk.hoverGlow * 0.65) * s, 0, Math.PI * 2)
  ctx.arc(4.3 * s + pupilShiftX, -2 * s, (1.1 + sk.hoverGlow * 0.65) * s, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
  ctx.restore()
}

function drawCinemaStage(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  env: EnvironmentType,
  theme: ThemeSpec,
  scrollY: number,
  mouseX: number,
  stormFlash: number
) {
  const parallaxX = mouseX > -500 ? (mouseX / w - 0.5) * -22 : 0
  const parallaxY = -(scrollY * 0.045) % 90

  // Ambient Celestial Moon & Occasional Distant Cloud Rim Flash
  const moonX = w * 0.78 + parallaxX * 0.45
  const moonY = h * 0.18 + parallaxY * 0.3
  const moonR = Math.min(w, h) * 0.15
  const moonGrad = ctx.createRadialGradient(moonX, moonY, moonR * 0.12, moonX, moonY, moonR * 2.8)
  moonGrad.addColorStop(0, theme.moonGlow)
  moonGrad.addColorStop(0.45, `rgba(${theme.wispRgb}, ${0.045 + stormFlash * 0.08})`)
  moonGrad.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.beginPath()
  ctx.arc(moonX, moonY, moonR * 2.8, 0, Math.PI * 2)
  ctx.fillStyle = moonGrad
  ctx.fill()

  // Diagonal Volumetric God-Rays Slicing Through Darkness
  ctx.save()
  for (let i = 0; i < 3; i++) {
    const rayX = w * (0.2 + i * 0.3) + Math.sin(t * 0.22 + i) * 35 + parallaxX * 0.3
    const rayGrad = ctx.createLinearGradient(rayX, 0, rayX + 160, h)
    rayGrad.addColorStop(0, theme.rayColor)
    rayGrad.addColorStop(0.7, 'rgba(0,0,0,0)')
    ctx.fillStyle = rayGrad
    ctx.beginPath()
    ctx.moveTo(rayX - 60, 0)
    ctx.lineTo(rayX + 90, 0)
    ctx.lineTo(rayX + 280, h)
    ctx.lineTo(rayX + 50, h)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()

  // Rolling Multi-Layer Mist Ribbons
  for (let i = 0; i < 4; i++) {
    const mx = ((w * 0.28 * i + t * (9 + i * 4)) % (w + 420)) - 210
    const my = h * (0.65 + i * 0.09)
    const mr = Math.max(260, w * 0.3)
    const mistGrad = ctx.createRadialGradient(mx, my, 16, mx, my, mr)
    mistGrad.addColorStop(0, `rgba(${theme.wispRgb}, ${0.048 + stormFlash * 0.03})`)
    mistGrad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.beginPath()
    ctx.arc(mx, my, mr, 0, Math.PI * 2)
    ctx.fillStyle = mistGrad
    ctx.fill()
  }

  ctx.save()
  ctx.translate(parallaxX, 0)
  ctx.fillStyle = theme.silhouetteColor
  ctx.strokeStyle = theme.silhouetteEdge
  ctx.lineWidth = 1.4

  if (env === 'mansion') {
    // Gothic stone arches flanking edges + swinging iron chandelier
    const archW = Math.min(135, w * 0.14)
    for (const side of [0, 1]) {
      const startX = side === 0 ? -10 : w - archW + 10
      ctx.beginPath()
      ctx.moveTo(startX, h)
      ctx.lineTo(startX, h * 0.2)
      ctx.quadraticCurveTo(startX + archW * 0.5, h * 0.04, startX + archW, h * 0.2)
      ctx.lineTo(startX + archW, h)
      ctx.closePath()
      ctx.globalAlpha = 0.5
      ctx.fill()
      ctx.stroke()
    }
    const chandX = w * 0.5 + Math.sin(t * 0.72) * 14
    const chandY = Math.max(46, h * 0.09)
    ctx.globalAlpha = 0.62
    ctx.beginPath()
    ctx.moveTo(w * 0.5, 0)
    ctx.lineTo(chandX, chandY)
    ctx.moveTo(chandX - 42, chandY + 8)
    ctx.quadraticCurveTo(chandX, chandY + 18, chandX + 42, chandY + 8)
    ctx.stroke()
    for (const cx of [-38, 0, 38]) {
      const fx = chandX + cx + Math.sin(t * 6.5 + cx) * 1.6
      const fy = chandY + 2
      const fGrad = ctx.createRadialGradient(fx, fy, 1, fx, fy, 20)
      fGrad.addColorStop(0, `rgba(${theme.wispRgb}, 0.58)`)
      fGrad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = fGrad
      ctx.beginPath()
      ctx.arc(fx, fy, 20, 0, Math.PI * 2)
      ctx.fill()
    }
  } else if (env === 'graveyard') {
    const baseY = h * 0.91
    ctx.globalAlpha = 0.7
    ctx.beginPath()
    ctx.moveTo(-24, h)
    ctx.lineTo(-24, baseY)
    ctx.lineTo(w + 24, baseY)
    ctx.lineTo(w + 24, h)
    ctx.closePath()
    ctx.fill()

    const spacing = w < 640 ? 44 : 60
    for (let fx = 10; fx < w; fx += spacing) {
      ctx.beginPath()
      ctx.moveTo(fx, h)
      ctx.lineTo(fx, baseY - 28)
      ctx.lineTo(fx - 4, baseY - 19)
      ctx.moveTo(fx, baseY - 28)
      ctx.lineTo(fx + 4, baseY - 19)
      ctx.stroke()
    }

    for (const [hx, tilt, hw, hh] of [
      [w * 0.06, -0.07, 36, 62],
      [w * 0.92, 0.06, 38, 66],
    ] as const) {
      ctx.save()
      ctx.translate(hx, baseY + 6)
      ctx.rotate(tilt)
      ctx.fillStyle = theme.silhouetteColor
      ctx.beginPath()
      ctx.moveTo(-hw * 0.5, 0)
      ctx.lineTo(-hw * 0.5, -hh)
      ctx.arc(0, -hh, hw * 0.5, Math.PI, 0)
      ctx.lineTo(hw * 0.5, 0)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
      ctx.restore()
    }
  } else {
    for (const [tx, side] of [
      [w * 0.05, 1],
      [w * 0.95, -1],
    ] as const) {
      const sway = Math.sin(t * 0.65 + tx) * 9
      ctx.globalAlpha = 0.68
      ctx.beginPath()
      ctx.moveTo(tx - 16, h)
      ctx.quadraticCurveTo(tx + sway * 0.3, h * 0.55, tx + side * 8 + sway, h * 0.12)
      ctx.lineTo(tx + side * 22 + sway, h * 0.12)
      ctx.quadraticCurveTo(tx + 14 + sway * 0.3, h * 0.55, tx + 22, h)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
  }

  ctx.restore()
}

export const HauntedEntitiesCanvas: React.FC<HauntedEntitiesCanvasProps> = ({
  environment,
  intensity = 'ambient',
  pulseNonce = 0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const envRef = useRef<EnvironmentType>(environment)
  const intensityRef = useRef<HauntedIntensity>(intensity)
  const triggerRippleRef = useRef<((x: number, y: number) => void) | null>(null)

  useEffect(() => {
    envRef.current = environment
  }, [environment])

  useEffect(() => {
    intensityRef.current = intensity
  }, [intensity])

  useEffect(() => {
    if (pulseNonce > 0 && triggerRippleRef.current) {
      triggerRippleRef.current(window.innerWidth * 0.5, window.innerHeight * 0.45)
    }
  }, [pulseNonce])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    const applySize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    applySize()
    window.addEventListener('resize', applySize)

    let mouseX = -1000
    let mouseY = -1000
    let scrollY = window.scrollY

    const ghostCount = width < 640 ? 4 : width >= 1536 ? 8 : 6
    const ghosts: GhostEntity[] = Array.from({ length: ghostCount }, (_, i) => {
      const flank =
        i % 2 === 0
          ? width * (0.06 + Math.random() * 0.24)
          : width * (0.7 + Math.random() * 0.24)
      const y = height * (0.14 + Math.random() * 0.68)
      const depth = i % 3 === 0 ? 0.65 : 1.0
      return {
        x: flank,
        y,
        baseY: y,
        vx: (i % 2 === 0 ? 0.4 : -0.4) * (0.7 + Math.random() * 0.5),
        vy: (Math.random() - 0.5) * 0.2,
        scale: ((width < 640 ? 0.68 : 0.94) + Math.random() * 0.34) * depth,
        depth,
        phase: Math.random() * Math.PI * 2,
        reactBoost: 0,
        clothSpine: Array.from({ length: 7 }, (_, j) => ({ x: flank, y: y + j * 10 })),
      }
    })

    const skeletonSeeds =
      width < 640
        ? [
            { x: 0.12, y: 0.78, patrol: 14, scale: 0.76, depth: 1.0, facing: 1 as const },
            { x: 0.88, y: 0.75, patrol: 14, scale: 0.78, depth: 1.0, facing: -1 as const },
            { x: 0.14, y: 0.26, patrol: 10, scale: 0.62, depth: 0.82, facing: 1 as const },
            { x: 0.86, y: 0.25, patrol: 10, scale: 0.62, depth: 0.82, facing: -1 as const },
          ]
        : [
            { x: 0.065, y: 0.76, patrol: 20, scale: 1.05, depth: 1.0, facing: 1 as const },
            { x: 0.935, y: 0.74, patrol: 20, scale: 1.05, depth: 1.0, facing: -1 as const },
            { x: 0.085, y: 0.3, patrol: 16, scale: 0.86, depth: 0.84, facing: 1 as const },
            { x: 0.915, y: 0.28, patrol: 16, scale: 0.86, depth: 0.84, facing: -1 as const },
            { x: 0.22, y: 0.84, patrol: 18, scale: 0.78, depth: 0.82, facing: 1 as const },
            { x: 0.78, y: 0.84, patrol: 18, scale: 0.78, depth: 0.82, facing: -1 as const },
          ]

    const skeletons: SkeletonEntity[] = skeletonSeeds.map((seed, i) => ({
      anchorXRatio: seed.x,
      anchorYRatio: seed.y,
      patrolAmp: seed.patrol,
      scale: seed.scale,
      depth: seed.depth,
      phase: i * 1.7 + 0.5,
      facing: seed.facing,
      hoverGlow: 0,
      rattleTimer: 0,
      currentX: seed.x * width,
      currentY: seed.y * height,
    }))

    const ripples: RippleWave[] = []
    const wisps: BurstWisp[] = []

    const spawnPulse = (px: number, py: number) => {
      ripples.push({
        x: px,
        y: py,
        radius: 14,
        maxRadius: Math.min(width, 520) * 0.68,
        alpha: 0.58,
      })

      for (let i = 0; i < 14; i++) {
        const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.4
        const spd = 1.2 + Math.random() * 2.4
        wisps.push({
          x: px,
          y: py,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.6,
          life: 0,
          maxLife: 42 + Math.random() * 28,
          size: 2.0 + Math.random() * 2.6,
        })
      }

      for (const sk of skeletons) {
        if (Math.hypot(sk.currentX - px, sk.currentY - py) < 440) {
          sk.rattleTimer = 1.0
        }
      }
      for (const g of ghosts) {
        const dx = g.x - px
        const dy = g.y - py
        const dist = Math.hypot(dx, dy)
        if (dist < 400 && dist > 1) {
          g.vx += (dx / dist) * 2.4
          g.vy += (dy / dist) * 2.0
          g.reactBoost = 1.0
        }
      }
    }

    triggerRippleRef.current = spawnPulse

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }
    const onMouseLeave = () => {
      mouseX = -1000
      mouseY = -1000
    }
    const onPointerDown = (e: PointerEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      spawnPulse(e.clientX, e.clientY)
    }
    const onScroll = () => {
      scrollY = window.scrollY
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    let rafId: number
    let t = 0
    let stormFlash = 0
    let nextStormAt = 11

    const render = () => {
      const surgeMult = intensityRef.current === 'surge' ? 1.55 : 1.0
      t += 0.016 * surgeMult
      const theme = THEMES[envRef.current]

      if (t > nextStormAt) {
        stormFlash = 0.65
        nextStormAt = t + 14 + Math.random() * 10
      }
      stormFlash *= 0.9

      // 1. Deep Cinema Gradient Sky (Zero Static Raster Images)
      const bg = ctx.createLinearGradient(0, 0, 0, height)
      bg.addColorStop(0, theme.skyTop)
      bg.addColorStop(0.55, theme.skyMid)
      bg.addColorStop(1, theme.skyBottom)
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, height)

      // 2. Volumetric Light Rays, Mist & Architectural Silhouettes
      drawCinemaStage(ctx, width, height, t, envRef.current, theme, scrollY, mouseX, stormFlash)

      // 3. Chiaroscuro Articulated Skeletons
      for (const sk of skeletons) {
        const dist = mouseX > -500 ? Math.hypot(sk.currentX - mouseX, sk.currentY - mouseY) : 999
        const targetHover = dist < 240 ? 1 - dist / 240 : 0
        sk.hoverGlow += (targetHover - sk.hoverGlow) * 0.1
        sk.rattleTimer = Math.max(0, sk.rattleTimer - 0.018)
        drawCinematicSkeleton(ctx, sk, t, theme, mouseX, mouseY, width, height)
      }

      // 4. Kinematic Cloth-Trail Wraiths / Ghosts
      for (const g of ghosts) {
        const speedLimit = (intensityRef.current === 'surge' ? 2.8 : 1.8) + g.reactBoost * 1.4
        g.vx += Math.sin(t * 0.7 + g.phase) * 0.015
        g.vy += (g.baseY + Math.sin(t * 0.9 + g.phase) * 32 - g.y) * 0.002

        if (mouseX > -500) {
          const dx = g.x - mouseX
          const dy = g.y - mouseY
          const dist = Math.hypot(dx, dy)
          if (dist < 195 && dist > 1) {
            const push = (1 - dist / 195) * 0.24
            g.vx += (dx / dist) * push - (dy / dist) * push * 0.5
            g.vy += (dy / dist) * push + (dx / dist) * push * 0.5
            g.reactBoost = Math.min(1, g.reactBoost + 0.08)
          }
        }
        g.reactBoost = Math.max(0, g.reactBoost - 0.02)

        const mag = Math.hypot(g.vx, g.vy)
        if (mag > speedLimit) {
          g.vx = (g.vx / mag) * speedLimit
          g.vy = (g.vy / mag) * speedLimit
        }

        g.x += g.vx
        g.y += g.vy

        // Screen edge wrap
        let wrapped = false
        if (g.x < -80) {
          g.x = width + 80
          wrapped = true
        } else if (g.x > width + 80) {
          g.x = -80
          wrapped = true
        }
        if (g.y < 45) g.vy += 0.05
        if (g.y > height - 45) g.vy -= 0.05

        // Update damped cloth vertebrae spine
        const bobY = g.y + Math.sin(t * 2.1 + g.phase) * 5
        if (wrapped) {
          g.clothSpine.forEach((node, idx) => {
            node.x = g.x
            node.y = bobY + idx * 10 * g.scale
          })
        } else {
          g.clothSpine[0].x = g.x
          g.clothSpine[0].y = bobY
          for (let i = 1; i < g.clothSpine.length; i++) {
            const prev = g.clothSpine[i - 1]
            const curr = g.clothSpine[i]
            curr.x += (prev.x + Math.sin(t * 2.6 + g.phase + i * 0.5) * 2.4 * g.scale - curr.x) * 0.24
            curr.y += (prev.y + 9.5 * g.scale - curr.y) * 0.28
          }
        }

        drawCinematicWraith(ctx, g, t, theme)
      }

      // 5. Interactive Spectral Shockwaves & Wisps
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]
        rp.radius += 7.5
        rp.alpha *= 0.93
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${theme.wispRgb}, ${rp.alpha})`
        ctx.lineWidth = 1.6
        ctx.stroke()
        if (rp.alpha < 0.02 || rp.radius >= rp.maxRadius) {
          ripples.splice(i, 1)
        }
      }

      for (let i = wisps.length - 1; i >= 0; i--) {
        const wp = wisps[i]
        wp.life += 1
        wp.x += wp.vx
        wp.y += wp.vy
        wp.vy -= 0.03
        const a = Math.max(0, 1 - wp.life / wp.maxLife)
        ctx.beginPath()
        ctx.arc(wp.x, wp.y, wp.size * a + 0.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${theme.wispRgb}, ${a * 0.72})`
        ctx.fill()
        if (wp.life >= wp.maxLife) {
          wisps.splice(i, 1)
        }
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', applySize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0"
      style={{ width: '100vw', height: '100vh' }}
    />
  )
}
