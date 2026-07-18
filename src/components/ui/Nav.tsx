import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { SupportedLang } from '@/lib/i18n'

const links = [
  { to: '/', key: 'exhibition' as const },
  { to: '/culture', key: 'culture' as const },
  { to: '/map', key: 'map' as const },
  { to: '/visit', key: 'visit' as const },
  { to: '/school', key: 'school' as const },
  { to: '/guide', key: 'guide' as const },
]

export function Nav() {
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const lang = (i18n.resolvedLanguage ?? 'zh') as SupportedLang

  const setLang = (l: SupportedLang) => {
    void i18n.changeLanguage(l)
  }

  return (
    <header
      className="sticky top-0 z-40 bg-[color-mix(in_srgb,var(--wood-deep)_86%,transparent)] backdrop-blur
                       border-b border-b-[rgba(0,0,0,0.45)]
                       shadow-[0_1px_0_rgba(232,220,200,0.14)]"
    >
      <nav className="mx-auto max-w-[1120px] flex items-center justify-between px-6 h-16">
        <NavLink to="/" className="font-['Fraunces'] font-semibold text-[var(--clay)] tracking-wide">
          Tjuwabar <span className="font-['Noto_Serif_TC'] font-black">{t('nav.brand')}</span>
        </NavLink>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.to} className="relative">
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `text-[15px] transition-colors duration-[180ms] ${
                    isActive ? 'text-[var(--clay)]' : 'text-[var(--clay-dim)] hover:text-[var(--clay)]'
                  }`
                }
              >
                {({ isActive }: { isActive: boolean }) => (
                  <>
                    {t(`nav.${l.key}`)}
                    {isActive && (
                      <span
                        aria-hidden
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-[5px] w-[5px] rounded-full bg-[var(--millet-gold)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden md:block text-[13px] tracking-[0.12em] text-[var(--clay-dim)]">
            <button
              onClick={() => setLang('zh')}
              aria-pressed={lang === 'zh'}
              className={lang === 'zh' ? 'text-[var(--clay)]' : 'hover:text-[var(--clay)]'}
            >
              {t('nav.langZh')}
            </button>
            <span aria-hidden className="mx-2">
              ·
            </span>
            <button
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={lang === 'en' ? 'text-[var(--clay)]' : 'hover:text-[var(--clay)]'}
            >
              {t('nav.langEn')}
            </button>
          </div>

          <button
            type="button"
            className="md:hidden text-[var(--clay)]"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'close menu' : 'open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M3 6H21" stroke="currentColor" strokeWidth="1.5" />
              <path d="M3 12H21" stroke="currentColor" strokeWidth="1.5" />
              <path d="M3 18H21" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-30 bg-[var(--wood-deep)] px-6 py-8">
          <ul className="flex flex-col gap-6">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `relative text-[1.35rem] font-['Noto_Serif_TC'] font-black ${
                      isActive ? 'text-[var(--clay)]' : 'text-[var(--clay-dim)]'
                    }`
                  }
                >
                  {({ isActive }: { isActive: boolean }) => (
                    <>
                      {t(`nav.${l.key}`)}
                      {isActive && (
                        <span
                          aria-hidden
                          className="ml-3 inline-block h-[6px] w-[6px] rounded-full bg-[var(--millet-gold)]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-[13px] tracking-[0.12em] text-[var(--clay-dim)]">
            <button
              onClick={() => setLang('zh')}
              aria-pressed={lang === 'zh'}
              className={lang === 'zh' ? 'text-[var(--clay)]' : ''}
            >
              {t('nav.langZh')}
            </button>
            <span aria-hidden className="mx-2">
              ·
            </span>
            <button
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={lang === 'en' ? 'text-[var(--clay)]' : ''}
            >
              {t('nav.langEn')}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
