import React from 'react'
import { motion } from 'framer-motion'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'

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

interface RealmHubViewProps {
  onSelectRealm: (realm: RealmId) => void
}

interface ChamberDoor {
  id: RealmId
  number: string
  title: string
  subtitle: string
  contextLabel: string
  metrics: string
  accentDot: string
  roomType: string
}

export const RealmHubView: React.FC<RealmHubViewProps> = ({ onSelectRealm }) => {
  const chambers: ChamberDoor[] = [
    {
      id: 'trebirth',
      number: '01',
      title: 'DeadChickDetector — Trebirth',
      subtitle: 'Industrial edge computer vision and poultry mortality detection pipeline.',
      contextLabel: 'Trebirth Pvt. Ltd · Computer Vision Intern',
      metrics: '96.20% F1 · INT8 ONNX / TFLite · Official LOR',
      accentDot: 'bg-emerald-400',
      roomType: 'Enter Interior Lab',
    },
    {
      id: 'meetmux',
      number: '02',
      title: 'Adaptive Exam Engine — Meetmux',
      subtitle: 'Dynamic testing engine built with Thompson Sampling Bandits and 2PL IRT.',
      contextLabel: 'Meetmux · AI Intern · Live on Vercel',
      metrics: 'Thompson Sampling · 2PL IRT · Neon PostgreSQL',
      accentDot: 'bg-purple-400',
      roomType: 'Enter Testing Chamber',
    },
    {
      id: 'northgate',
      number: '03',
      title: 'Northgate AI Quant Terminal',
      subtitle: '8-model equity forecasting benchmark with Markowitz portfolio optimization.',
      contextLabel: 'Quantitative Finance · PyTorch & FastAPI',
      metrics: '<45ms P95 · 8 Models · FinBERT Sentiment',
      accentDot: 'bg-orange-400',
      roomType: 'Enter Trading Terminal',
    },
    {
      id: 'placemux',
      number: '04',
      title: 'PlaceMux Candidate Matcher',
      subtitle: '7-layer semantic resume-job matching powered by the ESCO taxonomy graph.',
      contextLabel: 'NLP & Knowledge Graphs · Gemini API',
      metrics: 'Zero Regex Rejections · ESCO Graph Alignment',
      accentDot: 'bg-cyan-400',
      roomType: 'Enter Forest Archives',
    },
    {
      id: 'crochet',
      number: '05',
      title: 'Crochet Stories — E-Commerce Store',
      subtitle: 'Handmade crochet storefront & PWA with search, wishlists, 1-5 star reviews, and Razorpay checkout.',
      contextLabel: 'Full-Stack Web · Live on Vercel & GitHub',
      metrics: 'Next.js 16 · PostgreSQL · Razorpay · next-pwa',
      accentDot: 'bg-rose-300',
      roomType: 'Enter Project Details',
    },
    {
      id: 'travel',
      number: '06',
      title: 'WanderLust — Travel Destinations',
      subtitle: 'Vacation rentals and destination portal built on Express 5 MVC, MongoDB Mongoose, and EJS views.',
      contextLabel: 'Full-Stack MVC · Live on Vercel & GitHub',
      metrics: 'Express 5 · MongoDB · Mongoose · EJS',
      accentDot: 'bg-sky-400',
      roomType: 'Enter Project Details',
    },
  ]

  return (
    <div className="space-y-8 sm:space-y-10 py-4 sm:py-6 chamber-shell">
      {/* Clean Hub Header */}
      <div className="text-center space-y-3 max-w-xl mx-auto px-1">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] sm:tracking-[0.24em] uppercase text-zinc-400"
        >
          Inside the World · Choose a Chamber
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
          Final-year Computer Science undergrad at VIT-AP ('27). Select any project or section to step directly inside it.
        </motion.p>
      </div>

      {/* 6 Chamber Doorways (Zero Emojis, Zero Arrows, Smooth Hover Scale) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 2xl:gap-6">
        {chambers.map((chamber, index) => (
          <motion.button
            key={chamber.id}
            type="button"
            onClick={() => onSelectRealm(chamber.id)}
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
            className="glass-panel-dark text-left rounded-2xl p-5 sm:p-6 cursor-pointer group flex flex-col justify-between gap-4 h-full focus:outline-none focus:ring-1 focus:ring-orange-400/50"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${chamber.accentDot}`} />
                  <span>{chamber.number}</span>
                </span>
                <span className="text-zinc-500 group-hover:text-orange-300 transition-colors">
                  {chamber.roomType}
                </span>
              </div>

              <div>
                <h2 className="text-base sm:text-lg font-semibold text-white group-hover:text-orange-200 transition-colors">
                  {chamber.title}
                </h2>
                <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
                  {chamber.contextLabel}
                </p>
              </div>

              <p className="text-xs text-zinc-300/90 leading-relaxed font-normal">
                {chamber.subtitle}
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.07] text-[11px] font-mono text-zinc-300">
              {chamber.metrics}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Skills, Honors & Contact Symmetrical Bottom Doorways */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 2xl:gap-6">
        <motion.button
          type="button"
          onClick={() => onSelectRealm('skills')}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          whileHover={{ scale: 1.012, y: -2 }}
          whileTap={{ scale: 0.99 }}
          className="w-full text-left glass-panel-dark p-5 sm:p-6 rounded-2xl cursor-pointer group flex flex-col justify-between gap-4 focus:outline-none focus:ring-1 focus:ring-orange-400/50"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>07</span>
              </span>
              <span className="text-zinc-500 group-hover:text-orange-300 transition-colors">
                Enter Stack Codex
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-orange-200 transition-colors">
              Technical Skills &amp; Stack
            </h3>
            <p className="text-xs text-zinc-300/90 leading-relaxed">
              Complete production-verified stack across AI, edge vision, databases, and full-stack apps.
            </p>
          </div>
          <div className="pt-3 border-t border-white/[0.07] text-[11px] font-mono text-zinc-300">
            PyTorch · YOLOv8s · Next.js 16 · Express 5 · FastAPI
          </div>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => onSelectRealm('citadel')}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.55, delay: 0.04, ease: EDITORIAL_EASE }}
          whileHover={{ scale: 1.012, y: -2 }}
          whileTap={{ scale: 0.99 }}
          className="w-full text-left glass-panel-dark p-5 sm:p-6 rounded-2xl cursor-pointer group flex flex-col justify-between gap-4 focus:outline-none focus:ring-1 focus:ring-orange-400/50"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>08</span>
              </span>
              <span className="text-zinc-500 group-hover:text-orange-300 transition-colors">
                Enter Honors Hall
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-orange-200 transition-colors">
              Education, Certs &amp; LOR
            </h3>
            <p className="text-xs text-zinc-300/90 leading-relaxed">
              Final-year B.Tech AI/ML at VIT-AP ('27), Oracle Cloud GenAI certification, and Trebirth Executive LOR.
            </p>
          </div>
          <div className="pt-3 border-t border-white/[0.07] text-[11px] font-mono text-zinc-300">
            VIT-AP '27 · OCI GenAI · Executive LOR
          </div>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => onSelectRealm('contact')}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
          whileHover={{ scale: 1.012, y: -2 }}
          whileTap={{ scale: 0.99 }}
          className="w-full text-left glass-panel-dark p-5 sm:p-6 rounded-2xl cursor-pointer group flex flex-col justify-between gap-4 md:col-span-2 lg:col-span-1 focus:outline-none focus:ring-1 focus:ring-orange-400/50"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>09</span>
              </span>
              <span className="text-zinc-500 group-hover:text-orange-300 transition-colors">
                Enter Contact
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-orange-200 transition-colors">
              Contact, Social Links &amp; Resume
            </h3>
            <p className="text-xs text-zinc-300/90 leading-relaxed">
              Available for Summer / Fall 2026 AI, ML &amp; Full-Stack Engineering Roles and Internships.
            </p>
          </div>
          <div className="pt-3 border-t border-white/[0.07] text-[11px] font-mono text-orange-300">
            sahilagarwal1691@gmail.com · Verified Resume PDF
          </div>
        </motion.button>
      </div>
    </div>
  )
}
