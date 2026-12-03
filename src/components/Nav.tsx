import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import type { Copy, Lang } from '../content'
import { cx } from '../cx'
import { Icon } from './Icon'
import { Mark } from './Mark'
import { EASE_OUT } from './Motion'
import { btnBase, btnPrimary } from './styles'

export function Nav({
  copy,
  lang,
  setLang,
  variant = 'hero',
}: {
  copy: Copy
  lang: Lang
  setLang: (lang: Lang) => void
  variant?: 'hero' | 'dark'
}) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  const sectionIds = copy.nav.links.map((link) => link.href).join(' ')

  useEffect(() => {
    const links = sectionIds.split(' ')
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const probe = Math.round(window.innerHeight * 0.28)
      const visible = links
        .map((href) => {
          const section = document.querySelector(href)
          if (!section) return null
          const rect = section.getBoundingClientRect()
          return { href, top: rect.top, bottom: rect.bottom }
        })
        .filter((section): section is { href: string; top: number; bottom: number } => section !== null)
        .filter((section) => section.top <= probe && section.bottom > probe)
        .sort((a, b) => b.top - a.top)
      setActive(visible[0]?.href ?? '')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sectionIds])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)
  const isLightMode = variant === 'hero' && scrolled && !open

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2.5 pt-2.5 sm:px-5 sm:pt-3.5">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-white"
      >
        {copy.nav.skip}
      </a>

      <motion.div
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className={cx(
          'mx-auto flex h-12 max-w-6xl items-center justify-between gap-2 rounded-full border ps-2.5 pe-1.5 transition-all duration-300 sm:h-15 sm:gap-3 sm:ps-4 sm:pe-2',
          isLightMode
            ? 'border-ink/10 bg-white/92 text-ink shadow-[0_14px_38px_-18px_rgba(6,16,27,0.28)] backdrop-blur-xl'
            : 'border-white/12 bg-[#071424]/78 text-white shadow-[0_18px_44px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl',
        )}
      >
        <a href="#top" className="group flex items-center gap-2 sm:gap-2.5" onClick={close}>
          <span
            className={cx(
              'flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9',
              isLightMode ? 'bg-navy text-white' : 'bg-white/10 text-white ring-1 ring-white/15',
            )}
          >
            <Mark className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span
            className={cx(
              'whitespace-nowrap text-sm font-extrabold sm:text-base',
              lang === 'en' && 'font-display tracking-tight',
            )}
          >
            {copy.nav.brand}
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
          {copy.nav.links.map((link) => {
            const isActive = active === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={cx(
                  'relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                  isLightMode
                    ? isActive
                      ? 'text-ink'
                      : 'text-mist hover:text-ink'
                    : isActive
                      ? 'text-white'
                      : 'text-white/70 hover:text-white',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={cx(
                      'absolute inset-0 -z-10 rounded-full',
                      isLightMode ? 'bg-canvas-deep/80' : 'bg-white/12 ring-1 ring-white/15',
                    )}
                  />
                )}
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className={cx(
              'relative flex items-center rounded-full border p-0.5 text-xs font-bold',
              isLightMode ? 'border-line bg-canvas' : 'border-white/12 bg-white/6',
            )}
          >
            {(['ar', 'en'] as const).map((code) => {
              const selected = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  className={cx(
                    'relative z-10 rounded-full px-2.5 py-1.5 transition-colors',
                    code === 'en' && 'font-display',
                    selected
                      ? isLightMode
                        ? 'text-white'
                        : 'text-ink'
                      : isLightMode
                        ? 'text-mist hover:text-ink'
                        : 'text-white/70 hover:text-white',
                  )}
                  aria-pressed={selected}
                  aria-label={code === 'ar' ? copy.nav.langArLabel : copy.nav.langEnLabel}
                  onClick={() => setLang(code)}
                >
                  {selected && (
                    <motion.span
                      layoutId="lang-switch-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={cx(
                        'absolute inset-0 -z-10 rounded-full',
                        isLightMode ? 'bg-ink' : 'bg-white',
                      )}
                    />
                  )}
                  {code === 'ar' ? copy.nav.langAr : copy.nav.langEn}
                </button>
              )
            })}
          </div>

          <Link
            to={`/${lang}/login`}
            className={cx(
              btnBase,
              btnPrimary,
              'hidden whitespace-nowrap rounded-full px-4 py-2.5 sm:inline-flex',
            )}
          >
            <Icon name="user" className="h-4 w-4" />
            {copy.nav.login}
          </Link>

          <button
            type="button"
            className={cx(
              'inline-flex h-9 w-9 items-center justify-center rounded-full border transition sm:h-10 sm:w-10 xl:hidden',
              isLightMode
                ? 'border-line bg-white text-ink hover:bg-canvas'
                : 'border-white/15 bg-white/8 text-white hover:bg-white/14',
            )}
            aria-expanded={open}
            aria-label={open ? copy.nav.close : copy.nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h10M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="mx-auto mt-2.5 max-w-6xl rounded-3xl border border-white/12 bg-[#081626]/96 p-3.5 text-white shadow-2xl backdrop-blur-2xl xl:hidden"
            aria-label="Mobile"
          >
            <ul className="grid gap-1">
              {copy.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={close}
                    aria-current={active === link.href ? 'true' : undefined}
                    className={cx(
                      'flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition',
                      active === link.href
                        ? 'bg-white/12 text-white'
                        : 'text-white/75 hover:bg-white/8 hover:text-white',
                    )}
                  >
                    {link.label}
                    <Icon name="arrow" className="h-4 w-4 text-signal" />
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to={`/${lang}/login`}
              onClick={close}
              className={cx(btnBase, btnPrimary, 'mt-3 w-full rounded-2xl px-4 py-3.5')}
            >
              <Icon name="user" className="h-4 w-4" />
              {copy.nav.login}
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
