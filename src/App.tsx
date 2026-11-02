import React from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { WorkEthics } from './components/WorkEthics'
import { ExperienceSection } from './components/ExperienceSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { InteractiveTerminal } from './components/InteractiveTerminal'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { ParticleCanvas } from './components/ParticleCanvas'
import { CustomCursor } from './components/CustomCursor'
import { ScrollHUD } from './components/ScrollHUD'

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Interactive Background Particle & Filament Canvas */}
      <ParticleCanvas />

      {/* Cyberpunk Custom Follower Cursor */}
      <CustomCursor />

      {/* Chapter Scroll HUD Tracker */}
      <ScrollHUD />

      {/* Sticky Navigation Bar with Reading Bar & Audio Controls */}
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <WorkEthics />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <InteractiveTerminal />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
