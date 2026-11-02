import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { sound } from '../utils/audio'

interface Section {
  id: string
  label: string
}

const SECTIONS: Section[] = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'principles', label: 'Ethics' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const ScrollHUD: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35

      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sec = SECTIONS[i]
        const el = document.getElementById(sec.id)
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sec.id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    sound.playClick()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5 select-none">
      {SECTIONS.map((sec) => {
        const isActive = activeSection === sec.id
        return (
          <button
            key={sec.id}
            onClick={() => scrollTo(sec.id)}
            className="group flex items-center gap-3 py-1 cursor-pointer focus:outline-none"
          >
            {/* Hover Tooltip Label */}
            <span
              className={`text-[10px] font-mono tracking-wider uppercase transition-all duration-200 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 ${
                isActive ? 'text-orange-400 font-bold' : 'text-zinc-500'
              }`}
            >
              {sec.label}
            </span>

            {/* Indicator Dot / Pill with Fiery Orange Glow */}
            <div className="relative flex items-center justify-center w-3 h-3">
              {isActive && (
                <motion.div
                  layoutId="activeHUDIndicator"
                  className="absolute inset-0 rounded-full bg-orange-500/30 border border-orange-500 animate-ping"
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
              <div
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-orange-400 shadow-[0_0_12px_#f97316]'
                    : 'w-1.5 h-1.5 bg-zinc-800 group-hover:bg-zinc-400'
                }`}
              />
            </div>
          </button>
        )
      })}
    </div>
  )
}
