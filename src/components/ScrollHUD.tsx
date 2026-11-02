import React, { useEffect, useState } from 'react'
import { sound } from '../utils/audio'

interface Chapter {
  id: string
  num: string
  label: string
}

const CHAPTERS: Chapter[] = [
  { id: 'hero', num: '01', label: 'Intro' },
  { id: 'philosophy', num: '02', label: 'Ethics & Mindset' },
  { id: 'experience', num: '03', label: 'Production CV & LOR' },
  { id: 'projects', num: '04', label: 'Architectures' },
  { id: 'skills', num: '05', label: 'Taxonomy' },
  { id: 'terminal', num: '06', label: 'Terminal Shell' },
  { id: 'contact', num: '07', label: 'Connect' },
]

export const ScrollHUD: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrollPercent, setScrollPercent] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const current = window.scrollY
      setScrollPercent(totalScroll > 0 ? Math.round((current / totalScroll) * 100) : 0)

      // Section intersection detection
      const scrollPos = current + window.innerHeight * 0.35
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id)
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(CHAPTERS[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    sound.playClick(850)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <aside className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 pointer-events-none">
      {/* Scroll percentage badge */}
      <div className="font-mono text-[10px] text-cyan-400/80 bg-[#080a10]/80 backdrop-blur-md px-2 py-0.5 rounded border border-white/10 mb-2">
        {scrollPercent}% SCROLLED
      </div>

      {/* Chapters list */}
      <div className="flex flex-col gap-2 pointer-events-auto">
        {CHAPTERS.map((ch) => {
          const isActive = activeSection === ch.id
          return (
            <button
              key={ch.id}
              onClick={() => scrollTo(ch.id)}
              className="flex items-center gap-2 group text-right transition-all"
              title={`Jump to ${ch.label}`}
            >
              <span
                className={`text-[11px] font-mono transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-300 font-bold opacity-100 translate-x-0'
                    : 'text-slate-500 opacity-0 group-hover:opacity-100 group-hover:text-slate-300 translate-x-2 group-hover:translate-x-0'
                }`}
              >
                {ch.num} {ch.label}
              </span>
              <span
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-gradient-to-r from-cyan-400 to-sky-400 shadow-sm shadow-cyan-400/50'
                    : 'w-2 bg-slate-700 group-hover:w-4 group-hover:bg-slate-400'
                }`}
              />
            </button>
          )
        })}
      </div>
    </aside>
  )
}
