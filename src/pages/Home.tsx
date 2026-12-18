import { useLocale } from '../i18n'
import { useActiveWorld } from '../lib/useActiveWorld'
import { WorldNav } from '../components/WorldNav'
import { ScrollProgress } from '../components/ScrollProgress'
import { WorldTransition } from '../components/WorldTransition'
import { MascotLayer } from '../components/mascot/MascotLayer'
import { Footer } from '../components/Footer'
import { AboutWorld } from '../worlds/About'
import { SkillsWorld } from '../worlds/Skills'
import { ProjectsWorld } from '../worlds/Projects'
import { ExperienceWorld } from '../worlds/Experience'
import { EducationWorld } from '../worlds/Education'
import { ContactWorld } from '../worlds/Contact'

export function Home() {
  const { t } = useLocale()
  const activeWorld = useActiveWorld()

  return (
    <>
      <a href="#main" className="skip-link">
        {t.ui.skipToContent}
      </a>
      <WorldNav activeWorld={activeWorld} />
      <ScrollProgress label={t.ui.progress} />

      <main id="main" className="pt-16">
        <AboutWorld />
        <WorldTransition cut="about-skills" from="about" to="skills" />
        <SkillsWorld />
        <WorldTransition cut="skills-projects" from="skills" to="projects" />
        <ProjectsWorld />
        <WorldTransition cut="projects-experience" from="projects" to="experience" />
        <ExperienceWorld />
        <WorldTransition cut="experience-education" from="experience" to="education" />
        <EducationWorld />
        <WorldTransition cut="education-contact" from="education" to="contact" />
        <ContactWorld />
        <Footer />
      </main>

      <MascotLayer activeWorld={activeWorld} />
    </>
  )
}
