import React from 'react'
import { motion } from 'framer-motion'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import { ManorRoomDoor } from '../components/ManorDoor'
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
  openingRoomId?: RealmId | null
  intensity?: HauntedIntensity
  onToggleIntensity?: () => void
  onStirShadows?: () => void
}

export const RealmHubView: React.FC<RealmHubViewProps> = ({
  onSelectRealm,
  openingRoomId = null,
  intensity = 'ambient',
  onToggleIntensity,
  onStirShadows,
}) => {
  return (
    <div className="space-y-7 sm:space-y-10 py-4 sm:py-6 chamber-shell">
      {/* Haunted Manor Hall Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto px-1">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] sm:tracking-[0.24em] uppercase text-zinc-400"
        >
          Inside the Manor Hall · 9 Carved Oak Doors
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
          Final-year Computer Science undergrad at VIT-AP (&apos;27). Hover any carved door to creak it ajar or click to swing it open and step inside.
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

      {/* Corridor of 9 Standing Arched Manor Doors */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 2xl:gap-7 items-stretch">
        {ROOM_DIRECTORY.map((room, index) => (
          <ManorRoomDoor
            key={room.id}
            room={room}
            index={index}
            isOpening={openingRoomId === room.id}
            onOpen={(selected) => onSelectRealm(selected.id)}
          />
        ))}
      </div>
    </div>
  )
}
