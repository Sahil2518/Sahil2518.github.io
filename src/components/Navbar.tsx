import React, { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Download, Volume2, VolumeX, Command, Flame, Sparkles } from 'lucide-react'
import { sound } from '../utils/audio'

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
      {/* Top Laser Progress Bar with Fiery Cyber Gradient */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-gradient-to-r from-orange-500 via-purple-500 to-emerald-400 shadow-[0_0_15px_rgba(249,115,22,0.8)]"
      />

      {/* Floating Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#060309]/90 backdrop-blur-md border-b border-orange-500/20 py-3 shadow-2xl shadow-black/80'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Logo / Name with Ember Pulse */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                sound.playClick()
                if (viewMode === 'realm' && onSelectRealm) {
                  onSelectRealm('hub')
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              className="text-sm font-extrabold text-white hover:text-orange-400 tracking-tight transition-colors text-left flex items-center gap-2 cursor-pointer"
            >
              <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
              <span>Sahil Agarwal</span>
            </button>
            <span className="hidden sm:inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-orange-400 bg-orange-950/60 border border-orange-500/40 px-2 py-0.5 rounded-full">
              Final-Year AI/ML ('27)
            </span>
          </div>

          {/* Navigation Links — Mode-Dependent */}
          {viewMode === 'realm' ? (
            <nav className="hidden lg:flex items-center gap-4 text-xs font-mono text-zinc-400">
              <button
                onClick={() => {
                  sound.playClick()
                  onSelectRealm?.('hub')
                }}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  currentRealm === 'hub'
                    ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40 font-bold'
                    : 'hover:text-white'
                }`}
              >
                🗺️ World Map
              </button>
              <button
                onClick={() => {
                  sound.playClick()
                  onSelectRealm?.('trebirth')
                }}
                className={`hover:text-emerald-300 transition-colors cursor-pointer ${
                  currentRealm === 'trebirth' ? 'text-emerald-400 font-bold' : ''
                }`}
              >
                Zone I: Shed
              </button>
              <button
                onClick={() => {
                  sound.playClick()
                  onSelectRealm?.('meetmux')
                }}
                className={`hover:text-purple-300 transition-colors cursor-pointer ${
                  currentRealm === 'meetmux' ? 'text-purple-400 font-bold' : ''
                }`}
              >
                Zone II: Crypt
              </button>
              <button
                onClick={() => {
                  sound.playClick()
                  onSelectRealm?.('northgate')
                }}
                className={`hover:text-orange-300 transition-colors cursor-pointer ${
                  currentRealm === 'northgate' ? 'text-orange-400 font-bold' : ''
                }`}
              >
                Zone III: Quant
              </button>
              <button
                onClick={() => {
                  sound.playClick()
                  onSelectRealm?.('skills')
                }}
                className={`hover:text-amber-300 transition-colors cursor-pointer ${
                  currentRealm === 'skills' ? 'text-amber-400 font-bold' : ''
                }`}
              >
                Zone V: Grimoire
              </button>
              <button
                onClick={() => {
                  sound.playClick()
                  onSelectRealm?.('contact')
                }}
                className={`hover:text-rose-300 transition-colors cursor-pointer ${
                  currentRealm === 'contact' ? 'text-rose-400 font-bold' : ''
                }`}
              >
                Zone VII: Summon
              </button>
            </nav>
          ) : (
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
                    className={`hover:text-orange-400 transition-colors relative py-1 cursor-pointer ${
                      isActive ? 'text-orange-300 font-bold' : 'text-zinc-400'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 to-purple-500 rounded-full shadow-[0_0_8px_#f97316]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                )
              })}
            </nav>
          )}

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            {/* Command Palette Trigger */}
            <button
              onClick={() => {
                sound.playClick()
                onOpenCommand()
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950/80 hover:bg-zinc-900 border border-orange-500/30 hover:border-orange-500/60 text-orange-300 hover:text-white text-xs font-mono transition-all cursor-pointer shadow-[0_0_12px_rgba(249,115,22,0.15)]"
              title="Quick Command Bar (Ctrl+K or ⌘K)"
            >
              <Command className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            {/* Mode Switcher Button */}
            {onToggleViewMode && (
              <button
                onClick={() => {
                  sound.playClick()
                  onToggleViewMode()
                }}
                className="px-2.5 py-1.5 rounded-lg bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 hover:border-orange-500/50 text-zinc-300 hover:text-white text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5"
                title={viewMode === 'realm' ? 'Switch to Linear Scroll View' : 'Switch to Interactive World Map'}
              >
                <span>{viewMode === 'realm' ? '📜 Dossier' : '🗺️ Map'}</span>
              </button>
            )}

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                audioEnabled
                  ? 'bg-orange-950/60 border-orange-500/50 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.3)]'
                  : 'bg-zinc-950/80 border-zinc-800 text-zinc-500 hover:text-zinc-300'
              }`}
              title={audioEnabled ? 'Mute synthesized sound effects' : 'Enable synthesized sound effects'}
            >
              {audioEnabled ? <Volume2 className="w-3.5 h-3.5 text-orange-400" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Resume Button */}
            <a
              href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
              download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-orange-500 text-zinc-950 font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] active:scale-95"
            >
              <Download className="w-3.5 h-3.5 text-zinc-950" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>
    </>
  )
}
