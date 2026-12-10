import React, { useState, useEffect } from 'react'
import type { RealmId } from '../realms/RealmHubView'

interface NavbarProps {
  currentRealm: RealmId
  onSelectRealm: (realm: RealmId) => void
}

const REALM_NAMES: Record<RealmId, string> = {
  hub: 'Manor Hall',
  trebirth: 'Room 01 · DeadChickDetector (Trebirth)',
  meetmux: 'Room 02 · Adaptive Exam Engine (Meetmux)',
  northgate: 'Room 03 · Northgate AI Terminal',
  placemux: 'Room 04 · PlaceMux Candidate Matcher',
  crochet: 'Room 05 · Crochet Stories Store & PWA',
  travel: 'Room 06 · WanderLust Travel Platform',
  skills: 'Room 07 · Technical Skills & Stack',
  citadel: 'Room 08 · Education, Certs & LOR',
  contact: 'Room 09 · Contact & Resume',
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRealm,
  onSelectRealm,
}) => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 pt-[env(safe-area-inset-top)] transition-all duration-300 ${
        scrolled
          ? 'bg-[#07050a]/92 backdrop-blur-xl border-b border-white/[0.08]'
          : 'bg-gradient-to-b from-[#060409]/85 via-[#060409]/45 to-transparent backdrop-blur-sm'
      }`}
    >
      <div
        className={`w-full max-w-6xl 2xl:max-w-7xl mx-auto px-3 sm:px-6 md:px-10 flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300 ${
          scrolled ? 'py-3 sm:py-3.5' : 'py-3.5 sm:py-5'
        }`}
      >
        {/* Left: Brand Identity (Click returns to World Hub) */}
        <button
          onClick={() => onSelectRealm('hub')}
          className="text-xs sm:text-sm font-semibold text-white hover:text-orange-300 tracking-tight transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Sahil Agarwal
        </button>

        {/* Center: Subtle Active Chamber Label when inside a chamber */}
        {currentRealm !== 'hub' && (
          <span className="hidden lg:inline-block truncate max-w-[320px] xl:max-w-none text-[11px] font-mono tracking-[0.14em] uppercase text-zinc-400">
            {REALM_NAMES[currentRealm]}
          </span>
        )}

        {/* Right: Clean Simple Actions (Zero Emojis, Zero Arrows) */}
        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          {currentRealm !== 'hub' && (
            <button
              onClick={() => onSelectRealm('hub')}
              className="nav-compact-btn px-2.5 sm:px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-zinc-200 hover:text-white text-[11px] sm:text-xs font-mono transition-colors cursor-pointer whitespace-nowrap"
            >
              Manor Hall
            </button>
          )}

          {currentRealm !== 'contact' && (
            <button
              onClick={() => onSelectRealm('contact')}
              className="nav-compact-btn px-2.5 sm:px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 hover:text-white text-[11px] sm:text-xs font-mono transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact
            </button>
          )}

          <a
            href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
            download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
            className="nav-compact-btn px-3 sm:px-4 py-1.5 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-[11px] sm:text-xs tracking-tight transition-colors active:scale-95 whitespace-nowrap"
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  )
}
