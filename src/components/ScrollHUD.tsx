import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import type { RealmId } from '../realms/RealmHubView'

interface Section {
  id: string
  label: string
}

const CLASSIC_SECTIONS: Section[] = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'principles', label: 'Ethics' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const REALM_ZONES: { id: RealmId; label: string }[] = [
  { id: 'hub', label: 'Overview' },
  { id: 'trebirth', label: '01 · Trebirth CV' },
  { id: 'meetmux', label: '02 · Meetmux ML' },
  { id: 'northgate', label: '03 · Northgate' },
  { id: 'placemux', label: '04 · PlaceMux' },
  { id: 'skills', label: '05 · Skills' },
  { id: 'citadel', label: '06 · Education' },
  { id: 'contact', label: '07 · Contact' },
]

interface ScrollHUDProps {
  viewMode?: 'realm' | 'classic'
  activeRealm?: RealmId
  onSelectRealm?: (realm: RealmId) => void
}

export const ScrollHUD: React.FC<ScrollHUDProps> = ({
  viewMode = 'classic',
  activeRealm = 'hub',
  onSelectRealm,
}) => {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    if (viewMode !== 'classic') return

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35

      for (let i = CLASSIC_SECTIONS.length - 1; i >= 0; i--) {
        const sec = CLASSIC_SECTIONS[i]
        const el = document.getElementById(sec.id)
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sec.id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [viewMode])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const items = viewMode === 'realm' ? REALM_ZONES : CLASSIC_SECTIONS

  return (
    <div className="hidden xl:flex fixed right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5 select-none">
      {items.map((item) => {
        const isActive =
          viewMode === 'realm' ? activeRealm === item.id : activeSection === item.id

        return (
          <button
            key={item.id}
            onClick={() => {
              if (viewMode === 'realm') {
                onSelectRealm?.(item.id as RealmId)
              } else {
                scrollTo(item.id)
              }
            }}
            className="group flex items-center gap-3 py-1 cursor-pointer focus:outline-none"
          >
            {/* Hover Tooltip Label */}
            <span
              className={`text-[10px] font-mono tracking-wider uppercase transition-all duration-200 translate-x-2 group-hover:translate-x-0 ${
                isActive
                  ? 'opacity-100 text-orange-400 font-bold translate-x-0'
                  : 'opacity-0 group-hover:opacity-100 text-zinc-400'
              }`}
            >
              {item.label}
            </span>

            {/* Indicator Dot with Fiery Orange Glow */}
            <div className="relative flex items-center justify-center w-3.5 h-3.5">
              {isActive && (
                <motion.div
                  layoutId="activeHUDIndicator"
                  className="absolute inset-0 rounded-full border border-orange-400/60"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                />
              )}
              <div
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-orange-400 shadow-[0_0_12px_#f97316]'
                    : 'w-1.5 h-1.5 bg-zinc-700 group-hover:bg-orange-300'
                }`}
              />
            </div>
          </button>
        )
      })}
    </div>
  )
}
