import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, Scan, Target, Activity, Zap, Cpu, Sparkles, Terminal, ShieldAlert } from 'lucide-react'
import { sound } from '../utils/audio'

// ─────────────────────────────────────────────────────────────
//  1. The Abandoned Surveillance Shed (DeadChickDetector / Trebirth)
// ─────────────────────────────────────────────────────────────
export const AbandonedShedVisual: React.FC = () => {
  const [detecting, setDetecting] = useState(false)

  const triggerScan = () => {
    sound.playClick(900, 0.05)
    setDetecting(true)
    setTimeout(() => setDetecting(false), 2000)
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border border-emerald-500/40 bg-gradient-to-br from-emerald-950/30 via-[#070b09] to-[#040605] p-5 sm:p-6 shadow-[0_0_35px_rgba(16,185,129,0.15)] space-y-4">
      {/* Top CCTV Surveillance HUD */}
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-emerald-500/30 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="text-emerald-400 font-bold tracking-widest uppercase">CAM-04 [ABANDONED SHED • RTSP]</span>
        </div>
        <div className="text-zinc-400">INT8 ONNX Edge Runtime</div>
      </div>

      {/* Interactive Camera Viewport with Jungle Vines & Laser Grid */}
      <div className="relative h-48 sm:h-56 rounded-xl bg-black/80 border border-emerald-500/30 overflow-hidden flex items-center justify-center">
        {/* Night Vision Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.06)_50%,transparent_50%)] bg-[length:100%_4px] pointer-events-none" />

        {/* Ambient Toxic Slime Glow */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 blur-3xl rounded-full" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-500/15 blur-3xl rounded-full" />

        {/* Simulated Detection Target 01 (Dead Chick / Anomaly Bounding Box) */}
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute top-10 left-12 p-3 border-2 border-emerald-400 rounded bg-emerald-950/40 backdrop-blur-sm"
        >
          <div className="text-[10px] font-mono text-emerald-300 font-bold flex items-center gap-1">
            <Eye className="w-3 h-3 text-emerald-400" />
            <span>MORTALITY: 96.20% F1</span>
          </div>
          <div className="text-[9px] font-mono text-zinc-400">YOLOv8s INT8 • 18ms</div>
        </motion.div>

        {/* Simulated Detection Target 02 (Surveillance Angle) */}
        <div className="absolute bottom-10 right-14 p-2.5 border border-dashed border-orange-400/80 rounded bg-orange-950/30">
          <div className="text-[9px] font-mono text-orange-300 font-bold">ROBOFLOW HSV INVARIANCE</div>
          <div className="text-[8px] font-mono text-zinc-400">400+ Augmented Samples</div>
        </div>

        {/* Laser Scanner Line */}
        <motion.div
          animate={{ y: [-100, 150, -100] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: 'linear' }}
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#10b981]"
        />

        {/* Center Scanner Reticle */}
        <div className="z-10 flex flex-col items-center gap-2">
          <button
            onClick={triggerScan}
            className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/50 text-xs font-mono font-bold flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.3)] active:scale-95 transition-all"
          >
            <Scan className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>{detecting ? 'INSPECTING SURVEILLANCE FEED...' : 'RUN EDGE CV INFERENCE'}</span>
          </button>
        </div>
      </div>

      <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-between">
        <span className="text-emerald-400">✓ Tested in Real Industrial Poultry Sheds</span>
        <span>Hardware: Edge SBC Quantized</span>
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
    sound.playClick(650, 0.04)
    setTheta(Number((1.0 + Math.random() * 0.9).toFixed(2)))
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border border-purple-500/40 bg-gradient-to-br from-purple-950/30 via-[#0a0610] to-[#050308] p-5 sm:p-6 shadow-[0_0_35px_rgba(168,85,247,0.15)] space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-purple-500/30 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-purple-300 font-bold tracking-widest uppercase">CRYPT OF THOMPSON SAMPLING BANDITS</span>
        </div>
        <div className="text-zinc-400">2PL Item Response Theory</div>
      </div>

      {/* Interactive Probability Chamber */}
      <div className="relative h-44 sm:h-48 rounded-xl bg-black/80 border border-purple-500/30 p-4 flex flex-col justify-between overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-purple-600/15 blur-3xl rounded-full" />

        <div className="flex justify-between items-start z-10">
          <div>
            <div className="text-xs font-mono text-purple-300 font-bold">LATENT STUDENT TRAIT (θ): {theta}</div>
            <div className="text-[10px] text-zinc-400 font-mono">Dynamic Difficulty Tuning via Beta Priors</div>
          </div>
          <button
            onClick={sampleBandit}
            className="px-3 py-1.5 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-[10px] font-mono font-bold cursor-pointer transition-all active:scale-95 shadow-[0_0_12px_rgba(168,85,247,0.25)]"
          >
            SAMPLE POSTERIOR
          </button>
        </div>

        {/* Animated Waveform Curve */}
        <div className="relative h-16 flex items-end gap-1.5 z-10">
          {[20, 35, 55, 75, 95, 80, 60, 45, 30, 25, 40, 65, 85, 92, 70, 50, 30].map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: [`${h}%`, `${Math.min(h + 20, 100)}%`, `${h}%`] }}
              transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.08 }}
              className="flex-1 bg-gradient-to-t from-purple-800 to-purple-400 rounded-t shadow-[0_0_8px_rgba(168,85,247,0.4)]"
            />
          ))}
        </div>

        <div className="flex justify-between text-[9px] font-mono text-zinc-500 z-10">
          <span>XGBoost / LightGBM Benchmark</span>
          <span>PostgreSQL (Neon) Idempotent Persistence</span>
        </div>
      </div>

      <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-between">
        <span className="text-purple-400">✓ Fast Async Microservices</span>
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
    <div className="relative rounded-2xl overflow-hidden border border-orange-500/40 bg-gradient-to-br from-orange-950/30 via-[#0a0705] to-[#040302] p-5 sm:p-6 shadow-[0_0_35px_rgba(249,115,22,0.15)] space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-orange-500/30 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping" />
          <span className="text-orange-400 font-bold tracking-widest uppercase">NORTHGATE AI QUANTITATIVE TERMINAL</span>
        </div>
        <div className="text-emerald-400 font-bold">&lt;45ms P95 LATENCY</div>
      </div>

      {/* Terminal Display */}
      <div className="relative h-44 sm:h-48 rounded-xl bg-black/85 border border-orange-500/30 p-4 font-mono text-xs flex flex-col justify-between overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="flex justify-between text-[11px]">
            <span className="text-orange-400 font-bold">8-MODEL TIME-SERIES BENCHMARK</span>
            <span className="text-zinc-400">PyTorch LSTM + GRU + XGBoost</span>
          </div>
          <div className="text-[10px] text-zinc-400">FinBERT Streaming News Sentiment Ablation: ACTIVE</div>
        </div>

        {/* Animated Candlestick / Bar Chart */}
        <div className="relative h-16 flex items-center justify-between gap-2 z-10 px-2">
          {[
            { label: 'LSTM', val: 92, color: 'from-orange-500 to-amber-400' },
            { label: 'GRU', val: 89, color: 'from-purple-500 to-violet-400' },
            { label: 'XGB', val: 94, color: 'from-emerald-500 to-teal-400' },
            { label: 'MPT', val: 96, color: 'from-cyan-500 to-blue-400' },
          ].map((bar) => (
            <div key={bar.label} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                animate={{ height: [`${bar.val}%`, `${bar.val - 8}%`, `${bar.val}%`] }}
                transition={{ repeat: Infinity, duration: 2.2 }}
                className={`w-full bg-gradient-to-t ${bar.color} rounded shadow-sm`}
              />
              <span className="text-[9px] text-zinc-400">{bar.label}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-between text-[9px] text-zinc-500 z-10">
          <span>Markowitz Sharpe Optimization</span>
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
    sound.playClick(820, 0.05)
    setCalculating(true)
    setTimeout(() => {
      setSimilarityScore(Number((96.5 + Math.random() * 3.3).toFixed(1)))
      setCalculating(false)
      sound.playSuccess()
    }, 600)
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border border-cyan-500/40 bg-gradient-to-br from-cyan-950/30 via-[#050b0d] to-[#020406] p-5 sm:p-6 shadow-[0_0_35px_rgba(6,182,212,0.15)] space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between text-[11px] font-mono border-b border-cyan-500/30 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-cyan-300 font-bold tracking-widest uppercase">CURSED ARCHIVES • ESCO ONTOLOGY GRAPH</span>
        </div>
        <div className="text-emerald-400 font-bold">ZERO REGEX REJECTIONS</div>
      </div>

      {/* Interactive Semantic Graph Chamber */}
      <div className="relative h-48 sm:h-52 rounded-xl bg-black/85 border border-cyan-500/30 p-4 font-mono text-xs flex flex-col justify-between overflow-hidden">
        {/* Ambient Fog Glow */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-600/15 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-0 w-36 h-36 bg-purple-600/15 blur-3xl rounded-full" />

        {/* Top Controls */}
        <div className="flex justify-between items-start z-10">
          <div>
            <div className="text-xs font-mono text-cyan-300 font-bold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>7-LAYER SEMANTIC MATCH: {similarityScore}%</span>
            </div>
            <div className="text-[10px] text-zinc-400 font-mono mt-0.5">
              ESCO Multilingual Hierarchy · Cosine Vector Embeddings
            </div>
          </div>
          <button
            onClick={recalculateSimilarity}
            className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold cursor-pointer transition-all active:scale-95 shadow-[0_0_12px_rgba(6,182,212,0.25)] flex items-center gap-1.5"
          >
            <Cpu className={`w-3 h-3 ${calculating ? 'animate-spin' : ''}`} />
            <span>{calculating ? 'EVALUATING...' : 'RE-INDEX GRAPH'}</span>
          </button>
        </div>

        {/* Interactive Knowledge Graph Nodes */}
        <div className="relative h-20 flex items-center justify-around gap-2 z-10 px-2">
          {[
            { label: 'PyTorch ML', level: 'Core', color: 'border-orange-500 text-orange-400 bg-orange-950/40' },
            { label: 'ESCO Graph', level: 'Taxonomy', color: 'border-cyan-500 text-cyan-300 bg-cyan-950/40' },
            { label: 'Gemini API', level: 'LLM Node', color: 'border-purple-500 text-purple-300 bg-purple-950/40' },
            { label: 'Scikit Vector', level: 'Embedding', color: 'border-emerald-500 text-emerald-300 bg-emerald-950/40' },
          ].map((node, i) => (
            <motion.div
              key={node.label}
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.2 }}
              className={`p-2 rounded-lg border ${node.color} text-center flex-1 max-w-[110px]`}
            >
              <div className="text-[9px] font-bold truncate">{node.label}</div>
              <div className="text-[8px] text-zinc-400 truncate">{node.level}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-between text-[9px] text-zinc-500 z-10">
          <span>Candidate Resume Parsing (PDF/DOCX)</span>
          <span>Role Matching Confidence: High</span>
        </div>
      </div>

      <div className="text-[11px] font-mono text-zinc-400 flex items-center justify-between">
        <span className="text-cyan-400">✓ Production Candidate Alignment Engine</span>
        <span>Built for Real-World Talent Workflows</span>
      </div>
    </div>
  )
}

