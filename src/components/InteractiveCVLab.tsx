import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, Eye, Zap, CheckCircle2, Sliders, ExternalLink, RefreshCw } from 'lucide-react'
import { sound } from '../utils/audio'

interface CameraFeed {
  id: string
  name: string
  condition: string
  detectedObjects: Array<{ label: string; conf: string; box: string; isMortality?: boolean }>
  resolution: string
}

const FEEDS: CameraFeed[] = [
  {
    id: 'feed-1',
    name: 'Feed #04 // Shed B (East Wing)',
    condition: 'Low-light morning, dust suspension',
    resolution: '1920x1080 @ 30fps RTSP',
    detectedObjects: [
      { label: 'Mortality (Target)', conf: '97.4%', box: 'top-[35%] left-[28%] w-[26%] h-[24%]', isMortality: true },
      { label: 'Live bird', conf: '98.1%', box: 'top-[15%] left-[65%] w-[20%] h-[28%]' },
      { label: 'Live bird (cluttered)', conf: '94.2%', box: 'top-[60%] left-[12%] w-[22%] h-[30%]' },
    ]
  },
  {
    id: 'feed-2',
    name: 'Feed #09 // Feeding Alley (Central)',
    condition: 'High crowd density, partial occlusion',
    resolution: '1920x1080 @ 30fps RTSP',
    detectedObjects: [
      { label: 'Mortality (Target)', conf: '96.2%', box: 'top-[52%] left-[45%] w-[25%] h-[22%]', isMortality: true },
      { label: 'Feeding group', conf: '99.0%', box: 'top-[20%] left-[10%] w-[32%] h-[35%]' },
      { label: 'Perimeter bird', conf: '95.5%', box: 'top-[25%] left-[72%] w-[18%] h-[25%]' },
    ]
  },
  {
    id: 'feed-3',
    name: 'Feed #14 // Ventilation Shaft',
    condition: 'Harsh midday sunlight glare, high contrast',
    resolution: '1920x1080 @ 30fps RTSP',
    detectedObjects: [
      { label: 'Mortality (Target)', conf: '95.8%', box: 'top-[42%] left-[60%] w-[24%] h-[26%]', isMortality: true },
      { label: 'High-glare bird', conf: '93.7%', box: 'top-[18%] left-[22%] w-[22%] h-[26%]' },
    ]
  }
]

export const InteractiveCVLab: React.FC = () => {
  const [selectedFeed, setSelectedFeed] = useState<CameraFeed>(FEEDS[0])
  const [isQuantized, setIsQuantized] = useState(true)
  const [showAugmentations, setShowAugmentations] = useState(false)

  const latency = isQuantized ? '14.2ms' : '64.8ms'
  const memory = isQuantized ? '11.4 MB' : '44.8 MB'
  const targetDevice = isQuantized ? 'Raspberry Pi 4 / Edge SBC (INT8 ONNX)' : 'Cloud GPU Instance (FP32 PyTorch)'

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8 border border-white/[0.08] shadow-2xl">
      {/* Widget Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
              Live Edge Model Simulation
            </span>
          </div>
          <h3 className="text-xl font-bold text-zinc-100 mt-1">
            DeadChickDetector: Edge Computer Vision Pipeline
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Real surveillance feeds tested during Trebirth internship. See how INT8 quantization behaves on low-power hardware.
          </p>
        </div>

        <a
          href="https://github.com/Sahil2518/DeadChickDetector"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.playClick(900)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all self-start sm:self-auto"
        >
          <span>View Model Source</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Control Strip */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-6 items-center">
        
        {/* Feed Selector Pills */}
        <div className="md:col-span-8 flex flex-wrap gap-2">
          {FEEDS.map((feed) => (
            <button
              key={feed.id}
              onClick={() => {
                sound.playClick()
                setSelectedFeed(feed)
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedFeed.id === feed.id
                  ? 'bg-zinc-100 text-zinc-950 font-semibold shadow-sm'
                  : 'bg-white/[0.03] text-zinc-400 border border-white/10 hover:text-zinc-200'
              }`}
            >
              {feed.name.split('//')[0]}
            </button>
          ))}
        </div>

        {/* Quantization Runtime Switcher */}
        <div className="md:col-span-4 flex items-center justify-start md:justify-end gap-3">
          <span className="text-xs font-mono text-zinc-400">Runtime:</span>
          <button
            onClick={() => {
              sound.playClick(isQuantized ? 700 : 900)
              setIsQuantized(!isQuantized)
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 hover:border-white/20 transition-all text-xs font-mono"
          >
            <span className={isQuantized ? 'text-emerald-400 font-bold' : 'text-zinc-500'}>
              INT8 ONNX
            </span>
            <span className="text-zinc-600">/</span>
            <span className={!isQuantized ? 'text-amber-400 font-bold' : 'text-zinc-500'}>
              FP32 PyTorch
            </span>
          </button>
        </div>

      </div>

      {/* Visual Canvas Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Simulated Camera Viewport */}
        <div className="lg:col-span-7 bg-[#07080a] rounded-xl border border-white/10 aspect-video relative overflow-hidden flex flex-col justify-between p-4 shadow-inner">
          
          {/* Top HUD Overlay */}
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-md border border-white/5">
            <span className="text-zinc-300 font-medium">{selectedFeed.name}</span>
            <span className="text-emerald-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              LIVE INFERENCE
            </span>
          </div>

          {/* Simulated Bounding Boxes */}
          <div className="absolute inset-0 pointer-events-none">
            {selectedFeed.detectedObjects.map((obj, i) => (
              <div
                key={i}
                className={`absolute ${obj.box} border-2 rounded transition-all duration-300 ${
                  obj.isMortality
                    ? 'border-rose-500 bg-rose-500/15 shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                    : 'border-emerald-400/70 bg-emerald-500/5'
                }`}
              >
                <div className={`absolute -top-5 left-0 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                  obj.isMortality ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                }`}>
                  {obj.label} • {obj.conf}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Feed Metadata */}
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 z-10 pt-2 border-t border-white/5">
            <span>{selectedFeed.condition}</span>
            <span>{selectedFeed.resolution}</span>
          </div>

        </div>

        {/* Telemetry & Metrics Panel */}
        <div className="lg:col-span-5 space-y-3 font-mono text-xs">
          
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-3">
            <div className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider pb-2 border-b border-white/5 flex items-center justify-between">
              <span>Hardware Telemetry</span>
              <span className="text-emerald-400">{isQuantized ? 'Edge Optimized' : 'Unquantized'}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-400">Target Device:</span>
              <span className="text-zinc-200 text-right text-[11px] font-semibold">{targetDevice}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-400">Latency per Frame:</span>
              <span className={`font-bold ${isQuantized ? 'text-emerald-400' : 'text-amber-400'}`}>
                {latency}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-400">RAM Footprint:</span>
              <span className="text-zinc-200">{memory}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-zinc-400">Quantization Loss:</span>
              <span className="text-emerald-400 font-semibold">&lt; 0.15% mAP50</span>
            </div>
          </div>

          {/* Verified Training Benchmarks */}
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
            <div className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider pb-1 border-b border-white/5">
              Verified Benchmark (110 Epochs AdamW)
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                <div className="text-emerald-400 font-bold text-sm">95.76%</div>
                <div className="text-[9px] text-zinc-500 mt-0.5">Precision</div>
              </div>
              <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                <div className="text-emerald-400 font-bold text-sm">96.65%</div>
                <div className="text-[9px] text-zinc-500 mt-0.5">Recall</div>
              </div>
              <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                <div className="text-cyan-400 font-bold text-sm">96.20%</div>
                <div className="text-[9px] text-zinc-500 mt-0.5">F1-Score</div>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-zinc-400 leading-relaxed font-sans italic pt-1">
            "By converting the YOLOv8s architecture to INT8 ONNX and TFLite, edge SBCs inside poultry sheds process frames directly without requiring expensive cloud GPUs or internet uplink."
          </p>

        </div>

      </div>
    </div>
  )
}
