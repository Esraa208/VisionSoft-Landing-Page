import type { Copy, Lang } from '../content'
import { cx } from '../cx'
import { Icon } from './Icon'
import { Mark } from './Mark'

function Heading({ title }: { title: string }) {
  return <p className="text-sm font-extrabold tracking-wide text-white">{title}</p>
}

export function Footer({ copy, lang }: { copy: Copy; lang: Lang }) {
  // Commented out from Footer quick links: { href: '#register', label: 'التسجيل' }
  const quickLinks = copy.nav.links.filter((link) => link.href !== '#register')

  const hasAndroid = Boolean(copy.hero.apps.androidHref)
  const hasIos = Boolean(copy.hero.apps.iosHref)
  const hasApps = hasAndroid || hasIos

  const hasEmail = Boolean(copy.contact.studioEmail)
  const hasWhatsapp = Boolean(copy.contact.whatsappPhone)
  const hasPhone = Boolean(copy.contact.callPhone.display && copy.contact.callPhone.href)
  const hasAnyContact = hasEmail || hasWhatsapp || hasPhone

  const desktopColsClass =
    hasApps && hasAnyContact
      ? 'lg:grid-cols-[1.2fr_0.75fr_0.95fr_1.15fr]'
      : hasApps || hasAnyContact
        ? 'lg:grid-cols-[1.2fr_0.9fr_1.15fr]'
        : 'lg:grid-cols-2'

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* Accent gradient beam */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-r from-transparent via-signal to-transparent opacity-85"
      />
      <div aria-hidden="true" className="map-dots pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-14 lg:py-16">
        <div className={cx('grid gap-7 sm:grid-cols-2 sm:gap-9 lg:gap-8 xl:gap-10', desktopColsClass)}>
          {/* Column 1: Brand, Status & Social */}
          <div className="flex flex-col">
            <div>
              <a href="#top" className="group inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 text-white ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
                  <Mark className="h-6 w-6" />
                </span>
                <span className={cx('text-lg font-extrabold text-white', lang === 'en' && 'font-display tracking-tight')}>
                  {copy.nav.brand}
                </span>
              </a>
              <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-white/70">{copy.footer.blurb}</p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-go/25 bg-go/10 px-3.5 py-1.5 text-xs font-semibold text-white/90">
                <span className="pulse-dot h-2 w-2 rounded-full bg-go" />
                <span>{lang === 'ar' ? 'جميع مراكز التوزيع تعمل الآن' : 'All dispatch hubs operational'}</span>
              </div>
            </div>

            {copy.footer.social.length > 0 && (
              <div className="mt-6 lg:mt-auto lg:pt-5">
                <Heading title={copy.footer.socialTitle} />
                <ul className="mt-3 flex flex-wrap items-center gap-2.5">
                  {copy.footer.social.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={item.label}
                        title={item.label}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-navy/80 text-white/90 shadow-sm transition hover:-translate-y-0.5 hover:border-signal/60 hover:bg-signal/15 hover:text-white"
                      >
                        <Icon name={item.icon} className="h-5 w-5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <nav aria-label="Footer" className="flex flex-col">
            <Heading title={copy.footer.linksTitle} />
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 lg:flex lg:flex-1 lg:flex-col lg:justify-between lg:gap-0">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-signal/70 transition group-hover:scale-125 group-hover:bg-signal" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Unified App Download (shown only if company has apps) */}
          {hasApps && (
            <div className="flex flex-col">
              <Heading title={copy.footer.appsTitle} />
              <div className="mt-4 flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-signal/20 text-signal-bright ring-1 ring-signal/30">
                  <Icon name="phone" className="h-4 w-4" />
                </span>
                <p className="text-sm font-bold text-white">{copy.hero.apps.title}</p>
              </div>

              <div
                className={cx(
                  'mt-3.5 grid gap-2.5 lg:mt-auto lg:grid-cols-1 lg:pt-4',
                  hasAndroid && hasIos ? 'grid-cols-2' : 'grid-cols-1',
                )}
              >
                {hasAndroid && (
                  <a
                    href={copy.hero.apps.androidHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${copy.hero.apps.title} - ${copy.hero.apps.androidLabel}`}
                    className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/16 bg-navy/85 px-3 py-2.5 text-start text-white shadow-sm transition hover:-translate-y-0.5 hover:border-go/55 hover:bg-navy lg:justify-start lg:gap-3 lg:px-4 lg:py-3"
                  >
                    <Icon name="android" className="h-4 w-4 shrink-0 text-go lg:h-5 lg:w-5" />
                    <span className="leading-tight">
                      <span className="block text-[10px] text-white/65 lg:text-[11px]">
                        {copy.hero.apps.androidSub}
                      </span>
                      <span className="block font-display text-xs font-bold text-white lg:text-sm">
                        {copy.hero.apps.androidLabel}
                      </span>
                    </span>
                  </a>
                )}
                {hasIos && (
                  <a
                    href={copy.hero.apps.iosHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${copy.hero.apps.title} - ${copy.hero.apps.iosLabel}`}
                    className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/16 bg-navy/85 px-3 py-2.5 text-start text-white shadow-sm transition hover:-translate-y-0.5 hover:border-white/45 hover:bg-navy lg:justify-start lg:gap-3 lg:px-4 lg:py-3"
                  >
                    <Icon name="apple" className="h-4 w-4 shrink-0 text-white lg:h-5 lg:w-5" />
                    <span className="leading-tight">
                      <span className="block text-[10px] text-white/65 lg:text-[11px]">{copy.hero.apps.iosSub}</span>
                      <span className="block font-display text-xs font-bold text-white lg:text-sm">
                        {copy.hero.apps.iosLabel}
                      </span>
                    </span>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Column 4 (or 3 if no apps): Contact Cards */}
          {hasAnyContact && (
            <div className="flex flex-col">
              <Heading title={copy.footer.contactTitle} />
              <ul className="mt-4 flex flex-1 flex-col justify-between gap-3">
                {hasEmail && (
                  <li>
                    <a
                      href={`mailto:${copy.contact.studioEmail}`}
                      className="flex items-center gap-3 rounded-2xl border border-white/14 bg-navy/80 px-3.5 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-signal/50"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-signal/20 text-signal-bright ring-1 ring-signal/30">
                        <Icon name="mail" className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-medium text-white/65">{copy.contact.emailLabel}</span>
                        <span dir="ltr" className="block truncate text-xs font-bold text-white sm:text-sm">
                          {copy.contact.studioEmail}
                        </span>
                      </span>
                    </a>
                  </li>
                )}
                {hasWhatsapp && (
                  <li>
                    <a
                      href={`https://wa.me/${copy.contact.whatsappPhone}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-2xl border border-white/14 bg-navy/80 px-3.5 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-go/50"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-go/20 text-go ring-1 ring-go/30">
                        <Icon name="chat" className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-medium text-white/65">
                          {copy.contact.whatsappLabel}
                        </span>
                        <span dir="ltr" className="block font-display text-xs font-semibold text-white">
                          +{copy.contact.whatsappPhone}
                        </span>
                      </span>
                    </a>
                  </li>
                )}
                {hasPhone && (
                  <li>
                    <a
                      href={copy.contact.callPhone.href}
                      className="flex items-center gap-3 rounded-2xl border border-white/14 bg-navy/80 px-3.5 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-route/50"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-route/20 text-route ring-1 ring-route/30">
                        <Icon name="call" className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-medium text-white/65">{copy.contact.callLabel}</span>
                        <span dir="ltr" className="block font-display text-xs font-semibold text-white">
                          {copy.contact.callPhone.display}
                        </span>
                      </span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <p className="mt-12 border-t border-white/12 pt-6 text-center text-xs text-white/55">{copy.footer.rights}</p>
      </div>
    </footer>
  )
}
