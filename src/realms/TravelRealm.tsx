import React from 'react'
import { motion } from 'framer-motion'
import { Compass, Database, Server, Globe, Calendar } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import { CardTilt } from '../components/CardTilt'

interface TravelRealmProps {
  onBack: () => void
  onNext: () => void
}

export const TravelRealm: React.FC<TravelRealmProps> = ({ onBack, onNext }) => {
  const stack = [
    'Express 5',
    'MongoDB',
    'Mongoose',
    'EJS',
    'ejs-mate',
    'express-session',
    'connect-flash',
    'method-override',
  ]

  const liveUrl = 'https://travelling-destinations-website.vercel.app/'
  const githubUrl = 'https://github.com/Sahil2518/Travelling-destinations-website'

  return (
    <div className="space-y-8 sm:space-y-12 py-4 sm:py-6 chamber-shell">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-4"
      >
        <button
          type="button"
          onClick={onBack}
          className="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          Back to World Hub
        </button>

        <button
          type="button"
          onClick={onNext}
          className="px-3.5 py-1.5 rounded-full bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-xs font-mono text-orange-300 hover:text-orange-200 transition-colors cursor-pointer"
        >
          Next Chamber: 07 · Technical Skills &amp; Stack
        </button>
      </motion.div>

      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-sky-300"
        >
          <Compass className="w-3.5 h-3.5 text-sky-400" />
          <span>06 · FULL-STACK MVC TRAVEL &amp; STAYS PLATFORM</span>
        </motion.div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          <MaskedReveal immediate>WanderLust · Travel Destinations</MaskedReveal>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono"
        >
          <span className="text-zinc-100 font-semibold">Vacation Rentals &amp; Curated Stays</span>
          <span>·</span>
          <span className="text-emerald-400 font-medium">Express 5 + MongoDB Mongoose</span>
          <span>·</span>
          <span className="text-orange-300 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Live on Vercel
          </span>
        </motion.div>
      </div>

      {/* Project Description & Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="glass-panel-dark p-5 sm:p-6 rounded-2xl space-y-4"
      >
        <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
          WanderLust is a full-stack travel destinations and curated stays discovery platform deployed publicly on Vercel. Engineered cleanly around Express 5 MVC routes, EJS templating with reusable layouts, MongoDB persistence via Mongoose schemas, booking reservations, and traveler reviews.
        </p>

        <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 mt-2" />
            <span>
              <strong className="text-white">Structured MVC Backend:</strong> Modular Express routers handling listings, bookings, traveler reviews, and static info views backed by <span className="text-white">connect-flash</span> and <span className="text-white">express-session</span>.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 mt-2" />
            <span>
              <strong className="text-white">Database Seeding &amp; Testing:</strong> Includes standalone seed utilities for initial curated listings and automated test checks using the native Node.js test runner.
            </span>
          </li>
        </ul>

        <div className="pt-2 flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Architecture Deep Dives */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          <CardTilt className="glass-panel-dark p-5 sm:p-6 rounded-2xl space-y-3 h-full">
            <div className="flex items-center gap-2.5">
              <Database className="w-5 h-5 text-sky-400" />
              <h3 className="text-base font-semibold text-white">MongoDB Collections (Listing, Booking, Review)</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Modeled three interconnected Mongoose schemas managing curated destination listings, guest booking requests, and traveler review submissions with referential integrity and cascade cleanup.
            </p>
          </CardTilt>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
        >
          <CardTilt className="glass-panel-dark p-5 sm:p-6 rounded-2xl space-y-3 h-full">
            <div className="flex items-center gap-2.5">
              <Server className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-semibold text-white">Express 5 SSR &amp; REST Method Override</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Configured Express 5 with <span className="text-white">ejs-mate</span> server rendering and <span className="text-white">method-override</span> to support semantic CRUD forms alongside Vercel serverless deployment routing.
            </p>
          </CardTilt>
        </motion.div>
      </div>

      {/* Visiting Info Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="glass-panel-dark p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
      >
        <div className="space-y-1 text-xs font-mono text-zinc-300">
          <div className="text-white font-semibold">Visiting Info · Live Site &amp; GitHub Repository</div>
          <div className="text-zinc-400 break-all">
            URL: <span className="text-zinc-200">{liveUrl}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-target px-4 py-2 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors flex-1 sm:flex-initial"
          >
            <Globe className="w-4 h-4" />
            <span>Visit Website</span>
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-target px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-100 border border-white/15 font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors flex-1 sm:flex-initial"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub Repo</span>
          </a>
        </div>
      </motion.div>
    </div>
  )
}
