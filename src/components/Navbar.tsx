import React, { useState, useEffect } from 'react'
import { FileDown, Volume2, VolumeX, Menu, X } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { sound } from '../utils/audio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [audioActive, setAudioActive] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleSound = () => {
    const newState = sound.toggle()
    setAudioActive(newState)
  }

  const navLinks = [
    { label: 'Notes', href: '#notes' },
    { label: 'Experience & LOR', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  const handleNavClick = () => {
    sound.playClick()
    setMobileMenuOpen(false)
  }

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled 
          ? 'bg-[#0b0c0e]/90 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Monogram */}
          <a 
            href="#" 
            onClick={() => sound.playClick(900)}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-white/10 flex items-center justify-center font-mono font-bold text-zinc-200 text-xs tracking-wider group-hover:border-white/30 transition-colors">
              SA
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors flex items-center gap-2">
                <span>Sahil Agarwal</span>
                <span className="hidden sm:inline-block text-[10px] font-mono text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded border border-white/5">
                  VIT-AP '27
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors rounded-lg hover:bg-white/[0.03]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Quick Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Audio toggle button */}
            <button
              onClick={toggleSound}
              title={audioActive ? "Disable UI clicks" : "Enable UI clicks"}
              className={`p-2 rounded-lg border transition-all text-xs flex items-center gap-1 ${
                audioActive 
                  ? 'bg-zinc-800 text-zinc-100 border-white/20' 
                  : 'bg-zinc-900/60 text-zinc-500 border-white/5 hover:text-zinc-300'
              }`}
              aria-label="Toggle UI Audio"
            >
              {audioActive ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* GitHub */}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="p-2 rounded-lg bg-zinc-900/60 text-zinc-400 border border-white/5 hover:text-white hover:border-white/20 transition-all"
              title="GitHub Profile"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>

            {/* LinkedIn */}
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="p-2 rounded-lg bg-zinc-900/60 text-zinc-400 border border-white/5 hover:text-white hover:border-white/20 transition-all hidden sm:flex"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>

            {/* Resume Download */}
            <a
              href={PERSONAL_INFO.resumePath}
              download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
              onClick={() => sound.playSuccess()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-mono text-xs font-semibold transition-all shadow-sm"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => {
                sound.playClick()
                setMobileMenuOpen(!mobileMenuOpen)
              }}
              className="p-2 md:hidden rounded-lg bg-zinc-900 text-zinc-300 border border-white/10"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 border-t border-white/10 bg-[#0d0e11] px-4 py-4 shadow-2xl">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3 py-2 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
              <span>{PERSONAL_INFO.location}</span>
              <a
                href={PERSONAL_INFO.resumePath}
                download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
                className="text-zinc-200 hover:underline flex items-center gap-1"
              >
                <FileDown className="w-3.5 h-3.5" />
                Resume PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
