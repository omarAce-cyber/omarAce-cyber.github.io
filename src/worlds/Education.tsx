import { motion } from 'framer-motion'
import { GraduationCap, Award, BookOpen } from 'lucide-react'
import { useLocale } from '../i18n'

const icons = [GraduationCap, BookOpen, Award]

export function EducationWorld() {
  const { t } = useLocale()

  return (
    <section
      id="education"
      data-world="education"
      className="world"
      aria-labelledby="education-title"
    >
      <div className="wrap">
        <header className="mb-10 md:mb-14">
          <div className="flex items-center gap-3">
            <span
              className="mono inline-flex h-7 items-center rounded-sm px-2"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              {t.education.index}
            </span>
            <span className="mono" style={{ color: 'var(--muted)' }}>
              {t.education.kicker}
            </span>
            <span className="h-px flex-1" style={{ background: 'var(--hair)' }} />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-12 md:items-end">
            <h2 id="education-title" className="h2 md:col-span-6">
              {t.education.title}
            </h2>
            <p className="body-lg prose-measure md:col-span-6" style={{ color: 'var(--muted)', margin: 0 }}>
              {t.education.lede}
            </p>
          </div>
        </header>

        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {t.education.folders.map((folder, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.article
                key={folder.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-6 p-5 pt-7"
                style={{
                  background: 'var(--panel)',
                  border: '1px solid var(--hair)',
                  boxShadow: '0 4px 12px rgba(33,28,25,0.06)',
                }}
              >
                <span className="folder-tab" aria-hidden="true" />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-[22px] font-semibold leading-tight">{folder.name}</h3>
                    <p className="m-0 mt-1 text-[13px] font-medium" style={{ color: 'var(--accent)' }}>
                      {folder.inst}
                    </p>
                  </div>
                  <Icon size={22} aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                </div>
                <p className="mono-sm mt-3" style={{ color: 'var(--muted)' }}>
                  {folder.focus}
                </p>
                <p className="mt-3 border-t pt-3 text-[14px] leading-relaxed" style={{ borderColor: 'var(--hair)', color: 'var(--muted)' }}>
                  {folder.note}
                </p>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid gap-6 p-6 md:mt-16 md:grid-cols-12 md:p-8"
          style={{ background: 'var(--accent-2)', border: '1px solid var(--hair)' }}
        >
          <div className="md:col-span-6">
            <span className="mono-sm" style={{ color: 'var(--accent)' }}>
              {t.education.index} / 02
            </span>
            <h3 className="mt-2 font-serif text-[26px] font-semibold leading-tight">{t.education.record.title}</h3>
            <p className="mt-3 max-w-prose text-[14px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              {t.education.record.body}
            </p>
          </div>
          <div className="md:col-span-6">
            <ul className="space-y-2">
              {t.education.record.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-[14px] leading-snug">
                  <span aria-hidden="true" className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--accent)' }} />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t pt-3 text-[13px] italic" style={{ borderColor: 'rgba(48,41,77,0.2)', color: 'var(--muted)' }}>
              {t.education.record.note}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
