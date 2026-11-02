import React, { useState, useEffect, useRef } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  AnimatePresence,
  stagger as fmStagger,
  useAnimate,
} from 'framer-motion'
import { ArrowUpRight, Download, Mail, Phone, MapPin, Check, Copy, ChevronDown } from 'lucide-react'

// ─────────────────────────────────────────────────────────
//  Utility: split text into animated word spans
// ─────────────────────────────────────────────────────────
const AnimatedWords: React.FC<{
  text: string
  className?: string
  delay?: number
  once?: boolean
}> = ({ text, className = '', delay = 0, once = true }) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once, margin: '-40px' })
  const words = text.split(' ')

  return (
    <span ref={ref} className={`inline ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: 22, filter: 'blur(4px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{
            duration: 0.5,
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

// ─────────────────────────────────────────────────────────
//  Utility: clip-path reveal (curtain wipe up)
// ─────────────────────────────────────────────────────────
const ClipReveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-48px' })
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%' }}
        animate={inView ? { y: '0%' } : {}}
        transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────
//  Utility: fade + slide with custom direction
// ─────────────────────────────────────────────────────────
const Reveal: React.FC<{
  children: React.ReactNode
  className?: string
  delay?: number
  from?: 'bottom' | 'left' | 'right'
}> = ({ children, className = '', delay = 0, from = 'bottom' }) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-48px' })

  const initial =
    from === 'left'
      ? { opacity: 0, x: -36 }
      : from === 'right'
      ? { opacity: 0, x: 36 }
      : { opacity: 0, y: 32 }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : initial}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────
//  Utility: staggered list container
// ─────────────────────────────────────────────────────────
const StaggerList: React.FC<{
  children: React.ReactNode[]
  className?: string
  staggerSec?: number
  itemDelay?: number
}> = ({ children, className = '', staggerSec = 0.08, itemDelay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-48px' })

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.5,
            delay: itemDelay + i * staggerSec,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────────────────
//  Utility: animated counting number
// ─────────────────────────────────────────────────────────
const CountUp: React.FC<{ to: number; suffix?: string; duration?: number }> = ({
  to,
  suffix = '',
  duration = 1.6,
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

// ─────────────────────────────────────────────────────────
//  Utility: horizontal line draw
// ─────────────────────────────────────────────────────────
const LineDraw: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="h-px bg-zinc-800 overflow-hidden">
      <motion.div
        className="h-full bg-zinc-600"
        initial={{ scaleX: 0, transformOrigin: '0%' }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}

// ─────────────────────────────────────────────────────────
//  Utility: section label
// ─────────────────────────────────────────────────────────
const SectionLabel: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 0,
}) => (
  <ClipReveal delay={delay}>
    <h2 className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 font-semibold">
      {children}
    </h2>
  </ClipReveal>
)

// ═════════════════════════════════════════════════════════
//  MAIN APP
// ═════════════════════════════════════════════════════════
export const App: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const barScaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32 })

  // Parallax for the hero tagline
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 400], [0, -60])
  const heroOpacity = useTransform(scrollY, [0, 280], [1, 0])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText('sahilagarwal1691@gmail.com')
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2200)
  }

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-[#b8bcc6]">

      {/* ── Scroll progress bar ──────────────────────────── */}
      <motion.div
        style={{ scaleX: barScaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-zinc-300/70"
      />

      {/* ── Floating name pill ───────────────────────────── */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed top-3.5 right-5 z-40 text-[10px] font-mono text-zinc-400 bg-[#0a0b0e]/90 backdrop-blur border border-zinc-800 px-3 py-1 rounded-full"
          >
            Sahil Agarwal
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <motion.section
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative px-5 sm:px-8 pt-24 pb-20 max-w-3xl mx-auto"
      >
        {/* Name — letter by letter */}
        <div className="overflow-hidden mb-3">
          <motion.h1
            className="text-[2.6rem] sm:text-6xl font-bold text-white tracking-tight leading-none"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            Sahil Agarwal
          </motion.h1>
        </div>

        {/* Tagline words */}
        <div className="mb-6 text-base sm:text-lg text-zinc-400 font-light leading-snug">
          <AnimatedWords
            text="AI & ML Systems Engineer · Edge Computer Vision · Adaptive ML Microservices"
            delay={0.35}
          />
        </div>

        {/* Meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500 mb-8"
        >
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            Amaravati, India
          </span>
          <a href="mailto:sahilagarwal1691@gmail.com" className="hover-link text-zinc-400">
            sahilagarwal1691@gmail.com
          </a>
          <a
            href="https://github.com/Sahil2518"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link text-zinc-400 inline-flex items-center gap-0.5"
          >
            GitHub <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://linkedin.com/in/sahil-agarwal-733347273"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link text-zinc-400 inline-flex items-center gap-0.5"
          >
            LinkedIn <ArrowUpRight className="w-3 h-3" />
          </a>
        </motion.div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-3"
        >
          <a
            href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white hover:bg-zinc-100 text-zinc-950 font-semibold text-xs tracking-wide transition-all active:scale-95 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Download Resume
          </a>
          <a
            href="mailto:sahilagarwal1691@gmail.com"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-100 font-medium text-xs tracking-wide transition-all border border-zinc-700 active:scale-95"
          >
            <Mail className="w-3.5 h-3.5 text-zinc-400" />
            Get in Touch
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-600"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ── Stats bar ─────────────────────────────────────── */}
      <div className="border-y border-zinc-800/60 bg-zinc-900/20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-5">
          <StaggerList
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            staggerSec={0.1}
          >
            {[
              { label: 'YOLOv8s F1-Score', value: 96, suffix: '%' },
              { label: 'API P95 Latency', raw: '<45ms' },
              { label: 'Internships', value: 2, suffix: '' },
              { label: 'Public Repos', value: 18, suffix: '+' },
            ].map((s) => (
              <div key={s.label} className="space-y-0.5">
                <div className="text-xl font-bold text-white font-mono">
                  {s.raw ? (
                    s.raw
                  ) : (
                    <CountUp to={s.value!} suffix={s.suffix} />
                  )}
                </div>
                <div className="text-[11px] text-zinc-500 font-mono">{s.label}</div>
              </div>
            ))}
          </StaggerList>
        </div>
      </div>

      {/* ── Main content ──────────────────────────────────── */}
      <main className="max-w-3xl mx-auto px-5 sm:px-8 py-20 space-y-24">

        {/* ══════════════════════════════════════════════════
            ABOUT
        ══════════════════════════════════════════════════ */}
        <section className="space-y-5">
          <SectionLabel>About</SectionLabel>
          <LineDraw delay={0.1} />
          <div className="pt-1 space-y-3.5 text-sm leading-relaxed text-zinc-300">
            <Reveal delay={0.05}>
              <p>
                I'm a third-year CS student at VIT-AP (graduating 2027) focused on AI, machine learning, and backend systems. I don't just prototype — I ship.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p>
                My internship work spans YOLOv8s models quantized to ONNX/TFLite for poultry farm edge hardware, adaptive psychometric exam engines built on 2PL Item Response Theory and Thompson Sampling Bandits, and async FastAPI backends holding sub-45ms P95 latency under multi-tenant load.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p>
                I care about data pipeline resilience, statistical grounding over blind prompting, and writing typed, auditable software that holds up at 2 AM in production.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            EXPERIENCE
        ══════════════════════════════════════════════════ */}
        <section className="space-y-5">
          <SectionLabel>Work Experience</SectionLabel>
          <LineDraw delay={0.1} />

          <div className="pt-2 space-y-14">
            {/* Trebirth */}
            <div>
              <Reveal from="left">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-white leading-tight">
                      Computer Vision / AI Intern
                    </h3>
                    <div className="text-xs text-zinc-500 mt-0.5">Trebirth Pvt. Ltd · Remote</div>
                  </div>
                  <div className="text-xs font-mono text-zinc-500 shrink-0">Jan 2026 – Mar 2026</div>
                </div>
              </Reveal>

              <StaggerList
                className="space-y-2.5"
                staggerSec={0.07}
                itemDelay={0.1}
              >
                {[
                  <>Spearheaded <strong className="text-zinc-200">DeadChickDetector</strong> — an industrial CV pipeline using YOLOv8s to automate poultry mortality detection and counting from live surveillance feeds.</>,
                  <>Built a preprocessing pipeline for 400+ Roboflow samples using Mosaic and HSV augmentations, making the model robust against volatile shed lighting, lens dust, and bird occlusion.</>,
                  <>Fine-tuned over 110 epochs with AdamW and cosine decay — achieving <strong className="text-zinc-200">95.76% Precision, 96.65% Recall, and 96.20% F1-score</strong>.</>,
                  <>Exported and quantized weights to INT8 ONNX Runtime and TFLite for low-latency edge deployment on single-board computers, eliminating cloud GPU dependency.</>,
                  <>Awarded a formal <strong className="text-zinc-200">Letter of Recommendation</strong> by Executive Directors Mukund Choudhary and Maitree Dedhia for engineering impact and production delivery.</>,
                ].map((b, i) => (
                  <div key={i} className="flex gap-3 text-xs text-zinc-300 leading-relaxed">
                    <span className="text-zinc-600 font-mono shrink-0 pt-0.5">–</span>
                    <span>{b}</span>
                  </div>
                ))}
              </StaggerList>
            </div>

            {/* Meetmux */}
            <div>
              <Reveal from="left">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-white leading-tight">
                      AI Intern — Intelligent Exam Portal
                    </h3>
                    <div className="text-xs text-zinc-500 mt-0.5">Meetmux · Remote</div>
                  </div>
                  <div className="text-xs font-mono text-zinc-500 shrink-0">Jun 2025 – Sep 2025</div>
                </div>
              </Reveal>

              <StaggerList
                className="space-y-2.5"
                staggerSec={0.07}
                itemDelay={0.1}
              >
                {[
                  'Architected core ML engines for an adaptive testing platform — implemented Contextual Thompson Sampling Bandits and 2PL Item Response Theory for real-time dynamic question difficulty selection.',
                  'Benchmarked XGBoost, LightGBM, and CatBoost student performance estimators, improving next-question correctness prediction over baseline heuristics.',
                  'Engineered async FastAPI microservices on Neon PostgreSQL with Alembic migrations, idempotent attempt persistence, and replay-protected proctoring verification.',
                  'Integrated an AI Tutor module using LLMs with structured prompt routing and graceful fallback to cached pedagogical explanations to cap token burn.',
                ].map((b, i) => (
                  <div key={i} className="flex gap-3 text-xs text-zinc-300 leading-relaxed">
                    <span className="text-zinc-600 font-mono shrink-0 pt-0.5">–</span>
                    <span>{b}</span>
                  </div>
                ))}
              </StaggerList>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            ENGINEERING PRINCIPLES
        ══════════════════════════════════════════════════ */}
        <section className="space-y-5">
          <SectionLabel>How I Think About Engineering</SectionLabel>
          <LineDraw delay={0.1} />

          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                num: '01',
                title: 'Data pipelines over hyperparameter sweeps',
                body: 'In agricultural deployments, lenses get dirty and lighting swings wildly. Curating 400+ Mosaic and HSV augmentations in Roboflow did more for model reliability than any learning rate schedule.',
                from: 'left' as const,
                delay: 0,
              },
              {
                num: '02',
                title: 'Mathematical grounding over prompt wrappers',
                body: 'At Meetmux, question difficulty was formulated through 2PL IRT and Thompson Sampling Bandits — not by asking an LLM to guess. Deterministic models give bounded, auditable outcomes.',
                from: 'right' as const,
                delay: 0.05,
              },
              {
                num: '03',
                title: 'Edge feasibility as a first-class constraint',
                body: "If a CV model needs a cloud GPU per camera stream, it won't survive farm economics. INT8 ONNX and TFLite quantization brings inference to edge hardware with >60% memory savings.",
                from: 'left' as const,
                delay: 0.1,
              },
              {
                num: '04',
                title: 'Transactional guarantees and clean backends',
                body: 'ML without reliable infrastructure fails fast. I ship async FastAPI with Alembic migrations, idempotent persistence, and multi-tiered fallback cascades — infrastructure that holds under load.',
                from: 'right' as const,
                delay: 0.15,
              },
            ].map((p) => (
              <Reveal key={p.num} from={p.from} delay={p.delay}>
                <motion.div
                  className="principle-card h-full p-5 rounded-xl bg-zinc-900/50 border border-zinc-800/70 space-y-2"
                  whileHover={{ y: -3, borderColor: 'rgba(161,161,170,0.3)' }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="text-[10px] font-mono text-zinc-600">{p.num}</div>
                  <h3 className="text-xs font-semibold text-zinc-100 leading-snug">{p.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{p.body}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            PROJECTS
        ══════════════════════════════════════════════════ */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <SectionLabel>Selected Projects</SectionLabel>
            <Reveal from="right">
              <a
                href="https://github.com/Sahil2518?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-zinc-500 hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                All 18+ repos <ArrowUpRight className="w-3 h-3" />
              </a>
            </Reveal>
          </div>
          <LineDraw delay={0.1} />

          <div className="pt-1">
            {[
              {
                year: '2026',
                tag: 'Quant · Systems',
                title: 'Northgate AI Quantitative Terminal & Equity Predictor',
                href: 'https://github.com/Sahil2518/Northgate-AI-Stock-Predictor',
                desc: '8-model time-series benchmarking suite (PyTorch LSTM, GRU, XGBoost) with Markowitz MPT optimization and FinBERT streaming news sentiment ablation. Async FastAPI backend serving multi-tenant predictions in <45ms.',
                stack: ['PyTorch', 'XGBoost', 'FinBERT', 'FastAPI', 'SQLite'],
              },
              {
                year: '2026',
                tag: 'Edge AI · Vision',
                title: 'DeadChickDetector — Industrial Edge CV Pipeline',
                href: 'https://github.com/Sahil2518/DeadChickDetector',
                desc: 'YOLOv8s pipeline automating poultry mortality detection from surveillance feeds. 96.20% F1 across 110 epochs. Quantized to INT8 ONNX + TFLite for edge SBCs. Production-deployed and LOR-commended at Trebirth.',
                stack: ['Python', 'YOLOv8s', 'Roboflow', 'ONNX', 'TFLite', 'OpenCV'],
              },
              {
                year: '2026',
                tag: 'LLM · NLP',
                title: 'PlaceMux 7-Layer AI Candidate Matching Engine',
                href: 'https://github.com/Sahil2518/ResumeMatcher_FULL_TRANSFER',
                desc: 'Semantic resume-JD matching eliminating naive regex rejection via ESCO Skill Ontology normalization and LLM entity extraction with automated semantic fallback. Produces explainable gap matrices.',
                stack: ['Python', 'Gemini API', 'ESCO Ontology', 'Scikit-learn'],
              },
              {
                year: '2025',
                tag: 'LLM · NLP',
                title: 'Hybrid Context-Aware Conversational Agent',
                href: 'https://github.com/Sahil2518/AI-Assistant',
                desc: '3-tier intent classification cascade (Rule-based → TF-IDF + Ensemble ML → Deep Learning embeddings) with persistent SQLite memory and grounded Gemini API fallback. >70% queries resolved at tier 1–2.',
                stack: ['Python', 'PyTorch', 'NLTK', 'TF-IDF', 'Gemini API', 'SQLite'],
              },
              {
                year: '2025',
                tag: 'Full-Stack · Web',
                title: 'Travelling Destinations Discovery Website',
                href: 'https://github.com/Sahil2518/Travelling-destinations-website',
                desc: 'Responsive travel portal with structured destination cards, Node/Express backend, and mobile-first grid layout.',
                stack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js'],
              },
              {
                year: '2025',
                tag: 'Full-Stack · Web',
                title: 'Netflix-Inspired Streaming Interface',
                href: 'https://github.com/Sahil2518/netflix-clone',
                desc: 'High-fidelity streaming platform UI replica with horizontal scroll carousels, dynamic banners, and vanilla DOM manipulation — no framework dependencies.',
                stack: ['HTML', 'CSS', 'JavaScript'],
              },
            ].map((proj, idx) => (
              <Reveal key={proj.title} delay={idx * 0.04}>
                <motion.div
                  className="group py-5 border-b border-zinc-800/60 last:border-0"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono text-zinc-600 border border-zinc-800 px-1.5 py-0.5 rounded">
                          {proj.tag}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-600">{proj.year}</span>
                      </div>
                      <a
                        href={proj.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-zinc-100 hover:text-white inline-flex items-center gap-1 group/link transition-colors"
                      >
                        <span className="underline-link">{proj.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover/link:text-zinc-300 transition-colors" />
                      </a>
                      <p className="text-xs text-zinc-400 leading-relaxed">{proj.desc}</p>
                      <div className="flex flex-wrap gap-x-2 gap-y-0.5 pt-0.5 text-[11px] font-mono text-zinc-600">
                        {proj.stack.map((t, i) => (
                          <span key={t}>{t}{i < proj.stack.length - 1 ? ' ·' : ''}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SKILLS
        ══════════════════════════════════════════════════ */}
        <section className="space-y-5">
          <SectionLabel>Technical Skills</SectionLabel>
          <LineDraw delay={0.1} />

          <StaggerList
            className="pt-1 space-y-0"
            staggerSec={0.06}
          >
            {[
              { label: 'Languages', value: 'Python, Java, SQL, JavaScript, HTML5, CSS3' },
              { label: 'AI & Machine Learning', value: 'PyTorch, YOLOv8s, XGBoost, LightGBM, CatBoost, Scikit-learn, OpenCV, FinBERT, Thompson Sampling, 2PL IRT' },
              { label: 'Edge & Deployment', value: 'ONNX Runtime, TensorFlow Lite, INT8 Quantization, Edge AI on SBCs, Docker' },
              { label: 'Backend & DB', value: 'FastAPI (async), PostgreSQL (Neon), SQLAlchemy, Alembic, SQLite, Node.js, Express.js, REST APIs' },
              { label: 'Tools', value: 'Git, GitHub, VS Code, Linux / Bash, Roboflow, Postman, Pytest' },
            ].map((row) => (
              <motion.div
                key={row.label}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 py-3 border-b border-zinc-800/40 last:border-0"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.18 }}
              >
                <span className="text-[11px] font-mono text-zinc-500 sm:w-44 shrink-0">{row.label}</span>
                <span className="text-xs text-zinc-200">{row.value}</span>
              </motion.div>
            ))}
          </StaggerList>
        </section>

        {/* ══════════════════════════════════════════════════
            EDUCATION & CREDENTIALS
        ══════════════════════════════════════════════════ */}
        <section className="space-y-5">
          <SectionLabel>Education &amp; Credentials</SectionLabel>
          <LineDraw delay={0.1} />

          <StaggerList className="pt-1 space-y-5 text-xs" staggerSec={0.1}>
            {[
              {
                title: 'Vellore Institute of Technology (VIT-AP)',
                sub: 'B.Tech Computer Science — Specialization in AI & Machine Learning',
                year: '2023 – 2027',
              },
              {
                title: 'Oracle Cloud Infrastructure (OCI)',
                sub: '2025 Certified Generative AI Professional',
                year: 'Issued 2025',
              },
              {
                title: 'Trebirth Pvt. Ltd',
                sub: 'Letter of Recommendation for Engineering Impact — Mukund Choudhary & Maitree Dedhia',
                year: 'March 2026',
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                className="flex items-baseline justify-between gap-4"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.18 }}
              >
                <div>
                  <div className="font-semibold text-white text-sm">{item.title}</div>
                  <div className="text-zinc-400 mt-0.5">{item.sub}</div>
                </div>
                <span className="font-mono text-zinc-500 shrink-0">{item.year}</span>
              </motion.div>
            ))}
          </StaggerList>
        </section>

        {/* ══════════════════════════════════════════════════
            CONTACT
        ══════════════════════════════════════════════════ */}
        <section className="space-y-5">
          <SectionLabel>Get in Touch</SectionLabel>
          <LineDraw delay={0.1} />

          <Reveal delay={0.05}>
            <p className="pt-1 text-sm text-zinc-300 leading-relaxed">
              I'm looking for Summer / Fall 2026 AI and ML engineering internships, research roles, or technical collaborations. If you're building something worth caring about, feel free to reach out.
            </p>
          </Reveal>

          <StaggerList className="pt-1 flex flex-wrap gap-3" staggerSec={0.08}>
            {[
              <a
                href="mailto:sahilagarwal1691@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-mono transition-all border border-zinc-700 active:scale-95"
              >
                <Mail className="w-3.5 h-3.5 text-zinc-400" />
                sahilagarwal1691@gmail.com
              </a>,
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs font-mono transition-all border border-zinc-800 active:scale-95"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedEmail ? (
                    <motion.span
                      key="chk"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="cpy"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                </AnimatePresence>
                {copiedEmail ? 'Copied!' : 'Copy email'}
              </button>,
              <a
                href="tel:+919123918729"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs font-mono transition-all border border-zinc-800 active:scale-95"
              >
                <Phone className="w-3.5 h-3.5" />
                +91 9123918729
              </a>,
            ]}
          </StaggerList>
        </section>

        {/* ── Footer ───────────────────────────────────────── */}
        <Reveal>
          <footer className="pt-6 border-t border-zinc-800/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-600 font-mono">
            <div>Sahil Agarwal · VIT-AP 2027 · Amaravati</div>
            <div className="flex gap-5">
              {[
                { label: 'GitHub', href: 'https://github.com/Sahil2518' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/sahil-agarwal-733347273' },
                { label: 'Resume', href: '/Sahil_Agarwal_AI_Engineer_Resume.pdf' },
              ].map((l) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="hover:text-zinc-300 transition-colors"
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15 }}
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </footer>
        </Reveal>

      </main>
    </div>
  )
}

export default App
