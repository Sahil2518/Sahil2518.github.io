import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { TimelineSection } from './components/TimelineSection'
import { SpotlightPrinciples } from './components/SpotlightPrinciples'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillMatrix } from './components/SkillMatrix'
import { EducationSection } from './components/EducationSection'
import { ContactSection } from './components/ContactSection'
import { CommandPalette } from './components/CommandPalette'
import { ScrollHUD } from './components/ScrollHUD'
import { RealmGateway } from './components/RealmGateway'
import { RealmHubView, RealmId } from './realms/RealmHubView'
import { TrebirthRealm } from './realms/TrebirthRealm'
import { MeetmuxRealm } from './realms/MeetmuxRealm'
import { NorthgateRealm } from './realms/NorthgateRealm'
import { PlaceMuxRealm } from './realms/PlaceMuxRealm'
import { SkillsGrimoireRealm } from './realms/SkillsGrimoireRealm'
import { CitadelRealm } from './realms/CitadelRealm'
import { ContactRealm } from './realms/ContactRealm'
import { HorrificEnvironmentBackground, EnvironmentType } from './components/HorrificEnvironmentBackground'
import { ParticleCanvas } from './components/ParticleCanvas'
import { CustomCursor } from './components/CustomCursor'
import { ArrowUp } from 'lucide-react'

export const App: React.FC = () => {
  // Activity Realm Entry State
  const [hasEntered, setHasEntered] = useState<boolean>(false)
  const [activeRealm, setActiveRealm] = useState<RealmId>('hub')
  const [viewMode, setViewMode] = useState<'realm' | 'classic'>('realm')
  const [environment, setEnvironment] = useState<EnvironmentType>('graveyard')
  const [fxEnabled, setFxEnabled] = useState<boolean>(true)

  const [isCommandOpen, setIsCommandOpen] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  // Global keyboard shortcut for Command Palette (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsCommandOpen((prev) => !prev)
      }
    }

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 450)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const copyEmailWithConfetti = () => {
    navigator.clipboard.writeText('sahilagarwal1691@gmail.com')
    setCopiedEmail(true)

    // Aggressive Halloween & Cyber Spooky confetti burst
    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.8 },
        colors: ['#ff7a00', '#f97316', '#a855f7', '#10b981', '#ffffff'],
        disableForReducedMotion: true,
      })
    } catch {
      // Ignore if blocked
    }

    setTimeout(() => setCopiedEmail(false), 2400)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToRealm = (realm: RealmId) => {
    setViewMode('realm')
    setActiveRealm(realm)
    if (realm === 'placemux') {
      setEnvironment('forest')
    } else if (realm === 'trebirth' || realm === 'meetmux' || realm === 'northgate') {
      setEnvironment('mansion')
    } else {
      setEnvironment('graveyard')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#060309] text-[#d1d5db] selection:bg-orange-500/30 selection:text-white relative overflow-x-hidden">
      {/* Real Atmospheric Horrific Environment (Night Graveyard / Haunted House / Horrific Forest) */}
      <HorrificEnvironmentBackground
        environment={environment}
        onEnvironmentChange={setEnvironment}
        fxEnabled={fxEnabled}
        onToggleFx={() => setFxEnabled((prev) => !prev)}
      />

      {/* Interactive Embers, Spectral Constellation Lines & Click Shockwave Sparks */}
      <ParticleCanvas environment={environment} enabled={fxEnabled} />

      {/* Cyber-Gothic Dual-Ring Spectral Cursor */}
      <CustomCursor enabled={fxEnabled} />

      {/* 1. Welcome Gateway: First user is welcomed to enter the world of Sahil Agarwal */}
      <AnimatePresence>
        {!hasEntered && (
          <RealmGateway
            onEnter={(initialRealm) => {
              if (initialRealm && initialRealm !== 'hub') {
                navigateToRealm(initialRealm)
              }
              setHasEntered(true)
            }}
          />
        )}
      </AnimatePresence>

      {/* Top Floating Navbar with Realm Breadcrumbs & Mode Switcher */}
      <Navbar
        onOpenCommand={() => setIsCommandOpen(true)}
        currentRealm={activeRealm}
        onSelectRealm={navigateToRealm}
        viewMode={viewMode}
        onToggleViewMode={() => {
          setViewMode((prev) => (prev === 'realm' ? 'classic' : 'realm'))
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      />

      {/* Floating Scroll / Zone Navigator HUD */}
      <ScrollHUD
        viewMode={viewMode}
        activeRealm={activeRealm}
        onSelectRealm={navigateToRealm}
      />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onCopyEmail={copyEmailWithConfetti}
        viewMode={viewMode}
        onSelectRealm={navigateToRealm}
        onToggleViewMode={() => {
          setViewMode((prev) => (prev === 'realm' ? 'classic' : 'realm'))
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
        onChangeEnvironment={setEnvironment}
        onToggleFx={() => setFxEnabled((prev) => !prev)}
      />

      {/* Main Container — Generously Spread Across Viewport */}
      <main className="max-w-6xl mx-auto px-6 sm:px-10 pt-24 pb-24 relative z-10">
        <AnimatePresence mode="wait">
          {viewMode === 'realm' ? (
            // 2. Interactive Activity-Based World Expedition
            <motion.div
              key={`realm-${activeRealm}`}
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="min-h-[80vh]"
            >
              {activeRealm === 'hub' && (
                <RealmHubView onSelectRealm={navigateToRealm} fxEnabled={fxEnabled} />
              )}

              {activeRealm === 'trebirth' && (
                <TrebirthRealm
                  onBack={() => navigateToRealm('hub')}
                  onNext={() => navigateToRealm('meetmux')}
                />
              )}

              {activeRealm === 'meetmux' && (
                <MeetmuxRealm
                  onBack={() => navigateToRealm('hub')}
                  onNext={() => navigateToRealm('northgate')}
                />
              )}

              {activeRealm === 'northgate' && (
                <NorthgateRealm
                  onBack={() => navigateToRealm('hub')}
                  onNext={() => navigateToRealm('placemux')}
                />
              )}

              {activeRealm === 'placemux' && (
                <PlaceMuxRealm
                  onBack={() => navigateToRealm('hub')}
                  onNext={() => navigateToRealm('skills')}
                />
              )}

              {activeRealm === 'skills' && (
                <SkillsGrimoireRealm
                  onBack={() => navigateToRealm('hub')}
                  onNext={() => navigateToRealm('citadel')}
                />
              )}

              {activeRealm === 'citadel' && (
                <CitadelRealm
                  onBack={() => navigateToRealm('hub')}
                  onNext={() => navigateToRealm('contact')}
                />
              )}

              {activeRealm === 'contact' && (
                <ContactRealm onBack={() => navigateToRealm('hub')} />
              )}
            </motion.div>
          ) : (
            // 3. Classic Linear Dossier Scroll View
            <motion.div
              key="classic-dossier"
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-24"
            >
              <HeroSection onCopyEmail={copyEmailWithConfetti} copiedEmail={copiedEmail} />
              <AboutSection />
              <TimelineSection />
              <SpotlightPrinciples />
              <ProjectsSection />
              <SkillMatrix />
              <EducationSection />
              <ContactSection onCopyEmail={copyEmailWithConfetti} copiedEmail={copiedEmail} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unified Bottom Footer */}
        <footer className="pt-12 mt-16 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500 font-mono">
          <div>Sahil Agarwal · VIT-AP '27 · Kolkata, West Bengal</div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Sahil2518"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition-colors"
            >
              GitHub (18+ repos)
            </a>
            <span>•</span>
            <a
              href="https://linkedin.com/in/sahil-agarwal-733347273"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 transition-colors"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
              download
              className="hover:text-emerald-400 transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </footer>
      </main>

      {/* Floating Scroll to Top Pill */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-zinc-950/90 hover:bg-orange-950/60 text-orange-400 hover:text-white border border-orange-500/40 shadow-[0_0_20px_rgba(249,115,22,0.3)] backdrop-blur-sm transition-all active:scale-90 cursor-pointer"
            title="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
