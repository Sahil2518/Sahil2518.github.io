import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { RealmGateway } from './components/RealmGateway'
import { RealmHubView, ROOM_DIRECTORY, RealmId } from './realms/RealmHubView'
import { DoorTransitionOverlay, type DoorTransitionTarget } from './components/DoorTransitionOverlay'
import { TrebirthRealm } from './realms/TrebirthRealm'
import { MeetmuxRealm } from './realms/MeetmuxRealm'
import { NorthgateRealm } from './realms/NorthgateRealm'
import { PlaceMuxRealm } from './realms/PlaceMuxRealm'
import { CrochetStoriesRealm } from './realms/CrochetStoriesRealm'
import { TravelRealm } from './realms/TravelRealm'
import { SkillsGrimoireRealm } from './realms/SkillsGrimoireRealm'
import { CitadelRealm } from './realms/CitadelRealm'
import { ContactRealm } from './realms/ContactRealm'
import { HorrificEnvironmentBackground, EnvironmentType } from './components/HorrificEnvironmentBackground'
import type { HauntedIntensity } from './components/HauntedEntitiesCanvas'
import { ParticleCanvas } from './components/ParticleCanvas'

interface RoomAtmosphere {
  environment: EnvironmentType
  tintClass: string
}

const ROOM_ATMOSPHERE: Record<RealmId, RoomAtmosphere> = {
  hub: {
    environment: 'graveyard',
    tintClass: 'from-[#060409]/60 via-[#0a0612]/35 to-[#060409]/85',
  },
  trebirth: {
    environment: 'mansion',
    tintClass: 'from-[#140804]/65 via-[#0b0402]/40 to-[#060409]/85',
  },
  meetmux: {
    environment: 'mansion',
    tintClass: 'from-[#0e0717]/65 via-[#090510]/40 to-[#060409]/85',
  },
  northgate: {
    environment: 'graveyard',
    tintClass: 'from-[#040c14]/65 via-[#040910]/40 to-[#060409]/85',
  },
  placemux: {
    environment: 'forest',
    tintClass: 'from-[#04120c]/65 via-[#040b08]/40 to-[#060409]/85',
  },
  crochet: {
    environment: 'mansion',
    tintClass: 'from-[#160a08]/65 via-[#0e0504]/40 to-[#060409]/85',
  },
  travel: {
    environment: 'forest',
    tintClass: 'from-[#040e16]/65 via-[#040a10]/40 to-[#060409]/85',
  },
  skills: {
    environment: 'mansion',
    tintClass: 'from-[#100904]/65 via-[#0a0503]/40 to-[#060409]/85',
  },
  citadel: {
    environment: 'graveyard',
    tintClass: 'from-[#080614]/65 via-[#05040d]/40 to-[#060409]/85',
  },
  contact: {
    environment: 'forest',
    tintClass: 'from-[#06090e]/65 via-[#05070a]/40 to-[#060409]/85',
  },
}

type TransitionDir = 'enter' | 'exit'

const chamberVariants = {
  initial: (dir: TransitionDir) => ({
    opacity: 0,
    scale: dir === 'enter' ? 0.96 : 1.03,
    y: dir === 'enter' ? 14 : 0,
  }),
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: (dir: TransitionDir) => ({
    opacity: 0,
    scale: dir === 'enter' ? 1.03 : 0.96,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState<boolean>(false)
  const [activeRealm, setActiveRealm] = useState<RealmId>('hub')
  const [transitionDir, setTransitionDir] = useState<TransitionDir>('enter')
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [openingRoomId, setOpeningRoomId] = useState<RealmId | null>(null)
  const [doorTarget, setDoorTarget] = useState<DoorTransitionTarget | null>(null)
  const [hauntedIntensity, setHauntedIntensity] = useState<HauntedIntensity>('ambient')
  const [pulseNonce, setPulseNonce] = useState<number>(0)

  const mainRef = useRef<HTMLElement | null>(null)
  const overlayTimerRef = useRef<number | null>(null)
  const swapTimerRef = useRef<number | null>(null)
  const endTimerRef = useRef<number | null>(null)

  const clearTransitionTimers = () => {
    if (overlayTimerRef.current) {
      window.clearTimeout(overlayTimerRef.current)
      overlayTimerRef.current = null
    }
    if (swapTimerRef.current) {
      window.clearTimeout(swapTimerRef.current)
      swapTimerRef.current = null
    }
    if (endTimerRef.current) {
      window.clearTimeout(endTimerRef.current)
      endTimerRef.current = null
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTransitionTimers()
    }
  }, [])

  const focusRoomContainer = () => {
    window.requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true })
    })
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToRealm = (realm: RealmId, options?: { fromHall?: boolean }) => {
    if (realm === activeRealm) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (realm === 'hub') {
      clearTransitionTimers()
      setOpeningRoomId(null)
      setDoorTarget(null)
      setTransitionDir('exit')
      setActiveRealm('hub')
      window.scrollTo({ top: 0, behavior: 'auto' })
      focusRoomContainer()
      return
    }

    // Avoid interrupting an active door swing unless escaping back to Manor Hall
    if (openingRoomId || doorTarget) return

    clearTransitionTimers()

    const roomMeta = ROOM_DIRECTORY.find((r) => r.id === realm)
    const nextTarget: DoorTransitionTarget = {
      number: roomMeta?.roomLabel ?? 'Room',
      title: roomMeta?.title ?? 'Interior',
      subtitle: roomMeta?.subtitle,
      accentHex: roomMeta?.accentHex ?? '#fb923c',
    }

    if (options?.fromHall) {
      // Brief tactile handle drop on clicked Manor Hall door before focusing the big hero door walkthrough
      setOpeningRoomId(realm)

      overlayTimerRef.current = window.setTimeout(() => {
        setDoorTarget(nextTarget)
      }, 180)

      swapTimerRef.current = window.setTimeout(() => {
        setTransitionDir('enter')
        setActiveRealm(realm)
        window.scrollTo({ top: 0, behavior: 'auto' })
        focusRoomContainer()
      }, 2420)

      endTimerRef.current = window.setTimeout(() => {
        setDoorTarget(null)
        setOpeningRoomId(null)
      }, 2480)
      return
    }

    // Direct entry from inside another room or Navbar:
    // big door closed -> brass handle turns -> slowly swings open -> slowly walks inside -> reveals room details
    setDoorTarget(nextTarget)

    swapTimerRef.current = window.setTimeout(() => {
      setTransitionDir('enter')
      setActiveRealm(realm)
      window.scrollTo({ top: 0, behavior: 'auto' })
      focusRoomContainer()
    }, 2240)

    endTimerRef.current = window.setTimeout(() => {
      setDoorTarget(null)
    }, 2300)
  }

  const room = ROOM_ATMOSPHERE[activeRealm]

  return (
    <div
      className={`bg-[#060309] text-[#d1d5db] selection:bg-orange-500/30 selection:text-white relative ${
        hasEntered ? 'min-h-[100dvh] overflow-x-hidden' : 'h-[100dvh] overflow-hidden'
      }`}
    >
      <HorrificEnvironmentBackground
        environment={room.environment}
        tintClass={room.tintClass}
        intensity={hauntedIntensity}
        pulseNonce={pulseNonce}
      />

      <ParticleCanvas environment={room.environment} enabled />

      <DoorTransitionOverlay target={doorTarget} />

      <AnimatePresence>
        {!hasEntered && (
          <RealmGateway
            onEnter={() => {
              setTransitionDir('enter')
              setActiveRealm('hub')
              setHasEntered(true)
              focusRoomContainer()
            }}
          />
        )}
      </AnimatePresence>

      {hasEntered && (
        <>
          <Navbar currentRealm={activeRealm} onSelectRealm={(realm) => navigateToRealm(realm)} />

          <main
            ref={mainRef}
            tabIndex={-1}
            className="w-full max-w-6xl 2xl:max-w-7xl mx-auto px-3 sm:px-6 md:px-10 pt-20 sm:pt-24 pb-20 sm:pb-28 relative z-10 focus:outline-none"
          >
            <AnimatePresence mode="wait" custom={transitionDir}>
              <motion.div
                key={activeRealm}
                custom={transitionDir}
                variants={chamberVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="min-h-[78dvh] origin-center"
              >
                {activeRealm === 'hub' && (
                  <RealmHubView
                    onSelectRealm={(realm) => navigateToRealm(realm, { fromHall: true })}
                    openingRoomId={openingRoomId}
                    intensity={hauntedIntensity}
                    onToggleIntensity={() =>
                      setHauntedIntensity((prev) => (prev === 'ambient' ? 'surge' : 'ambient'))
                    }
                    onStirShadows={() => setPulseNonce((n) => n + 1)}
                  />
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
                    onNext={() => navigateToRealm('crochet')}
                  />
                )}

                {activeRealm === 'crochet' && (
                  <CrochetStoriesRealm
                    onBack={() => navigateToRealm('hub')}
                    onNext={() => navigateToRealm('travel')}
                  />
                )}

                {activeRealm === 'travel' && (
                  <TravelRealm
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
            </AnimatePresence>

            <footer className="pt-10 sm:pt-12 mt-12 sm:mt-16 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500 font-mono text-center md:text-left">
              <div>Sahil Agarwal · VIT-AP &apos;27 · AI &amp; ML Engineer</div>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <a
                  href="https://github.com/Sahil2518"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-400 transition-colors"
                >
                  GitHub (18+ repos)
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://linkedin.com/in/sahil-agarwal-733347273"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-purple-400 transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
                  download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Resume PDF
                </a>
              </div>
            </footer>
          </main>

          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                transition={{ duration: 0.2 }}
                onClick={scrollToTop}
                className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 sm:right-6 z-40 px-4 py-2 min-h-[40px] rounded-full bg-zinc-950/90 hover:bg-orange-950/60 text-xs font-mono uppercase tracking-wider text-orange-300 hover:text-white border border-orange-500/40 shadow-[0_0_20px_rgba(249,115,22,0.25)] backdrop-blur-sm transition-all active:scale-95 cursor-pointer"
                title="Scroll back to top"
              >
                Top
              </motion.button>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}

export default App
