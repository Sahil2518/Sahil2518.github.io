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
  Compass,
} from 'lucide-react'
import { CardTilt } from '../components/CardTilt'
import { MagneticWrapper, ScrambleText } from '../components/EffectsPrimitives'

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
  atmosphere: string
  themeColor: string
  borderColor: string
  glowColor: string
  glareColor: string
  borderGlowColor: string
  icon: React.ReactNode
  stats: string
  tags: string[]
}

export const RealmHubView: React.FC<RealmHubViewProps> = ({
  onSelectRealm,
  fxEnabled = true,
}) => {
  const realms: RealmCard[] = [
    {
      id: 'trebirth',
      zoneNumber: 'ZONE I',
      title: 'The Abandoned Poultry Shed',
      subtitle: 'Industrial Edge CV & Mortality Detection Pipeline',
      atmosphere: 'Haunted Farm Surveillance • Night Vision Lasers',
      themeColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/40 hover:border-emerald-400',
      glowColor: 'shadow-[0_0_30px_rgba(16,185,129,0.18)]',
      glareColor: 'rgba(16, 185, 129, 0.2)',
      borderGlowColor: 'rgba(16, 185, 129, 0.65)',
      icon: <Eye className="w-6 h-6 text-emerald-400" />,
      stats: '96.20% F1 • INT8 ONNX/TFLite • Formal LOR',
      tags: ['YOLOv8s', 'Roboflow HSV', 'Edge AI', 'Trebirth'],
    },
    {
      id: 'meetmux',
      zoneNumber: 'ZONE II',
      title: 'The Psychometric Crypt',
      subtitle: 'Adaptive Testing Engines & Latent Trait Estimation',
      atmosphere: 'Crypt of Bandits • Posterior Sampling Chamber',
      themeColor: 'text-purple-400',
      borderColor: 'border-purple-500/40 hover:border-purple-400',
      glowColor: 'shadow-[0_0_30px_rgba(168,85,247,0.18)]',
      glareColor: 'rgba(168, 85, 247, 0.22)',
      borderGlowColor: 'rgba(168, 85, 247, 0.65)',
      icon: <Activity className="w-6 h-6 text-purple-400" />,
      stats: 'Thompson Sampling • 2PL IRT • Neon PostgreSQL',
      tags: ['FastAPI', 'Alembic', 'XGBoost', 'Meetmux'],
    },
    {
      id: 'northgate',
      zoneNumber: 'ZONE III',
      title: 'The Quantitative Sanctum',
      subtitle: 'Equity Forecasting & Markowitz Portfolio Terminal',
      atmosphere: 'Candlelit Trading Console • FinBERT Sentiment Streams',
      themeColor: 'text-orange-400',
      borderColor: 'border-orange-500/40 hover:border-orange-400',
      glowColor: 'shadow-[0_0_30px_rgba(249,115,22,0.18)]',
      glareColor: 'rgba(249, 115, 22, 0.22)',
      borderGlowColor: 'rgba(249, 115, 22, 0.65)',
      icon: <Zap className="w-6 h-6 text-orange-400" />,
      stats: '<45ms Latency • 8-Model Benchmark • PyTorch LSTM',
      tags: ['Markowitz MPT', 'FinBERT', 'FastAPI', 'SQLite'],
    },
    {
      id: 'placemux',
      zoneNumber: 'ZONE IV',
      title: 'The Cursed Archives',
      subtitle: '7-Layer Semantic Matching & ESCO Skill Taxonomy',
      atmosphere: 'Overgrown Jungle Library • Ontology Knowledge Graph',
      themeColor: 'text-cyan-400',
      borderColor: 'border-cyan-500/40 hover:border-cyan-400',
      glowColor: 'shadow-[0_0_30px_rgba(6,182,212,0.18)]',
      glareColor: 'rgba(6, 182, 212, 0.22)',
      borderGlowColor: 'rgba(6, 182, 212, 0.65)',
      icon: <Bot className="w-6 h-6 text-cyan-400" />,
      stats: 'Zero Regex Rejections • ESCO Graph • Gemini API',
      tags: ['NLP', 'Ontology Graph', 'Scikit-learn', 'PlaceMux'],
    },
    {
      id: 'skills',
      zoneNumber: 'ZONE V',
      title: "The Alchemist's Grimoire",
      subtitle: 'Complete Technical Competence & Proof-of-Work Matrix',
      atmosphere: 'Elemental Spellbook • 30+ Glowing Skill Glyphs',
      themeColor: 'text-amber-400',
      borderColor: 'border-amber-500/40 hover:border-amber-400',
      glowColor: 'shadow-[0_0_30px_rgba(245,158,11,0.18)]',
      glareColor: 'rgba(245, 158, 11, 0.22)',
      borderGlowColor: 'rgba(245, 158, 11, 0.65)',
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      stats: 'PyTorch • OpenCV • ONNX • FastAPI • Docker',
      tags: ['AI/ML', 'Edge Runtime', 'Backend', 'Toolsets'],
    },
    {
      id: 'citadel',
      zoneNumber: 'ZONE VI',
      title: 'The Citadel of Accolades',
      subtitle: 'Academic Degrees, Professional Certifications & LOR',
      atmosphere: 'Sanctum of Honors • Executive Commendations',
      themeColor: 'text-rose-400',
      borderColor: 'border-rose-500/40 hover:border-rose-400',
      glowColor: 'shadow-[0_0_30px_rgba(244,63,94,0.18)]',
      glareColor: 'rgba(244, 63, 94, 0.22)',
      borderGlowColor: 'rgba(244, 63, 94, 0.65)',
      icon: <Award className="w-6 h-6 text-rose-400" />,
      stats: "VIT-AP '27 • Oracle OCI GenAI • Trebirth LOR",
      tags: ['B.Tech AI/ML', 'OCI Certified', 'Executive LOR'],
    },
  ]

  return (
    <div className="space-y-12 py-8 overflow-visible">
      {/* Realm Map Header — Bidirectional Entrance */}
      <motion.div
        initial={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-center space-y-4 max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-950/60 border border-orange-500/40 text-[11px] font-mono tracking-widest uppercase text-orange-300 shadow-[0_0_20px_rgba(249,115,22,0.3)] backdrop-blur-md">
          <Compass className="w-3.5 h-3.5 text-orange-400 animate-spin" />
          <ScrambleText text="Interactive World Map · Select a Realm to Enter" />
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          <span>The World of </span>
          <span className="bg-gradient-to-r from-orange-400 via-amber-200 to-purple-400 bg-clip-text text-transparent text-shimmer drop-shadow-[0_0_35px_rgba(249,115,22,0.5)] glitch-hover inline-block">
            Sahil Agarwal
          </span>
        </h1>

        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
          Final-year Computer Science undergrad at VIT-AP ('27), based in Kolkata. Click any haunted zone below to step inside its specialized visual diorama, inspect production metrics, and explore the architecture.
        </p>
      </motion.div>

      {/* Grid of 3D-Tilt Haunted Realm Portals — Bidirectional Alternating Stagger */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {realms.map((realm, index) => {
          const fromLeft = index % 2 === 0
          const initialX = fromLeft ? -70 : 70

          return (
            <motion.div
              key={realm.id}
              initial={{ opacity: 0, x: initialX, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <CardTilt
                onClick={() => onSelectRealm(realm.id)}
                glareColor={realm.glareColor}
                borderGlowColor={realm.borderGlowColor}
                maxTilt={8}
                disabled={!fxEnabled}
                data-cursor-text="ENTER ZONE"
                className={`glass-panel-dark h-full rounded-2xl p-6 cursor-pointer border ${realm.borderColor} ${realm.glowColor} group transition-all`}
              >
                <div className="space-y-4">
                  {/* Zone Badge + Icon */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform">
                      {realm.icon}
                    </div>
                    <span className={`text-[10px] font-mono font-bold tracking-widest uppercase bg-zinc-950/80 px-2.5 py-1 rounded-md border border-zinc-800 ${realm.themeColor}`}>
                      {realm.zoneNumber}
                    </span>
                  </div>

                  {/* Title & Atmosphere */}
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-orange-300 transition-colors">
                      {realm.title}
                    </h3>
                    <div className="text-[11px] font-mono text-zinc-400 mt-1">
                      {realm.atmosphere}
                    </div>
                  </div>

                  {/* Subtitle */}
                  <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                    {realm.subtitle}
                  </p>

                  {/* Key Stat / Production Metric Badge */}
                  <div className="p-2.5 rounded-xl bg-zinc-950/90 border border-zinc-800 text-[11px] font-mono text-zinc-200 font-semibold flex items-center justify-between">
                    <span className="truncate">{realm.stats}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {realm.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono text-zinc-400 bg-zinc-950 border border-zinc-800 px-2 py-0.5 rounded group-hover:border-zinc-700 transition-colors"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button: Click to Enter */}
                <div className="pt-5 mt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono">
                  <span className={`font-bold ${realm.themeColor} group-hover:underline flex items-center gap-1`}>
                    <span>Click to Enter Zone</span>
                  </span>
                  <div className="w-7 h-7 rounded-full bg-zinc-950 flex items-center justify-center border border-zinc-800 group-hover:border-orange-500/60 group-hover:bg-orange-950/40 transition-all">
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-orange-300 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </CardTilt>
            </motion.div>
          )
        })}
      </div>

      {/* Direct Contact Banner wrapped in 3D Tilt */}
      <motion.div
        initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <CardTilt
          onClick={() => onSelectRealm('contact')}
          glareColor="rgba(249, 115, 22, 0.2)"
          borderGlowColor="rgba(249, 115, 22, 0.65)"
          maxTilt={4}
          disabled={!fxEnabled}
          data-cursor-text="SUMMON"
          className="glass-panel-dark p-6 sm:p-8 rounded-2xl border border-orange-500/40 shadow-[0_0_35px_rgba(249,115,22,0.2)] cursor-pointer group"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4 text-orange-400" />
                <span className="text-[11px] font-mono uppercase tracking-widest text-orange-400 font-bold">
                  Zone VII // The Summoning Circle
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-orange-300 transition-colors">
                Ready to Build Together? Open Direct Communication &amp; Resume
              </h3>
              <p className="text-xs text-zinc-400 font-mono">
                Available for Summer / Fall 2026 AI/ML Engineering Internships &amp; Research Collaborations
              </p>
            </div>

            <MagneticWrapper strength={0.25}>
              <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 text-shimmer text-zinc-950 font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)] group-hover:scale-105 active:scale-95 flex items-center gap-2 shrink-0 cursor-pointer">
                <span>Enter Summoning Circle</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </MagneticWrapper>
          </div>
        </CardTilt>
      </motion.div>
    </div>
  )
}
