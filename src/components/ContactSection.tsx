import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, Copy, Check, ArrowUpRight, Download, MapPin, Sparkles } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { PERSONAL_INFO } from '../data/portfolioData'
import { sound } from '../utils/audio'

interface ContactSectionProps {
  onCopyEmail: () => void
  copiedEmail: boolean
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onCopyEmail, copiedEmail }) => {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, scale: 0.94, y: 70, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6 pt-10 border-t border-zinc-800/80"
    >
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
            07 // Direct Communication
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Let's Build Something Resilient
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mt-1.5 max-w-xl">
          I am actively looking for Summer / Fall 2026 AI and Machine Learning engineering internships, research roles, and technical collaborations. Whether you need edge CV pipelines that run on single-board computers or fast quantitative ML microservices, let's talk.
        </p>
      </div>

      {/* Action Buttons Box */}
      <div className="glass-card p-6 sm:p-7 rounded-2xl space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Direct Email */}
          <a
            href="mailto:sahilagarwal1691@gmail.com"
            onClick={() => sound.playClick()}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 text-xs font-mono font-semibold transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] active:scale-95 cursor-pointer"
          >
            <Mail className="w-4 h-4 text-zinc-800" />
            <span>sahilagarwal1691@gmail.com</span>
          </a>

          {/* Copy Email Button with Animated Icon */}
          <button
            onClick={onCopyEmail}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs font-mono transition-all border border-zinc-700/80 active:scale-95 cursor-pointer shadow-sm"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copiedEmail ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Check className="w-4 h-4 text-emerald-400" />
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Copy className="w-4 h-4 text-zinc-400" />
                </motion.span>
              )}
            </AnimatePresence>
            <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
          </button>

          {/* Phone */}
          <a
            href="tel:+919123918729"
            onClick={() => sound.playClick()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs font-mono transition-all border border-zinc-800 active:scale-95 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-zinc-400" />
            <span>+91 9123918729</span>
          </a>
        </div>

        {/* Social and Resume Links */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 pt-3 border-t border-zinc-800/80">
          <a
            href="https://github.com/Sahil2518"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5 text-zinc-500" />
            <span>GitHub (Sahil2518)</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-600" />
          </a>
          <span>•</span>
          <a
            href="https://linkedin.com/in/sahil-agarwal-733347273"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-zinc-500" />
            <span>LinkedIn Profile</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-600" />
          </a>
          <span>•</span>
          <a
            href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
            download
            className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-zinc-500" />
            <span>Resume (PDF)</span>
          </a>
        </div>
      </div>
    </motion.section>
  )
}
