import React from 'react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { ArrowUp, Mail } from 'lucide-react'
import { sound } from '../utils/audio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    sound.playClick(900)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/[0.06] bg-[#090a0c] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-zinc-800 border border-white/10 flex items-center justify-center font-mono font-bold text-zinc-300 text-xs">
              SA
            </div>
            <span className="text-sm font-semibold text-zinc-200">
              Sahil Agarwal
            </span>
            <span className="text-xs text-zinc-500 font-mono">
              • VIT-AP ('27)
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="hover:text-zinc-100 transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="hover:text-zinc-100 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              onClick={() => sound.playClick()}
              className="hover:text-zinc-100 transition-colors"
            >
              Email
            </a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-zinc-500 hover:text-zinc-200 transition-colors ml-2"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-zinc-500">
          <div>
            © {new Date().getFullYear()} Sahil Agarwal. Built with verified data from actual production models.
          </div>
          <div>
            VIT-AP '27 · AI &amp; ML Engineer
          </div>
        </div>

      </div>
    </footer>
  )
}
