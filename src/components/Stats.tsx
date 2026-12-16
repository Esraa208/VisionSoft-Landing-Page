import type { Copy, Lang } from '../content'
import { cx } from '../cx'
import { Icon, type IconName } from './Icon'
import { CountUpValue, Reveal, SpotlightCard } from './Motion'

const defaultIcons: IconName[] = ['box', 'clock', 'users', 'headset']

export function Stats({
  items,
  governorates,
  lang,
}: {
  items: Copy['stats']
  governorates: string[]
  lang: Lang
}) {
  if (items.length === 0 && governorates.length === 0) {
    return null
  }

  const tickerItems = [...governorates, ...governorates]
  const gridColsClass =
    items.length === 1
      ? 'grid-cols-1 max-w-sm mx-auto'
      : items.length === 2
        ? 'grid-cols-2 max-w-2xl mx-auto'
        : items.length === 3
          ? 'grid-cols-2 lg:grid-cols-3'
          : 'grid-cols-2 lg:grid-cols-4'

  return (
    <section className="relative z-20 pb-6 sm:pb-8 lg:pb-12">
      {/* Floating Telemetry KPI Grid */}
      {items.length > 0 && (
        <div className="mx-auto max-w-6xl px-4 sm:px-5">
          <dl className={cx('grid gap-2.5 sm:gap-3', gridColsClass)}>
            {items.map((item, index) => (
              <Reveal key={`${item.value}-${item.label}`} delay={index * 0.07} y={20}>
                <SpotlightCard
                  tone="dark"
                  className="glass-dark group flex h-full items-center gap-2.5 rounded-2xl px-3 py-3 transition-transform duration-300 hover:-translate-y-1 sm:gap-3.5 sm:px-5 sm:py-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-signal/25 to-signal/10 text-signal-bright ring-1 ring-signal/25 transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
                    <Icon name={item.icon ?? defaultIcons[index % defaultIcons.length] ?? 'stack'} className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div className="min-w-0 text-start">
                    <dd
                      className={cx(
                        'font-display text-lg font-extrabold tracking-tight text-white sm:text-[1.65rem]',
                        lang === 'en' && 'tracking-tighter',
                      )}
                    >
                      <CountUpValue value={item.value} />
                    </dd>
                    <dt className="mt-0.5 text-[11px] leading-snug text-white/60 sm:text-sm">{item.label}</dt>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </dl>
        </div>
      )}

      {/* Live Nationwide Governorates Marquee */}
      {governorates.length > 0 && (
        <div className="mt-6 border-y border-white/8 bg-ink/80 py-2.5 backdrop-blur-md sm:mt-10 sm:py-3.5">
          <div className="marquee-mask mx-auto max-w-7xl overflow-hidden">
            <div className="marquee-track flex w-max items-center gap-6">
              {tickerItems.map((gov, idx) => (
                <span
                  key={`${gov}-${idx}`}
                  className="inline-flex items-center gap-2.5 whitespace-nowrap text-xs font-semibold text-white/65 sm:text-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-signal/80" />
                  {gov}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
