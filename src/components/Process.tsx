import { motion } from 'framer-motion'
import type { Copy, Lang } from '../content'
import { Icon, type IconName } from './Icon'
import { EASE_OUT, Reveal, SpotlightCard } from './Motion'
import { SectionHeading } from './SectionHeading'

const icons: IconName[] = ['user', 'pin', 'truck', 'wallet']

export function Process({ copy, lang }: { copy: Copy['process']; lang: Lang }) {
  return (
    <section id="process" className="bg-section-process relative overflow-hidden px-4 py-12 sm:px-5 sm:py-20 lg:py-28">
      {/* Soft drifting ambient orbs + subtle architectural dots */}
      <div aria-hidden="true" className="daylight-dots pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="orb-drift pointer-events-none absolute -start-20 top-12 h-72 w-72 rounded-full bg-signal/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="orb-drift-reverse pointer-events-none absolute -end-20 bottom-10 h-72 w-72 rounded-full bg-route/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} lang={lang} />

        <div className="relative mt-8 sm:mt-14">
          {/* Desktop animated route rail connecting the 4 steps */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-11 hidden h-[2px] overflow-hidden bg-line lg:block"
          >
            <motion.div
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-signal to-transparent"
              animate={{ x: ['-100%', '400%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          <ol className="grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {copy.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.09} y={28}>
                <motion.li
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="h-full"
                >
                  <SpotlightCard className="group flex h-full flex-col rounded-2xl bg-white p-4 shadow-[0_18px_40px_-28px_rgba(6,16,27,0.3)] ring-1 ring-ink/8 transition-shadow duration-300 hover:shadow-[0_26px_54px_-24px_rgba(6,16,27,0.28)] sm:rounded-3xl sm:p-6">
                    {/* Ghost step number watermark */}
                    <span
                      aria-hidden="true"
                      dir="ltr"
                      className="pointer-events-none absolute -bottom-3 end-4 font-display text-7xl font-extrabold text-ink/[0.035] transition-transform duration-500 group-hover:scale-110 group-hover:text-signal/[0.08]"
                    >
                      0{index + 1}
                    </span>

                    <div className="relative flex items-center justify-between gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-signal-soft text-signal-deep ring-1 ring-signal/15 transition-all duration-300 group-hover:bg-signal group-hover:text-white group-hover:shadow-[0_10px_24px_-8px_color-mix(in_srgb,var(--color-signal)_65%,transparent)]">
                        <Icon name={icons[index] ?? 'spark'} className="h-5 w-5" />
                      </span>
                      <span
                        dir="ltr"
                        className="rounded-full bg-canvas px-2.5 py-1 font-display text-xs font-bold text-mist ring-1 ring-line transition-colors group-hover:bg-signal-soft group-hover:text-signal-deep group-hover:ring-signal/20"
                      >
                        STEP 0{index + 1}
                      </span>
                    </div>

                    <h3 className="relative mt-4 text-base font-bold leading-snug text-ink sm:mt-6 sm:text-lg">{step.title}</h3>
                    <p className="relative mt-1.5 text-xs leading-relaxed text-mist sm:mt-2.5 sm:text-sm">{step.body}</p>
                  </SpotlightCard>
                </motion.li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
