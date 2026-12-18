import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Mail, Phone, ArrowUpRight } from 'lucide-react'
import { useLocale } from '../i18n'
import { contactLinks, profile } from '../data/profile'

export function ContactWorld() {
  const { t } = useLocale()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [composed, setComposed] = useState<string | null>(null)
  const [copied, setCopied] = useState<'phone' | 'email' | 'message' | null>(null)

  const copy = async (value: string, key: 'phone' | 'email' | 'message') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied(null), 1800)
    } catch {
      setCopied(null)
    }
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next: { name?: string; email?: string; message?: string } = {}
    if (!form.name.trim()) next.name = t.contact.required
    if (!form.message.trim()) next.message = t.contact.required
    if (!form.email.trim()) next.email = t.contact.required
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = t.contact.invalidEmail
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setComposed(null)
      return
    }
    const subject = `${form.name.trim()} — portfolio`
    const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`
    setComposed(`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
  }

  return (
    <section
      id="contact"
      data-world="contact"
      className="world"
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <header className="mb-10 md:mb-14">
          <div className="flex items-center gap-3">
            <span
              className="mono inline-flex h-7 items-center rounded-sm px-2"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              {t.contact.index}
            </span>
            <span className="mono" style={{ color: 'var(--muted)' }}>
              {t.contact.kicker}
            </span>
            <span className="h-px flex-1" style={{ background: 'var(--hair)' }} />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-12 md:items-end">
            <h2 id="contact-title" className="h2 md:col-span-6">
              {t.contact.title}
            </h2>
            <p className="body-lg prose-measure md:col-span-6" style={{ color: 'var(--muted)', margin: 0 }}>
              {t.contact.lede}
            </p>
          </div>
        </header>

        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <p className="max-w-xl font-display text-2xl font-semibold leading-snug">{t.contact.invite}</p>

            <form onSubmit={submit} noValidate className="mt-6 space-y-4">
              <h3 className="mono" style={{ color: 'var(--accent)' }}>
                {t.contact.formTitle}
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-1 block text-[13px] font-medium">
                    {t.contact.name}
                  </label>
                  <input
                    id="cf-name"
                    type="text"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder={t.contact.namePh}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'cf-name-error' : undefined}
                    className="w-full rounded-lg px-3 py-2.5 text-[15px] outline-none"
                    style={{
                      background: 'var(--panel)',
                      border: `1.5px solid ${errors.name ? '#B73539' : 'var(--hair)'}`,
                      color: 'var(--fg)',
                    }}
                  />
                  {errors.name ? (
                    <p id="cf-name-error" className="mt-1 text-[12px]" style={{ color: '#B73539' }}>
                      {errors.name}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-1 block text-[13px] font-medium">
                    {t.contact.email}
                  </label>
                  <input
                    id="cf-email"
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    placeholder={t.contact.emailPh}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'cf-email-error' : undefined}
                    className="w-full rounded-lg px-3 py-2.5 text-[15px] outline-none"
                    style={{
                      background: 'var(--panel)',
                      border: `1.5px solid ${errors.email ? '#B73539' : 'var(--hair)'}`,
                      color: 'var(--fg)',
                    }}
                  />
                  {errors.email ? (
                    <p id="cf-email-error" className="mt-1 text-[12px]" style={{ color: '#B73539' }}>
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="cf-message" className="mb-1 block text-[13px] font-medium">
                  {t.contact.message}
                </label>
                <textarea
                  id="cf-message"
                  rows={4}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  placeholder={t.contact.messagePh}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'cf-message-error' : undefined}
                  className="w-full resize-y rounded-lg px-3 py-2.5 text-[15px] outline-none"
                  style={{
                    background: 'var(--panel)',
                    border: `1.5px solid ${errors.message ? '#B73539' : 'var(--hair)'}`,
                    color: 'var(--fg)',
                  }}
                />
                {errors.message ? (
                  <p id="cf-message-error" className="mt-1 text-[12px]" style={{ color: '#B73539' }}>
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button type="submit" className="btn btn-accent">
                  {t.contact.send}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
                <p className="m-0 max-w-sm text-[12px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {t.contact.formNote}
                </p>
              </div>

              <div aria-live="polite">
                {composed ? (
                  <div
                    className="mt-2 rounded-lg p-4"
                    style={{ background: 'var(--accent-2)', border: '1.5px solid var(--accent)' }}
                  >
                    <p className="m-0 text-[14px] font-semibold">{t.contact.formReady}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <a href={composed} className="btn btn-solid" style={{ background: 'var(--accent)', borderColor: 'var(--accent)', color: '#fff' }}>
                        <Mail size={16} aria-hidden="true" />
                        {t.contact.send}
                      </a>
                      <button
                        type="button"
                        className="btn"
                        onClick={() =>
                          copy(
                            `${form.message}\n\n${form.name}\n${form.email}`,
                            'message',
                          )
                        }
                      >
                        {copied === 'message' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                        {copied === 'message' ? t.contact.copied : t.contact.copy}
                      </button>
                    </div>
                    <p className="m-0 mt-2 text-[12px]" style={{ color: 'var(--muted)' }}>
                      {t.contact.formFallback}
                    </p>
                  </div>
                ) : null}
              </div>
            </form>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <div className="rounded-2xl p-5" style={{ background: 'var(--panel)', border: '1px solid var(--hair)' }}>
              <span className="mono-sm" style={{ color: 'var(--accent)' }}>
                {t.contact.direct}
              </span>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--hair)' }}>
                  <div className="min-w-0">
                    <p className="mono-sm m-0" style={{ color: 'var(--muted)' }}>
                      {t.contact.phoneLabel}
                    </p>
                    <a href={contactLinks.phone.href} className="link-underline mt-0.5 inline-flex items-center gap-2 text-[15px] font-medium" dir="ltr">
                      <Phone size={14} aria-hidden="true" />
                      {contactLinks.phone.display}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(profile.phoneIntl, 'phone')}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border"
                    style={{ borderColor: 'var(--hair)', color: 'var(--fg)' }}
                    aria-label={`${t.contact.copy} ${t.contact.phoneLabel}`}
                  >
                    {copied === 'phone' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="mono-sm m-0" style={{ color: 'var(--muted)' }}>
                      {t.contact.emailLabel}
                    </p>
                    <a
                      href={contactLinks.email.href}
                      className="link-underline mt-0.5 inline-flex items-center gap-2 break-all text-[15px] font-medium"
                      dir="ltr"
                    >
                      <Mail size={14} aria-hidden="true" />
                      {contactLinks.email.display}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(profile.email, 'email')}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border"
                    style={{ borderColor: 'var(--hair)', color: 'var(--fg)' }}
                    aria-label={`${t.contact.copy} ${t.contact.emailLabel}`}
                  >
                    {copied === 'email' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  </button>
                </div>
              </div>

              <p className="mt-4 border-t pt-3 text-[12px] leading-relaxed" style={{ borderColor: 'var(--hair)', color: 'var(--muted)' }}>
                {profile.location}
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
