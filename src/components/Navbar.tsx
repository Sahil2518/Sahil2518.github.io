import React, { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Download, Volume2, VolumeX, Command, ArrowUpRight } from 'lucide-react'
import { sound } from '../utils/audio'

interface NavbarProps {
  onOpenCommand: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand }) => {
  const [audioEnabled, setAudioEnabled] = useState(sound.isEnabled())
  const [activeSection, setActiveSection] = useState('about')
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Section spy
      const sections = ['about', 'experience', 'principles', 'projects', 'skills', 'education', 'contact']
      const scrollPos = window.scrollY + 200

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleSound = () => {
    const newState = sound.toggle()
    setAudioEnabled(newState)
  }

  const scrollTo = (id: string) => {
    sound.playClick()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Top Laser Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-gradient-to-r from-zinc-400 via-zinc-200 to-white"
      />

      {/* Floating Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0a0b0e]/85 backdrop-blur-md border-b border-zinc-800/80 py-3 shadow-lg shadow-black/30'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Logo / Name */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                sound.playClick()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="text-sm font-bold text-white hover:text-zinc-300 tracking-tight transition-colors text-left"
            >
              Sahil Agarwal
            </button>
            <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-500 border border-zinc-800 px-2 py-0.5 rounded-full">
              AI/ML Engineer
            </span>
          </div>

          {/* Section Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-zinc-400">
            {[
              { id: 'about', label: 'About' },
              { id: 'experience', label: 'Experience' },
              { id: 'principles', label: 'Ethics' },
              { id: 'projects', label: 'Projects' },
              { id: 'skills', label: 'Skills' },
              { id: 'contact', label: 'Contact' },
            ].map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`hover:text-white transition-colors relative py-1 ${
                    isActive ? 'text-white font-medium' : 'text-zinc-400'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-zinc-300 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            {/* Command Palette Trigger */}
            <button
              onClick={() => {
                sound.playClick()
                onOpenCommand()
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-mono transition-colors"
              title="Quick Command Bar (Ctrl+K or ⌘K)"
            >
              <Command className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className={`p-1.5 rounded-md border transition-colors ${
                audioEnabled
                  ? 'bg-zinc-800 border-zinc-700 text-zinc-100'
                  : 'bg-zinc-900/80 border-zinc-800 text-zinc-500 hover:text-zinc-300'
              }`}
              title={audioEnabled ? 'Mute synthesized sound effects' : 'Enable synthesized sound effects'}
            >
              {audioEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Resume Button */}
            <a
              href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
              download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs transition-all shadow-sm active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>
    </>
  )
}
