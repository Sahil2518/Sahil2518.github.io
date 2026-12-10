import React, { useState, useEffect } from 'react'
import type { RealmId } from '../realms/RealmHubView'

interface NavbarProps {
  currentRealm: RealmId
  onSelectRealm: (realm: RealmId) => void
}

const REALM_NAMES: Record<RealmId, string> = {
  hub: 'World Hub',
  trebirth: '01 · DeadChickDetector (Trebirth)',
  meetmux: '02 · Adaptive Exam Engine (Meetmux)',
  northgate: '03 · Northgate AI Terminal',
  placemux: '04 · PlaceMux Candidate Matcher',
  skills: '05 · Technical Skills & Stack',
  citadel: '06 · Education, Certs & LOR',
  contact: '07 · Contact & Resume',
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
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07050a]/92 backdrop-blur-xl border-b border-white/[0.08] py-3.5'
          : 'bg-gradient-to-b from-[#060409]/85 via-[#060409]/45 to-transparent backdrop-blur-sm py-5'
      }`}
    >
      <div className="w-full max-w-5xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Left: Brand Identity (Click returns to World Hub) */}
        <button
          onClick={() => onSelectRealm('hub')}
          className="text-sm font-semibold text-white hover:text-orange-300 tracking-tight transition-colors cursor-pointer"
        >
          Sahil Agarwal
        </button>

        {/* Center: Subtle Active Chamber Label when inside a chamber */}
        {currentRealm !== 'hub' && (
          <span className="hidden md:inline-block text-[11px] font-mono tracking-[0.14em] uppercase text-zinc-400">
            {REALM_NAMES[currentRealm]}
          </span>
        )}

        {/* Right: Clean Simple Actions (Zero Emojis, Zero Arrows) */}
        <div className="flex items-center gap-2.5">
          {currentRealm !== 'hub' && (
            <button
              onClick={() => onSelectRealm('hub')}
              className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-zinc-200 hover:text-white text-xs font-mono transition-colors cursor-pointer"
            >
              World Hub
            </button>
          )}

          {currentRealm !== 'contact' && (
            <button
              onClick={() => onSelectRealm('contact')}
              className="px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
            >
              Contact
            </button>
          )}

          <a
            href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
            download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
            className="px-4 py-1.5 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs tracking-tight transition-colors active:scale-95"
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  )
}
