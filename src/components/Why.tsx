import { motion } from 'framer-motion'
import { useCompany } from '../config/CompanyContext'
import type { Copy, Lang } from '../content'
import { displayFont } from '../content'
import { cx } from '../cx'
import { Icon, type IconName } from './Icon'
import { EASE_OUT, Reveal, SpotlightCard } from './Motion'
import { SectionHeading } from './SectionHeading'

const icons: IconName[] = ['bolt', 'route', 'shield', 'wallet', 'map', 'headset']

export function Why({ copy, lang }: { copy: Copy['why']; lang: Lang }) {
  const company = useCompany()
  const govCount = company.governorates[lang].length

  return (
    <section id="why" className="bg-section-why relative overflow-hidden px-4 py-12 sm:px-5 sm:py-20 lg:py-28">
      {/* Frosted daylight mesh + dual drifting aurora orbs */}
      <div aria-hidden="true" className="daylight-dots pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="orb-drift pointer-events-none absolute -end-24 top-10 h-80 w-80 rounded-full bg-signal/9 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="orb-drift-reverse pointer-events-none absolute -start-24 bottom-10 h-80 w-80 rounded-full bg-go/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} lang={lang} />

        {/* Asymmetric Bento Grid */}
        <ul className="mt-8 grid gap-3 sm:mt-12 sm:gap-4 md:grid-cols-12 lg:mt-16">
          {copy.points.map((point, index) => {
            const isHeroBento = index === 0
            const isLiveBento = index === 1
            const isCoverageBento = index === 4
            const isSupportBento = index === 5

            const spanClass = isHeroBento
              ? 'md:col-span-7'
              : isLiveBento
                ? 'md:col-span-5'
                : isSupportBento
                  ? 'md:col-span-12'
                  : 'md:col-span-4'

            return (
              <Reveal key={point.title} delay={index * 0.06} y={24} className={spanClass}>
                <motion.li
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="h-full"
                >
                  <SpotlightCard
                    tone={isHeroBento ? 'dark' : 'light'}
                    className={cx(
                      'group flex h-full flex-col justify-between rounded-2xl p-4 transition-shadow duration-300 sm:rounded-[1.75rem] sm:p-7',
                      isHeroBento
                        ? 'bg-navy text-white shadow-[0_26px_64px_-28px_rgba(6,16,27,0.7)] ring-1 ring-white/10'
                        : 'bg-card text-ink shadow-[0_14px_34px_-24px_rgba(6,16,27,0.22)] ring-1 ring-ink/8 hover:shadow-[0_24px_50px_-24px_rgba(6,16,27,0.26)]',
                      isSupportBento && 'sm:flex-row sm:items-center sm:gap-8',
                    )}
                  >
                    {/* Decorative backdrop for Hero Bento */}
                    {isHeroBento && (
                      <>
                        <div aria-hidden="true" className="map-dots pointer-events-none absolute inset-0 opacity-60" />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-10 -end-10 h-44 w-44 rounded-full bg-signal/25 blur-3xl"
                        />
                      </>
                    )}

                    <div className={cx('relative', isSupportBento && 'flex items-start gap-5 sm:items-center')}>
                      <span
                        className={cx(
                          'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110',
                          isHeroBento
                            ? 'bg-gradient-to-br from-signal to-signal-bright text-white shadow-[0_10px_24px_-8px_color-mix(in_srgb,var(--color-signal)_80%,transparent)]'
                            : isLiveBento
                              ? 'bg-route-soft text-route-deep ring-1 ring-route/20'
                              : index === 2
                                ? 'bg-go-soft text-go-deep ring-1 ring-go/20'
                                : 'bg-signal-soft text-signal-deep ring-1 ring-signal/15',
                        )}
                      >
                        <Icon name={icons[index] ?? 'spark'} className="h-5 w-5" />
                      </span>

                      <div className={cx(!isSupportBento && 'mt-5')}>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className={cx('text-lg font-bold sm:text-xl', displayFont(lang))}>
                            {point.title}
                          </h3>
                          {isCoverageBento && govCount > 0 && (
                            <span className="rounded-full bg-signal-soft px-2.5 py-0.5 font-display text-xs font-extrabold text-signal-deep">
                              {govCount} {copy.coverageUnit}
                            </span>
                          )}
                        </div>
                        <p
                          className={cx(
                            'mt-2 text-sm leading-relaxed',
                            isHeroBento ? 'max-w-md text-white/70' : 'text-mist',
                          )}
                        >
                          {point.body}
                        </p>
                      </div>
                    </div>

                    {isHeroBento && (
                      <div className="relative mt-6 flex items-center gap-3 border-t border-white/10 pt-4 text-xs text-white/75">
                        <span className="pulse-dot h-2 w-2 rounded-full bg-go" />
                        <span className="font-display font-bold text-white" dir="ltr">
                          {company.slaRate ?? '99.4%'} SLA
                        </span>
                        <span className="text-white/40">•</span>
                        <span>{lang === 'ar' ? 'توصيل فائق الدقة والسرعة' : 'Precision on-time dispatch'}</span>
                      </div>
                    )}

                    {isSupportBento && (
                      <div className="relative mt-4 flex shrink-0 items-center gap-2.5 self-start rounded-full border border-go/20 bg-go-soft px-4 py-2 text-xs font-bold text-go-deep sm:mt-0 sm:self-center">
                        <span className="h-2 w-2 rounded-full bg-go" />
                        <span>{lang === 'ar' ? 'فريق الدعم متاح الآن 24/7' : 'Support team online 24/7'}</span>
                      </div>
                    )}
                  </SpotlightCard>
                </motion.li>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
