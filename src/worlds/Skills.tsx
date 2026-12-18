import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLocale } from '../i18n'

export function SkillsWorld() {
  const { t } = useLocale()
  const [openGroup, setOpenGroup] = useState<string | null>(t.skills.groups[0]?.id ?? null)

  return (
    <section
      id="skills"
      data-world="skills"
      className="world newsprint"
      aria-labelledby="skills-title"
    >
      <div className="wrap">
        <header className="mb-10 md:mb-14">
          <div className="flex items-center gap-3">
            <span
              className="mono inline-flex h-7 items-center rounded-sm px-2"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              {t.skills.index}
            </span>
            <span className="mono" style={{ color: 'var(--muted)' }}>
              {t.skills.kicker}
            </span>
            <span className="h-px flex-1" style={{ background: 'var(--hair)', opacity: 0.4 }} />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-12 md:items-end">
            <h2 id="skills-title" className="h2 md:col-span-6">
              {t.skills.title}
            </h2>
            <p className="body-lg prose-measure md:col-span-6" style={{ color: 'var(--muted)', margin: 0 }}>
              {t.skills.lede}
            </p>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {t.skills.groups.map((group, index) => {
            const open = openGroup === group.id
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative p-5 pt-6"
                style={{
                  background: 'var(--panel)',
                  border: '1.5px solid rgba(37,35,30,0.35)',
                  boxShadow: '0 4px 12px rgba(33,28,25,0.10)',
                  transform: index % 2 === 0 ? 'rotate(-0.35deg)' : 'rotate(0.3deg)',
                }}
              >
                <span className="tape" aria-hidden="true" />
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-[22px] font-semibold leading-tight">{group.name}</h3>
                  <span className="mono-sm shrink-0" style={{ color: 'var(--accent)' }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-1 text-[13px] italic" style={{ color: 'var(--muted)' }}>
                  {group.note}
                </p>

                <ul className="mt-4 space-y-0">
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item.name}
                      className="border-t py-2.5"
                      style={{ borderColor: 'rgba(37,35,30,0.14)' }}
                      hidden={!open && itemIndex > 2}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <span className="text-[14px] font-semibold">{item.name}</span>
                        <span
                          className="rounded-sm px-1.5 py-0.5 text-[10px] uppercase tracking-wide"
                          style={{ background: 'var(--manila)', color: 'var(--accent)' }}
                        >
                          {item.appears}
                        </span>
                      </div>
                      <p className="m-0 mt-1 text-[13px] leading-snug" style={{ color: 'var(--muted)' }}>
                        {item.use}
                      </p>
                    </li>
                  ))}
                </ul>

                {group.items.length > 3 ? (
                  <button
                    type="button"
                    onClick={() => setOpenGroup(open ? null : group.id)}
                    aria-expanded={open}
                    className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span style={{ transform: open ? 'rotate(45deg)' : 'none', display: 'inline-block', transition: 'transform 160ms' }}>
                      +
                    </span>
                    {open ? '−' : `+${group.items.length - 3}`}
                  </button>
                ) : null}
              </motion.article>
            )
          })}
        </div>

        <div
          className="mt-12 p-6 md:mt-16 md:p-8"
          style={{ background: 'var(--manila)', border: '1.5px solid rgba(37,35,30,0.3)' }}
        >
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h3 className="font-serif text-[26px] font-semibold leading-tight">{t.skills.explainer.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                {t.skills.explainer.caption}
              </p>
            </div>
            <div className="md:col-span-8">
              <ol className="grid gap-4 sm:grid-cols-3">
                {t.skills.explainer.steps.map((step, index) => (
                  <li key={step.title} className="relative p-4" style={{ background: 'var(--panel)', border: '1px solid rgba(37,35,30,0.2)' }}>
                    <span className="mono-sm" style={{ color: 'var(--accent)' }}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-1 font-display text-[17px] font-semibold">{step.title}</p>
                    <p className="m-0 mt-1 text-[13px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-l-2 pl-3 text-[14px] italic" style={{ borderColor: 'var(--accent)', color: 'var(--muted)' }}>
                {t.skills.explainer.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
