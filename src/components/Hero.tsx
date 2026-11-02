import React, { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Terminal, Cpu, ShieldCheck, Zap, Download, Sparkles, CheckCircle2, MapPin, ChevronDown } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { sound } from '../utils/audio'
import { AnimatedCounter } from './AnimatedCounter'
import { CardTilt } from './CardTilt'

const ROLES = [
  'Edge Computer Vision Engineer',
  'Quant Terminal Architect (<45ms P95)',
  'Adaptive ML Microservices Builder',
  'B.Tech CSE (AI & ML) @ VIT-AP \'27'
]

export const Hero: React.FC = () => {
  const [activeTelemetryTab, setActiveTelemetryTab] = useState<'vision' | 'quant' | 'bandit'>('vision')
  const [roleIndex, setRoleIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Scroll parallax effect
  const { scrollY } = useScroll()
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.2])
  const heroY = useTransform(scrollY, [0, 500], [0, 80])

  // Typewriter effect
  useEffect(() => {
    const fullRole = ROLES[roleIndex]
    const typeSpeed = isDeleting ? 30 : 60

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullRole.substring(0, currentText.length + 1))
        if (currentText.length + 1 === fullRole.length) {
          setTimeout(() => setIsDeleting(true), 1800)
        }
      } else {
        setCurrentText(fullRole.substring(0, currentText.length - 1))
        if (currentText.length === 0) {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % ROLES.length)
        }
      }
    }, typeSpeed)

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, roleIndex])

  return (
    <section id="hero" className="relative min-h-[96vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden tech-grid-bg">
      {/* Dynamic ambient lights */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[650px] h-[450px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse duration-1000" />
      <div className="absolute bottom-12 right-12 w-[500px] h-[400px] bg-sky-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <motion.div 
        style={{ opacity: heroOpacity, y: heroY }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Humanized Profile & Value Proposition */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            
            {/* Status Pill with live radar beacon */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono text-slate-300">
                {PERSONAL_INFO.availability}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-3">
              Building AI Systems That Survive <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">the Real World.</span>
            </h1>

            {/* Typewriter role sub-badge */}
            <div className="h-8 mb-5 flex items-center font-mono text-sm sm:text-base text-cyan-300">
              <span className="text-slate-500 mr-2">$ specialize --role:</span>
              <span className="font-semibold text-white border-b-2 border-cyan-400 pb-0.5">
                {currentText}
              </span>
              <span className="w-2 h-4 bg-cyan-400 ml-1 inline-block animate-pulse" />
            </div>

            {/* Human Description */}
            <p className="text-base sm:text-lg text-slate-300/90 max-w-2xl font-normal leading-relaxed mb-8">
              Hi, I'm <span className="text-white font-semibold">Sahil Agarwal</span>. While tutorials treat machine learning as pristine Jupyter notebooks, I build production systems: from <span className="text-emerald-300 font-medium">YOLOv8s edge pipelines deployed in dusty poultry sheds</span> to <span className="text-sky-300 font-medium">quantitative time-series terminals</span> executing in <span className="text-amber-300 font-mono font-medium">&lt;45ms</span>.
            </p>

            {/* Key Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                onClick={() => sound.playClick(850)}
                data-cursor-text="EXPLORE"
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 group w-full sm:w-auto hover:scale-105 active:scale-95"
              >
                <span>Explore Production Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#philosophy"
                onClick={() => sound.playClick(750)}
                data-cursor-text="ETHICS"
                className="px-6 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] text-slate-200 border border-white/10 hover:border-white/20 font-medium text-sm transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>Read Engineering Ethics</span>
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
                onClick={() => sound.playSuccess()}
                data-cursor-text="PDF"
                className="px-4 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 font-mono text-xs transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
                title="Download verified resume"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume PDF</span>
              </a>
            </div>

            {/* Quick Verified Credentials Pill */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs font-mono text-slate-400 border-t border-white/[0.08] pt-6 w-full">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Executive LOR Commendation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>OCI 2025 GenAI Professional</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: 3D Tilt Telemetry Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <CardTilt maxTilt={6} className="rounded-2xl">
              <div className="glass-card rounded-2xl p-5 border border-white/10 relative overflow-hidden shadow-2xl">
                
                {/* Window Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 font-mono text-[11px] text-slate-400">
                      sahil-systems // live-telemetry
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse">
                    VERIFIED BENCHMARKS
                  </span>
                </div>

                {/* Telemetry Switcher Tabs */}
                <div className="flex rounded-lg bg-black/50 p-1 mb-4 border border-white/5 font-mono text-xs">
                  <button
                    onClick={() => {
                      sound.playClick()
                      setActiveTelemetryTab('vision')
                    }}
                    className={`flex-1 py-1.5 rounded-md transition-all ${
                      activeTelemetryTab === 'vision'
                        ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    DeadChick CV
                  </button>
                  <button
                    onClick={() => {
                      sound.playClick()
                      setActiveTelemetryTab('quant')
                    }}
                    className={`flex-1 py-1.5 rounded-md transition-all ${
                      activeTelemetryTab === 'quant'
                        ? 'bg-sky-500/20 text-sky-300 font-semibold border border-sky-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Northgate Quant
                  </button>
                  <button
                    onClick={() => {
                      sound.playClick()
                      setActiveTelemetryTab('bandit')
                    }}
                    className={`flex-1 py-1.5 rounded-md transition-all ${
                      activeTelemetryTab === 'bandit'
                        ? 'bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Meetmux 2PL IRT
                  </button>
                </div>

                {/* Tab 1: Computer Vision Telemetry */}
                {activeTelemetryTab === 'vision' && (
                  <div className="space-y-3.5 font-mono text-xs animate-in fade-in duration-200">
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-2">
                      <div className="flex justify-between items-center text-slate-400">
                        <span>Architecture</span>
                        <span className="text-cyan-300 font-semibold">YOLOv8s + Roboflow Pipeline</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-400">
                        <span>Dataset &amp; Regimen</span>
                        <span className="text-slate-200">400+ samples, 110 Epochs (AdamW)</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-400">
                        <span>Target Runtime</span>
                        <span className="text-emerald-400 font-semibold">INT8 ONNX / TFLite Edge SBC</span>
                      </div>
                    </div>

                    {/* Benchmark Bars with Animated Rollups */}
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-300">Precision</span>
                          <span className="text-cyan-400 font-bold">
                            <AnimatedCounter value="95.76%" />
                          </span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '95.76%' }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="bg-cyan-400 h-full rounded-full" 
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-300">Recall</span>
                          <span className="text-emerald-400 font-bold">
                            <AnimatedCounter value="96.65%" />
                          </span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '96.65%' }}
                            transition={{ duration: 1, delay: 0.1, ease: 'easeOut' }}
                            className="bg-emerald-400 h-full rounded-full" 
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-300">Composite F1-Score</span>
                          <span className="text-amber-400 font-bold">
                            <AnimatedCounter value="96.20%" />
                          </span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '96.20%' }}
                            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                            className="bg-amber-400 h-full rounded-full" 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] leading-relaxed">
                      ★ Awarded Executive LOR by Directors Mukund Choudhary &amp; Maitree Dedhia for production CV deployment at Trebirth Pvt. Ltd.
                    </div>
                  </div>
                )}

                {/* Tab 2: Quant Terminal Telemetry */}
                {activeTelemetryTab === 'quant' && (
                  <div className="space-y-3 font-mono text-xs animate-in fade-in duration-200">
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-2">
                      <div className="flex justify-between items-center text-slate-400">
                        <span>Benchmarking Suite</span>
                        <span className="text-sky-300 font-semibold">8 Models (PyTorch LSTM, GRU, XGBoost)</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-400">
                        <span>Sentiment Stream</span>
                        <span className="text-slate-200">FinBERT News Stream Ablation</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-400">
                        <span>Optimization</span>
                        <span className="text-indigo-400 font-semibold">Markowitz Modern Portfolio Theory (MPT)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20">
                        <div className="text-xl font-bold text-sky-400">&lt; 45ms</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Async FastAPI P95 Latency</div>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                        <div className="text-xl font-bold text-emerald-400">JWT + SQLite</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Multi-Tenant Isolation</div>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-400 italic">
                      Forecasts dynamic portfolio rebalancing weights based on streaming news sentiment and covariance bounds.
                    </div>
                  </div>
                )}

                {/* Tab 3: Meetmux Adaptive Testing Telemetry */}
                {activeTelemetryTab === 'bandit' && (
                  <div className="space-y-3 font-mono text-xs animate-in fade-in duration-200">
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-2">
                      <div className="flex justify-between items-center text-slate-400">
                        <span>Adaptive Algorithmic Core</span>
                        <span className="text-indigo-300 font-semibold">Contextual Thompson Sampling Bandits</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-400">
                        <span>Psychometric Model</span>
                        <span className="text-slate-200">2-Parameter Logistic IRT (2PL)</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-400">
                        <span>Microservice Stack</span>
                        <span className="text-emerald-400 font-semibold">FastAPI + PostgreSQL (Neon/Alembic)</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
                      <div className="text-slate-300 font-medium flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        Replay-Protected Proctoring Verification
                      </div>
                      <div className="text-slate-300 font-medium flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                        Multi-Model Estimators: XGBoost, LightGBM, CatBoost
                      </div>
                      <div className="text-slate-300 font-medium flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                        LLM AI Tutor with Structured Prompt Routing Fallbacks
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Quick Ticker */}
                <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    Verified Production Deployments
                  </span>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    github.com/Sahil2518 →
                  </a>
                </div>

              </div>
            </CardTilt>
          </motion.div>

        </div>

        {/* 4 Bottom Key Impact Stats with Animated Rollup */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <CardTilt key={idx} maxTilt={5}>
              <div className="glass-card rounded-xl p-4 sm:p-5 border border-white/[0.08] hover:border-cyan-500/30 transition-all group h-full">
                <div className="text-2xl sm:text-3xl font-mono font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-xs font-semibold text-slate-300 mt-1">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5 font-mono">
                  {stat.detail}
                </div>
              </div>
            </CardTilt>
          ))}
        </div>

      </motion.div>

      {/* Floating scroll down indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-500 text-xs font-mono pointer-events-none">
        <span className="text-[10px] uppercase tracking-wider mb-1">Scroll to Explore</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-cyan-400" />
      </div>
    </section>
  )
}
