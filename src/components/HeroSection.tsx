import React, { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { ArrowUpRight, Download, Mail, MapPin, ChevronDown, Check, Sparkles, Flame, Zap, Award, GitBranch, Target, Eye } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { sound } from '../utils/audio'

// Animated word spans with spring blur
const AnimatedWords: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const words = text.split(' ')

  return (
    <span className="inline" aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.55,
            delay: delay + i * 0.045,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </span>
  )
}

// Animated counting number
const CountUp: React.FC<{ to: number; suffix?: string; duration?: number }> = ({
  to,
  suffix = '',
  duration = 1.4,
}) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start: number | null = null
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * to))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, to, duration])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

interface HeroSectionProps {
  onCopyEmail: () => void
  copiedEmail: boolean
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCopyEmail, copiedEmail }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()

  // Parallax subtle offset
  const heroY = useTransform(scrollY, [0, 450], [0, -55])
  const heroOpacity = useTransform(scrollY, [0, 350], [1, 0])

  return (
    <motion.section
      id="hero"
      ref={containerRef}
      style={{ y: heroY, opacity: heroOpacity }}
      className="relative pt-24 sm:pt-36 pb-16 space-y-9"
    >
      {/* Aggressive Halloween Ambient Glow: Fiery Orange + Phantom Violet */}
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[500px] h-[350px] bg-gradient-to-br from-orange-600/20 via-amber-500/10 to-transparent blur-3xl -z-10 rounded-full animate-pulse" />
      <div className="pointer-events-none absolute -top-24 right-1/4 w-[450px] h-[320px] bg-gradient-to-bl from-purple-600/20 via-violet-500/10 to-transparent blur-3xl -z-10 rounded-full" />

      {/* Aggressive Glowing Status Pill */}
      <motion.div
        initial={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-950/60 via-purple-950/50 to-zinc-950/80 border border-orange-500/40 text-[11px] font-mono text-orange-300 shadow-[0_0_25px_rgba(249,115,22,0.25)] backdrop-blur-md"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500 shadow-[0_0_8px_#f97316]"></span>
        </span>
        <span className="font-semibold tracking-wide">Final-Year AI/ML Engineer · Available for Summer/Fall '26</span>
      </motion.div>

      {/* Main Title with Fiery Shimmer Mask */}
      <div className="space-y-4">
        <div className="overflow-hidden">
          <motion.h1
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05]"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-300 bg-clip-text text-transparent">Sahil </span>
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(249,115,22,0.4)]">
              Agarwal
            </span>
          </motion.h1>
        </div>

        <div className="text-base sm:text-xl md:text-2xl text-zinc-200 font-light leading-snug max-w-2xl">
          <AnimatedWords
            text="AI & Machine Learning Systems Engineer · Edge Computer Vision · Quantitative Backend Microservices"
            delay={0.25}
          />
        </div>
      </div>

      {/* Bio excerpt */}
      <motion.p
        initial={{ opacity: 0, x: -30, filter: 'blur(6px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-2xl"
      >
        Final-year Computer Science undergrad at VIT-AP ('27). Delivering production YOLOv8s computer vision pipelines quantized to INT8 ONNX/TFLite (96.20% F1, formal LOR commendation), adaptive testing systems backed by Thompson Sampling and 2PL IRT, and quantitative forecast backends serving &lt;45ms predictions in FastAPI.
      </motion.p>

      {/* Meta Location & Links */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400 pt-1"
      >
        <span className="flex items-center gap-1.5 text-orange-300 font-medium">
          <MapPin className="w-3.5 h-3.5 text-orange-400" />
          Kolkata, West Bengal, India
        </span>
        <a
          href="https://github.com/Sahil2518"
          target="_blank"
          rel="noopener noreferrer"
          className="hover-link text-zinc-300 hover:text-orange-400 inline-flex items-center gap-0.5 transition-colors"
        >
          GitHub <ArrowUpRight className="w-3 h-3 text-zinc-500" />
        </a>
        <a
          href="https://linkedin.com/in/sahil-agarwal-733347273"
          target="_blank"
          rel="noopener noreferrer"
          className="hover-link text-zinc-300 hover:text-purple-400 inline-flex items-center gap-0.5 transition-colors"
        >
          LinkedIn <ArrowUpRight className="w-3 h-3 text-zinc-500" />
        </a>
        <button
          onClick={onCopyEmail}
          className="hover-link text-zinc-300 hover:text-emerald-400 inline-flex items-center gap-1 cursor-pointer transition-colors"
        >
          {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : null}
          <span>sahilagarwal1691@gmail.com</span>
        </button>
      </motion.div>

      {/* CTA Buttons with Aggressive Neon Shadow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-center gap-3.5 pt-2"
      >
        <a
          href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
          download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-zinc-950 font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_30px_rgba(249,115,22,0.4)] active:scale-95"
        >
          <Download className="w-4 h-4 text-zinc-950" />
          <span>Download Verified Resume (PDF)</span>
        </a>

        <a
          href="mailto:sahilagarwal1691@gmail.com"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-950/40 hover:bg-purple-900/50 text-purple-200 font-semibold text-xs tracking-wide transition-all border border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.2)] active:scale-95 backdrop-blur-sm"
        >
          <Mail className="w-4 h-4 text-purple-400" />
          <span>Get in Touch</span>
        </a>
      </motion.div>

      {/* Verified Stats HUD Grid — Aggressive, Glowing Neon Color Codings */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-6">
        {[
          {
            label: 'YOLOv8s F1-Score',
            num: 96,
            suffix: '%',
            detail: 'Edge CV mortality pipeline',
            icon: Target,
            color: 'text-emerald-400',
            border: 'border-emerald-500/30 hover:border-emerald-500/70',
            glow: 'shadow-[0_0_20px_rgba(16,185,129,0.15)]',
            fromX: -50,
          },
          {
            label: 'P95 API Latency',
            raw: '<45ms',
            detail: 'FastAPI quant terminal',
            icon: Zap,
            color: 'text-orange-400',
            border: 'border-orange-500/30 hover:border-orange-500/70',
            glow: 'shadow-[0_0_20px_rgba(249,115,22,0.15)]',
            fromX: -25,
          },
          {
            label: 'Production Impact',
            raw: 'Official LOR',
            detail: 'Trebirth Executive Directors',
            icon: Award,
            color: 'text-amber-400',
            border: 'border-amber-500/30 hover:border-amber-500/70',
            glow: 'shadow-[0_0_20px_rgba(245,158,11,0.15)]',
            fromX: 25,
          },
          {
            label: 'Public Repositories',
            num: 18,
            suffix: '+',
            detail: 'Real code on GitHub',
            icon: GitBranch,
            color: 'text-purple-400',
            border: 'border-purple-500/30 hover:border-purple-500/70',
            glow: 'shadow-[0_0_20px_rgba(168,85,247,0.15)]',
            fromX: 50,
          },
        ].map((stat, i) => {
          const IconComp = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: stat.fromX, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.8 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-panel-dark p-4 rounded-xl space-y-2 border ${stat.border} ${stat.glow} transition-all`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-2xl sm:text-3xl font-extrabold font-mono tracking-tight ${stat.color}`}>
                  {stat.raw ? stat.raw : <CountUp to={stat.num!} suffix={stat.suffix} />}
                </span>
                <div className={`p-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 ${stat.color}`}>
                  <IconComp className="w-4 h-4" />
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-white">{stat.label}</div>
                <div className="text-[10px] text-zinc-400 font-mono truncate">{stat.detail}</div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Down Scroll Hint with Glowing Indicator */}
      <div className="pt-8 flex justify-center text-zinc-500">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5 cursor-pointer"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase text-orange-400/80 font-bold">Scroll to explore</span>
          <ChevronDown className="w-4 h-4 text-orange-400" />
        </motion.div>
      </div>
    </motion.section>
  )
}
