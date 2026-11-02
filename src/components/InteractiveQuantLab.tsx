import React, { useState } from 'react'
import { TrendingUp, Activity, BarChart3, ExternalLink, Zap } from 'lucide-react'
import { sound } from '../utils/audio'

interface ModelBenchmark {
  name: string
  type: string
  mse: number
  mae: number
  sharpeRatio: number
}

const BENCHMARKS: ModelBenchmark[] = [
  { name: 'PyTorch LSTM (Deep Sequential)', type: 'Deep Learning', mse: 0.0142, mae: 0.089, sharpeRatio: 1.84 },
  { name: 'PyTorch GRU (Gated Recurrent)', type: 'Deep Learning', mse: 0.0155, mae: 0.093, sharpeRatio: 1.76 },
  { name: 'XGBoost Regressor (Tree)', type: 'Ensemble ML', mse: 0.0168, mae: 0.098, sharpeRatio: 1.62 },
  { name: 'CatBoost (Categorical Tree)', type: 'Ensemble ML', mse: 0.0171, mae: 0.101, sharpeRatio: 1.58 },
  { name: 'Baseline Linear ARIMA', type: 'Statistical', mse: 0.0385, mae: 0.174, sharpeRatio: 0.94 },
]

export const InteractiveQuantLab: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<ModelBenchmark>(BENCHMARKS[0])
  const [sentimentWeight, setSentimentWeight] = useState<number>(0.35)

  // Calculate dynamic Sharpe with FinBERT ablation simulation
  const dynamicSharpe = (selectedModel.sharpeRatio * (1 + sentimentWeight * 0.28)).toFixed(2)
  const estimatedLatency = '38ms'

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8 border border-white/[0.08] shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-semibold">
              Live Quant Engine Simulation
            </span>
          </div>
          <h3 className="text-xl font-bold text-zinc-100 mt-1">
            Northgate AI: Quantitative Terminal &amp; Equity Predictor
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            8-model sequential benchmarking, streaming FinBERT news ablation, and Markowitz MPT optimization.
          </p>
        </div>

        <a
          href="https://github.com/Sahil2518/Northgate-AI-Stock-Predictor"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.playClick(900)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all self-start sm:self-auto"
        >
          <span>View Terminal Code</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6 items-start">
        
        {/* Left: 8-Model Benchmark Selector */}
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
            Select Time-Series Benchmark Model:
          </div>

          <div className="space-y-2">
            {BENCHMARKS.map((m) => {
              const isSelected = m.name === selectedModel.name
              return (
                <button
                  key={m.name}
                  onClick={() => {
                    sound.playClick()
                    setSelectedModel(m)
                  }}
                  className={`w-full p-3.5 rounded-xl text-left transition-all border flex items-center justify-between ${
                    isSelected
                      ? 'bg-zinc-100 text-zinc-950 font-bold border-zinc-100 shadow-md'
                      : 'bg-black/30 text-zinc-300 border-white/5 hover:border-white/15 hover:bg-white/[0.02]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-semibold">{m.name}</div>
                    <div className={`text-[10px] font-mono mt-0.5 ${isSelected ? 'text-zinc-700' : 'text-zinc-500'}`}>
                      {m.type} • MSE: {m.mse} • MAE: {m.mae}
                    </div>
                  </div>
                  <div className="text-right font-mono text-xs">
                    <span className="block text-[10px] uppercase opacity-75">Base Sharpe</span>
                    <span className="font-bold">{m.sharpeRatio}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: FinBERT News Sentiment Ablation Slider */}
        <div className="lg:col-span-5 space-y-4 font-mono text-xs">
          <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <span className="text-zinc-400 uppercase text-[11px] font-bold">FinBERT Sentiment Ablation</span>
              <span className="text-cyan-400 font-bold">{Math.round(sentimentWeight * 100)}% Weight</span>
            </div>

            <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
              Dynamically blend streaming financial news sentiment into covariance matrix asset rebalancing.
            </p>

            <div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={sentimentWeight}
                onChange={(e) => setSentimentWeight(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-zinc-500 mt-1">
                <span>Pure Quant (0%)</span>
                <span>Balanced (50%)</span>
                <span>Sentiment Heavy (100%)</span>
              </div>
            </div>

            {/* Results Output */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="p-3 rounded-lg bg-zinc-900 border border-white/5 text-center">
                <div className="text-lg font-bold text-cyan-400">{dynamicSharpe}</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Optimized Sharpe</div>
              </div>

              <div className="p-3 rounded-lg bg-zinc-900 border border-white/5 text-center">
                <div className="text-lg font-bold text-emerald-400">{estimatedLatency}</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Async FastAPI P95</div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 text-[11px] text-zinc-400 font-sans leading-relaxed">
            JWT authenticated multi-tenant backend architecture serving predictions under 45ms with SQLite caching.
          </div>
        </div>

      </div>
    </div>
  )
}
