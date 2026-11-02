import React from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { WorkEthics } from './components/WorkEthics'
import { ExperienceSection } from './components/ExperienceSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0b0c0e] text-zinc-200 selection:bg-zinc-700 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <WorkEthics />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
