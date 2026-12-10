import React from 'react'
import { motion } from 'framer-motion'
import {
  Eye,
  Activity,
  Zap,
  Bot,
  Sparkles,
  Award,
  Send,
  ArrowRight,
  ArrowUpRight,
  Compass,
} from 'lucide-react'
import { CardTilt } from '../components/CardTilt'
import { MagneticWrapper, MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'

export type RealmId =
  | 'hub'
  | 'trebirth'
  | 'meetmux'
  | 'northgate'
  | 'placemux'
  | 'skills'
  | 'citadel'
  | 'contact'

interface RealmHubViewProps {
  onSelectRealm: (realm: RealmId) => void
  fxEnabled?: boolean
}

interface RealmCard {
  id: RealmId
  zoneNumber: string
  title: string
  subtitle: string
  contextLabel: string
  icon: React.ReactNode
  stats: string
  tags: string[]
  accentDot: string
}

export const RealmHubView: React.FC<RealmHubViewProps> = ({
  onSelectRealm,
  fxEnabled = true,
}) => {
  const realms: RealmCard[] = [
    {
      id: 'trebirth',
      zoneNumber: '01',
      title: 'DeadChickDetector — Trebirth',
      subtitle: 'Industrial Edge CV & Mortality Detection Pipeline',
      contextLabel: 'Trebirth Pvt. Ltd · Computer Vision Internship',
      icon: <Eye className="w-5 h-5 text-zinc-200 group-hover:text-orange-400 transition-colors" />,
      stats: '96.20% F1 · INT8 ONNX / TFLite · Official LOR',
      tags: ['YOLOv8s', 'Roboflow HSV', 'Edge AI', 'Trebirth'],
      accentDot: 'bg-emerald-400',
    },
    {
      id: 'meetmux',
      zoneNumber: '02',
      title: 'Adaptive Exam Engine — Meetmux',
      subtitle: 'Adaptive Testing Engines & Latent Trait Estimation',
      contextLabel: 'Meetmux · AI Intern — Intelligent Exam Portal',
      icon: <Activity className="w-5 h-5 text-zinc-200 group-hover:text-orange-400 transition-colors" />,
      stats: 'Thompson Sampling · 2PL IRT · Neon PostgreSQL',
      tags: ['FastAPI', 'Alembic', 'XGBoost', 'Meetmux'],
      accentDot: 'bg-purple-400',
    },
    {
      id: 'northgate',
      zoneNumber: '03',
      title: 'Northgate AI Quant Terminal',
      subtitle: 'Equity Forecasting & Markowitz Portfolio Terminal',
      contextLabel: 'Quantitative Finance · Multi-Model Architecture',
      icon: <Zap className="w-5 h-5 text-zinc-200 group-hover:text-orange-400 transition-colors" />,
      stats: '<45ms P95 · 8-Model Benchmark · PyTorch LSTM',
      tags: ['Markowitz MPT', 'FinBERT', 'FastAPI', 'SQLite'],
      accentDot: 'bg-orange-400',
    },
    {
      id: 'placemux',
      zoneNumber: '04',
      title: 'PlaceMux Candidate Matcher',
      subtitle: '7-Layer Semantic Matching & ESCO Skill Taxonomy',
      contextLabel: 'NLP & Knowledge Graphs · Ontology Alignment',
      icon: <Bot className="w-5 h-5 text-zinc-200 group-hover:text-orange-400 transition-colors" />,
      stats: 'Zero Regex Rejections · ESCO Graph · Gemini API',
      tags: ['NLP', 'Ontology Graph', 'Scikit-learn', 'PlaceMux'],
      accentDot: 'bg-cyan-400',
    },
    {
      id: 'skills',
      zoneNumber: '05',
      title: 'Technical Skills & Stack',
      subtitle: 'Complete Technical Competence & Proof-of-Work Matrix',
      contextLabel: 'Core Frameworks · Runtimes & Infrastructure',
      icon: <Sparkles className="w-5 h-5 text-zinc-200 group-hover:text-orange-400 transition-colors" />,
      stats: 'PyTorch · OpenCV · ONNX · FastAPI · Docker',
      tags: ['AI / ML', 'Edge Runtime', 'Backend', 'Toolsets'],
      accentDot: 'bg-amber-400',
    },
    {
      id: 'citadel',
      zoneNumber: '06',
      title: 'Education, Certs & LOR',
      subtitle: 'Academic Standing, Cloud Certifications & Executive Honors',
      contextLabel: "VIT-AP '27 · Oracle OCI GenAI · Trebirth LOR",
      icon: <Award className="w-5 h-5 text-zinc-200 group-hover:text-orange-400 transition-colors" />,
      stats: "VIT-AP '27 · Oracle OCI GenAI · Trebirth LOR",
      tags: ['B.Tech AI/ML', 'OCI Certified', 'Executive LOR'],
      accentDot: 'bg-rose-400',
    },
  ]

  return (
    <div className="space-y-14 py-8 overflow-visible">
      {/* Editorial Realm Hub Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#09070d]/70 border border-white/10 text-[11px] font-mono tracking-[0.2em] uppercase text-zinc-300 backdrop-blur-md"
        >
          <Compass className="w-3.5 h-3.5 text-orange-400" />
          <span>Interactive Portfolio · Select Any Work to Inspect</span>
        </motion.div>

        <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.06]">
          <MaskedReveal immediate>
            <span>The World of </span>
            <span className="font-serif-editorial italic font-normal text-5xl sm:text-7xl bg-gradient-to-r from-orange-300 via-amber-200 to-orange-400 bg-clip-text text-transparent text-shimmer pr-1 pb-1 inline-block">
              Sahil Agarwal
            </span>
          </MaskedReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
          className="text-xs sm:text-sm text-zinc-300/90 leading-relaxed font-normal"
        >
          Final-year Computer Science undergrad at VIT-AP ('27) specializing in AI &amp; Machine Learning. Explore each card below to interact with live telemetry demos, benchmark metrics, and production architecture.
        </motion.p>
      </div>

      {/* Grid of Clear Project & Work Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {realms.map((realm, index) => {
          const fromLeft = index % 2 === 0
          return (
            <motion.div
              key={realm.id}
              initial={{ opacity: 0, y: 24, x: fromLeft ? -14 : 14 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: false, amount: 0.14 }}
              transition={{
                duration: 0.65,
                delay: (index % 3) * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="h-full"
            >
              <CardTilt
                onClick={() => onSelectRealm(realm.id)}
                glareColor="rgba(255, 255, 255, 0.055)"
                borderGlowColor="rgba(251, 146, 60, 0.42)"
                maxTilt={3.5}
                disabled={!fxEnabled}
                className="glass-panel-dark h-full rounded-2xl p-6 cursor-pointer group"
              >
                <div className="space-y-4">
                  {/* Minimalist Top Bar */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:border-orange-400/40 transition-colors">
                      {realm.icon}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.18em] uppercase text-zinc-400">
                      <span className={`w-1.5 h-1.5 rounded-full ${realm.accentDot}`} />
                      <span>0{realm.zoneNumber.replace(/^0/, '')}</span>
                    </div>
                  </div>

                  {/* Title & Context */}
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-zinc-100 group-hover:text-white transition-colors">
                      {realm.title}
                    </h3>
                    <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
                      {realm.contextLabel}
                    </div>
                  </div>

                  {/* Subtitle */}
                  <p className="text-xs text-zinc-300/90 leading-relaxed font-normal">
                    {realm.subtitle}
                  </p>

                  {/* Key Stat Line */}
                  <div className="px-3 py-2 rounded-lg bg-black/45 border border-white/[0.06] text-[11px] font-mono text-zinc-300 flex items-center justify-between">
                    <span className="leading-snug">{realm.stats}</span>
                  </div>

                  {/* Clean Metadata Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {realm.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono text-zinc-400 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded-md group-hover:border-white/15 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Subtle Action Footer */}
                <div className="pt-4 mt-5 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400 group-hover:text-orange-300 transition-colors">
                    Open Details
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </CardTilt>
            </motion.div>
          )
        })}
      </div>

      {/* Contact & Resume Banner */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.14 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      >
        <CardTilt
          onClick={() => onSelectRealm('contact')}
          glareColor="rgba(255, 255, 255, 0.055)"
          borderGlowColor="rgba(251, 146, 60, 0.42)"
          maxTilt={2.5}
          disabled={!fxEnabled}
          className="glass-panel-dark p-6 sm:p-8 rounded-2xl cursor-pointer group"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-orange-400">
                <Send className="w-3.5 h-3.5" />
                <span>07 · Contact &amp; Resume</span>
              </div>
              <h3 className="text-xl font-semibold text-white group-hover:text-orange-200 transition-colors">
                Ready to Build Together? Direct Inquiries &amp; Resume Download
              </h3>
              <p className="text-xs text-zinc-400 font-mono">
                Available for Summer / Fall 2026 AI &amp; ML Engineering Internships and Research Collaborations
              </p>
            </div>

            <MagneticWrapper strength={0.18}>
              <button className="px-5 py-2.5 rounded-full bg-white text-zinc-950 group-hover:bg-orange-400 font-mono font-semibold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 shrink-0 cursor-pointer">
                <span>Contact</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </MagneticWrapper>
          </div>
        </CardTilt>
      </motion.div>
    </div>
  )
}
