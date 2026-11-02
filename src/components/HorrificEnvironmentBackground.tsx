import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sound } from '../utils/audio'

export type EnvironmentType = 'graveyard' | 'mansion' | 'forest'

interface HorrificEnvironmentBackgroundProps {
  environment?: EnvironmentType
  onEnvironmentChange?: (env: EnvironmentType) => void
}

export const HorrificEnvironmentBackground: React.FC<HorrificEnvironmentBackgroundProps> = ({
  environment = 'graveyard',
  onEnvironmentChange,
}) => {
  const [currentEnv, setCurrentEnv] = useState<EnvironmentType>(environment)
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })
  const [lightning, setLightning] = useState(false)

  // Sync external environment prop
  useEffect(() => {
    setCurrentEnv(environment)
  }, [environment])

  // Track cursor for interactive lantern / flashlight effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Spooky Thunder / Lightning Flashes at random intervals (every 14-26 seconds)
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>
    const triggerLightning = () => {
      setLightning(true)
      setTimeout(() => setLightning(false), 90)
      setTimeout(() => {
        setLightning(true)
        setTimeout(() => setLightning(false), 140)
      }, 160)

      const nextDelay = 14000 + Math.random() * 12000
      timeoutId = setTimeout(triggerLightning, nextDelay)
    }

    timeoutId = setTimeout(triggerLightning, 9000)
    return () => clearTimeout(timeoutId)
  }, [])

  const setEnv = (env: EnvironmentType) => {
    sound.playEerieChime()
    setCurrentEnv(env)
    onEnvironmentChange?.(env)
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* ── Lightning Strike Flash Effect ── */}
      <div
        className={`absolute inset-0 bg-white/20 transition-opacity duration-75 pointer-events-none z-30 ${
          lightning ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* ── Interactive Lantern / Flashlight Cursor Glow ── */}
      <div
        className="absolute pointer-events-none z-20 transition-transform duration-75 ease-out"
        style={{
          width: '700px',
          height: '700px',
          left: `${mousePos.x - 350}px`,
          top: `${mousePos.y - 350}px`,
          background:
            currentEnv === 'forest'
              ? 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, rgba(5, 150, 105, 0.03) 40%, transparent 70%)'
              : currentEnv === 'mansion'
              ? 'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.04) 40%, transparent 70%)'
              : 'radial-gradient(circle, rgba(249, 115, 22, 0.1) 0%, rgba(168, 85, 247, 0.05) 40%, transparent 70%)',
          willChange: 'left, top',
        }}
      />

      {/* ── Atmospheric Scenery Modes (AnimatePresence) ── */}
      <AnimatePresence mode="wait">
        {currentEnv === 'graveyard' && (
          <GraveyardScene key="graveyard" lightning={lightning} />
        )}
        {currentEnv === 'mansion' && (
          <MansionScene key="mansion" lightning={lightning} />
        )}
        {currentEnv === 'forest' && (
          <HorrificForestScene key="forest" lightning={lightning} />
        )}
      </AnimatePresence>

      {/* ── Corner Gothic Spiderwebs (Overlay on all scenes) ── */}
      <div className="absolute top-0 left-0 w-44 h-44 opacity-25 pointer-events-none z-10">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-zinc-400 stroke-[0.8]">
          <path d="M0,0 Q35,5 70,0 M0,0 Q5,35 0,70 M0,0 L70,70 M0,0 L35,80 M0,0 L80,35" />
          <path d="M0,20 Q15,18 20,0 M0,40 Q28,38 40,0 M0,60 Q42,56 60,0 M0,80 Q56,76 80,0" />
          <path d="M15,15 Q25,25 35,15 M30,30 Q45,45 60,30 M45,45 Q65,65 85,45" />
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-44 h-44 opacity-25 pointer-events-none z-10 scale-x-[-1]">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-zinc-400 stroke-[0.8]">
          <path d="M0,0 Q35,5 70,0 M0,0 Q5,35 0,70 M0,0 L70,70 M0,0 L35,80 M0,0 L80,35" />
          <path d="M0,20 Q15,18 20,0 M0,40 Q28,38 40,0 M0,60 Q42,56 60,0 M0,80 Q56,76 80,0" />
          <path d="M15,15 Q25,25 35,15 M30,30 Q45,45 60,30 M45,45 Q65,65 85,45" />
        </svg>
      </div>

      {/* ── Subtle Environmental Vignette Shadow ── */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(6,3,9,0.92)_98%)] pointer-events-none z-15" />

      {/* ── Interactive Atmosphere Switcher Floating Pill ── */}
      <div className="fixed bottom-6 left-6 z-40 pointer-events-auto flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#0a0512]/90 border border-orange-500/30 backdrop-blur-xl shadow-[0_0_25px_rgba(249,115,22,0.25)]">
        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest px-2 font-bold hidden sm:inline">
          Scene:
        </span>
        <button
          onClick={() => setEnv('graveyard')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
            currentEnv === 'graveyard'
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 font-extrabold shadow-[0_0_15px_rgba(249,115,22,0.5)]'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
          }`}
          title="Night Graveyard & Cemetery"
        >
          <span>🪦 Graveyard</span>
        </button>
        <button
          onClick={() => setEnv('mansion')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
            currentEnv === 'mansion'
              ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white font-extrabold shadow-[0_0_15px_rgba(168,85,247,0.5)]'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
          }`}
          title="Haunted House Inside"
        >
          <span>🏚️ Haunted House</span>
        </button>
        <button
          onClick={() => setEnv('forest')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
            currentEnv === 'forest'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 font-extrabold shadow-[0_0_15px_rgba(16,185,129,0.5)]'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
          }`}
          title="Horrific Jungle & Forest"
        >
          <span>🌲 Horrific Forest</span>
        </button>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. NIGHT GRAVEYARD & CEMETERY SCENE
// ─────────────────────────────────────────────────────────────────────────────
const GraveyardScene: React.FC<{ lightning: boolean }> = ({ lightning }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 bg-gradient-to-b from-[#030106] via-[#090412] to-[#050208]"
    >
      {/* Cold Night Sky Stars */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-20" />

      {/* Giant Glowing Harvest / Blood Moon with Real Craters */}
      <div className="absolute top-12 right-12 sm:right-28 w-44 h-44 sm:w-60 sm:h-60 rounded-full bg-gradient-to-br from-[#ffe7ba] via-[#f97316] to-[#9a3412] shadow-[0_0_90px_rgba(249,115,22,0.45)] flex items-center justify-center overflow-hidden">
        {/* Moon Craters */}
        <div className="absolute top-8 left-10 w-9 h-9 rounded-full bg-[#7c2d12]/30 blur-[2px]" />
        <div className="absolute top-20 left-24 w-14 h-14 rounded-full bg-[#7c2d12]/25 blur-[3px]" />
        <div className="absolute bottom-10 right-14 w-12 h-12 rounded-full bg-[#7c2d12]/30 blur-[2px]" />
        <div className="absolute bottom-20 left-12 w-8 h-8 rounded-full bg-[#7c2d12]/20 blur-[1px]" />

        {/* Eerie Translucent Dark Cloud Shrouds Drifting Across Moon */}
        <motion.div
          animate={{ x: [-200, 250] }}
          transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
          className="absolute -inset-10 bg-gradient-to-r from-transparent via-[#060309]/80 to-transparent blur-md"
        />
        <motion.div
          animate={{ x: [250, -200] }}
          transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
          className="absolute -inset-10 bg-gradient-to-r from-transparent via-[#130722]/70 to-transparent blur-lg"
        />
      </div>

      {/* Moon Halo Glow */}
      <div className="absolute top-0 right-0 sm:right-16 w-80 h-80 sm:w-[480px] sm:h-[480px] bg-gradient-to-br from-orange-500/15 via-purple-600/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

      {/* Flying Bats Flapping Across Night Sky */}
      <motion.div
        animate={{
          x: ['-10vw', '110vw'],
          y: ['35vh', '15vh'],
        }}
        transition={{ repeat: Infinity, duration: 18, delay: 2, ease: 'linear' }}
        className="absolute z-10"
      >
        <svg viewBox="0 0 100 50" className="w-12 h-6 fill-zinc-950 drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]">
          <path d="M50,25 Q35,5 20,20 Q10,15 0,25 Q15,40 30,30 Q45,45 50,25 Q55,45 70,30 Q85,40 100,25 Q90,15 80,20 Q65,5 50,25 Z" />
        </svg>
      </motion.div>

      <motion.div
        animate={{
          x: ['110vw', '-10vw'],
          y: ['20vh', '40vh'],
        }}
        transition={{ repeat: Infinity, duration: 22, delay: 8, ease: 'linear' }}
        className="absolute z-10"
      >
        <svg viewBox="0 0 100 50" className="w-9 h-5 fill-zinc-950 opacity-80">
          <path d="M50,25 Q35,5 20,20 Q10,15 0,25 Q15,40 30,30 Q45,45 50,25 Q55,45 70,30 Q85,40 100,25 Q90,15 80,20 Q65,5 50,25 Z" />
        </svg>
      </motion.div>

      {/* ── Distant Haunted Manor on the Jagged Cliff ── */}
      <div className="absolute bottom-40 left-6 sm:left-24 w-72 sm:w-96 h-64 opacity-50 z-5">
        <svg viewBox="0 0 400 300" className="w-full h-full fill-black">
          {/* Jagged Cliff Hill */}
          <path d="M0,300 L60,210 L140,225 L220,180 L320,210 L400,300 Z" />
          {/* Haunted House Spire Towers */}
          <path d="M160,180 L160,110 L180,60 L200,110 L200,180 Z" />
          <path d="M200,180 L200,130 L235,90 L270,130 L270,180 Z" />
          <path d="M125,180 L125,140 L145,105 L160,140 L160,180 Z" />
          {/* Weather Vane / Spire Crest */}
          <line x1="180" y1="60" x2="180" y2="40" stroke="black" strokeWidth="2" />
          <line x1="175" y1="45" x2="185" y2="45" stroke="black" strokeWidth="2" />
        </svg>

        {/* Flickering Yellow Candlelight in Manor Windows */}
        <div className="absolute top-[125px] left-[175px] w-2.5 h-3.5 bg-amber-400 rounded-t-sm shadow-[0_0_12px_#fbbf24] animate-pulse" />
        <div className="absolute top-[140px] left-[225px] w-3 h-4 bg-amber-400/90 rounded-t-sm shadow-[0_0_12px_#fbbf24] animate-pulse" />
      </div>

      {/* ── Gnarled Twisted Dead Trees, Gravestones & Pumpkins (Full Width Horizon) ── */}
      <div className="absolute bottom-0 inset-x-0 h-80 sm:h-96 z-10 pointer-events-none">
        <svg
          viewBox="0 0 1600 400"
          preserveAspectRatio="none"
          className="w-full h-full fill-black"
        >
          {/* Rolling Cemetery Ground */}
          <path d="M0,400 L0,320 Q200,280 450,330 T900,310 T1350,340 T1600,300 L1600,400 Z" />

          {/* Left Twisted Gnarled Horrific Tree */}
          <path d="M80,350 Q95,240 120,190 Q90,140 60,110 Q50,100 30,115 M120,190 Q150,130 180,80 Q200,50 230,40 M180,80 Q160,40 140,20 M120,230 Q160,210 200,200 Q230,190 250,160 M80,350 Q70,300 40,270 Q20,250 0,260" stroke="black" strokeWidth="18" strokeLinecap="round" fill="none" />

          {/* Right Twisted Horrific Tree */}
          <path d="M1520,360 Q1500,250 1470,180 Q1510,120 1550,70 Q1570,50 1600,40 M1470,180 Q1430,120 1390,90 Q1360,70 1330,80 M1430,120 Q1440,60 1450,20 M1470,220 Q1420,210 1380,230 Q1340,240 1310,220 M1520,360 Q1540,310 1580,290" stroke="black" strokeWidth="18" strokeLinecap="round" fill="none" />

          {/* Center Midground Twisted Branches */}
          <path d="M780,340 Q795,260 820,210 Q790,170 770,140 M820,210 Q850,170 880,130 M820,250 Q860,240 890,220" stroke="black" strokeWidth="10" strokeLinecap="round" fill="none" />

          {/* Crooked Gravestone 1 (Left) */}
          <path d="M260,340 L260,275 Q275,260 290,275 L290,340 Z" />
          {/* Gravestone 2 with Celtic Cross (Mid-Left) */}
          <path d="M500,340 L500,260 L480,260 L480,250 L500,250 L500,230 L510,230 L510,250 L530,250 L530,260 L510,260 L510,340 Z" />
          <circle cx="505" cy="255" r="14" fill="none" stroke="black" strokeWidth="4" />

          {/* Gravestone 3 Crooked (Center) */}
          <path d="M890,335 L885,280 Q900,265 915,278 L925,335 Z" />

          {/* Gravestone 4 (Right) */}
          <path d="M1200,345 L1200,270 Q1215,255 1230,270 L1230,345 Z" />
          {/* Gravestone 5 Cross (Far-Right) */}
          <path d="M1360,350 L1360,280 L1345,280 L1345,270 L1360,270 L1360,250 L1370,250 L1370,270 L1385,270 L1385,280 L1370,280 L1370,350 Z" />

          {/* Iron Cemetery Fence Bars */}
          <path d="M350,340 L350,290 M370,340 L370,290 M390,340 L390,290 M410,340 L410,290 M430,340 L430,290 M340,310 L440,310 M340,330 L440,330" stroke="black" strokeWidth="3" strokeLinecap="round" />
          <path d="M1040,340 L1040,290 M1060,340 L1060,290 M1080,340 L1080,290 M1100,340 L1100,290 M1120,340 L1120,290 M1030,310 L1130,310 M1030,330 L1130,330" stroke="black" strokeWidth="3" strokeLinecap="round" />
        </svg>

        {/* Glowing Jack-o'-Lantern Pumpkins on Cemetery Floor */}
        <div className="absolute bottom-6 left-28 sm:left-48 w-14 h-12">
          {/* Pumpkin Body */}
          <div className="relative w-full h-full rounded-3xl bg-gradient-to-t from-orange-950 via-orange-600 to-amber-500 shadow-[0_0_25px_rgba(249,115,22,0.6)] border border-orange-500/40">
            {/* Sinister Carved Eyes & Mouth Glowing Fire */}
            <div className="absolute top-3 left-2.5 w-2 h-2.5 bg-yellow-200 rotate-12 shadow-[0_0_8px_#fde047] clip-triangle" />
            <div className="absolute top-3 right-2.5 w-2 h-2.5 bg-yellow-200 -rotate-12 shadow-[0_0_8px_#fde047] clip-triangle" />
            <div className="absolute bottom-2 left-3 right-3 h-2 bg-yellow-300 rounded-b-md shadow-[0_0_10px_#fde047] flex justify-around">
              <span className="w-1 h-1 bg-orange-950 rounded-t" />
              <span className="w-1 h-1 bg-orange-950 rounded-t" />
            </div>
            {/* Stem */}
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-emerald-900 rounded-t" />
          </div>
        </div>

        <div className="absolute bottom-8 right-24 sm:right-64 w-12 h-10">
          <div className="relative w-full h-full rounded-2xl bg-gradient-to-t from-orange-950 via-orange-600 to-amber-500 shadow-[0_0_20px_rgba(249,115,22,0.5)] border border-orange-500/40">
            <div className="absolute top-2.5 left-2 w-1.5 h-2 bg-yellow-200 shadow-[0_0_6px_#fde047]" />
            <div className="absolute top-2.5 right-2 w-1.5 h-2 bg-yellow-200 shadow-[0_0_6px_#fde047]" />
            <div className="absolute bottom-1.5 left-2 right-2 h-1.5 bg-yellow-300 rounded-b shadow-[0_0_8px_#fde047]" />
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-emerald-900 rounded-t" />
          </div>
        </div>
      </div>

      {/* ── Volumetric Rolling Ground Fog (Parallax Billowing Waves) ── */}
      <motion.div
        animate={{ x: [-120, 120, -120] }}
        transition={{ repeat: Infinity, duration: 20, ease: 'easeInOut' }}
        className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-purple-950/40 via-purple-900/15 to-transparent blur-3xl z-12 pointer-events-none"
      />
      <motion.div
        animate={{ x: [120, -120, 120] }}
        transition={{ repeat: Infinity, duration: 16, ease: 'easeInOut' }}
        className="absolute -bottom-6 inset-x-0 h-40 bg-gradient-to-t from-orange-950/30 via-zinc-900/20 to-transparent blur-2xl z-13 pointer-events-none"
      />

      {/* ── Floating Will-o'-the-Wisp Soul Orbs ── */}
      {[
        { x: '18%', y: '65%', color: 'from-orange-400 to-amber-300', delay: 0 },
        { x: '35%', y: '75%', color: 'from-purple-400 to-violet-300', delay: 1.5 },
        { x: '55%', y: '70%', color: 'from-emerald-400 to-teal-300', delay: 2.8 },
        { x: '72%', y: '62%', color: 'from-cyan-400 to-sky-300', delay: 0.8 },
        { x: '88%', y: '80%', color: 'from-orange-400 to-amber-300', delay: 3.2 },
      ].map((wisp, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -40, -10, -50, 0],
            opacity: [0.2, 0.8, 0.4, 0.9, 0.2],
            scale: [0.8, 1.2, 0.9, 1.3, 0.8],
          }}
          transition={{ repeat: Infinity, duration: 6 + i, delay: wisp.delay, ease: 'easeInOut' }}
          className={`absolute w-3 h-3 rounded-full bg-gradient-to-tr ${wisp.color} shadow-[0_0_15px_currentColor] z-14 pointer-events-none`}
          style={{ left: wisp.x, top: wisp.y }}
        />
      ))}
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. HAUNTED HOUSE INSIDE SCENE (Dilapidated Victorian Interior)
// ─────────────────────────────────────────────────────────────────────────────
const MansionScene: React.FC<{ lightning: boolean }> = ({ lightning }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 bg-[#08040a]"
    >
      {/* Peeling Dark Damask Victorian Wallpaper */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a855f7_1.2px,transparent_1.2px)] [background-size:28px_28px]" />

      {/* Tall Gothic Arched Windows Overlooking Storm Outside */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-8 sm:gap-16 z-5">
        {[1, 2].map((win) => (
          <div
            key={win}
            className="w-40 sm:w-56 h-72 sm:h-96 rounded-t-full border-4 border-zinc-900 bg-gradient-to-b from-[#12071f] via-[#090312] to-[#040106] relative overflow-hidden shadow-[inset_0_0_30px_rgba(0,0,0,0.9)]"
          >
            {/* Diamond Leaded Window Panes */}
            <div className="absolute inset-0 opacity-30 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_75%,rgba(255,255,255,0.15)_75%)] bg-[length:24px_24px]" />

            {/* Tree Branch Silhouettes Outside Window */}
            <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full fill-none stroke-black stroke-[3]">
              <path d="M0,150 Q40,110 50,70 Q70,40 100,20 M50,70 Q30,40 10,10" />
            </svg>

            {/* Raindrops Streaming Down Panes */}
            <motion.div
              animate={{ y: [-100, 300] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
              className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.08),transparent)]"
            />
          </div>
        ))}
      </div>

      {/* Hanging Wrought Iron Chandelier with Swaying Candle Flames */}
      <motion.div
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-48 z-10 origin-top flex flex-col items-center"
      >
        {/* Chain */}
        <div className="w-1 h-20 bg-zinc-800" />
        {/* Chandelier Ring */}
        <div className="w-48 h-6 rounded-full border-2 border-zinc-700 bg-zinc-900/60 relative flex justify-between px-3 items-center">
          {[-18, -6, 6, 18].map((candle, idx) => (
            <div key={idx} className="relative flex flex-col items-center">
              {/* Flickering Flame */}
              <motion.div
                animate={{ scale: [1, 1.25, 0.9, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 0.8, delay: idx * 0.15 }}
                className="w-2.5 h-4 rounded-full bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-200 shadow-[0_0_15px_#f59e0b] -top-4 absolute"
              />
              {/* Candle Body */}
              <div className="w-2 h-4 bg-amber-100/90 rounded-sm" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Cursed Antique Portraits on Walls with Glowing Spectral Eyes */}
      <div className="absolute top-28 left-6 sm:left-14 w-28 sm:w-36 h-36 sm:h-48 rounded-xl border-4 border-amber-900/70 bg-[#07030a] shadow-[0_0_25px_rgba(0,0,0,0.9)] p-2 z-8 hidden md:block">
        <div className="w-full h-full bg-zinc-950/80 rounded border border-zinc-800 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Victorian Silhouette */}
          <div className="w-14 h-16 rounded-full bg-zinc-900 border border-zinc-800 relative">
            {/* Glowing Eyes that Subtle Shift */}
            <div className="absolute top-6 left-3 w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc] animate-ping" />
            <div className="absolute top-6 right-3 w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc] animate-ping" />
          </div>
          <div className="text-[8px] font-mono text-zinc-600 mt-2">ANNO 1894</div>
        </div>
      </div>

      {/* Dilapidated Wooden Floorboards with Fog */}
      <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-black via-[#0d0614] to-transparent z-10">
        <div className="w-full h-full border-t border-zinc-800/60 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:60px_100%]" />
      </div>

      {/* Creeping Ectoplasm Fog Floor */}
      <motion.div
        animate={{ x: [-80, 80, -80] }}
        transition={{ repeat: Infinity, duration: 15, ease: 'easeInOut' }}
        className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-purple-900/30 via-violet-950/20 to-transparent blur-3xl z-12 pointer-events-none"
      />
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. HORRIFIC FOREST & JUNGLE SCENE (Dense Dark Woods with Glowing Eyes)
// ─────────────────────────────────────────────────────────────────────────────
const HorrificForestScene: React.FC<{ lightning: boolean }> = ({ lightning }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 bg-gradient-to-b from-[#020603] via-[#040e07] to-[#020503]"
    >
      {/* Bioluminescent Toxic Canopy Fog */}
      <div className="absolute -top-32 inset-x-0 h-96 bg-emerald-900/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Hanging Jungle Vines & Spanish Moss from Top */}
      <div className="absolute top-0 inset-x-0 h-48 z-10">
        <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="w-full h-full fill-none stroke-black stroke-[5] opacity-80">
          <path d="M0,0 Q50,120 70,180 M120,0 Q160,140 180,210 M250,0 Q230,90 220,150 M380,0 Q410,130 430,190 M520,0 Q500,80 480,140 M650,0 Q690,160 710,220 M820,0 Q800,100 780,160 M940,0 Q980,150 1000,210 M1100,0 Q1080,90 1060,150" />
        </svg>
      </div>

      {/* Dense Silhouettes of Massive Gnarled Ancient Trees */}
      <div className="absolute inset-0 z-5">
        <svg viewBox="0 0 1400 800" preserveAspectRatio="none" className="w-full h-full fill-black">
          {/* Giant Trunk Left */}
          <path d="M-50,800 L40,0 L180,0 L110,800 Z" />
          {/* Giant Trunk Right */}
          <path d="M1280,800 L1220,0 L1350,0 L1450,800 Z" />
          {/* Overarching Twisted Canopy Branches */}
          <path d="M40,150 Q300,80 500,120 Q700,160 900,100 Q1100,60 1220,150" stroke="black" strokeWidth="35" strokeLinecap="round" fill="none" />
          <path d="M110,320 Q350,260 550,290" stroke="black" strokeWidth="22" strokeLinecap="round" fill="none" />
          <path d="M1280,350 Q1050,290 850,330" stroke="black" strokeWidth="22" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      {/* Sinister Glowing Beast Eyes in the Dark Shadows (Blinking) */}
      {[
        { x: '12%', y: '38%', color: 'bg-emerald-400', delay: 0 },
        { x: '24%', y: '58%', color: 'bg-red-500', delay: 2.2 },
        { x: '78%', y: '42%', color: 'bg-amber-400', delay: 1.4 },
        { x: '89%', y: '62%', color: 'bg-purple-400', delay: 3.1 },
        { x: '50%', y: '26%', color: 'bg-emerald-300', delay: 4.0 },
      ].map((eye, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0, 1, 1, 0, 0],
            scaleY: [0, 1, 1, 0, 0],
          }}
          transition={{ repeat: Infinity, duration: 5, delay: eye.delay, times: [0, 0.1, 0.7, 0.8, 1] }}
          className="absolute z-12 flex gap-2 items-center"
          style={{ left: eye.x, top: eye.y }}
        >
          <div className={`w-3 h-1.5 rounded-full ${eye.color} shadow-[0_0_12px_currentColor]`} />
          <div className={`w-3 h-1.5 rounded-full ${eye.color} shadow-[0_0_12px_currentColor]`} />
        </motion.div>
      ))}

      {/* Bioluminescent Toxic Mushrooms on Forest Floor */}
      <div className="absolute bottom-6 left-16 sm:left-32 flex items-end gap-3 z-11">
        <div className="w-8 h-10 flex flex-col items-center">
          <div className="w-8 h-5 rounded-t-full bg-emerald-500 shadow-[0_0_20px_#10b981] border border-emerald-300/60" />
          <div className="w-2 h-5 bg-emerald-950 rounded-b" />
        </div>
        <div className="w-6 h-8 flex flex-col items-center">
          <div className="w-6 h-4 rounded-t-full bg-teal-400 shadow-[0_0_15px_#2dd4bf] border border-teal-300/60" />
          <div className="w-1.5 h-4 bg-teal-950 rounded-b" />
        </div>
      </div>

      <div className="absolute bottom-8 right-16 sm:right-40 flex items-end gap-2.5 z-11">
        <div className="w-7 h-9 flex flex-col items-center">
          <div className="w-7 h-4.5 rounded-t-full bg-purple-500 shadow-[0_0_20px_#a855f7] border border-purple-300/60" />
          <div className="w-2 h-4.5 bg-purple-950 rounded-b" />
        </div>
        <div className="w-5 h-7 flex flex-col items-center">
          <div className="w-5 h-3.5 rounded-t-full bg-emerald-400 shadow-[0_0_15px_#34d399]" />
          <div className="w-1.5 h-3.5 bg-emerald-950 rounded-b" />
        </div>
      </div>

      {/* Creeping Toxic Green Swamp Mist */}
      <motion.div
        animate={{ x: [-90, 90, -90] }}
        transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
        className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-emerald-950/40 via-emerald-900/15 to-transparent blur-3xl z-12 pointer-events-none"
      />

      {/* Drifting Bioluminescent Forest Spores */}
      {[...Array(9)].map((_, idx) => (
        <motion.div
          key={idx}
          animate={{
            y: [0, -70, -20, -100],
            x: [0, (idx % 2 === 0 ? 30 : -30), 0],
            opacity: [0, 0.9, 0.4, 0],
          }}
          transition={{ repeat: Infinity, duration: 7 + (idx % 4), delay: idx * 0.7, ease: 'easeInOut' }}
          className="absolute w-2 h-2 rounded-full bg-emerald-300 shadow-[0_0_10px_#6ee7b7] z-14 pointer-events-none"
          style={{
            left: `${15 + idx * 9}%`,
            bottom: `${10 + (idx % 3) * 12}%`,
          }}
        />
      ))}
    </motion.div>
  )
}
