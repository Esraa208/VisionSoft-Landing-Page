import type { Copy, Lang } from '../content'
import { cx } from '../cx'
import { Icon } from './Icon'
import { Mark } from './Mark'

export function Footer({ copy, lang }: { copy: Copy; lang: Lang }) {
  return (
    <footer className="relative overflow-hidden bg-[#050d17] text-white">
      {/* Accent gradient beam */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-r from-transparent via-signal to-transparent opacity-80"
      />
      <div aria-hidden="true" className="map-dots pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-14 lg:py-16">
        <div className="grid gap-7 sm:gap-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-12">
          <div>
            <a href="#top" className="group inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
                <Mark className="h-6 w-6" />
              </span>
              <span className={cx('text-lg font-extrabold', lang === 'en' && 'font-display tracking-tight')}>
                {copy.nav.brand}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">{copy.footer.blurb}</p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/75">
              <span className="pulse-dot h-2 w-2 rounded-full bg-go" />
              <span>{lang === 'ar' ? 'جميع مراكز التوزيع تعمل الآن' : 'All dispatch hubs operational'}</span>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-wider text-white/40">{copy.footer.linksTitle}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {copy.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-sm text-white/70 transition hover:text-signal-bright"
                  >
                    <span className="h-1 w-1 rounded-full bg-signal/60" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white/40">{copy.footer.contactTitle}</p>
            <ul className="mt-4 grid gap-3">
              <li>
                <a
                  href={`mailto:${copy.contact.studioEmail}`}
                  className="glass-dark flex items-center gap-3 rounded-2xl px-3.5 py-3 transition hover:-translate-y-0.5 hover:border-signal/35"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-signal/15 text-signal-bright">
                    <Icon name="mail" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] text-white/45">{copy.contact.emailLabel}</span>
                    <span dir="ltr" className="block truncate text-sm font-semibold text-white/90">
                      {copy.contact.studioEmail}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${copy.contact.whatsappPhone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-dark flex items-center gap-3 rounded-2xl px-3.5 py-3 transition hover:-translate-y-0.5 hover:border-go/35"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-go/15 text-go">
                    <Icon name="chat" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] text-white/45">{copy.contact.whatsappLabel}</span>
                    <span dir="ltr" className="block text-sm font-semibold text-white/90">
                      +{copy.contact.whatsappPhone}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/40">{copy.footer.rights}</p>
      </div>
    </footer>
  )
}
