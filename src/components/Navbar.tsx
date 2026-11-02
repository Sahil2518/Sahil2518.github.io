import React, { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Download, Command, Flame } from 'lucide-react'

interface NavbarProps {
  onOpenCommand: () => void
  currentRealm?: string
  onSelectRealm?: (realm: any) => void
  viewMode?: 'realm' | 'classic'
  onToggleViewMode?: () => void
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommand,
  currentRealm = 'hub',
  onSelectRealm,
  viewMode = 'realm',
  onToggleViewMode,
}) => {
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
      setScrolled(window.scrollY > 40)

      // Section spy for classic mode
      const sections = ['hero', 'about', 'experience', 'principles', 'projects', 'skills', 'education', 'contact']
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

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Top Subtle Reading Progress Line (Refined & Desaturated) */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-gradient-to-r from-orange-500/80 via-amber-400/80 to-purple-500/60 shadow-sm"
      />

      {/* Floating Header — Spread Wide with Elegant Breathing Room */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#060309]/85 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-2xl shadow-black/60'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex items-center justify-between gap-6">
          {/* Logo / Identity */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                if (viewMode === 'realm' && onSelectRealm) {
                  onSelectRealm('hub')
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              className="text-sm sm:text-base font-extrabold text-white hover:text-orange-300 tracking-tight transition-colors text-left flex items-center gap-2 cursor-pointer group"
            >
              <Flame className="w-4 h-4 text-orange-400 group-hover:scale-110 transition-transform" />
              <span>Sahil Agarwal</span>
            </button>
            <span className="hidden sm:inline-block text-[10px] font-mono tracking-wider text-zinc-400 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
              VIT-AP '27 · AI/ML
            </span>
          </div>

          {/* Navigation Links — Spread Out & Unified Desaturated Tones */}
          {viewMode === 'realm' ? (
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-mono">
              <button
                onClick={() => onSelectRealm?.('hub')}
                className={`py-1 transition-all cursor-pointer relative ${
                  currentRealm === 'hub'
                    ? 'text-orange-300 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>🗺️ Realm Map</span>
                {currentRealm === 'hub' && (
                  <motion.div
                    layoutId="activeRealmIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-orange-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>

              <button
                onClick={() => onSelectRealm?.('trebirth')}
                className={`py-1 transition-all cursor-pointer relative ${
                  currentRealm === 'trebirth'
                    ? 'text-orange-300 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Edge CV</span>
                {currentRealm === 'trebirth' && (
                  <motion.div
                    layoutId="activeRealmIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-orange-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>

              <button
                onClick={() => onSelectRealm?.('meetmux')}
                className={`py-1 transition-all cursor-pointer relative ${
                  currentRealm === 'meetmux'
                    ? 'text-orange-300 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Adaptive ML</span>
                {currentRealm === 'meetmux' && (
                  <motion.div
                    layoutId="activeRealmIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-orange-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>

              <button
                onClick={() => onSelectRealm?.('northgate')}
                className={`py-1 transition-all cursor-pointer relative ${
                  currentRealm === 'northgate'
                    ? 'text-orange-300 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Quant Sanctum</span>
                {currentRealm === 'northgate' && (
                  <motion.div
                    layoutId="activeRealmIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-orange-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>

              <button
                onClick={() => onSelectRealm?.('skills')}
                className={`py-1 transition-all cursor-pointer relative ${
                  currentRealm === 'skills'
                    ? 'text-orange-300 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Skill Matrix</span>
                {currentRealm === 'skills' && (
                  <motion.div
                    layoutId="activeRealmIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-orange-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>

              <button
                onClick={() => onSelectRealm?.('contact')}
                className={`py-1 transition-all cursor-pointer relative ${
                  currentRealm === 'contact'
                    ? 'text-orange-300 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Summon</span>
                {currentRealm === 'contact' && (
                  <motion.div
                    layoutId="activeRealmIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-orange-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            </nav>
          ) : (
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-mono text-zinc-400">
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
                    className={`py-1 transition-colors relative cursor-pointer ${
                      isActive ? 'text-white font-bold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavUnderline"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-orange-400 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                )
              })}
            </nav>
          )}

          {/* Action Tools — Clean, Modern, Refined */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Command Palette Trigger */}
            <button
              onClick={() => onOpenCommand()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white text-xs font-mono transition-all cursor-pointer"
              title="Quick Command Bar (Ctrl+K or ⌘K)"
            >
              <Command className="w-3.5 h-3.5 text-zinc-400" />
              <span className="hidden sm:inline text-zinc-400">⌘K</span>
            </button>

            {/* Mode Switcher Button */}
            {onToggleViewMode && (
              <button
                onClick={() => onToggleViewMode()}
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white text-xs font-mono transition-all cursor-pointer"
                title={viewMode === 'realm' ? 'Switch to Linear Scroll View' : 'Switch to Interactive World Map'}
              >
                <span>{viewMode === 'realm' ? '📜 Dossier' : '🗺️ Map'}</span>
              </button>
            )}

            {/* Resume Button — Sleek Minimalist Pill */}
            <a
              href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
              download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-orange-500/15 hover:bg-orange-500/25 border border-orange-500/30 hover:border-orange-500/50 text-orange-300 hover:text-white font-mono font-medium text-xs tracking-wide transition-all shadow-[0_0_15px_rgba(249,115,22,0.1)] active:scale-95"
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
