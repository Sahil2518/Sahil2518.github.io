import React, { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Download, Command, Compass, ScrollText, Flame } from 'lucide-react'
import type { RealmId } from '../realms/RealmHubView'

interface NavbarProps {
  onOpenCommand: () => void
  currentRealm?: RealmId
  onSelectRealm?: (realm: RealmId) => void
  viewMode?: 'realm' | 'classic'
  onToggleViewMode?: () => void
}

const REALM_LINKS: { id: RealmId; label: string }[] = [
  { id: 'hub', label: 'Overview' },
  { id: 'trebirth', label: 'Trebirth CV' },
  { id: 'meetmux', label: 'Meetmux ML' },
  { id: 'northgate', label: 'Northgate' },
  { id: 'placemux', label: 'PlaceMux' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

const CLASSIC_LINKS: { id: string; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'principles', label: 'Ethics' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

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
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)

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
      {/* Razor-thin Top Scroll Progress Rail */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[1.5px] z-50 bg-gradient-to-r from-orange-400/90 via-amber-300/80 to-white/60"
      />

      {/* Editorial Floating Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#07050a]/82 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.65)]'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex items-center justify-between gap-6">
          {/* Identity */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                if (viewMode === 'realm' && onSelectRealm) {
                  onSelectRealm('hub')
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              className="text-sm sm:text-base font-semibold text-white hover:text-orange-300 tracking-tight transition-colors text-left flex items-center gap-2.5 cursor-pointer group"
            >
              <span className="w-6 h-6 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center group-hover:border-orange-400/40 transition-colors">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
              </span>
              <span>Sahil Agarwal</span>
            </button>
            <span className="hidden sm:inline-block text-[10px] font-mono tracking-wider uppercase text-zinc-400 bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 rounded-full">
              VIT-AP '27 · AI/ML
            </span>
          </div>

          {/* Navigation Links */}
          {viewMode === 'realm' ? (
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-mono">
              {REALM_LINKS.map((item) => {
                const isActive = currentRealm === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectRealm?.(item.id)}
                    className={`py-1.5 transition-colors cursor-pointer relative ${
                      isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-orange-400 rounded-full"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                  </button>
                )
              })}
            </nav>
          ) : (
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-mono text-zinc-400">
              {CLASSIC_LINKS.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`py-1.5 transition-colors relative cursor-pointer ${
                      isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-orange-400 rounded-full"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                  </button>
                )
              })}
            </nav>
          )}

          {/* Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenCommand}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-zinc-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
              title="Quick Command Bar (Ctrl+K or ⌘K)"
            >
              <Command className="w-3.5 h-3.5 text-zinc-400" />
              <span className="hidden sm:inline text-zinc-400">⌘K</span>
            </button>

            {onToggleViewMode && (
              <button
                onClick={onToggleViewMode}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-zinc-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
                title={viewMode === 'realm' ? 'Switch to Linear Dossier View' : 'Switch to Interactive World Map'}
              >
                {viewMode === 'realm' ? (
                  <>
                    <ScrollText className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Dossier</span>
                  </>
                ) : (
                  <>
                    <Compass className="w-3.5 h-3.5 text-orange-400" />
                    <span>Realm Map</span>
                  </>
                )}
              </button>
            )}

            <a
              href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
              download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-zinc-950 hover:bg-orange-400 hover:text-zinc-950 font-mono font-semibold text-xs tracking-tight transition-colors active:scale-95"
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
