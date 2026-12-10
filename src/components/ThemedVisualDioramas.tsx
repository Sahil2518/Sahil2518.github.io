import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Cpu, Activity, Layers, Terminal, Sliders, RefreshCw, ShoppingBag, Heart, CheckCircle2 } from 'lucide-react'

interface FeedScenario {
  id: string
  label: string
  condition: string
  box: { x: number; y: number; w: number; h: number; label: string; conf: string; alert: boolean }
  secondaryBox: { x: number; y: number; w: number; h: number; label: string; conf: string }
  latencyInt8: string
  latencyFp32: string
  fpsInt8: string
  fpsFp32: string
  dispatchStatus: string
}

const FEED_SCENARIOS: FeedScenario[] = [
  {
    id: 'flock',
    label: 'Feed A · Active Flock',
    condition: 'Dense coop cluster · 14 subjects tracked',
    box: { x: 18, y: 26, w: 34, h: 42, label: 'chick_active', conf: '96.2%', alert: false },
    secondaryBox: { x: 58, y: 34, w: 28, h: 36, label: 'chick_active', conf: '94.8%' },
    latencyInt8: '18.4 ms',
    latencyFp32: '41.2 ms',
    fpsInt8: '54.3 FPS',
    fpsFp32: '24.2 FPS',
    dispatchStatus: 'Normal baseline telemetry logged',
  },
  {
    id: 'mortality',
    label: 'Feed B · Mortality Alert',
    condition: 'Immobile thermal anomaly detected on sector 3',
    box: { x: 32, y: 42, w: 32, h: 34, label: 'immobile_alert', conf: '94.4%', alert: true },
    secondaryBox: { x: 70, y: 22, w: 20, h: 28, label: 'chick_active', conf: '93.1%' },
    latencyInt8: '19.1 ms',
    latencyFp32: '42.6 ms',
    fpsInt8: '52.4 FPS',
    fpsFp32: '23.5 FPS',
    dispatchStatus: 'Incident packet queued to FastAPI alert bus',
  },
  {
    id: 'lowlight',
    label: 'Feed C · Low-Light Dust',
    condition: 'Particulate occlusion · CLAHE contrast normalization',
    box: { x: 22, y: 30, w: 30, h: 38, label: 'chick_recovered', conf: '94.8%', alert: false },
    secondaryBox: { x: 56, y: 44, w: 26, h: 30, label: 'chick_recovered', conf: '91.6%' },
    latencyInt8: '20.8 ms',
    latencyFp32: '45.0 ms',
    fpsInt8: '48.1 FPS',
    fpsFp32: '22.2 FPS',
    dispatchStatus: 'Denoised frame verified within budget',
  },
]

export const AbandonedShedVisual: React.FC = () => {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [precision, setPrecision] = useState<'INT8' | 'FP32'>('INT8')
  const [scanId, setScanId] = useState(1)

  const current = FEED_SCENARIOS[scenarioIdx]

  return (
    <div className="glass-panel-dark rounded-2xl border border-orange-500/25 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-orange-300">
          <Cpu className="w-4 h-4" />
          <span>Interactive Edge Vision Console</span>
        </div>

        <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5 text-[11px] font-mono">
          {(['INT8', 'FP32'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setPrecision(mode)}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                precision === mode
                  ? 'bg-orange-500/20 text-orange-200 border border-orange-500/40'
                  : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
              }`}
            >
              {mode} ONNX
            </button>
          ))}
        </div>
      </div>

      {/* Camera Feed Selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        {FEED_SCENARIOS.map((feed, idx) => (
          <button
            key={feed.id}
            type="button"
            onClick={() => {
              setScenarioIdx(idx)
              setScanId((c) => c + 1)
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
              idx === scenarioIdx
                ? 'bg-orange-950/60 border-orange-500/50 text-orange-200'
                : 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
            }`}
          >
            {feed.label}
          </button>
        ))}
      </div>

      {/* Simulated Thermal/Optical Detection Viewport */}
      <div className="relative h-48 sm:h-56 lg:h-60 rounded-xl border border-zinc-800 bg-[#08060b] overflow-hidden mb-4">
        {/* Coordinate Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(251,146,60,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,146,60,0.18) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* One-shot optical scan sweep triggered on switch or Run Inference */}
        <motion.div
          key={scanId}
          initial={{ top: '0%', opacity: 0.9 }}
          animate={{ top: '100%', opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-orange-400 to-transparent pointer-events-none"
        />

        {/* Primary Detection Box */}
        <div
          className={`absolute rounded border-2 transition-all duration-300 ${
            current.box.alert
              ? 'border-red-400 bg-red-500/10'
              : 'border-emerald-400 bg-emerald-500/10'
          }`}
          style={{
            left: `${current.box.x}%`,
            top: `${current.box.y}%`,
            width: `${current.box.w}%`,
            height: `${current.box.h}%`,
          }}
        >
          <span
            className={`inline-block -translate-y-full px-1.5 py-0.5 text-[10px] font-mono font-semibold ${
              current.box.alert ? 'bg-red-500 text-white' : 'bg-emerald-500 text-zinc-950'
            }`}
          >
            {current.box.label} · {current.box.conf}
          </span>
        </div>

        {/* Secondary Detection Box */}
        <div
          className="absolute rounded border border-orange-400/80 bg-orange-500/10 transition-all duration-300"
          style={{
            left: `${current.secondaryBox.x}%`,
            top: `${current.secondaryBox.y}%`,
            width: `${current.secondaryBox.w}%`,
            height: `${current.secondaryBox.h}%`,
          }}
        >
          <span className="inline-block -translate-y-full px-1.5 py-0.5 bg-orange-400 text-zinc-950 text-[10px] font-mono font-semibold">
            {current.secondaryBox.label} · {current.secondaryBox.conf}
          </span>
        </div>

        <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:left-3 sm:right-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-400 bg-zinc-950/85 px-2.5 py-1.5 rounded border border-zinc-800/80">
          <span className="truncate min-w-0 flex-1">{current.condition}</span>
          <button
            type="button"
            onClick={() => setScanId((c) => c + 1)}
            className="shrink-0 px-2.5 py-1 rounded bg-orange-500/20 border border-orange-500/40 text-orange-200 hover:bg-orange-500/30 transition-colors cursor-pointer"
          >
            Run Inference
          </button>
        </div>
      </div>

      {/* Live Telemetry Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 text-center">
        <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800">
          <div className="text-[10px] font-mono uppercase text-zinc-500">Frame Latency</div>
          <div className="text-sm font-mono font-bold text-white mt-0.5">
            {precision === 'INT8' ? current.latencyInt8 : current.latencyFp32}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800">
          <div className="text-[10px] font-mono uppercase text-zinc-500">Throughput</div>
          <div className="text-sm font-mono font-bold text-emerald-400 mt-0.5">
            {precision === 'INT8' ? current.fpsInt8 : current.fpsFp32}
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800">
          <div className="text-[10px] font-mono uppercase text-zinc-500">Model Weight</div>
          <div className="text-sm font-mono font-bold text-orange-300 mt-0.5">
            {precision === 'INT8' ? '11.4 MB' : '44.8 MB'}
          </div>
        </div>
      </div>
      <div className="mt-3 text-[11px] font-mono text-zinc-400 text-center">
        {current.dispatchStatus}
      </div>
    </div>
  )
}

interface ItemTier {
  id: 'foundation' | 'intermediate' | 'advanced'
  label: string
  b: number
  a: number
}

const IRT_TIERS: ItemTier[] = [
  { id: 'foundation', label: 'Foundation (b = -1.1)', b: -1.1, a: 1.5 },
  { id: 'intermediate', label: 'Intermediate (b = 0.0)', b: 0.0, a: 1.65 },
  { id: 'advanced', label: 'Advanced (b = +1.3)', b: 1.3, a: 1.8 },
]

export const PsychometricCryptVisual: React.FC = () => {
  const [theta, setTheta] = useState<number>(0.2)
  const [alpha, setAlpha] = useState<number>(6)
  const [beta, setBeta] = useState<number>(4)
  const [selectedTierIdx, setSelectedTierIdx] = useState<number>(1)

  const tier = IRT_TIERS[selectedTierIdx]
  // Exact 2PL Item Response Theory probability P(theta) = 1 / (1 + e^(-a * (theta - b)))
  const passProb = 1 / (1 + Math.exp(-tier.a * (theta - tier.b)))
  const masteryMean = alpha / (alpha + beta)

  const handleSimulateAnswer = (correct: boolean) => {
    const nextTheta = Math.max(-2.5, Math.min(2.5, Number((theta + (correct ? 0.35 : -0.35)).toFixed(2))))
    setTheta(nextTheta)
    if (correct) {
      setAlpha((prev) => prev + 1)
    } else {
      setBeta((prev) => prev + 1)
    }
    // Select optimal next question tier whose difficulty matches updated theta
    if (nextTheta < -0.5) {
      setSelectedTierIdx(0)
    } else if (nextTheta <= 0.75) {
      setSelectedTierIdx(1)
    } else {
      setSelectedTierIdx(2)
    }
  }

  return (
    <div className="glass-panel-dark rounded-2xl border border-purple-500/25 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-300">
          <Sliders className="w-4 h-4" />
          <span>Interactive 2PL IRT + Thompson Sampler</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setTheta(0.2)
            setAlpha(6)
            setBeta(4)
            setSelectedTierIdx(1)
          }}
          className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 hover:text-purple-200 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Reset Posterior</span>
        </button>
      </div>

      {/* Ability Theta Slider */}
      <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 mb-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-zinc-400">Candidate Ability Estimate (theta)</span>
          <span className="text-purple-300 font-bold">{theta >= 0 ? `+${theta.toFixed(2)}` : theta.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min={-2.5}
          max={2.5}
          step={0.1}
          value={theta}
          onChange={(e) => setTheta(parseFloat(e.target.value))}
          aria-label="Candidate ability theta slider"
          className="w-full accent-purple-500 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] font-mono text-zinc-500">
          <span>-2.5 Novice</span>
          <span>0.0 Baseline</span>
          <span>+2.5 Mastery</span>
        </div>
      </div>

      {/* Item Difficulty Tiers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
        {IRT_TIERS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedTierIdx(idx)}
            className={`px-3 py-2 rounded-lg text-[11px] font-mono border text-left transition-colors cursor-pointer ${
              idx === selectedTierIdx
                ? 'bg-purple-950/60 border-purple-500/50 text-purple-200'
                : 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Live Probability Readouts */}
      <div className="space-y-3 mb-4">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-zinc-400">2PL Expected Success Probability P(theta)</span>
            <span className="text-emerald-400 font-bold">{(passProb * 100).toFixed(1)}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-zinc-900 overflow-hidden border border-zinc-800">
            <motion.div
              animate={{ width: `${Math.round(passProb * 100)}%` }}
              transition={{ duration: 0.25 }}
              className="h-full bg-gradient-to-r from-purple-500 to-emerald-400"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-zinc-400">Thompson Posterior Beta(alpha={alpha}, beta={beta})</span>
            <span className="text-purple-300 font-bold">{(masteryMean * 100).toFixed(1)}%</span>
          </div>
          <div className="h-2 rounded-full bg-zinc-900 overflow-hidden border border-zinc-800">
            <motion.div
              animate={{ width: `${Math.round(masteryMean * 100)}%` }}
              transition={{ duration: 0.25 }}
              className="h-full bg-purple-400"
            />
          </div>
        </div>
      </div>

      {/* Interactive Response Simulator */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => handleSimulateAnswer(true)}
          className="px-3 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25 text-xs font-mono transition-colors cursor-pointer"
        >
          Simulate Correct Answer
        </button>
        <button
          type="button"
          onClick={() => handleSimulateAnswer(false)}
          className="px-3 py-2 rounded-lg bg-red-500/15 border border-red-500/40 text-red-300 hover:bg-red-500/25 text-xs font-mono transition-colors cursor-pointer"
        >
          Simulate Wrong Answer
        </button>
      </div>
    </div>
  )
}

interface QuantModel {
  id: string
  name: string
  family: string
  sharpe: string
  rmse: string
  fitBars: number[]
  baseEquities: number
}

const QUANT_MODELS: QuantModel[] = [
  { id: 'lstm', name: 'PyTorch LSTM', family: 'Sequential', sharpe: '1.84', rmse: '0.0214', fitBars: [72, 81, 86, 89], baseEquities: 58 },
  { id: 'gru', name: 'PyTorch GRU', family: 'Sequential', sharpe: '1.79', rmse: '0.0228', fitBars: [70, 77, 84, 85], baseEquities: 54 },
  { id: 'xgb', name: 'XGBoost', family: 'Gradient Boosted', sharpe: '1.92', rmse: '0.0196', fitBars: [78, 84, 91, 93], baseEquities: 64 },
  { id: 'lgbm', name: 'LightGBM', family: 'Gradient Boosted', sharpe: '1.88', rmse: '0.0203', fitBars: [75, 83, 88, 90], baseEquities: 61 },
]

type SentimentRegime = 'bullish' | 'neutral' | 'defensive'

export const QuantSanctumVisual: React.FC = () => {
  const [selectedModelId, setSelectedModelId] = useState<string>('xgb')
  const [sentiment, setSentiment] = useState<SentimentRegime>('neutral')

  const model = QUANT_MODELS.find((m) => m.id === selectedModelId) || QUANT_MODELS[0]

  const mptWeights = useMemo(() => {
    const delta = sentiment === 'bullish' ? 12 : sentiment === 'defensive' ? -18 : 0
    const equities = Math.max(25, Math.min(80, model.baseEquities + delta))
    const hedged = 24
    const cash = 100 - equities - hedged
    return { equities, hedged, cash }
  }, [model, sentiment])

  return (
    <div className="glass-panel-dark rounded-2xl border border-amber-500/25 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
          <Activity className="w-4 h-4" />
          <span>Backtest &amp; Markowitz MPT Allocator</span>
        </div>
        <span className="text-[11px] font-mono text-zinc-400">API SLA: &lt;45 ms</span>
      </div>

      {/* Model Selector Tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {QUANT_MODELS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedModelId(m.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
              m.id === model.id
                ? 'bg-amber-950/60 border-amber-500/50 text-amber-200'
                : 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      {/* Multi-Horizon Directional Accuracy Bars */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400 mb-3">
          <span>Horizon Fit Score ({model.family})</span>
          <span className="text-emerald-400">Sharpe {model.sharpe} · RMSE {model.rmse}</span>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:gap-3 items-end h-24">
          {(['1D', '5D', '20D', '60D'] as const).map((horizon, idx) => (
            <div key={horizon} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <span className="text-[10px] font-mono text-zinc-400">{model.fitBars[idx]}%</span>
              <div className="w-full max-w-[44px] h-16 bg-zinc-900 rounded-t border border-zinc-800 flex items-end overflow-hidden">
                <motion.div
                  animate={{ height: `${model.fitBars[idx]}%` }}
                  transition={{ duration: 0.3 }}
                  className="w-full bg-gradient-to-t from-amber-600/80 to-amber-300"
                />
              </div>
              <span className="text-[10px] font-mono text-zinc-500">{horizon}</span>
            </div>
          ))}
        </div>
      </div>

      {/* FinBERT Sentiment Conditioning */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
          <span className="text-zinc-400">FinBERT News Sentiment Overlay:</span>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'bullish', label: 'Bullish (+0.38)' },
              { id: 'neutral', label: 'Neutral (+0.04)' },
              { id: 'defensive', label: 'Defensive (-0.29)' },
            ] as const).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSentiment(s.id)}
                className={`px-2 py-1 rounded text-[11px] border transition-colors cursor-pointer ${
                  sentiment === s.id
                    ? 'bg-orange-500/20 border-orange-500/50 text-orange-200'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800">
            <div className="text-[10px] font-mono uppercase text-zinc-500">Growth Equities</div>
            <div className="text-sm font-mono font-bold text-amber-300">{mptWeights.equities}%</div>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800">
            <div className="text-[10px] font-mono uppercase text-zinc-500">Momentum Hedge</div>
            <div className="text-sm font-mono font-bold text-zinc-200">{mptWeights.hedged}%</div>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800">
            <div className="text-[10px] font-mono uppercase text-zinc-500">T-Bill Reserve</div>
            <div className="text-sm font-mono font-bold text-emerald-400">{mptWeights.cash}%</div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface RoleRequirement {
  id: string
  title: string
  escoSkills: string[]
}

const ROLE_TARGETS: RoleRequirement[] = [
  {
    id: 'cv',
    title: 'Computer Vision Engineer',
    escoSkills: ['PyTorch', 'YOLOv8s', 'ONNX Runtime', 'OpenCV', 'FastAPI'],
  },
  {
    id: 'ml',
    title: 'Applied ML Backend Engineer',
    escoSkills: ['PyTorch', 'FastAPI', 'PostgreSQL', 'XGBoost', 'Docker'],
  },
]

const ALL_ESCO_NODES = ['PyTorch', 'YOLOv8s', 'ONNX Runtime', 'OpenCV', 'FastAPI', 'PostgreSQL', 'XGBoost', 'Docker']

export const CursedArchivesVisual: React.FC = () => {
  const [roleIdx, setRoleIdx] = useState(0)
  const [candidateSkills, setCandidateSkills] = useState<string[]>([
    'PyTorch',
    'YOLOv8s',
    'ONNX Runtime',
    'FastAPI',
    'PostgreSQL',
  ])

  const target = ROLE_TARGETS[roleIdx]
  const matched = target.escoSkills.filter((s) => candidateSkills.includes(s))
  const missing = target.escoSkills.filter((s) => !candidateSkills.includes(s))
  const scorePct = Math.round((matched.length / target.escoSkills.length) * 100)

  const toggleSkill = (skill: string) => {
    setCandidateSkills((prev) =>
      prev.includes(skill) ? prev.filter((item) => item !== skill) : [...prev, skill],
    )
  }

  return (
    <div className="glass-panel-dark rounded-2xl border border-emerald-500/25 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
          <Layers className="w-4 h-4" />
          <span>Interactive ESCO Semantic Matcher</span>
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          <span>Zero-Regex Pipeline</span>
        </div>
      </div>

      {/* Role Selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        {ROLE_TARGETS.map((role, idx) => (
          <button
            key={role.id}
            type="button"
            onClick={() => setRoleIdx(idx)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
              idx === roleIdx
                ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
                : 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
            }`}
          >
            Target: {role.title}
          </button>
        ))}
      </div>

      {/* Toggle Candidate Graph Nodes */}
      <div className="mb-4">
        <div className="text-[11px] font-mono text-zinc-400 mb-2">
          Toggle candidate skills to compute semantic ontology alignment:
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ALL_ESCO_NODES.map((skill) => {
            const active = candidateSkills.includes(skill)
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {skill}
              </button>
            )
          })}
        </div>
      </div>

      {/* Score & Gap Analysis Readout */}
      <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-zinc-400">Semantic Ontology Match</span>
          <span className="text-emerald-400 font-bold text-sm">{scorePct}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-zinc-900 overflow-hidden border border-zinc-800">
          <motion.div
            animate={{ width: `${scorePct}%` }}
            transition={{ duration: 0.25 }}
            className="h-full bg-gradient-to-r from-emerald-600 to-teal-400"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] font-mono pt-1">
          <div>
            <span className="text-emerald-400 block mb-1">Matched ESCO Edges ({matched.length}):</span>
            <span className="text-zinc-300">{matched.length > 0 ? matched.join(', ') : 'None'}</span>
          </div>
          <div>
            <span className="text-amber-300 block mb-1">Detected Skill Gaps ({missing.length}):</span>
            <span className="text-zinc-400">{missing.length > 0 ? missing.join(', ') : 'Full role parity'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

interface CrochetItem {
  slug: string
  name: string
  category: string
  price: number
  salePrice?: number
  material: string
  customizable?: boolean
}

const CROCHET_CATALOG: CrochetItem[] = [
  {
    slug: 'laddu-gopal-poshak',
    name: 'Laddu Gopal Poshak Set',
    category: 'Poshak',
    price: 499,
    salePrice: 399,
    material: 'Premium Cotton Blend',
    customizable: true,
  },
  {
    slug: 'crochet-tote-bag',
    name: 'Crochet Tote Bag',
    category: 'Bags & Pouches',
    price: 1299,
    salePrice: 999,
    material: 'Jute & Cotton Blend',
  },
  {
    slug: 'mandala-wall-hanging',
    name: 'Mandala Wall Hanging',
    category: 'Home Decor',
    price: 1599,
    salePrice: 1299,
    material: 'Mercerized Cotton',
  },
  {
    slug: 'chunky-winter-scarf',
    name: 'Chunky Winter Scarf',
    category: 'Wearables',
    price: 999,
    salePrice: 849,
    material: 'Wool Blend Yarn',
  },
  {
    slug: 'flower-keychain-set',
    name: 'Flower Keychain Set',
    category: 'Keychains & Accessories',
    price: 299,
    salePrice: 249,
    material: 'Cotton Yarn',
  },
  {
    slug: 'mini-cactus-set',
    name: 'Mini Cactus Set',
    category: 'Home Decor',
    price: 699,
    material: 'Acrylic Yarn',
    customizable: true,
  },
]

const CROCHET_CATEGORIES = ['All', 'Poshak', 'Bags & Pouches', 'Home Decor', 'Wearables', 'Keychains & Accessories']

export const CrochetStoriesVisual: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [wishlist, setWishlist] = useState<string[]>(['crochet-tote-bag'])
  const [cart, setCart] = useState<Record<string, number>>({ 'laddu-gopal-poshak': 1 })
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod'>('upi')
  const [orderPlaced, setOrderPlaced] = useState(false)

  const filteredProducts =
    selectedCategory === 'All'
      ? CROCHET_CATALOG
      : CROCHET_CATALOG.filter((item) => item.category === selectedCategory)

  const toggleWishlist = (slug: string) => {
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    )
  }

  const addToCart = (slug: string) => {
    setOrderPlaced(false)
    setCart((prev) => ({ ...prev, [slug]: (prev[slug] || 0) + 1 }))
  }

  const subtotal = Object.entries(cart).reduce((sum, [slug, qty]) => {
    const product = CROCHET_CATALOG.find((item) => item.slug === slug)
    const unitPrice = product ? product.salePrice ?? product.price : 0
    return sum + unitPrice * qty
  }, 0)

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99
  const total = subtotal + shipping

  return (
    <div className="glass-panel-dark rounded-2xl border border-rose-400/25 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-300">
          <ShoppingBag className="w-4 h-4" />
          <span>Interactive Storefront &amp; Checkout Simulator</span>
        </div>
        <div className="text-[11px] font-mono text-zinc-400">
          Wishlist: <span className="text-rose-300 font-semibold">{wishlist.length}</span> · Cart:{' '}
          <span className="text-white font-semibold">{totalItems}</span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {CROCHET_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-2.5 sm:px-3 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-rose-950/60 border-rose-400/50 text-rose-200'
                : 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Seeded Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 mb-4">
        {filteredProducts.map((item) => {
          const isWished = wishlist.includes(item.slug)
          const unitPrice = item.salePrice ?? item.price
          const qty = cart[item.slug] || 0

          return (
            <div
              key={item.slug}
              className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800 flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    {item.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item.slug)}
                    aria-label={`Toggle wishlist for ${item.name}`}
                    className={`p-1 rounded-md border transition-colors cursor-pointer ${
                      isWished
                        ? 'bg-rose-500/20 border-rose-400/50 text-rose-300'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isWished ? 'fill-rose-400 text-rose-400' : ''}`} />
                  </button>
                </div>

                <div className="text-xs font-semibold text-white leading-snug">{item.name}</div>
                <div className="text-[10px] font-mono text-zinc-400">{item.material}</div>
              </div>

              <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                <div className="text-xs font-mono">
                  <span className="text-white font-bold">INR {unitPrice}</span>
                  {item.salePrice && (
                    <span className="text-[10px] text-zinc-500 line-through ml-1.5">
                      {item.price}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(item.slug)}
                  className="px-2.5 py-1 rounded-md bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/40 text-rose-200 text-[10px] font-mono transition-colors cursor-pointer"
                >
                  {qty > 0 ? `In Cart (${qty})` : 'Add to Cart'}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Checkout & Shipping Threshold Summary */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-zinc-950/85 border border-zinc-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="text-zinc-400">
            Subtotal <span className="text-white font-semibold">INR {subtotal}</span> · Shipping{' '}
            <span className={shipping === 0 ? 'text-emerald-400 font-semibold' : 'text-amber-300'}>
              {shipping === 0 ? 'Free (>= INR 999)' : `INR ${shipping}`}
            </span>
          </div>
          <div className="text-sm font-bold text-white">Total: INR {total}</div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setPaymentMethod('upi')
                setOrderPlaced(false)
              }}
              className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-colors cursor-pointer ${
                paymentMethod === 'upi'
                  ? 'bg-orange-500/20 border-orange-500/50 text-orange-200'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Razorpay UPI / Card
            </button>
            <button
              type="button"
              onClick={() => {
                setPaymentMethod('cod')
                setOrderPlaced(false)
              }}
              className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-colors cursor-pointer ${
                paymentMethod === 'cod'
                  ? 'bg-orange-500/20 border-orange-500/50 text-orange-200'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Cash on Delivery
            </button>
          </div>

          <div className="flex items-center gap-2">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={() => {
                  setCart({})
                  setOrderPlaced(false)
                }}
                className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-[11px] font-mono cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              disabled={totalItems === 0}
              onClick={() => setOrderPlaced(true)}
              className="px-3.5 py-1.5 rounded-full bg-white disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 hover:bg-orange-400 text-[11px] font-mono font-semibold transition-colors cursor-pointer"
            >
              Simulate Order
            </button>
          </div>
        </div>

        {orderPlaced && (
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 pt-1">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Order summary ready ({totalItems} items · INR {total} via {paymentMethod === 'upi' ? 'Razorpay Paise API' : 'Cash on Delivery'}).
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
