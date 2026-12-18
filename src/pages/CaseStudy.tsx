import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useLocale } from '../i18n'
import { projects, projectById } from '../data/projects'
import { WorldNav } from '../components/WorldNav'
import { ScrollProgress } from '../components/ScrollProgress'
import { ArchitectureFigure } from '../components/ArchitectureFigure'
import { EvidenceMockup } from '../components/EvidenceMockup'
import { MascotLayer } from '../components/mascot/MascotLayer'
import { Footer } from '../components/Footer'

export function CaseStudy() {
  const { id } = useParams()
  const { t } = useLocale()
  const project = id ? projectById(id) : undefined
  const study = project ? t.projects.cases[project.id] : undefined

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [id])

  useEffect(() => {
    if (study) document.title = `${study.name} — ${t.meta.title}`
  }, [study, t.meta.title])

  if (!project || !study) {
    return (
      <main className="wrap min-h-screen py-32" data-world="projects">
        <p>404</p>
        <Link to="/" className="btn btn-accent mt-4">
          {t.ui.backToIndex}
        </Link>
      </main>
    )
  }

  const index = projects.findIndex((item) => item.id === project.id)
  const next = projects[(index + 1) % projects.length]
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const nextStudy = t.projects.cases[next.id]
  const previousStudy = t.projects.cases[previous.id]

  return (
    <>
      <WorldNav activeWorld="projects" />
      <ScrollProgress label={t.ui.progress} />

      <main
        id="main"
        data-world="projects"
        className="tech-grid pt-16"
        style={{ background: 'var(--bg)', color: 'var(--fg)' }}
      >
        <article className="wrap py-12 md:py-16">
          <Link
            to="/"
            className="mono-sm inline-flex items-center gap-2 transition-opacity hover:opacity-70"
            style={{ color: 'var(--muted)' }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            {t.ui.backToIndex}
          </Link>

          <header className="mt-6 grid gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <div className="flex items-center gap-2">
                <span
                  className="mono-sm rounded-sm px-1.5 py-0.5"
                  style={{ background: 'rgba(255,52,52,0.12)', color: '#FF3434' }}
                >
                  {t.ui.caseIndex} {String(index + 1).padStart(2, '0')}
                </span>
                <span className="mono-sm" style={{ color: 'var(--muted)' }}>
                  {t.ui.status}
                </span>
              </div>
              <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">{study.name}</h1>
              <p className="mt-3 text-lg leading-snug" style={{ color: 'var(--muted)' }}>
                {study.tagline}
              </p>
            </div>
            <div className="md:col-span-5">
              <dl className="space-y-3 border-s-2 ps-4" style={{ borderColor: 'var(--accent)' }}>
                <div>
                  <dt className="mono-sm" style={{ color: 'var(--muted)' }}>
                    {t.ui.status}
                  </dt>
                  <dd className="m-0 mt-0.5 text-[15px] font-semibold" style={{ color: 'var(--accent-2)' }}>
                    {study.status}
                  </dd>
                </div>
                <div>
                  <dt className="mono-sm" style={{ color: 'var(--muted)' }}>
                    {t.ui.role}
                  </dt>
                  <dd className="m-0 mt-0.5 text-[14px] leading-relaxed">{study.role}</dd>
                </div>
                <div>
                  <dt className="mono-sm" style={{ color: 'var(--muted)' }}>
                    {t.ui.stack}
                  </dt>
                  <dd className="m-0 mt-1 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        dir="auto"
                        className="rounded-sm px-2 py-1 font-mono text-[10px] uppercase tracking-wider"
                        style={{ border: '1px solid rgba(255,255,255,0.16)', color: '#d0d0d0' }}
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </header>

          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <h2 className="mono" style={{ color: 'var(--accent-2)' }}>
                {t.ui.overview}
              </h2>
              <p className="mt-2 text-[16px] leading-relaxed" style={{ color: '#dcdcdc' }}>
                {study.overview}
              </p>

              <h2 className="mono mt-8" style={{ color: 'var(--accent-2)' }}>
                {t.ui.problem}
              </h2>
              <p className="mt-2 text-[16px] leading-relaxed" style={{ color: '#dcdcdc' }}>
                {study.problem}
              </p>

              <h2 className="mono mt-8" style={{ color: 'var(--accent-2)' }}>
                {t.ui.objectives}
              </h2>
              <ul className="mt-2 space-y-2">
                {study.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2 text-[15px] leading-snug">
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-1 w-3 shrink-0"
                      style={{ background: 'var(--accent)' }}
                    />
                    {objective}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <div className="p-4" style={{ border: '1px solid rgba(255,255,255,0.14)', background: '#101010' }}>
                <p className="mono-sm m-0" style={{ color: 'var(--muted)' }}>
                  {t.ui.stack}
                </p>
                <p className="m-0 mt-2 text-[13px] leading-relaxed" style={{ color: '#c9c9c9' }}>
                  {study.stackNote}
                </p>
                <p
                  className="m-0 mt-3 border-t pt-3 text-[13px] leading-relaxed"
                  style={{ borderColor: 'rgba(255,255,255,0.12)', color: '#FF3434' }}
                >
                  {study.scopeNote}
                </p>
              </div>
            </div>
          </div>

          <section className="mt-12 md:mt-16" aria-labelledby="architecture">
            <h2 id="architecture" className="mono mb-3" style={{ color: 'var(--accent-2)' }}>
              {t.ui.architecture}
            </h2>
            <ArchitectureFigure layers={project.diagram} caption={study.diagramCaption} note={t.ui.diagramNote} />
          </section>

          <section className="mt-12 md:mt-16" aria-labelledby="features">
            <h2 id="features" className="mono mb-4" style={{ color: 'var(--accent-2)' }}>
              {t.ui.features}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {study.features.map((feature) => (
                <div
                  key={feature.title}
                  className="p-4"
                  style={{ border: '1px solid rgba(255,255,255,0.12)', background: '#101010' }}
                >
                  <h3 className="m-0 text-[15px] font-semibold">{feature.title}</h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {feature.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12 md:mt-16" aria-labelledby="decision">
            <h2 id="decision" className="mono mb-3" style={{ color: 'var(--accent-2)' }}>
              {t.ui.decision}
            </h2>
            <div
              className="grid gap-4 p-5 md:grid-cols-12 md:p-6"
              style={{ background: '#101010', borderInlineStart: '3px solid var(--accent)' }}
            >
              <h3 className="m-0 font-display text-xl font-semibold leading-snug md:col-span-4">
                {study.decision.title}
              </h3>
              <p className="m-0 text-[15px] leading-relaxed md:col-span-8" style={{ color: '#dcdcdc' }}>
                {study.decision.body}
              </p>
            </div>
          </section>

          <section className="mt-12 md:mt-16" aria-labelledby="evidence">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="evidence" className="mono" style={{ color: 'var(--accent-2)' }}>
                {t.ui.evidence}
              </h2>
              <span className="text-[12px]" style={{ color: 'var(--muted)' }}>
                {t.ui.illustrativeNote}
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {study.evidence.map((item, evidenceIndex) => (
                <EvidenceMockup
                  key={item.label}
                  kind={project.evidence[evidenceIndex] ?? 'ui'}
                  labels={project.diagram.map((layer) => layer.label)}
                  badge={t.ui.illustrative}
                  caption={`${item.label} — ${item.caption}`}
                  index={evidenceIndex}
                />
              ))}
            </div>
          </section>

          <nav
            className="mt-14 flex flex-col gap-3 border-t pt-6 md:flex-row md:items-center md:justify-between"
            style={{ borderColor: 'rgba(255,255,255,0.14)' }}
            aria-label={t.ui.allProjects}
          >
            <Link to={`/work/${previous.id}`} className="group flex items-center gap-2 text-[14px]">
              <ArrowLeft size={16} aria-hidden="true" style={{ color: 'var(--accent)' }} />
              <span>
                <span className="mono-sm block" style={{ color: 'var(--muted)' }}>
                  {t.ui.prevProject}
                </span>
                <span className="font-semibold">{previousStudy.name}</span>
              </span>
            </Link>
            <Link
              to="/"
              className="mono-sm inline-flex items-center gap-2 self-start rounded-full border px-3 py-2"
              style={{ borderColor: 'rgba(255,255,255,0.24)' }}
            >
              {t.ui.allProjects}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link to={`/work/${next.id}`} className="group flex items-center gap-2 text-[14px] md:text-end">
              <span>
                <span className="mono-sm block" style={{ color: 'var(--muted)' }}>
                  {t.ui.nextProject}
                </span>
                <span className="font-semibold">{nextStudy.name}</span>
              </span>
              <ArrowRight size={16} aria-hidden="true" style={{ color: 'var(--accent)' }} />
            </Link>
          </nav>
        </article>
      </main>

      <Footer />
      <MascotLayer activeWorld="projects" />
    </>
  )
}
