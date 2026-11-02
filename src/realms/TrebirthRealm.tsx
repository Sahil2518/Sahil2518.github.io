import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Download, Award, CheckCircle2, ChevronDown, ChevronUp, Eye, Scan, MapPin, Calendar } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'
import { AbandonedShedVisual } from '../components/ThemedVisualDioramas'
import { sound } from '../utils/audio'

interface TrebirthRealmProps {
  onBack: () => void
  onNext: () => void
}

export const TrebirthRealm: React.FC<TrebirthRealmProps> = ({ onBack, onNext }) => {
  const [lorExpanded, setLorExpanded] = useState(true)

  return (
    <div className="space-y-12 py-6 overflow-hidden">
      {/* Navigation Breadcrumb Bar */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between border-b border-zinc-800 pb-4"
      >
        <button
          onClick={() => {
            sound.playClick()
            onBack()
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-orange-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to World Map</span>
        </button>

        <button
          onClick={() => {
            sound.playEerieChime()
            onNext()
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-purple-400 hover:text-purple-300 transition-colors cursor-pointer"
        >
          <span>Next: Zone II (The Psychometric Crypt)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>

      {/* Header — Bidirectional entrance */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-[11px] font-mono text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]">
          <Eye className="w-3.5 h-3.5 text-emerald-400" />
          <span>ZONE I • INDUSTRIAL EDGE COMPUTER VISION &amp; ROBOTICS</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          The Abandoned Poultry Shed
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono">
          <span className="text-white font-semibold">Trebirth Pvt. Ltd</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
            Remote / Farm Deployment
          </span>
          <span>•</span>
          <span className="text-orange-400 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Jan 2026 – Mar 2026
          </span>
        </div>
      </motion.div>

      {/* Interactive CCTV Surveillance Diorama */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <AbandonedShedVisual />
      </motion.div>

      {/* Core Engineering Achievements & Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Model Precision', val: '95.76%', detail: 'AdamW with cosine decay', border: 'border-emerald-500/40' },
          { label: 'Detection Recall', val: '96.65%', detail: 'Invariance across dust & crowded birds', border: 'border-emerald-500/40' },
          { label: 'Overall F1-Score', val: '96.20%', detail: 'Quantized INT8 ONNX / TFLite', border: 'border-orange-500/40' },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`glass-panel-dark p-4 rounded-xl border ${m.border} space-y-1 shadow-[0_0_20px_rgba(16,185,129,0.1)]`}
          >
            <div className="text-2xl font-bold font-mono text-white">{m.val}</div>
            <div className="text-xs font-semibold text-zinc-200">{m.label}</div>
            <div className="text-[10px] text-zinc-400 font-mono">{m.detail}</div>
          </motion.div>
        ))}
      </div>

      {/* Deep Technical Breakdown & Roboflow Pipeline */}
      <motion.div
        initial={{ opacity: 0, x: -70 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel-dark p-6 sm:p-8 rounded-2xl border border-emerald-500/30 space-y-4"
      >
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>Industrial Pipeline Architecture &amp; Quantization</span>
        </h3>

        <ul className="space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed pl-1">
          <li className="flex items-start gap-2.5">
            <span className="text-emerald-400 font-bold select-none pt-0.5">›</span>
            <span>
              <strong className="text-white">DeadChickDetector Pipeline:</strong> Architected end-to-end computer vision pipeline using YOLOv8s to automate poultry mortality detection and bird counting directly from volatile shed camera feeds.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="text-emerald-400 font-bold select-none pt-0.5">›</span>
            <span>
              <strong className="text-white">Roboflow Augmentation Integrity:</strong> Curated 400+ custom samples using Mosaic and HSV color space augmentations, making detection immune to shifting shed sunlight, dust-coated lenses, and occluded bird postures.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="text-emerald-400 font-bold select-none pt-0.5">›</span>
            <span>
              <strong className="text-white">Edge Quantization Feasibility:</strong> Exported PyTorch weights and quantized to INT8 ONNX Runtime and TensorFlow Lite (TFLite) for low-latency inference on single-board computers, slashing memory usage by &gt;60% with zero degradation in recall.
            </span>
          </li>
        </ul>

        <div className="pt-2 flex flex-wrap gap-2 border-t border-zinc-800">
          <a
            href="https://github.com/Sahil2518/DeadChickDetector"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold flex items-center gap-2 cursor-pointer transition-all shadow-[0_0_15px_rgba(16,185,129,0.25)]"
          >
            <GithubIcon className="w-4 h-4" />
            <span>View DeadChickDetector Repository</span>
          </a>
        </div>
      </motion.div>

      {/* Executive Letter of Recommendation (LOR) Commendation Card */}
      <motion.div
        initial={{ opacity: 0, x: 70 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-950/30 via-orange-950/20 to-zinc-950/90 p-6 sm:p-8 space-y-4 shadow-[0_0_35px_rgba(245,158,11,0.18)]"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.35)]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                Official Executive Commendation • March 2026
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                Letter of Recommendation for Engineering Impact
              </h3>
              <div className="text-xs text-zinc-400 font-mono">
                Trebirth Pvt. Ltd • Executive Directors Mukund Choudhary &amp; Maitree Dedhia
              </div>
            </div>
          </div>

          <a
            href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
            download
            className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(245,158,11,0.25)] shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download Verified Resume</span>
          </a>
        </div>

        <p className="italic text-zinc-200 text-xs sm:text-sm leading-relaxed">
          "Sahil spearheaded the industrial DeadChickDetector pipeline from initial dataset curation to ONNX/TFLite edge deployment. Fine-tuning YOLOv8s across 110 epochs to achieve a 96.20% F1-score on difficult surveillance footage demonstrated high-caliber machine learning craft, engineering rigor, and production reliability."
        </p>

        <div className="pt-2 text-xs font-mono text-zinc-400 flex items-center justify-between">
          <span className="text-emerald-400 flex items-center gap-1 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" /> Formally Verified Credential
          </span>
          <span>Mukund Choudhary &amp; Maitree Dedhia (Directors)</span>
        </div>
      </motion.div>
    </div>
  )
}
