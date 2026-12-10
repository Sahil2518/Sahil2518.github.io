import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Copy,
  Check,
  Phone,
  Download,
  Send,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons'
import { MaskedReveal, MagneticWrapper, EDITORIAL_EASE } from '../components/EffectsPrimitives'
import { CardTilt } from '../components/CardTilt'

interface ContactRealmProps {
  onBack: () => void
}

export const ContactRealm: React.FC<ContactRealmProps> = ({ onBack }) => {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [copyError, setCopyError] = useState<string | null>(null)
  const [mailLaunched, setMailLaunched] = useState(false)
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const copyTextSafely = async (value: string, onSuccess: () => void) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value)
        setCopyError(null)
        onSuccess()
      } else {
        setCopyError(`Copy manually: ${value}`)
      }
    } catch {
      setCopyError(`Copy manually: ${value}`)
    }
  }

  const handleCopyEmail = () => {
    void copyTextSafely('sahilagarwal1691@gmail.com', () => {
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2400)
    })
  }

  const handleCopyPhone = () => {
    void copyTextSafely('+91 9123918729', () => {
      setCopiedPhone(true)
      setTimeout(() => setCopiedPhone(false), 2400)
    })
  }

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoUrl = `mailto:sahilagarwal1691@gmail.com?subject=${encodeURIComponent(
      subject || 'AI/ML Engineering Collaboration'
    )}&body=${encodeURIComponent(message)}`
    setMailLaunched(true)
    window.location.href = mailtoUrl
  }

  return (
    <div className="space-y-8 sm:space-y-12 py-4 sm:py-6 chamber-shell">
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
          Back to Manor Hall
        </button>

        <span className="text-xs font-mono text-orange-300 uppercase tracking-widest">
          Room 09 · Contact &amp; Resume
        </span>
      </motion.div>
      {copyError && (
        <div className="rounded-xl bg-amber-950/50 border border-amber-500/40 px-4 py-2.5 text-xs font-mono text-amber-200">
          {copyError}
        </div>
      )}

      <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-orange-300"
        >
          <Send className="w-3.5 h-3.5 text-orange-400" />
          <span>DIRECT INQUIRIES &amp; DISPATCH</span>
        </motion.div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          <MaskedReveal immediate>Get in Touch &amp; Resume</MaskedReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
          className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal max-w-2xl"
        >
          Interested in discussing high-throughput computer vision, low-latency quantitative pipelines, or adaptive machine learning systems? Reach out directly or dispatch a transmission below.
        </motion.p>
      </div>

      {/* Primary Coordinates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          <CardTilt className="glass-panel-dark rounded-2xl p-6 space-y-5 h-full">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-orange-400">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-medium bg-white/[0.04] px-2.5 py-0.5 rounded-full border border-white/10">
                  Primary Channel
                </span>
              </div>

              <div className="pt-2">
                <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                  Email Address
                </div>
                <div className="text-base sm:text-lg font-mono font-semibold text-white select-all mt-0.5">
                  sahilagarwal1691@gmail.com
                </div>
              </div>
              <p className="text-xs text-zinc-400">
                Direct inbox for technical inquiries, internship roles, and research collaborations.
              </p>
            </div>

            <button
              onClick={handleCopyEmail}
              className="w-full px-4 py-2.5 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-95"
            >
              {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedEmail ? 'Copied to Clipboard' : 'Copy Email Address'}</span>
            </button>
          </CardTilt>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
        >
          <CardTilt className="glass-panel-dark rounded-2xl p-6 space-y-5 h-full">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-zinc-200">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-300 font-medium bg-white/[0.04] px-2.5 py-0.5 rounded-full border border-white/10">
                  Direct Line
                </span>
              </div>

              <div className="pt-2">
                <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                  Phone / WhatsApp
                </div>
                <div className="text-base sm:text-lg font-mono font-semibold text-white select-all mt-0.5">
                  +91 9123918729
                </div>
              </div>
              <p className="text-xs text-zinc-400">
                Available for AI/ML engineering roles, internships, and technical calls.
              </p>
            </div>

            <button
              onClick={handleCopyPhone}
              className="w-full px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/15 font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-95"
            >
              {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copiedPhone ? 'Copied Number' : 'Copy Phone Number'}</span>
            </button>
          </CardTilt>
        </motion.div>
      </div>

      {/* Dispatch Console */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="glass-panel-dark rounded-2xl p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Send className="w-4 h-4 text-orange-400" />
            <span>Instant Dispatch Console</span>
          </h3>
          <p className="text-xs text-zinc-400 font-mono">
            Compose your message to launch your mail client pre-addressed to Sahil.
          </p>
        </div>

        <form onSubmit={handleSendMail} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
              Subject Line
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. AI Engineering Opportunity"
              className="w-full bg-black/50 border border-white/10 focus:border-orange-400/50 rounded-xl px-4 py-2.5 text-xs font-mono text-white placeholder-zinc-500 outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
              Message Body
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi Sahil, we came across your work on DeadChickDetector / Northgate AI..."
              className="w-full bg-black/50 border border-white/10 focus:border-orange-400/50 rounded-xl px-4 py-2.5 text-xs font-mono text-white placeholder-zinc-500 outline-none transition-colors resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticWrapper strength={0.18}>
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-white text-zinc-950 hover:bg-orange-400 font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Launch Email Client</span>
              </button>
            </MagneticWrapper>

            {mailLaunched && (
              <span className="text-xs font-mono text-emerald-300">
                Opened email draft for sahilagarwal1691@gmail.com (or use Copy Email above).
              </span>
            )}
          </div>
        </form>
      </motion.div>

      {/* External Profiles */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="glass-panel-dark rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3">
          <a
            href="https://github.com/Sahil2518"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/25 text-zinc-300 hover:text-white transition-all flex items-center gap-2 text-xs font-mono"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub (Sahil2518)</span>
          </a>

          <a
            href="https://linkedin.com/in/sahil-agarwal-733347273"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/25 text-zinc-300 hover:text-white transition-all flex items-center gap-2 text-xs font-mono"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
        </div>

        <a
          href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
          download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
          className="px-5 py-2 rounded-full bg-white text-zinc-950 hover:bg-orange-400 text-xs font-mono font-semibold flex items-center gap-2 transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download Resume PDF</span>
        </a>
      </motion.div>
    </div>
  )
}
