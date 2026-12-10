import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, Scan, Cpu, Sparkles } from 'lucide-react'

// ─────────────────────────────────────────────────────────────
//  1. The Abandoned Surveillance Shed (DeadChickDetector / Trebirth)
// ─────────────────────────────────────────────────────────────
export const AbandonedShedVisual: React.FC = () => {
  const [detecting, setDetecting] = useState(false)

  const triggerScan = () => {
    setDetecting(true)
    setTimeout(() => setDetecting(false), 1800)
  }

  return (
    <div className="glass-panel-dark relative rounded-2xl overflow-hidden p-5 sm:p-6 space-y-4">
      {/* Top CCTV Surveillance Telemetry Header */}
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-zinc-200 font-medium tracking-widest uppercase">
            CAM-04 · DEADCHICKDETECTOR RTSP STREAM
          </span>
        </div>
        <div className="text-zinc-400">INT8 ONNX Edge Runtime</div>
      </div>

      {/* Interactive Camera Viewport */}
      <div className="relative h-52 sm:h-60 rounded-xl bg-[#050508]/90 border border-white/[0.07] overflow-hidden flex items-center justify-center">
        {/* Subtle Night Vision Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_50%,transparent_50%)] bg-[length:100%_4px] pointer-events-none" />

        {/* Simulated Detection Target 01 */}
        <motion.div
          animate={{ opacity: [0.85, 1, 0.85] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
          className="absolute top-8 left-6 sm:left-12 p-3 border border-emerald-400/60 rounded-lg bg-emerald-950/35 backdrop-blur-sm"
        >
          <div className="text-[10px] font-mono text-emerald-300 font-semibold flex items-center gap-1.5">
            <Eye className="w-3 h-3 text-emerald-400" />
            <span>MORTALITY: 96.20% F1</span>
          </div>
          <div className="text-[9px] font-mono text-zinc-400 mt-0.5">YOLOv8s INT8 · 18ms</div>
        </motion.div>

        {/* Simulated Detection Target 02 */}
        <div className="absolute bottom-8 right-6 sm:right-12 p-2.5 border border-dashed border-orange-400/50 rounded-lg bg-orange-950/25 backdrop-blur-sm">
          <div className="text-[9px] font-mono text-orange-300 font-semibold">ROBOFLOW HSV INVARIANCE</div>
          <div className="text-[8px] font-mono text-zinc-400 mt-0.5">400+ Augmented Samples</div>
        </div>

        {/* Smooth Sweep Scanner Line */}
        <motion.div
          animate={{ y: [-110, 140, -110] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/75 to-transparent"
        />

        {/* Center Scanner Action */}
        <div className="z-10 flex flex-col items-center gap-2">
          <button
            onClick={triggerScan}
            className="px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-100 border border-white/15 hover:border-emerald-400/50 text-[11px] font-mono font-medium flex items-center gap-2 cursor-pointer active:scale-95 transition-all backdrop-blur-md"
          >
            <Scan className={`w-3.5 h-3.5 text-emerald-400 transition-transform duration-700 ${detecting ? 'rotate-90 scale-110' : ''}`} />
            <span>{detecting ? 'Running INT8 Inference...' : 'Run Edge CV Inference'}</span>
          </button>
        </div>
      </div>

      <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-between">
        <span className="text-emerald-400/90">Production Tested · Industrial Poultry Sheds</span>
        <span>Target: Single-Board Computer</span>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
//  2. The Psychometric Crypt (Meetmux Adaptive Testing)
// ─────────────────────────────────────────────────────────────
export const PsychometricCryptVisual: React.FC = () => {
  const [theta, setTheta] = useState(1.42)

  const sampleBandit = () => {
    setTheta(Number((1.0 + Math.random() * 0.9).toFixed(2)))
  }

  return (
    <div className="glass-panel-dark relative rounded-2xl overflow-hidden p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-purple-400" />
          <span className="text-zinc-200 font-medium tracking-widest uppercase">
            MEETMUX · THOMPSON SAMPLING &amp; BETA POSTERIOR
          </span>
        </div>
        <div className="text-zinc-400">2PL Item Response Theory</div>
      </div>

      <div className="relative h-48 sm:h-52 rounded-xl bg-[#050508]/90 border border-white/[0.07] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between items-start z-10">
          <div>
            <div className="text-xs font-mono text-zinc-100 font-semibold">
              LATENT STUDENT TRAIT (θ): <span className="text-purple-300">{theta}</span>
            </div>
            <div className="text-[10px] text-zinc-500 font-mono mt-0.5">
              Dynamic difficulty tuning via Beta priors
            </div>
          </div>
          <button
            onClick={sampleBandit}
            className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-100 border border-white/15 hover:border-purple-400/50 text-[10px] font-mono font-medium cursor-pointer transition-all active:scale-95"
          >
            Sample Posterior
          </button>
        </div>

        {/* Smooth Harmonic Distribution Bars */}
        <div className="relative h-16 flex items-end gap-1.5 z-10">
          {[22, 36, 54, 74, 92, 80, 62, 46, 32, 26, 42, 66, 84, 90, 70, 50, 30].map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: [`${h}%`, `${Math.min(h + 14, 98)}%`, `${h}%`] }}
              transition={{ repeat: Infinity, duration: 2.6, delay: i * 0.08, ease: 'easeInOut' }}
              className="flex-1 bg-gradient-to-t from-purple-900/70 to-purple-400/80 rounded-t-sm"
            />
          ))}
        </div>

        <div className="flex justify-between text-[9px] font-mono text-zinc-500 z-10">
          <span>XGBoost / LightGBM / CatBoost Benchmark</span>
          <span>PostgreSQL (Neon) Idempotent Persistence</span>
        </div>
      </div>

      <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-between">
        <span className="text-purple-300/90">Async FastAPI Microservices</span>
        <span>Alembic Migrations</span>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
//  3. The Quantitative Sanctum (Northgate AI Terminal)
// ─────────────────────────────────────────────────────────────
export const QuantSanctumVisual: React.FC = () => {
  return (
    <div className="glass-panel-dark relative rounded-2xl overflow-hidden p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-orange-400" />
          <span className="text-zinc-200 font-medium tracking-widest uppercase">
            NORTHGATE AI · QUANTITATIVE TERMINAL
          </span>
        </div>
        <div className="text-orange-400 font-medium">&lt;45ms P95 Latency</div>
      </div>

      <div className="relative h-48 sm:h-52 rounded-xl bg-[#050508]/90 border border-white/[0.07] p-4 font-mono text-xs flex flex-col justify-between overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="flex justify-between text-[11px]">
            <span className="text-zinc-100 font-semibold">8-MODEL TIME-SERIES BENCHMARK</span>
            <span className="text-zinc-400">PyTorch LSTM · GRU · XGBoost</span>
          </div>
          <div className="text-[10px] text-zinc-500">
            FinBERT Streaming News Sentiment Ablation: ACTIVE
          </div>
        </div>

        <div className="relative h-16 flex items-end justify-between gap-3 z-10 px-2">
          {[
            { label: 'LSTM', val: 92, color: 'from-orange-600/70 to-orange-400' },
            { label: 'GRU', val: 88, color: 'from-zinc-700 to-zinc-300' },
            { label: 'XGB', val: 94, color: 'from-emerald-700/70 to-emerald-400' },
            { label: 'MPT', val: 96, color: 'from-amber-600/70 to-amber-300' },
          ].map((bar, idx) => (
            <div key={bar.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <motion.div
                animate={{ height: [`${bar.val}%`, `${bar.val - 6}%`, `${bar.val}%`] }}
                transition={{ repeat: Infinity, duration: 2.8, delay: idx * 0.25, ease: 'easeInOut' }}
                className={`w-full bg-gradient-to-t ${bar.color} rounded-t-sm`}
              />
              <span className="text-[9px] text-zinc-400">{bar.label}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-between text-[9px] text-zinc-500 z-10">
          <span>Markowitz Sharpe Ratio Optimization</span>
          <span>FastAPI + SQLite Multi-Tenancy</span>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
//  4. The Cursed Archives (PlaceMux ESCO Taxonomy & 7-Layer NLP)
// ─────────────────────────────────────────────────────────────
export const CursedArchivesVisual: React.FC = () => {
  const [similarityScore, setSimilarityScore] = useState(98.4)
  const [calculating, setCalculating] = useState(false)

  const recalculateSimilarity = () => {
    setCalculating(true)
    setTimeout(() => {
      setSimilarityScore(Number((96.5 + Math.random() * 3.3).toFixed(1)))
      setCalculating(false)
    }, 550)
  }

  return (
    <div className="glass-panel-dark relative rounded-2xl overflow-hidden p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-zinc-200 font-medium tracking-widest uppercase">
            PLACEMUX · ESCO ONTOLOGY · 7-LAYER ALIGNMENT
          </span>
        </div>
        <div className="text-cyan-300 font-medium">Zero Regex Rejections</div>
      </div>

      <div className="relative h-52 sm:h-56 rounded-xl bg-[#050508]/90 border border-white/[0.07] p-4 font-mono text-xs flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between items-start z-10">
          <div>
            <div className="text-xs font-mono text-zinc-100 font-semibold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>SEMANTIC ALIGNMENT: <span className="text-cyan-300">{similarityScore}%</span></span>
            </div>
            <div className="text-[10px] text-zinc-500 font-mono mt-0.5">
              ESCO Multilingual Hierarchy · Cosine Vector Embeddings
            </div>
          </div>
          <button
            onClick={recalculateSimilarity}
            className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-100 border border-white/15 hover:border-cyan-400/50 text-[10px] font-mono font-medium cursor-pointer transition-all active:scale-95 flex items-center gap-1.5"
          >
            <Cpu className={`w-3 h-3 text-cyan-400 transition-transform duration-500 ${calculating ? 'rotate-180' : ''}`} />
            <span>{calculating ? 'Evaluating...' : 'Re-Index Graph'}</span>
          </button>
        </div>

        <div className="relative h-20 flex items-center justify-around gap-2.5 z-10 px-1">
          {[
            { label: 'PyTorch ML', level: 'Core Node', dot: 'bg-orange-400' },
            { label: 'ESCO Graph', level: 'Taxonomy', dot: 'bg-cyan-400' },
            { label: 'Gemini API', level: 'Entity LLM', dot: 'bg-purple-400' },
            { label: 'Scikit Vector', level: 'Embeddings', dot: 'bg-emerald-400' },
          ].map((node, i) => (
            <motion.div
              key={node.label}
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 3.2, delay: i * 0.35, ease: 'easeInOut' }}
              className="p-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-center flex-1 max-w-[125px]"
            >
              <div className="flex items-center justify-center gap-1.5 mb-0.5">
                <span className={`w-1.5 h-1.5 rounded-full ${node.dot}`} />
                <div className="text-[10px] font-semibold text-zinc-100 truncate">{node.label}</div>
              </div>
              <div className="text-[9px] text-zinc-500 truncate">{node.level}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-between text-[9px] text-zinc-500 z-10">
          <span>Candidate Resume Parsing (PDF / DOCX)</span>
          <span>Confidence: High</span>
        </div>
      </div>

      <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-between">
        <span className="text-cyan-300/90">Production Candidate Alignment Engine</span>
        <span>Built for Real Talent Workflows</span>
      </div>
    </div>
  )
}
