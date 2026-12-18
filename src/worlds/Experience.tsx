import { motion } from 'framer-motion'
import { useLocale } from '../i18n'

export function ExperienceWorld() {
  const { t } = useLocale()

  return (
    <section
      id="experience"
      data-world="experience"
      className="world"
      aria-labelledby="experience-title"
    >
      <div className="wrap">
        <header className="mb-10 md:mb-14">
          <div className="flex items-center gap-3">
            <span
              className="mono inline-flex h-7 items-center rounded-sm px-2"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              {t.experience.index}
            </span>
            <span className="mono" style={{ color: 'var(--muted)' }}>
              {t.experience.kicker}
            </span>
            <span className="h-px flex-1" style={{ background: 'var(--hair)' }} />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-12 md:items-end">
            <h2 id="experience-title" className="h2 md:col-span-6">
              {t.experience.title}
            </h2>
            <p className="body-lg prose-measure md:col-span-6" style={{ color: 'var(--muted)', margin: 0 }}>
              {t.experience.lede}
            </p>
          </div>
        </header>

        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4"
          >
            <div className="p-5" style={{ background: 'var(--panel)', border: '1px solid var(--hair)' }}>
              <span className="mono-sm" style={{ color: 'var(--accent)' }}>
                {t.experience.lead.dept}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">{t.experience.lead.org}</h3>
              <p className="mt-1 text-[14px]" style={{ color: 'var(--muted)' }}>
                {t.experience.lead.place}
              </p>
              <dl className="mt-4 space-y-2 border-t pt-3" style={{ borderColor: 'var(--hair)' }}>
                <div>
                  <dt className="mono-sm" style={{ color: 'var(--muted)' }}>
                    {t.ui.role}
                  </dt>
                  <dd className="m-0 text-[15px] font-medium">{t.experience.lead.role}</dd>
                </div>
              </dl>
              <p className="mt-4 border-t pt-3 text-[13px] leading-relaxed" style={{ borderColor: 'var(--hair)', color: 'var(--muted)' }}>
                {t.experience.note}
              </p>
            </div>
          </motion.div>

          <div className="md:col-span-8">
            <p className="body-lg m-0 max-w-2xl" style={{ color: 'var(--fg)' }}>
              {t.experience.lead.summary}
            </p>

            <ol className="mt-8 relative" style={{ borderInlineStart: '1px solid var(--rail)' }}>
              {t.experience.groups.map((group, index) => (
                <motion.li
                  key={group.title}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="relative ps-6 pb-6 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 h-2.5 w-2.5 rounded-full"
                    style={{ background: 'var(--bg)', border: '2px solid var(--rail)', insetInlineStart: '-5px' }}
                  />
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="mono-sm" style={{ color: 'var(--accent)' }}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h4 className="m-0 text-[16px] font-semibold">{group.title}</h4>
                  </div>
                  <p className="m-0 mt-1 max-w-2xl text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {group.body}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
