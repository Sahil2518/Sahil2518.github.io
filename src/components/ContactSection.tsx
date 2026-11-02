import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { PERSONAL_INFO } from '../data/portfolioData'
import { Mail, Phone, MapPin, Copy, Check, Send, Download, FileText, ArrowUpRight } from 'lucide-react'
import { sound } from '../utils/audio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { CardTilt } from './CardTilt'
import confetti from 'canvas-confetti'

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' })
  const [formSubmitted, setFormSubmitted] = useState(false)

  const copyEmail = () => {
    sound.playSuccess()
    navigator.clipboard.writeText(PERSONAL_INFO.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2500)
  }

  const copyPhone = () => {
    sound.playSuccess()
    navigator.clipboard.writeText(PERSONAL_INFO.phone)
    setCopiedPhone(true)
    setTimeout(() => setCopiedPhone(false), 2500)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formState.name || !formState.email || !formState.message) return

    sound.playSuccess()
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 }
    })
    setFormSubmitted(true)

    // Trigger mailto fallback
    const mailtoUri = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(formState.subject || 'Inquiry from Portfolio')}&body=${encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    )}`
    
    setTimeout(() => {
      window.location.href = mailtoUri
    }, 800)
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[850px] h-[350px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/[0.08] pb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono text-xs mb-3">
              <Mail className="w-3.5 h-3.5" />
              <span>CHAPTER 07 // DIRECT CHANNELS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Get in Touch
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md mt-4 md:mt-0 leading-relaxed font-normal">
            Whether for a Summer/Fall 2026 AI/ML engineering role, edge computer vision consulting, or technical collaboration, my inbox is always open.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Verified Coordinates */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            
            {/* Email Card with 1-Click Copy */}
            <CardTilt maxTilt={4}>
              <div className="glass-card rounded-2xl p-5 border border-white/10 hover:border-cyan-500/30 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                        Direct Email
                      </span>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-sm font-semibold text-white hover:text-cyan-300 transition-colors font-mono"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={copyEmail}
                    data-cursor-text="COPY"
                    className="p-2 rounded-lg bg-white/[0.04] border border-white/10 hover:bg-cyan-500/10 hover:border-cyan-500/30 text-slate-300 hover:text-cyan-300 transition-all text-xs flex items-center gap-1 font-mono hover:scale-105 active:scale-95"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span className="hidden sm:inline">{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </CardTilt>

            {/* Phone Card with 1-Click Copy */}
            <CardTilt maxTilt={4}>
              <div className="glass-card rounded-2xl p-5 border border-white/10 hover:border-emerald-500/30 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                        Phone / WhatsApp
                      </span>
                      <a
                        href={`tel:${PERSONAL_INFO.phone}`}
                        className="text-sm font-semibold text-white hover:text-emerald-300 transition-colors font-mono"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={copyPhone}
                    data-cursor-text="COPY"
                    className="p-2 rounded-lg bg-white/[0.04] border border-white/10 hover:bg-emerald-500/10 hover:border-emerald-500/30 text-slate-300 hover:text-emerald-300 transition-all text-xs flex items-center gap-1 font-mono hover:scale-105 active:scale-95"
                    title="Copy phone to clipboard"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span className="hidden sm:inline">{copiedPhone ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </CardTilt>

            {/* Social Channels (LinkedIn & GitHub) */}
            <div className="grid grid-cols-2 gap-3">
              <CardTilt maxTilt={5}>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  data-cursor-text="LINKEDIN"
                  className="glass-card rounded-2xl p-4 border border-white/10 hover:border-sky-500/40 hover:bg-sky-500/5 transition-all flex flex-col justify-between group h-full"
                >
                  <div className="flex items-center justify-between mb-3">
                    <LinkedinIcon className="w-5 h-5 text-sky-400" />
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">LinkedIn</div>
                    <div className="text-[11px] font-mono text-slate-400 truncate">
                      in/sahil-agarwal
                    </div>
                  </div>
                </a>
              </CardTilt>

              <CardTilt maxTilt={5}>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  data-cursor-text="GITHUB"
                  className="glass-card rounded-2xl p-4 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all flex flex-col justify-between group h-full"
                >
                  <div className="flex items-center justify-between mb-3">
                    <GithubIcon className="w-5 h-5 text-slate-300" />
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">GitHub</div>
                    <div className="text-[11px] font-mono text-slate-400">
                      @{PERSONAL_INFO.githubUsername}
                    </div>
                  </div>
                </a>
              </CardTilt>
            </div>

            {/* Resume Download Card */}
            <CardTilt maxTilt={4}>
              <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-500/15 via-black/50 to-black/70 border border-cyan-500/40 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-mono font-bold text-white">
                      VERIFIED CURRICULUM VITAE
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    PDF
                  </span>
                </div>
                <p className="text-xs text-slate-300 mb-4 leading-relaxed font-normal">
                  Direct export containing verified LOR commendation, full tech stack breakdown, and 18+ repository references.
                </p>
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
                  onClick={() => sound.playSuccess()}
                  data-cursor-text="DOWNLOAD"
                  className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs font-mono transition-all flex items-center justify-center gap-2 shadow-md shadow-cyan-500/20 hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Sahil_Agarwal_AI_Engineer_Resume.pdf</span>
                </a>
              </div>
            </CardTilt>

          </motion.div>

          {/* Right Column: Interactive Direct Message Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <CardTilt maxTilt={4}>
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl">
                <h3 className="text-lg font-bold text-white mb-2">
                  Send a Direct Message
                </h3>
                <p className="text-xs font-mono text-slate-400 mb-6">
                  Directly initiates conversation with Sahil Agarwal.
                </p>

                {formSubmitted ? (
                  <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                    <Check className="w-8 h-8 text-emerald-400 mx-auto" />
                    <h4 className="text-base font-bold text-white">Message Prepared!</h4>
                    <p className="text-xs text-slate-300 font-mono leading-relaxed">
                      Opening your default email client to send this message to <span className="text-emerald-300">{PERSONAL_INFO.email}</span>. You can also reach out directly via WhatsApp or LinkedIn!
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-2 text-xs font-mono text-cyan-400 hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="e.g. Maya Chen"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1.5">
                          Your Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="e.g. maya@company.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        placeholder="e.g. AI/ML Engineering Role / Collaboration"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Tell me about your team, problem space, or system requirements..."
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      data-cursor-text="SEND"
                      className="w-full py-3 rounded-xl bg-white/[0.08] hover:bg-cyan-500 hover:text-slate-950 text-white font-mono text-xs font-semibold transition-all flex items-center justify-center gap-2 border border-white/10 hover:border-cyan-400 group hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      <span>Send Message to Sahil</span>
                    </button>
                  </form>
                )}

              </div>
            </CardTilt>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
