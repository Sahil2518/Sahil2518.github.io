import React, { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { ArrowUpRight, Download, Mail, MapPin, ChevronDown, Check, Award, GitBranch, Target, Zap } from 'lucide-react'
import { CardTilt } from './CardTilt'
import { MagneticWrapper, MaskedReveal, EDITORIAL_EASE } from './EffectsPrimitives'

const CountUp: React.FC<{ to: number; suffix?: string; duration?: number }> = ({
  to,
  suffix = '',
  duration = 1.2,
}) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: false })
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

  const heroY = useTransform(scrollY, [0, 480], [0, -48])
  const heroOpacity = useTransform(scrollY, [0, 380], [1, 0])

  return (
    <motion.section
      id="hero"
      ref={containerRef}
      style={{ y: heroY, opacity: heroOpacity }}
      className="relative pt-16 sm:pt-24 pb-16 space-y-9"
    >
      {/* Clean Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-300 backdrop-blur-md"
      >
        <span className="h-2 w-2 rounded-full bg-orange-400" />
        <span className="tracking-wide">Final-Year AI/ML Engineer · Available for Summer/Fall '26</span>
      </motion.div>

      {/* Main Title */}
      <div className="space-y-4">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.04]">
          <MaskedReveal delay={0.08} immediate>
            <span>Sahil </span>
            <span className="font-serif-editorial italic font-normal text-5xl sm:text-7xl md:text-8xl bg-gradient-to-r from-orange-300 via-amber-200 to-orange-400 bg-clip-text text-transparent text-shimmer pr-1 pb-1 inline-block">
              Agarwal
            </span>
          </MaskedReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: EDITORIAL_EASE }}
          className="text-base sm:text-xl text-zinc-200 font-light leading-snug max-w-2xl"
        >
          AI &amp; Machine Learning Systems Engineer · Edge Computer Vision · Quantitative Backend Microservices
        </motion.p>
      </div>

      {/* Bio excerpt */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.3, ease: EDITORIAL_EASE }}
        className="text-xs sm:text-sm text-zinc-300/90 leading-relaxed max-w-2xl"
      >
        Final-year Computer Science undergrad at VIT-AP ('27). Delivering production YOLOv8s computer vision pipelines quantized to INT8 ONNX/TFLite (96.20% F1, formal LOR commendation), adaptive testing systems backed by Thompson Sampling and 2PL IRT, and quantitative forecast backends serving &lt;45ms predictions in FastAPI.
      </motion.p>

      {/* Meta Location & Links */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.55, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400 pt-1"
      >
        <span className="flex items-center gap-1.5 text-zinc-200 font-medium">
          <MapPin className="w-3.5 h-3.5 text-orange-400" />
          Kolkata, West Bengal, India
        </span>
        <a
          href="https://github.com/Sahil2518"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-300 hover:text-white inline-flex items-center gap-0.5 transition-colors"
        >
          GitHub <ArrowUpRight className="w-3 h-3 text-zinc-500" />
        </a>
        <a
          href="https://linkedin.com/in/sahil-agarwal-733347273"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-300 hover:text-white inline-flex items-center gap-0.5 transition-colors"
        >
          LinkedIn <ArrowUpRight className="w-3 h-3 text-zinc-500" />
        </a>
        <button
          onClick={onCopyEmail}
          className="text-zinc-300 hover:text-orange-300 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : null}
          <span>sahilagarwal1691@gmail.com</span>
        </button>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.48, duration: 0.6, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center gap-3.5 pt-2"
      >
        <MagneticWrapper strength={0.18}>
          <a
            href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
            download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs tracking-wider uppercase transition-colors active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Verified Resume (PDF)</span>
          </a>
        </MagneticWrapper>

        <MagneticWrapper strength={0.18}>
          <a
            href="mailto:sahilagarwal1691@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-100 font-mono font-medium text-xs tracking-wide transition-colors border border-white/15 active:scale-95 backdrop-blur-sm"
          >
            <Mail className="w-3.5 h-3.5 text-orange-400" />
            <span>Get in Touch</span>
          </a>
        </MagneticWrapper>
      </motion.div>

      {/* Verified Stats Plaques */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
        {[
          {
            label: 'YOLOv8s F1-Score',
            num: 96,
            suffix: '%',
            detail: 'Edge CV mortality pipeline',
            icon: Target,
            color: 'text-emerald-400',
          },
          {
            label: 'P95 API Latency',
            raw: '<45ms',
            detail: 'FastAPI quant terminal',
            icon: Zap,
            color: 'text-orange-400',
          },
          {
            label: 'Production Impact',
            raw: 'Official LOR',
            detail: 'Trebirth Executive Directors',
            icon: Award,
            color: 'text-amber-300',
          },
          {
            label: 'Public Repositories',
            num: 18,
            suffix: '+',
            detail: 'Real code on GitHub',
            icon: GitBranch,
            color: 'text-zinc-200',
          },
        ].map((stat, i) => {
          const IconComp = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.55, ease: EDITORIAL_EASE }}
            >
              <CardTilt className="glass-panel-dark p-4 rounded-2xl space-y-2 h-full">
                <div className="flex items-center justify-between">
                  <span className={`text-2xl sm:text-3xl font-bold font-mono tracking-tight ${stat.color}`}>
                    {stat.raw ? stat.raw : <CountUp to={stat.num!} suffix={stat.suffix} />}
                  </span>
                  <div className={`p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] ${stat.color}`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">{stat.label}</div>
                  <div className="text-[10px] text-zinc-400 font-mono truncate">{stat.detail}</div>
                </div>
              </CardTilt>
            </motion.div>
          )
        })}
      </div>

      {/* Subtle Scroll Cue */}
      <div className="pt-8 flex justify-center text-zinc-500">
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-zinc-400">
            Scroll to explore
          </span>
          <ChevronDown className="w-4 h-4 text-orange-400/80" />
        </motion.div>
      </div>
    </motion.section>
  )
}
