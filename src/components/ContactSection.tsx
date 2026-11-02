import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, Copy, Check, ArrowUpRight, Download, MapPin, Heart } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { PERSONAL_INFO } from '../data/portfolioData'
import { sound } from '../utils/audio'

interface ContactSectionProps {
  onCopyEmail: () => void
  copiedEmail: boolean
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onCopyEmail, copiedEmail }) => {
  return (
    <section id="contact" className="space-y-6 pt-6 border-t border-zinc-800">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 font-semibold">
            Direct Communication
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Let's Build Something Resilient
        </h2>
        <p className="text-xs text-zinc-300 leading-relaxed mt-1 max-w-xl">
          I am actively looking for Summer / Fall 2026 AI and Machine Learning engineering internships, research roles, and technical collaborations. Whether you need edge CV pipelines that run on single-board computers or fast quantitative ML microservices, let's talk.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        {/* Direct Email */}
        <a
          href="mailto:sahilagarwal1691@gmail.com"
          onClick={() => sound.playClick()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-mono transition-all border border-zinc-700 active:scale-95 shadow-sm"
        >
          <Mail className="w-4 h-4 text-zinc-400" />
          <span>sahilagarwal1691@gmail.com</span>
        </a>

        {/* Copy Email Button with Animated Icon */}
        <button
          onClick={onCopyEmail}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs font-mono transition-all border border-zinc-800 active:scale-95"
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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-xs font-mono transition-all border border-zinc-800 active:scale-95"
        >
          <Phone className="w-4 h-4 text-zinc-400" />
          <span>+91 9123918729</span>
        </a>
      </div>

      {/* Social and Resume Links */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 pt-2">
        <a
          href="https://github.com/Sahil2518"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white inline-flex items-center gap-1 transition-colors"
        >
          <span>GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
        </a>
        <span>•</span>
        <a
          href="https://linkedin.com/in/sahil-agarwal-733347273"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white inline-flex items-center gap-1 transition-colors"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
        </a>
        <span>•</span>
        <a
          href="/Sahil_Agarwal_AI_Engineer_Resume.pdf"
          download
          className="hover:text-white inline-flex items-center gap-1 transition-colors"
        >
          <span>Resume (PDF)</span>
          <Download className="w-3.5 h-3.5 text-zinc-500" />
        </a>
      </div>
    </section>
  )
}
