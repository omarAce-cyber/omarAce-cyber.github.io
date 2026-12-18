import { ArrowUp } from 'lucide-react'
import { useLocale } from '../i18n'
import { profile } from '../data/profile'

export function Footer() {
  const { t } = useLocale()
  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <footer style={{ background: '#0B0B0B', color: '#F5F5F5' }} className="py-10">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="m-0 font-display text-lg font-semibold">{profile.name}</p>
            <p className="m-0 mt-1 text-[13px]" style={{ color: '#A0A0A0' }}>
              {t.footer.built}
            </p>
          </div>
          <p className="m-0 max-w-md text-[13px] leading-relaxed" style={{ color: '#A0A0A0' }}>
            {t.footer.note}
          </p>
          <button
            type="button"
            onClick={toTop}
            className="inline-flex items-center gap-2 self-start rounded-full border px-3 py-2 text-[12px] font-semibold"
            style={{ borderColor: 'rgba(255,255,255,0.25)' }}
          >
            <ArrowUp size={14} aria-hidden="true" />
            {t.ui.backToTop}
          </button>
        </div>
        <div className="mt-6 border-t pt-4 text-[12px]" style={{ borderColor: 'rgba(255,255,255,0.12)', color: '#6f6f6f' }}>
          {t.footer.rights} · {profile.location}
        </div>
      </div>
    </footer>
  )
}
