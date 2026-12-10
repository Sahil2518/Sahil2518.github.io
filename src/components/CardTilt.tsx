import React, { useRef, useState } from 'react'

interface CardTiltProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  glareColor?: string
  borderGlowColor?: string
  maxTilt?: number
  disabled?: boolean
}

export const CardTilt: React.FC<CardTiltProps> = ({
  children,
  className = '',
  glareColor = 'rgba(255, 255, 255, 0.06)',
  borderGlowColor = 'rgba(251, 146, 60, 0.35)',
  maxTilt = 3.5,
  disabled = false,
  style,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [spotlightPos, setSpotlightPos] = useState({ x: -1000, y: -1000 })
  const [isHovered, setIsHovered] = useState(false)

  const isTouchDisabled =
    disabled ||
    (typeof window !== 'undefined' &&
      window.matchMedia('(hover: none), (pointer: coarse)').matches)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDisabled || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setSpotlightPos({ x, y })

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotX = ((y - centerY) / centerY) * -maxTilt
    const rotY = ((x - centerX) / centerX) * maxTilt

    setRotateX(rotX)
    setRotateY(rotY)
  }

  const handleMouseEnter = () => {
    if (!isTouchDisabled) setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setRotateX(0)
    setRotateY(0)
    setSpotlightPos({ x: -1000, y: -1000 })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden transition-transform duration-300 ease-out ${className}`}
      style={{
        transform:
          !isTouchDisabled && isHovered
            ? `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`
            : 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        willChange: 'transform',
        ...style,
      }}
      {...rest}
    >
      {/* Subtle Specular Glass Sheen */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity: isHovered && !isTouchDisabled ? 1 : 0,
          background: `radial-gradient(380px circle at ${spotlightPos.x}px ${spotlightPos.y}px, ${glareColor}, transparent 65%)`,
        }}
      />

      {/* Razor-Thin Border Illumination */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: isHovered && !isTouchDisabled ? 1 : 0,
          padding: '1px',
          background: `radial-gradient(240px circle at ${spotlightPos.x}px ${spotlightPos.y}px, ${borderGlowColor}, transparent 62%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      <div className="relative z-20 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  )
}
