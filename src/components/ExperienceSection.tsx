import React from 'react'
import { EXPERIENCES, EDUCATION_DATA, HONORS_AND_CERTIFICATIONS, PERSONAL_INFO } from '../data/portfolioData'
import { Calendar, MapPin, CheckCircle2, GraduationCap, Award, ExternalLink, FileText } from 'lucide-react'
import { sound } from '../utils/audio'
import { LORViewer } from './LORViewer'
import { InteractiveCVLab } from './InteractiveCVLab'

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 border-b border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 block mb-2">
            Work Experience &amp; Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight">
            Where I've delivered.
          </h2>
          <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            Hands-on internships delivering production computer vision for agriculture and high-concurrency microservices for adaptive education.
          </p>
        </div>

        {/* 1. Trebirth Pvt. Ltd */}
        <div className="space-y-6">
          <div className="surface-card rounded-2xl p-6 sm:p-8 border border-white/[0.08]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-white/[0.06]">
              <div>
                <h3 className="text-xl font-bold text-zinc-100">
                  Computer Vision / AI Intern
                </h3>
                <div className="text-sm text-zinc-300 font-medium mt-0.5">
                  Trebirth Pvt. Ltd
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                <span>Jan. 2026 – Mar. 2026</span>
                <span>•</span>
                <span>Remote</span>
              </div>
            </div>

            <p className="text-sm text-zinc-300 my-5 italic leading-relaxed">
              "{EXPERIENCES[0].summary}"
            </p>

            <div className="space-y-2.5 mb-6">
              {EXPERIENCES[0].bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed font-normal">
                  <span className="text-zinc-500 mt-1">―</span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
              {EXPERIENCES[0].technologies.map((tech, i) => (
                <span
                  key={i}
                  className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-white/5"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Authentic Letter of Recommendation Document Viewer */}
          <LORViewer />

          {/* Interactive Poultry CV Lab */}
          <div className="my-10">
            <InteractiveCVLab />
          </div>

          {/* 2. Meetmux */}
          <div className="surface-card rounded-2xl p-6 sm:p-8 border border-white/[0.08] mt-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-white/[0.06]">
              <div>
                <h3 className="text-xl font-bold text-zinc-100">
                  AI Intern – Intelligent Exam Portal
                </h3>
                <div className="text-sm text-zinc-300 font-medium mt-0.5">
                  Meetmux
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                <span>June 2025 – Sept. 2025</span>
                <span>•</span>
                <span>Remote</span>
              </div>
            </div>

            <p className="text-sm text-zinc-300 my-5 italic leading-relaxed">
              "{EXPERIENCES[1].summary}"
            </p>

            <div className="space-y-2.5 mb-6">
              {EXPERIENCES[1].bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed font-normal">
                  <span className="text-zinc-500 mt-1">―</span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
              {EXPERIENCES[1].technologies.map((tech, i) => (
                <span
                  key={i}
                  className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-white/5"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Education & Global Certifications Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          
          {/* Education Card */}
          <div className="surface-card rounded-2xl p-6 border border-white/[0.08] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-zinc-400 text-xs font-mono uppercase tracking-wider mb-3">
                <GraduationCap className="w-4 h-4 text-zinc-300" />
                <span>Education</span>
              </div>
              <h3 className="text-lg font-bold text-zinc-100">
                {EDUCATION_DATA.institution}
              </h3>
              <div className="text-xs text-zinc-300 mt-1">
                {EDUCATION_DATA.degree}
              </div>
              <div className="text-xs font-mono text-zinc-400 mt-0.5">
                {EDUCATION_DATA.specialization}
              </div>
              <div className="text-xs font-mono text-zinc-500 mt-2">
                {EDUCATION_DATA.period} • {EDUCATION_DATA.location}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
              {EDUCATION_DATA.coursework.map((c, i) => (
                <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-zinc-400 border border-white/5">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* OCI Certification */}
          <div className="surface-card rounded-2xl p-6 border border-white/[0.08] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-zinc-400 text-xs font-mono uppercase tracking-wider mb-3">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Industry Credential</span>
              </div>
              <h3 className="text-lg font-bold text-zinc-100">
                Oracle Cloud Infrastructure (OCI)
              </h3>
              <div className="text-xs font-semibold text-zinc-300 mt-1">
                2025 Certified Generative AI Professional
              </div>
              <div className="text-xs font-mono text-zinc-500 mt-1">
                Issued 2025 • Official Global Credential
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed mt-2.5">
                Demonstrated competencies in enterprise LLM architectures, fine-tuning protocols, vector embeddings, and RAG semantic orchestration.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified
              </span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="text-xs font-mono text-zinc-300 hover:text-white flex items-center gap-1"
              >
                <span>GitHub Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
