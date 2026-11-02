import React, { useState, useEffect } from 'react'
import { FileDown, Terminal, Volume2, VolumeX, Menu, X, Sparkles } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { sound } from '../utils/audio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [audioActive, setAudioActive] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentScroll = window.scrollY
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0)
      setScrolled(currentScroll > 40)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleSound = () => {
    const newState = sound.toggle()
    setAudioActive(newState)
  }

  const navLinks = [
    { label: 'Philosophy & Ethics', href: '#philosophy' },
    { label: 'Experience & LOR', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills & Stack', href: '#skills' },
    { label: 'Terminal', href: '#terminal' },
    { label: 'Contact', href: '#contact' },
  ]

  const handleNavClick = () => {
    sound.playClick()
    setMobileMenuOpen(false)
  }

  return (
    <>
      {/* Top Reading Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-slate-900/60 z-50">
        <div 
          className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#08090d]/90 backdrop-blur-md border-b border-white/[0.07] py-3.5 shadow-2xl' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo / Monogram */}
            <a 
              href="#" 
              onClick={() => sound.playClick(900)}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-sky-500/10 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-cyan-400 text-sm tracking-wider shadow-inner group-hover:border-cyan-400 transition-colors">
                SA
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                  <span>Sahil Agarwal</span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    VIT-AP '27
                  </span>
                </div>
                <div className="text-[11px] font-mono text-slate-400 tracking-tight hidden sm:block">
                  AI & ML Systems Engineer
                </div>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.08] px-3 py-1.5 rounded-full backdrop-blur-md">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-cyan-300 rounded-full hover:bg-white/[0.06] transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right Quick Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Audio toggle button */}
              <button
                onClick={toggleSound}
                title={audioActive ? "Mute interactive audio feedback" : "Enable interactive audio feedback (synthesized clicks)"}
                className={`p-2 rounded-lg border transition-all text-xs flex items-center gap-1.5 ${
                  audioActive 
                    ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/40 shadow-sm shadow-cyan-500/20' 
                    : 'bg-white/[0.02] text-slate-400 border-white/10 hover:text-slate-200 hover:border-white/20'
                }`}
                aria-label="Toggle UI Audio"
              >
                {audioActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span className="font-mono text-[10px] hidden sm:inline">
                  {audioActive ? "SFX ON" : "SFX"}
                </span>
              </button>

              {/* GitHub Link */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-2 rounded-lg bg-white/[0.02] text-slate-300 border border-white/10 hover:text-white hover:border-white/25 transition-all"
                title="View GitHub (Sahil2518)"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              {/* LinkedIn Link */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-2 rounded-lg bg-white/[0.02] text-slate-300 border border-white/10 hover:text-sky-400 hover:border-sky-500/40 transition-all hidden sm:flex"
                title="View LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              {/* Verified Resume Download */}
              <a
                href={PERSONAL_INFO.resumePath}
                download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
                onClick={() => sound.playSuccess()}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/25 hover:border-cyan-400 font-mono text-xs font-medium transition-all shadow-sm shadow-cyan-500/10 group"
              >
                <FileDown className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
                <span className="hidden sm:inline">Resume</span>
                <span className="sm:hidden">CV</span>
              </a>

              {/* Mobile menu button */}
              <button
                onClick={() => {
                  sound.playClick()
                  setMobileMenuOpen(!mobileMenuOpen)
                }}
                className="p-2 lg:hidden rounded-lg bg-white/[0.03] text-slate-300 border border-white/10 hover:text-white"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 border-t border-white/10 bg-[#0a0d14]/95 backdrop-blur-xl px-4 py-5 shadow-2xl">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-cyan-300 hover:bg-white/[0.05] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">
                  {PERSONAL_INFO.location}
                </span>
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
                  className="flex items-center gap-1.5 text-xs font-mono text-cyan-400"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
