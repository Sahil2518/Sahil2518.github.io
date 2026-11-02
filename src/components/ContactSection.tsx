import React, { useState } from 'react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { Mail, Phone, MapPin, Copy, Check, Send, Download, FileText, ArrowUpRight } from 'lucide-react'
import { sound } from '../utils/audio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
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
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 }
    })
    setFormSubmitted(true)

    const mailtoUri = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(formState.subject || 'Inquiry from Portfolio')}&body=${encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    )}`
    
    setTimeout(() => {
      window.location.href = mailtoUri
    }, 600)
  }

  return (
    <section id="contact" className="py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 block mb-2">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight">
            Let's build something real.
          </h2>
          <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            I'm currently based in Amaravati, India, completing my 3rd year at VIT-AP. I'm available for Summer / Fall 2026 AI/ML Engineering roles, computer vision consulting, and high-impact engineering projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div className="surface-card rounded-2xl p-5 border border-white/[0.08]">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-semibold text-zinc-100 hover:text-white transition-colors font-mono"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <button
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-zinc-900 border border-white/10 hover:border-white/25 text-zinc-300 text-xs flex items-center gap-1 font-mono transition-all"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="surface-card rounded-2xl p-5 border border-white/[0.08]">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="text-sm font-semibold text-zinc-100 hover:text-white transition-colors font-mono"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>

                <button
                  onClick={copyPhone}
                  className="p-2 rounded-lg bg-zinc-900 border border-white/10 hover:border-white/25 text-zinc-300 text-xs flex items-center gap-1 font-mono transition-all"
                  title="Copy phone to clipboard"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* LinkedIn & GitHub */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="surface-card rounded-2xl p-4 border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <LinkedinIcon className="w-5 h-5 text-zinc-300" />
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-200">LinkedIn</div>
                  <div className="text-[11px] font-mono text-zinc-500 truncate">
                    in/sahil-agarwal
                  </div>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="surface-card rounded-2xl p-4 border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <GithubIcon className="w-5 h-5 text-zinc-300" />
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-200">GitHub</div>
                  <div className="text-[11px] font-mono text-zinc-500">
                    @{PERSONAL_INFO.githubUsername}
                  </div>
                </div>
              </a>
            </div>

            {/* Resume Download */}
            <div className="p-5 rounded-2xl bg-zinc-900 border border-white/10">
              <div className="text-xs font-semibold text-zinc-200 mb-1">
                Verified Curriculum Vitae
              </div>
              <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
                Contains verified Trebirth LOR citation, complete OCI credential ID, and full technical breakdown.
              </p>
              <a
                href={PERSONAL_INFO.resumePath}
                download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
                onClick={() => sound.playSuccess()}
                className="w-full py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs font-mono transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>

          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8 border border-white/[0.08]">
              <h3 className="text-lg font-bold text-zinc-100 mb-1">
                Send a Direct Message
              </h3>
              <p className="text-xs font-mono text-zinc-500 mb-6">
                Directly reaches sahilagarwal1691@gmail.com.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/10 text-center space-y-3">
                  <Check className="w-8 h-8 text-emerald-400 mx-auto" />
                  <h4 className="text-base font-bold text-zinc-100">Message Prepared</h4>
                  <p className="text-xs text-zinc-400 font-mono leading-relaxed">
                    Opening your default mail client to dispatch this message. You can also reach out directly via WhatsApp or LinkedIn!
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-mono text-zinc-300 hover:underline pt-2 block mx-auto"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. Maya Chen"
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="e.g. maya@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      placeholder="e.g. AI/ML Engineering Role / Collaboration"
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your team or project requirements..."
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/30 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs font-mono transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
