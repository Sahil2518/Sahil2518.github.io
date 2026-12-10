import React from 'react'
import { motion } from 'framer-motion'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import type { HauntedIntensity } from '../components/HauntedEntitiesCanvas'

export type RealmId =
  | 'hub'
  | 'trebirth'
  | 'meetmux'
  | 'northgate'
  | 'placemux'
  | 'crochet'
  | 'travel'
  | 'skills'
  | 'citadel'
  | 'contact'

export interface RoomDescriptor {
  id: RealmId
  number: string
  roomLabel: string
  title: string
  subtitle: string
  contextLabel: string
  metrics: string
  accentDot: string
  accentHex: string
  actionLabel: string
}

export const ROOM_DIRECTORY: RoomDescriptor[] = [
  {
    id: 'trebirth',
    number: '01',
    roomLabel: 'Room 01',
    title: 'DeadChickDetector — Trebirth',
    subtitle: 'Industrial edge computer vision and poultry mortality detection pipeline.',
    contextLabel: 'Trebirth Pvt. Ltd · Computer Vision Intern',
    metrics: '96.20% F1 · INT8 ONNX / TFLite · Official LOR',
    accentDot: 'bg-emerald-400',
    accentHex: '#34d399',
    actionLabel: 'Open Door',
  },
  {
    id: 'meetmux',
    number: '02',
    roomLabel: 'Room 02',
    title: 'Adaptive Exam Engine — Meetmux',
    subtitle: 'Dynamic testing engine built with Thompson Sampling Bandits and 2PL IRT.',
    contextLabel: 'Meetmux · AI Intern · Live on Vercel',
    metrics: 'Thompson Sampling · 2PL IRT · Neon PostgreSQL',
    accentDot: 'bg-purple-400',
    accentHex: '#c084fc',
    actionLabel: 'Open Door',
  },
  {
    id: 'northgate',
    number: '03',
    roomLabel: 'Room 03',
    title: 'Northgate AI Quant Terminal',
    subtitle: '8-model equity forecasting benchmark with Markowitz portfolio optimization.',
    contextLabel: 'Quantitative Finance · PyTorch & FastAPI',
    metrics: '<45ms P95 · 8 Models · FinBERT Sentiment',
    accentDot: 'bg-orange-400',
    accentHex: '#fb923c',
    actionLabel: 'Open Door',
  },
  {
    id: 'placemux',
    number: '04',
    roomLabel: 'Room 04',
    title: 'PlaceMux Candidate Matcher',
    subtitle: '7-layer semantic resume-job matching powered by the ESCO taxonomy graph.',
    contextLabel: 'NLP & Knowledge Graphs · Gemini API',
    metrics: 'Zero Regex Rejections · ESCO Graph Alignment',
    accentDot: 'bg-cyan-400',
    accentHex: '#22d3ee',
    actionLabel: 'Open Door',
  },
  {
    id: 'crochet',
    number: '05',
    roomLabel: 'Room 05',
    title: 'Crochet Stories — E-Commerce Store',
    subtitle:
      'Handmade crochet storefront & PWA with search, wishlists, 1-5 star reviews, and Razorpay checkout.',
    contextLabel: 'Full-Stack Web · Live on Vercel & GitHub',
    metrics: 'Next.js 16 · PostgreSQL · Razorpay · next-pwa',
    accentDot: 'bg-rose-300',
    accentHex: '#fda4af',
    actionLabel: 'Open Door',
  },
  {
    id: 'travel',
    number: '06',
    roomLabel: 'Room 06',
    title: 'WanderLust — Travel Destinations',
    subtitle:
      'Vacation rentals and destination portal built on Express 5 MVC, MongoDB Mongoose, and EJS views.',
    contextLabel: 'Full-Stack MVC · Live on Vercel & GitHub',
    metrics: 'Express 5 · MongoDB · Mongoose · EJS',
    accentDot: 'bg-sky-400',
    accentHex: '#38bdf8',
    actionLabel: 'Open Door',
  },
  {
    id: 'skills',
    number: '07',
    roomLabel: 'Room 07',
    title: 'Technical Skills & Stack',
    subtitle:
      'Complete production-verified stack across AI, edge vision, databases, and full-stack apps.',
    contextLabel: 'Technical Matrix · Proof of Work',
    metrics: 'PyTorch · YOLOv8s · Next.js 16 · Express 5 · FastAPI',
    accentDot: 'bg-amber-400',
    accentHex: '#fbbf24',
    actionLabel: 'Open Door',
  },
  {
    id: 'citadel',
    number: '08',
    roomLabel: 'Room 08',
    title: 'Education, Certs & LOR',
    subtitle:
      "Final-year B.Tech AI/ML at VIT-AP ('27), Oracle Cloud GenAI certification, and Trebirth Executive LOR.",
    contextLabel: 'Credentials & Honors · VIT-AP & Oracle',
    metrics: "VIT-AP '27 · OCI GenAI · Executive LOR",
    accentDot: 'bg-rose-400',
    accentHex: '#fb7185',
    actionLabel: 'Open Door',
  },
  {
    id: 'contact',
    number: '09',
    roomLabel: 'Room 09',
    title: 'Contact, Social Links & Resume',
    subtitle:
      'Available for Summer / Fall 2026 AI, ML & Full-Stack Engineering Roles and Internships.',
    contextLabel: 'Direct Dispatch · Email & Socials',
    metrics: 'sahilagarwal1691@gmail.com · Verified Resume PDF',
    accentDot: 'bg-emerald-400',
    accentHex: '#10b981',
    actionLabel: 'Open Door',
  },
]

interface RealmHubViewProps {
  onSelectRealm: (realm: RealmId) => void
  intensity?: HauntedIntensity
  onToggleIntensity?: () => void
  onStirShadows?: () => void
}

const RoomDoorCard: React.FC<{
  room: RoomDescriptor
  index: number
  onOpen: (id: RealmId) => void
}> = ({ room, index, onOpen }) => {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(room.id)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.06,
        ease: EDITORIAL_EASE,
      }}
      whileHover={{ scale: 1.018, y: -3 }}
      whileTap={{ scale: 0.985 }}
      className="glass-panel-dark text-left rounded-2xl p-5 sm:p-6 cursor-pointer group flex flex-col justify-between gap-4 h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/70 relative overflow-hidden"
    >
      {/* Top Room Header + Miniature 3D Hinged Door Leaf */}
      <div className="flex items-start justify-between gap-3.5">
        <div className="space-y-2.5 min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
            <span className={`w-1.5 h-1.5 rounded-full ${room.accentDot}`} />
            <span className="uppercase tracking-wider text-zinc-300">{room.roomLabel}</span>
            <span>·</span>
            <span className="text-zinc-500 group-hover:text-orange-300 transition-colors">
              {room.actionLabel}
            </span>
          </div>

          <div>
            <h2 className="text-base sm:text-lg font-semibold text-white group-hover:text-orange-200 transition-colors leading-snug">
              {room.title}
            </h2>
            <p className="text-[11px] font-mono text-zinc-400 mt-0.5">{room.contextLabel}</p>
          </div>
        </div>

        {/* Physical Doorway Emblem That Creaks Ajar on Hover */}
        <div
          aria-hidden="true"
          className="shrink-0 w-12 h-16 sm:w-14 sm:h-[4.5rem] rounded-t-xl rounded-b p-[3px] bg-gradient-to-b from-white/20 via-white/10 to-white/5 border border-white/15 shadow-inner"
          style={{ perspective: 480 }}
        >
          <div
            className="relative w-full h-full rounded-t-lg rounded-b-sm overflow-hidden"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${room.accentHex}88 0%, #090612 80%)`,
            }}
          >
            <div
              className="door-mini-leaf absolute inset-0 rounded-t-lg rounded-b-sm bg-gradient-to-br from-[#1b1525] via-[#110c19] to-[#08050d] border border-white/15 p-1.5 flex flex-col justify-between transition-transform duration-300 ease-out"
            >
              <div className="w-full h-5 rounded-t border border-white/10 bg-black/35 flex items-center justify-center">
                <span
                  className="text-[8px] font-mono font-bold"
                  style={{ color: room.accentHex }}
                >
                  {room.number}
                </span>
              </div>
              <div className="flex justify-end pr-0.5">
                <span
                  className="w-1 h-2.5 rounded-full"
                  style={{ backgroundColor: room.accentHex }}
                />
              </div>
              <div className="w-full h-4 rounded-sm border border-white/10 bg-black/35" />
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs text-zinc-300/90 leading-relaxed font-normal">{room.subtitle}</p>

      <div className="pt-3 border-t border-white/[0.07] text-[11px] font-mono text-zinc-300">
        {room.metrics}
      </div>
    </motion.button>
  )
}

export const RealmHubView: React.FC<RealmHubViewProps> = ({
  onSelectRealm,
  intensity = 'ambient',
  onToggleIntensity,
  onStirShadows,
}) => {
  return (
    <div className="space-y-7 sm:space-y-9 py-4 sm:py-6 chamber-shell">
      {/* Haunted Manor Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto px-1">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] sm:tracking-[0.24em] uppercase text-zinc-400"
        >
          Inside the Manor Hall · Open a Room Door
        </motion.p>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.08]">
          <MaskedReveal immediate>
            <span>The World of </span>
            <span className="font-serif-editorial italic font-normal text-3xl sm:text-5xl md:text-6xl bg-gradient-to-r from-orange-300 via-amber-200 to-orange-400 bg-clip-text text-transparent text-shimmer pr-1 pb-1 inline-block">
              Sahil Agarwal
            </span>
          </MaskedReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
          className="text-xs sm:text-sm text-zinc-300/90 leading-relaxed"
        >
          Final-year Computer Science undergrad at VIT-AP (&apos;27). Click any room door below to swing it open and step inside.
        </motion.p>

        {/* Interactive Haunted Atmosphere Controls */}
        {(onStirShadows || onToggleIntensity) && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EDITORIAL_EASE }}
            className="pt-1 flex flex-wrap items-center justify-center gap-2.5"
          >
            {onStirShadows && (
              <button
                type="button"
                onClick={onStirShadows}
                className="touch-target px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-orange-500/20 border border-white/15 hover:border-orange-400/50 text-[11px] font-mono text-zinc-200 hover:text-orange-200 transition-colors cursor-pointer"
              >
                Stir Spirits &amp; Skeletons
              </button>
            )}
            {onToggleIntensity && (
              <button
                type="button"
                onClick={onToggleIntensity}
                className={`touch-target px-3.5 py-1.5 rounded-full border text-[11px] font-mono transition-colors cursor-pointer ${
                  intensity === 'surge'
                    ? 'bg-orange-500/20 border-orange-400/50 text-orange-200'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/15 text-zinc-300 hover:text-white'
                }`}
              >
                Haunt Activity: {intensity === 'surge' ? 'High' : 'Calm'}
              </button>
            )}
          </motion.div>
        )}
      </div>

      {/* 9 Clickable Room Doors (01 - 09) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 2xl:gap-6">
        {ROOM_DIRECTORY.map((room, index) => (
          <RoomDoorCard key={room.id} room={room} index={index} onOpen={onSelectRealm} />
        ))}
      </div>
    </div>
  )
}
