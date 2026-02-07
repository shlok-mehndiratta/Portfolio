import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import ResearchSection from '@/components/sections/ResearchSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import SkillsSection from '@/components/sections/SkillsSection'
import CourseworkSection from '@/components/sections/CourseworkSection'
import WritingSection from '@/components/sections/WritingSection'
import ContactSection from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="bg-primary-navy">
        <HeroSection />
        <AboutSection />
        <ResearchSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <CourseworkSection />
        <WritingSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
