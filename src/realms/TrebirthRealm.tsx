import React from 'react'
import { motion } from 'framer-motion'
import { Download, Award, CheckCircle2, Eye, MapPin, Calendar } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'
import { AbandonedShedVisual } from '../components/ThemedVisualDioramas'
import { MaskedReveal, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import { CardTilt } from '../components/CardTilt'

interface TrebirthRealmProps {
  onBack: () => void
  onNext: () => void
}

export const TrebirthRealm: React.FC<TrebirthRealmProps> = ({ onBack, onNext }) => {
  return (
    <div className="space-y-8 sm:space-y-12 py-4 sm:py-6 chamber-shell">
      {/* Breadcrumb Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-4"
      >
        <button
          type="button"
          onClick={onBack}
          className="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          Back to World Hub
        </button>

        <button
          type="button"
          onClick={onNext}
          className="px-3.5 py-1.5 rounded-full bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 text-xs font-mono text-orange-300 hover:text-orange-200 transition-colors cursor-pointer"
        >
          Next Chamber: 02 · Adaptive Exam Engine
        </button>
      </motion.div>

      {/* Editorial Header */}
      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-emerald-300"
        >
          <Eye className="w-3.5 h-3.5 text-emerald-400" />
          <span>01 · TREBIRTH PVT. LTD · EDGE COMPUTER VISION</span>
        </motion.div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          <MaskedReveal immediate>DeadChickDetector — Edge CV Pipeline</MaskedReveal>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 font-mono"
        >
          <span className="text-zinc-100 font-semibold">Trebirth Pvt. Ltd</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
            Remote / Farm Deployment
          </span>
          <span>·</span>
          <span className="text-orange-300 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Jan 2026 – Mar 2026
          </span>
        </motion.div>
      </div>

      {/* Interactive CCTV Surveillance Diorama */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      >
        <AbandonedShedVisual />
      </motion.div>

      {/* Core Engineering Achievements & Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {[
          { label: 'Model Precision', val: '95.76%', detail: 'AdamW with cosine decay' },
          { label: 'Detection Recall', val: '96.65%', detail: 'Invariance across dust & crowded birds' },
          { label: 'Overall F1-Score', val: '96.20%', detail: 'Quantized INT8 ONNX / TFLite' },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55, delay: i * 0.07, ease: EDITORIAL_EASE }}
          >
            <CardTilt className="glass-panel-dark p-5 rounded-2xl space-y-1">
              <div className="text-2xl font-bold font-mono text-white">{m.val}</div>
              <div className="text-xs font-semibold text-zinc-200">{m.label}</div>
              <div className="text-[10px] text-zinc-400 font-mono">{m.detail}</div>
            </CardTilt>
          </motion.div>
        ))}
      </div>

      {/* Deep Technical Breakdown & Roboflow Pipeline */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="glass-panel-dark p-6 sm:p-8 rounded-2xl space-y-4"
      >
        <h3 className="text-lg font-semibold text-white">
          Industrial Pipeline Architecture &amp; Quantization
        </h3>

        <ul className="space-y-3 text-xs sm:text-sm text-zinc-300 leading-relaxed pl-1">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0 mt-2" />
            <span>
              <strong className="text-white">DeadChickDetector Pipeline:</strong> Architected end-to-end computer vision pipeline using YOLOv8s to automate poultry mortality detection and bird counting directly from volatile shed camera feeds.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0 mt-2" />
            <span>
              <strong className="text-white">Roboflow Augmentation Integrity:</strong> Curated 400+ custom samples using Mosaic and HSV color space augmentations, making detection immune to shifting shed sunlight, dust-coated lenses, and occluded bird postures.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0 mt-2" />
            <span>
              <strong className="text-white">Edge Quantization Feasibility:</strong> Exported PyTorch weights and quantized to INT8 ONNX Runtime and TensorFlow Lite (TFLite) for low-latency inference on single-board computers, slashing memory usage by &gt;60% with zero degradation in recall.
            </span>
          </li>
        </ul>

        <div className="pt-3 border-t border-white/[0.08]">
          <a
            href="https://github.com/Sahil2518/DeadChickDetector"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-100 border border-white/15 text-xs font-mono font-medium items-center gap-2 cursor-pointer transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>View DeadChickDetector Repository</span>
          </a>
        </div>
      </motion.div>

      {/* Executive Letter of Recommendation (LOR) Commendation Card */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="glass-panel-dark rounded-2xl p-6 sm:p-8 space-y-4 border-l-2 border-l-orange-400/70"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-orange-300 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-orange-300">
                Official Executive Commendation · March 2026
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-white mt-0.5">
                Letter of Recommendation for Engineering Impact
              </h3>
              <div className="text-xs text-zinc-400 font-mono">
                Trebirth Pvt. Ltd · Executive Directors Mukund Choudhary &amp; Maitree Dedhia
              </div>
            </div>
          </div>

          <a
            href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
            download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
            className="px-4 py-2 rounded-full bg-white text-zinc-950 hover:bg-orange-400 text-xs font-mono font-semibold flex items-center gap-2 cursor-pointer shrink-0 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Resume</span>
          </a>
        </div>

        <p className="italic text-zinc-200 text-xs sm:text-sm leading-relaxed">
          "Sahil spearheaded the industrial DeadChickDetector pipeline from initial dataset curation to ONNX/TFLite edge deployment. Fine-tuning YOLOv8s across 110 epochs to achieve a 96.20% F1-score on difficult surveillance footage demonstrated high-caliber machine learning craft, engineering rigor, and production reliability."
        </p>

        <div className="pt-2 text-xs font-mono text-zinc-400 flex flex-wrap items-center justify-between gap-2">
          <span className="text-emerald-400 flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" /> Formally Verified Credential
          </span>
          <span>Mukund Choudhary &amp; Maitree Dedhia (Directors)</span>
        </div>
      </motion.div>
    </div>
  )
}
