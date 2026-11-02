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
import { sound } from './utils/audio'
import { ArrowUp } from 'lucide-react'

export const App: React.FC = () => {
  const [isCommandOpen, setIsCommandOpen] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  // Global keyboard shortcut for Command Palette (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        sound.playClick()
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
    sound.playSuccess()

    // Elegant monochrome & emerald celebratory burst
    try {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#ffffff', '#e4e4e7', '#a1a1aa', '#34d399'],
        disableForReducedMotion: true,
      })
    } catch {
      // Ignore if blocked
    }

    setTimeout(() => setCopiedEmail(false), 2400)
  }

  const scrollToTop = () => {
    sound.playClick()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#07080b] bg-grid-pattern text-[#cbd0dc] selection:bg-white/20 selection:text-white relative">
      {/* Top Navbar */}
      <Navbar onOpenCommand={() => setIsCommandOpen(true)} />

      {/* Floating Scroll HUD for Desktop */}
      <ScrollHUD />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onCopyEmail={copyEmailWithConfetti}
      />

      {/* Main Container */}
      <main className="max-w-3xl mx-auto px-5 sm:px-8 space-y-24 pb-24">
        {/* Hero Section */}
        <HeroSection onCopyEmail={copyEmailWithConfetti} copiedEmail={copiedEmail} />

        {/* About Section */}
        <AboutSection />

        {/* Work Experience Timeline */}
        <TimelineSection />

        {/* Engineering Principles */}
        <SpotlightPrinciples />

        {/* Selected Projects */}
        <ProjectsSection />

        {/* Technical Skills Matrix */}
        <SkillMatrix />

        {/* Education & Credentials */}
        <EducationSection />

        {/* Contact Section */}
        <ContactSection onCopyEmail={copyEmailWithConfetti} copiedEmail={copiedEmail} />

        {/* Footer */}
        <footer className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500 font-mono">
          <div>Sahil Agarwal · VIT-AP '27 · Kolkata, West Bengal</div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Sahil2518"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors"
            >
              GitHub (18+ repos)
            </a>
            <span>•</span>
            <a
              href="https://linkedin.com/in/sahil-agarwal-733347273"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
              download
              className="hover:text-zinc-300 transition-colors"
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
            className="fixed bottom-6 right-6 z-40 p-2.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 shadow-xl backdrop-blur-sm transition-colors active:scale-90"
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
