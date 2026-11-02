import React from 'react'
import { ArrowRight, Download, MapPin, CheckCircle2, ShieldCheck, FileText, ArrowDown } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { sound } from '../utils/audio'
import { AnimatedCounter } from './AnimatedCounter'

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 border-b border-white/[0.06] editorial-grid">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Availability / Status Tag */}
        <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{PERSONAL_INFO.availability}</span>
        </div>

        {/* Editorial Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-100 leading-[1.08] mb-6">
          I build machine learning systems that survive <span className="text-zinc-400">the real world.</span>
        </h1>

        {/* Candid, Humanized Introduction */}
        <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed font-normal max-w-3xl mb-10">
          Hi, I'm <span className="text-zinc-100 font-semibold">Sahil Agarwal</span>. I'm a final-year B.Tech CSE student at <span className="text-zinc-200">VIT-AP</span>. While most AI projects stay inside clean Jupyter notebooks, I specialize in the uncooperative side of engineering: deploying <span className="text-zinc-200 font-medium">quantized computer vision to dust-blown poultry sheds</span>, building <span className="text-zinc-200 font-medium">adaptive testing microservices</span> on psychometric bandit theory, and architecting <span className="text-zinc-200 font-medium">quantitative time-series terminals</span> executing in <span className="text-emerald-400 font-mono font-medium">&lt;45ms</span>.
        </p>

        {/* Clean Action Buttons */}
        <div className="flex flex-wrap items-center gap-3.5 mb-14">
          <a
            href="#projects"
            onClick={() => sound.playClick(850)}
            className="px-6 py-3 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <span>Explore Selected Work</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#notes"
            onClick={() => sound.playClick(750)}
            className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 font-medium text-sm transition-all flex items-center gap-2"
          >
            <span>Engineering Notes &amp; Mindset</span>
          </a>

          <a
            href={PERSONAL_INFO.resumePath}
            download="Sahil_Agarwal_AI_Engineer_Resume.pdf"
            onClick={() => sound.playSuccess()}
            className="px-4 py-3 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 border border-white/10 hover:border-white/20 font-mono text-xs transition-all flex items-center gap-2"
            title="Download verified resume"
          >
            <Download className="w-3.5 h-3.5 text-zinc-400" />
            <span>Resume PDF</span>
          </a>
        </div>

        {/* Editorial Proof of Work Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-8 border-t border-white/[0.08]">
          <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/5">
            <div className="text-2xl sm:text-3xl font-mono font-extrabold text-zinc-100">
              <AnimatedCounter value="96.20%" />
            </div>
            <div className="text-xs font-semibold text-zinc-300 mt-1">YOLOv8s F1-Score</div>
            <div className="text-[11px] text-zinc-500 font-mono mt-0.5">Edge CV mortality pipeline</div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/5">
            <div className="text-2xl sm:text-3xl font-mono font-extrabold text-zinc-100">
              <AnimatedCounter value="<45ms" />
            </div>
            <div className="text-xs font-semibold text-zinc-300 mt-1">FastAPI Latency</div>
            <div className="text-[11px] text-zinc-500 font-mono mt-0.5">Quant terminal P95</div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/5">
            <div className="text-2xl sm:text-3xl font-mono font-extrabold text-amber-300">
              Official LOR
            </div>
            <div className="text-xs font-semibold text-zinc-300 mt-1">Trebirth Commendation</div>
            <div className="text-[11px] text-zinc-500 font-mono mt-0.5">Executive Directors</div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/5">
            <div className="text-2xl sm:text-3xl font-mono font-extrabold text-zinc-100">
              <AnimatedCounter value="18+" />
            </div>
            <div className="text-xs font-semibold text-zinc-300 mt-1">GitHub Repositories</div>
            <div className="text-[11px] text-zinc-500 font-mono mt-0.5">Verified public code</div>
          </div>
        </div>

      </div>
    </section>
  )
}
