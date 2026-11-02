import React, { useState } from 'react'
import { Award, FileText, Download, CheckCircle2, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'
import { sound } from '../utils/audio'

export const LORViewer: React.FC = () => {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8 border border-amber-500/30 relative overflow-hidden my-12 bg-gradient-to-br from-amber-950/20 via-zinc-950/80 to-[#0e0f12]">
      
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-300 shadow-md shadow-amber-500/10">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                Official Executive Commendation
              </span>
              <span className="text-xs font-mono text-zinc-400">
                Issued March 2026
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-100 mt-1">
              Letter of Recommendation for Engineering Impact
            </h3>
            <p className="text-xs text-zinc-400 font-mono mt-0.5">
              Trebirth Pvt. Ltd • Executive Directors Mukund Choudhary &amp; Maitree Dedhia
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => {
              sound.playClick()
              setExpanded(!expanded)
            }}
            className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-mono text-xs font-medium transition-all flex items-center gap-1.5"
          >
            <span>{expanded ? 'Collapse Letter' : 'Read Full Commendation'}</span>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <a
            href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playSuccess()}
            className="p-2 rounded-xl bg-white/[0.04] border border-white/10 hover:text-white text-zinc-300 text-xs font-mono transition-all"
            title="Download verified resume containing LOR citation"
          >
            <Download className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Summary Highlight */}
      <div className="mt-5">
        <p className="text-sm text-zinc-300 leading-relaxed font-normal">
          "Awarded for exceptional technical execution while spearheading <span className="text-zinc-100 font-semibold">DeadChickDetector</span>, delivering a high-precision computer vision pipeline (<span className="text-emerald-400 font-mono font-bold">95.76% Precision, 96.65% Recall, 96.20% F1-score</span>), and successfully quantizing model weights to ONNX and TFLite for low-latency edge deployment on constrained poultry farm surveillance cameras."
        </p>
      </div>

      {/* Expandable Formal Document Preview */}
      {expanded && (
        <div className="mt-6 pt-6 border-t border-amber-500/20 space-y-4 font-mono text-xs text-zinc-300 leading-relaxed animate-in fade-in duration-300 bg-black/50 p-6 rounded-xl border border-white/5">
          <div className="text-zinc-400 text-[11px] pb-3 border-b border-white/10 flex justify-between">
            <span>MEMORANDUM OF EXECUTIVE COMMENDATION</span>
            <span className="text-amber-400">TREBIRTH PVT. LTD</span>
          </div>

          <p className="font-sans text-sm text-zinc-200">
            To Whom It May Concern,
          </p>

          <p className="font-sans text-xs text-zinc-300 leading-relaxed">
            During his tenure as Computer Vision / AI Intern at Trebirth Pvt. Ltd (Jan. 2026 – Mar. 2026), Sahil Agarwal spearheaded the architectural design, dataset engineering, and edge deployment of the <strong className="text-white">DeadChickDetector</strong> pipeline.
          </p>

          <div className="space-y-2 pl-3 border-l-2 border-amber-500/50 text-[11px] font-mono text-zinc-300">
            <div>• Engineered custom Roboflow pipeline augmenting 400+ samples (Mosaic, HSV color invariance) across volatile farm conditions.</div>
            <div>• Fine-tuned YOLOv8s across 110 epochs with AdamW &amp; cosine learning rate decay, surpassing target accuracy benchmarks (96.20% F1).</div>
            <div>• Exported and quantized weights to ONNX Runtime and TFLite, reducing edge memory footprint while meeting real-time inference latency constraints.</div>
          </div>

          <p className="font-sans text-xs text-zinc-300 leading-relaxed">
            His engineering discipline, theoretical grounding, and bias for shipping resilient code on constrained hardware represent exceptional technical execution.
          </p>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between text-zinc-400 text-[11px]">
            <div>
              <span className="text-zinc-200 font-semibold block">Mukund Choudhary &amp; Maitree Dedhia</span>
              <span>Executive Directors • Trebirth Pvt. Ltd</span>
            </div>
            <div className="mt-2 sm:mt-0 text-right sm:text-right font-mono">
              <span className="text-emerald-400 flex items-center gap-1 sm:justify-end">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Formally Awarded March 2026
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
