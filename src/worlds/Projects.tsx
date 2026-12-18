import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { useLocale } from '../i18n'
import { projects } from '../data/projects'
import { ArchitectureFigure } from '../components/ArchitectureFigure'

const statusColor: Record<string, string> = {
  active: '#FF3434',
  planning: '#A0A0A0',
  done: '#F5F5F5',
}

export function ProjectsWorld() {
  const { t } = useLocale()
  const featured = projects.find((project) => project.featured) ?? projects[0]
  const featuredCase = t.projects.cases[featured.id]

  return (
    <section
      id="projects"
      data-world="projects"
      className="world tech-grid"
      aria-labelledby="projects-title"
    >
      <div className="wrap">
        <header className="mb-10 md:mb-14">
          <div className="flex items-center gap-3">
            <span
              className="mono inline-flex h-7 items-center rounded-sm px-2"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              {t.projects.index}
            </span>
            <span className="mono" style={{ color: 'var(--muted)' }}>
              {t.projects.kicker}
            </span>
            <span className="h-px flex-1" style={{ background: 'var(--hair)' }} />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-12 md:items-end">
            <h2 id="projects-title" className="h2 md:col-span-6">
              {t.projects.title}
            </h2>
            <p className="body-lg prose-measure md:col-span-6" style={{ color: 'var(--muted)', margin: 0 }}>
              {t.projects.lede}
            </p>
          </div>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-8 md:grid-cols-12 md:gap-10"
        >
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: statusColor[featured.status] }}
              />
              <span className="mono-sm" style={{ color: 'var(--accent-2)' }}>
                {featuredCase.status}
              </span>
            </div>
            <h3 className="mt-3 font-display text-3xl font-bold leading-tight md:text-4xl">
              {featuredCase.name}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              {featuredCase.tagline}
            </p>
            <p className="mt-4 text-[14px] leading-relaxed" style={{ color: '#c9c9c9' }}>
              {featuredCase.overview}
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {featured.stack.map((item) => (
                <span
                  key={item}
                  dir="auto"
                  className="rounded-sm px-2 py-1 font-mono text-[10px] uppercase tracking-wider"
                  style={{ border: '1px solid rgba(255,255,255,0.16)', color: '#d0d0d0' }}
                >
                  {item}
                </span>
              ))}
            </div>
            <Link
              to={`/work/${featured.id}`}
              className="btn btn-accent mt-6"
            >
              {t.ui.readCaseStudy}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="md:col-span-7">
            <ArchitectureFigure
              layers={featured.diagram}
              caption={featuredCase.diagramCaption}
              note={t.ui.diagramNote}
            />
          </div>
        </motion.div>

        <div className="mt-14 md:mt-20">
          <div className="mb-4 flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <h3 className="mono shrink-0" style={{ color: 'var(--fg)' }}>
              {t.projects.indexTitle}
            </h3>
            <span className="min-w-0 text-[12px]" style={{ color: 'var(--muted)' }}>
              {t.projects.indexNote}
            </span>
          </div>

          <ul className="border-t" style={{ borderColor: 'var(--hair)' }}>
            {projects.map((project, index) => {
              const study = t.projects.cases[project.id]
              return (
                <li key={project.id} className="border-b" style={{ borderColor: 'var(--hair)' }}>
                  <Link
                    to={`/work/${project.id}`}
                    className="group grid grid-cols-[28px_1fr_auto] items-start gap-3 py-5 transition-colors md:grid-cols-[40px_1.1fr_1fr_auto] md:items-center md:gap-6"
                  >
                    <span className="mono-sm pt-1" style={{ color: '#6f6f6f' }}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="m-0 flex items-center gap-2 text-[16px] font-semibold leading-tight transition-colors group-hover:text-[var(--accent-2)] md:text-[18px]">
                        <span
                          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: statusColor[project.status] }}
                        />
                        {study.name}
                      </p>
                      <p className="m-0 mt-1 text-[13px] leading-snug" style={{ color: 'var(--muted)' }}>
                        {study.status}
                      </p>
                    </div>
                    <p className="m-0 hidden text-[13px] leading-snug md:block" style={{ color: '#c9c9c9' }}>
                      {study.tagline}
                    </p>
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="mt-1 transition-transform group-hover:translate-x-1 md:mt-0"
                      style={{ color: 'var(--accent)' }}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
