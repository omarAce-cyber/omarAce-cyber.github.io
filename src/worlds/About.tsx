import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown } from 'lucide-react'
import { useLocale } from '../i18n'
import { scrollToWorld } from '../lib/scroll'

function Doodle() {
  return (
    <svg viewBox="0 0 160 120" className="w-full" aria-hidden="true">
      <path
        d="M8 20 C 60 6, 120 26, 138 76"
        fill="none"
        stroke="#122033"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="0.1 7"
      />
      <path d="M128 66 L 139 80 L 122 82" fill="none" stroke="#122033" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 86 q 18 -14 34 0 q 16 14 32 0" fill="none" stroke="#B73539" strokeWidth="2" strokeLinecap="round" />
      <circle cx="120" cy="34" r="9" fill="none" stroke="#122033" strokeWidth="2" />
      <path d="M120 29 v10 M115 34 h10" stroke="#122033" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function AboutWorld() {
  const { t } = useLocale()

  return (
    <section id="about" data-world="about" className="world halftone" aria-labelledby="about-title">
      <div className="wrap">
        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="mono inline-flex h-7 items-center rounded-sm px-2"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                {t.about.index}
              </span>
              <span className="mono" style={{ color: 'var(--muted)' }}>
                {t.hero.kicker}
              </span>
            </div>

            <motion.h1
              id="about-title"
              className="display mt-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {t.hero.name}
            </motion.h1>

            <p className="mt-3 text-lg font-semibold md:text-xl" style={{ color: 'var(--accent)' }}>
              {t.hero.role}
            </p>

            <p className="body-lg prose-measure mt-5" style={{ color: 'var(--muted)' }}>
              {t.hero.lede}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" className="btn btn-solid" onClick={() => scrollToWorld('projects')}>
                {t.hero.cta}
                <ArrowDown size={16} aria-hidden="true" />
              </button>
              <button type="button" className="btn" onClick={() => scrollToWorld('skills')}>
                {t.hero.secondary}
              </button>
            </div>

            <div
              className="mt-8 inline-block max-w-xl px-4 py-3"
              style={{
                background: 'var(--accent-2)',
                border: '2.5px solid var(--fg)',
                boxShadow: '4px 4px 0 var(--fg)',
                transform: 'rotate(-0.6deg)',
              }}
            >
              <p className="m-0 text-[15px] font-semibold leading-snug">{t.hero.takeaway}</p>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {t.hero.facts.map((fact) => (
                <div key={fact.label} className="border-t pt-2" style={{ borderColor: 'var(--hair)' }}>
                  <dt className="mono-sm" style={{ color: 'var(--muted)' }}>
                    {fact.label}
                  </dt>
                  <dd className="m-0 mt-1 text-[15px] font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-5">
            <motion.div
              className="panel-comic relative p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="absolute -right-3 -top-3 grid h-14 w-14 place-items-center rounded-full text-[10px] font-bold uppercase"
                style={{ background: 'var(--sky)', border: '2.5px solid var(--fg)', transform: 'rotate(8deg)' }}
              >
                EG
              </div>
              <div className="rounded-sm p-4" style={{ background: 'var(--sky)', border: '2px solid var(--fg)' }}>
                <span className="mono-sm" style={{ color: 'var(--fg)' }}>
                  {t.about.kicker}
                </span>
                <p className="mt-2 font-mono text-[13px] leading-relaxed" style={{ color: 'var(--fg)' }}>
                  {t.hero.locator}
                </p>
                <div className="mt-3">
                  <Doodle />
                </div>
              </div>
              <p className="mt-4 font-serif text-[19px] leading-snug" style={{ color: 'var(--fg)' }}>
                {t.about.lede}
              </p>
              <div className="mt-4 flex items-center gap-2" style={{ color: 'var(--muted)' }}>
                <ArrowRight size={14} aria-hidden="true" />
                <span className="mono-sm">{t.hero.scrollHint}</span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          <div className="mb-5 flex items-center gap-3">
            <span className="mono" style={{ color: 'var(--muted)' }}>
              {t.about.kicker}
            </span>
            <span className="h-px flex-1" style={{ background: 'var(--hair)' }} />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.about.panels.map((panel, index) => (
              <motion.div
                key={panel.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="panel-comic flex flex-col p-5"
              >
                <span className="mono-sm" style={{ color: 'var(--accent)' }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold leading-tight">{panel.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {panel.body}
                </p>
                <button
                  type="button"
                  onClick={() => scrollToWorld(panel.to)}
                  className="mt-4 inline-flex items-center gap-2 self-start text-sm font-semibold link-underline"
                  style={{ color: 'var(--accent)' }}
                >
                  {panel.linkLabel}
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 max-w-2xl font-serif text-[17px] italic" style={{ color: 'var(--muted)' }}>
            {t.about.note}
          </p>
        </div>
      </div>
    </section>
  )
}
