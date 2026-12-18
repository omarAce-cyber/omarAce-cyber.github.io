import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Globe, Menu, X } from 'lucide-react'
import { useLocale } from '../i18n'
import { scrollToWorld } from '../lib/scroll'
import type { WorldId } from '../data/worlds'
import type { NavKey } from '../content/types'

const order: WorldId[] = ['about', 'skills', 'projects', 'experience', 'education', 'contact']

export function WorldNav({ activeWorld }: { activeWorld: WorldId }) {
  const { t, toggleLocale, locale } = useLocale()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const go = (id: WorldId) => {
    setOpen(false)
    if (!onHome) {
      window.location.hash = '#/'
      window.setTimeout(() => scrollToWorld(id), 60)
      return
    }
    scrollToWorld(id)
  }

  const dark = activeWorld === 'projects'

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
      style={{
        background: dark ? 'rgba(9,9,9,0.86)' : 'rgba(255,255,255,0.86)',
        color: dark ? '#F5F5F5' : '#122033',
        borderBottom: `1px solid ${dark ? 'rgba(255,255,255,0.10)' : 'rgba(18,32,51,0.12)'}`,
        backdropFilter: 'blur(10px)',
      }}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          aria-label={t.nav.home}
        >
          <span
            className="grid h-7 w-7 place-items-center rounded-sm text-[11px] font-bold"
            style={{ background: '#E50914', color: '#fff' }}
          >
            OMZ
          </span>
          <span className="hidden sm:inline">Omar Mostafa Zaki</span>
        </Link>

        <nav aria-label={t.nav.menu} className="hidden items-center gap-1 md:flex">
          {order.map((id, index) => {
            const isActive = activeWorld === id && onHome
            return (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                aria-current={isActive ? 'true' : undefined}
                className="mono-sm rounded px-2.5 py-2 transition-opacity"
                style={{
                  opacity: isActive ? 1 : 0.62,
                  borderBottom: isActive ? '2px solid #E50914' : '2px solid transparent',
                }}
              >
                <span className="opacity-50">{String(index + 1).padStart(2, '0')}</span>{' '}
                {t.nav[id as NavKey]}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition hover:opacity-80"
            style={{ borderColor: dark ? 'rgba(255,255,255,0.28)' : 'rgba(18,32,51,0.22)' }}
            aria-label={`${t.ui.languageToggle}: ${t.ui.languageTarget}`}
            lang={locale === 'en' ? 'ar' : 'en'}
          >
            <Globe size={14} aria-hidden="true" />
            <span>{t.ui.languageTarget}</span>
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border md:hidden"
            style={{ borderColor: dark ? 'rgba(255,255,255,0.28)' : 'rgba(18,32,51,0.22)' }}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          className="md:hidden"
          style={{ borderTop: `1px solid ${dark ? 'rgba(255,255,255,0.12)' : 'rgba(18,32,51,0.12)'}` }}
        >
          <div className="wrap grid gap-1 py-3">
            {order.map((id, index) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                className="flex items-center justify-between rounded px-2 py-3 text-start text-sm"
              >
                <span>{t.nav[id as NavKey]}</span>
                <span className="mono-sm opacity-50">{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}
