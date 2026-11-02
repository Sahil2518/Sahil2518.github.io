import React, { useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  ArrowLeft,
  Mail,
  Copy,
  Check,
  Phone,
  MapPin,
  Download,
  Send,
  Sparkles,
  ExternalLink,
  Flame,
  ShieldCheck,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons'
import { sound } from '../utils/audio'

interface ContactRealmProps {
  onBack: () => void
}

export const ContactRealm: React.FC<ContactRealmProps> = ({ onBack }) => {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('sahilagarwal1691@gmail.com')
    setCopiedEmail(true)
    sound.playSuccess()

    // Aggressive Halloween & Cyber Spooky Confetti Burst
    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.75 },
        colors: ['#ff7a00', '#f97316', '#a855f7', '#10b981', '#ffffff'],
        disableForReducedMotion: true,
      })
    } catch {
      // Ignore if blocked
    }

    setTimeout(() => setCopiedEmail(false), 2400)
  }

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+91 9123918729')
    setCopiedPhone(true)
    sound.playSuccess()
    setTimeout(() => setCopiedPhone(false), 2400)
  }

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault()
    sound.playSuccess()
    const mailtoUrl = `mailto:sahilagarwal1691@gmail.com?subject=${encodeURIComponent(
      subject || 'AI/ML Engineering Collaboration'
    )}&body=${encodeURIComponent(message)}`
    window.location.href = mailtoUrl
  }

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

        <span className="text-xs font-mono text-orange-400 font-bold uppercase tracking-widest">
          Zone VII // The Summoning Circle
        </span>
      </motion.div>

      {/* Header — Bidirectional Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-950/60 border border-orange-500/40 text-[11px] font-mono text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.25)]">
          <Flame className="w-3.5 h-3.5 text-orange-400 animate-bounce" />
          <span>DIRECT TRANSMISSION PORTAL</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          The Summoning Circle
        </h1>

        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light max-w-2xl">
          Interested in discussing high-throughput computer vision, low-latency quantitative pipelines, or adaptive machine learning systems? Reach out directly or dispatch a transmission below.
        </p>
      </motion.div>

      {/* Primary Coordinates & Fast Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Email Direct Card */}
        <motion.div
          initial={{ opacity: 0, x: -60, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-dark rounded-2xl p-6 border border-orange-500/40 space-y-4 shadow-[0_0_30px_rgba(249,115,22,0.15)] flex flex-col justify-between"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-orange-950/70 border border-orange-500/30 text-orange-400">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                Primary Channel
              </span>
            </div>

            <div className="pt-2">
              <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Email Address</div>
              <div className="text-base sm:text-lg font-mono font-bold text-white select-all">
                sahilagarwal1691@gmail.com
              </div>
            </div>
            <p className="text-xs text-zinc-400">
              Direct inbox for technical inquiries, internship offers, and research discussions.
            </p>
          </div>

          <div className="pt-2 flex gap-2">
            <button
              onClick={handleCopyEmail}
              className="flex-1 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(249,115,22,0.35)] cursor-pointer active:scale-95"
            >
              {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedEmail ? 'Copied to Clipboard!' : 'Copy Email Address'}</span>
            </button>
          </div>
        </motion.div>

        {/* Phone & Location Card */}
        <motion.div
          initial={{ opacity: 0, x: 60, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-dark rounded-2xl p-6 border border-purple-500/40 space-y-4 shadow-[0_0_30px_rgba(168,85,247,0.15)] flex flex-col justify-between"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-purple-950/70 border border-purple-500/30 text-purple-400">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 font-bold bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/30">
                Direct Line
              </span>
            </div>

            <div className="pt-2">
              <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Phone / WhatsApp</div>
              <div className="text-base sm:text-lg font-mono font-bold text-white select-all">
                +91 9123918729
              </div>
            </div>
            <div className="text-xs text-zinc-400 flex items-center gap-1.5 pt-1">
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              <span>Kolkata, West Bengal, India</span>
            </div>
          </div>

          <div className="pt-2 flex gap-2">
            <button
              onClick={handleCopyPhone}
              className="flex-1 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(168,85,247,0.35)] cursor-pointer active:scale-95"
            >
              {copiedPhone ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedPhone ? 'Copied Number!' : 'Copy Phone Number'}</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Interactive Quick Dispatch Console */}
      <motion.div
        initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel-dark rounded-2xl p-6 sm:p-8 border border-zinc-800 hover:border-orange-500/40 space-y-5 transition-all shadow-[0_0_35px_rgba(0,0,0,0.6)]"
      >
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Send className="w-4 h-4 text-orange-400" />
            <span>Instant Dispatch Console</span>
          </h3>
          <p className="text-xs text-zinc-400 font-mono">
            Type your message and click dispatch to open your preferred email client instantly.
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
              placeholder="e.g. AI Engineering Opportunity at [Company]"
              className="w-full bg-black/70 border border-zinc-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-xs font-mono text-white placeholder-zinc-500 outline-none transition-colors"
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
              placeholder="Hi Sahil, we came across your work on DeadChickDetector / Northgate AI and would like to connect..."
              className="w-full bg-black/70 border border-zinc-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-xs font-mono text-white placeholder-zinc-500 outline-none transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:opacity-90 text-zinc-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(249,115,22,0.4)] cursor-pointer active:scale-95"
          >
            <Send className="w-4 h-4 text-zinc-950" />
            <span>Launch Email Client</span>
          </button>
        </form>
      </motion.div>

      {/* External Social Profiles & Verified Resume Link */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="glass-panel-dark rounded-2xl p-6 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Sahil2518"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-orange-500 hover:text-orange-400 text-zinc-400 transition-all flex items-center gap-2 text-xs font-mono"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub (Sahil2518)</span>
          </a>

          <a
            href="https://linkedin.com/in/sahil-agarwal-733347273"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-purple-500 hover:text-purple-400 text-zinc-400 transition-all flex items-center gap-2 text-xs font-mono"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn Profile</span>
          </a>
        </div>

        <a
          href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
          download
          className="px-5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.25)]"
        >
          <Download className="w-4 h-4 text-emerald-400" />
          <span>Download Verified Resume PDF</span>
        </a>
      </motion.div>
    </div>
  )
}
