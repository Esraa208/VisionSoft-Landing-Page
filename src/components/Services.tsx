import { motion } from 'framer-motion'
import type { Copy, Lang } from '../content'
import { displayFont } from '../content'
import { cx } from '../cx'
import { Icon, type IconName } from './Icon'
import { EASE_OUT, Reveal, SpotlightCard } from './Motion'
import { SectionHeading } from './SectionHeading'
import { arrowNudge } from './styles'

const icons: IconName[] = ['box', 'pin', 'bolt', 'warehouse']

export function Services({ copy, lang }: { copy: Copy['services']; lang: Lang }) {
  const [featured, ...rest] = copy.items

  return (
    <section id="services" className="bg-section-services relative overflow-hidden px-4 py-12 sm:px-5 sm:py-20 lg:py-28">
      {/* Architectural curved contour watermark + corner glow wash */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 560"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.45]"
      >
        <path
          d="M-80 420 C 260 280, 560 490, 960 320 S 1340 160, 1520 260"
          stroke="rgba(10,27,46,0.06)"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />
        <path
          d="M-60 190 C 310 340, 680 120, 1040 240 S 1360 390, 1520 310"
          stroke="rgba(255,84,18,0.08)"
          strokeWidth="1.5"
          strokeDasharray="4 12"
        />
      </svg>
      <div
        aria-hidden="true"
        className="orb-drift pointer-events-none absolute -start-28 top-16 h-80 w-80 rounded-full bg-route/9 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="orb-drift-reverse pointer-events-none absolute -end-28 bottom-12 h-80 w-80 rounded-full bg-signal/9 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} lang={lang} />

        <div className="mt-8 grid gap-3.5 sm:mt-12 sm:gap-5">
          {/* Flagship Full-Width Logistics Card */}
          {featured && (
            <Reveal y={26}>
              <SpotlightCard
                tone="dark"
                className="group relative overflow-hidden rounded-3xl bg-navy p-5 text-white shadow-[0_30px_80px_-32px_rgba(6,16,27,0.78)] ring-1 ring-white/10 sm:rounded-[2rem] sm:p-10"
              >
                <div aria-hidden="true" className="map-dots pointer-events-none absolute inset-0 opacity-60" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-20 -top-20 h-72 w-72 rounded-full bg-signal/25 blur-3xl transition-transform duration-700 group-hover:scale-125"
                />
                <Icon
                  name="box"
                  className="pointer-events-none absolute -bottom-10 -end-6 h-56 w-56 text-white/[0.06] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-105"
                />

                <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-signal to-signal-bright text-white shadow-[0_12px_28px_-8px_rgba(255,84,18,0.85)]">
                        <Icon name={icons[0]} className="h-6 w-6" />
                      </span>
                      <span className="rounded-full border border-signal/30 bg-signal/15 px-3.5 py-1 text-xs font-bold text-signal-bright">
                        {featured.tag}
                      </span>
                    </div>

                    <h3 className={cx('mt-6 text-2xl font-extrabold leading-snug sm:text-3xl', displayFont(lang))}>
                      {featured.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                      {featured.body}
                    </p>

                    <a
                      href="#register"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-signal-bright transition hover:text-white"
                    >
                      {lang === 'ar' ? 'ابدأ شحن طلبات متجرك الآن' : 'Start shipping for your store'}
                      <Icon name="arrow" className={arrowNudge} />
                    </a>
                  </div>

                  {/* Mini Express Metric Tiles inside flagship card */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="glass-dark rounded-2xl p-4">
                      <p className="font-display text-2xl font-extrabold text-white" dir="ltr">
                        24h
                      </p>
                      <p className="mt-1 text-xs text-white/60">
                        {lang === 'ar' ? 'استلام سريع من بابك' : 'Rapid doorstep pickup'}
                      </p>
                    </div>
                    <div className="glass-dark rounded-2xl p-4">
                      <p className="font-display text-2xl font-extrabold text-go" dir="ltr">
                        COD
                      </p>
                      <p className="mt-1 text-xs text-white/60">
                        {lang === 'ar' ? 'تحصيل وتحويل منتظم' : 'Automated cash collection'}
                      </p>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          )}

          {/* Secondary 3-Column Services Grid */}
          <ul className="grid gap-3.5 sm:gap-5 md:grid-cols-3">
            {rest.map((card, i) => {
              const index = i + 1
              return (
                <Reveal key={card.title} delay={index * 0.08} y={24}>
                  <motion.li
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                    className="h-full"
                  >
                    <SpotlightCard className="group flex h-full flex-col rounded-2xl bg-white p-4 shadow-[0_16px_38px_-26px_rgba(6,16,27,0.28)] ring-1 ring-ink/8 transition-shadow duration-300 hover:shadow-[0_24px_52px_-24px_rgba(6,16,27,0.28)] sm:rounded-[1.75rem] sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-signal-soft text-signal-deep ring-1 ring-signal/15 transition-all duration-300 group-hover:bg-signal group-hover:text-white">
                          <Icon name={icons[index] ?? 'spark'} className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-canvas px-3 py-1 text-[11px] font-bold text-mist ring-1 ring-line">
                          {card.tag}
                        </span>
                      </div>

                      <h3 className={cx('mt-6 text-lg font-bold leading-snug text-ink', displayFont(lang))}>
                        {card.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-mist">{card.body}</p>

                      <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-signal-deep opacity-80 transition group-hover:opacity-100">
                        <a href="#register" className="inline-flex items-center gap-1.5">
                          {lang === 'ar' ? 'اطلب الخدمة' : 'Request service'}
                          <Icon name="arrow" className={arrowNudge} />
                        </a>
                      </div>
                    </SpotlightCard>
                  </motion.li>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
