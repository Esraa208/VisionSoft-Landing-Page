import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Copy, Lang } from '../content'
import { cx } from '../cx'
import { Icon, type IconName } from './Icon'
import { EASE_OUT } from './Motion'
import { arrowNudge, btnBase, btnGhostDark, btnPrimary } from './styles'

const stageIcons: IconName[] = ['box', 'truck', 'route', 'check']
const assuranceIcons: IconName[] = ['shield', 'clock', 'wallet']

const stageMeta = {
  ar: [
    { hub: 'مخزن القاهرة الرئيسي', eta: 'تم المسح الضوئي • 09:15 ص', progress: 14 },
    { hub: 'مركز فرز العاشر من رمضان', eta: 'جاهز للتحميل • 11:40 ص', progress: 44 },
    { hub: 'مندوب التوصيل — في الطريق', eta: 'الوصول المتوقع خلال 35 دقيقة', progress: 74 },
    { hub: 'تم التسليم وتحصيل المبلغ', eta: 'توقيع المستلم مؤكد ✓', progress: 100 },
  ],
  en: [
    { hub: 'Cairo Central Hub', eta: 'Scanned at facility • 09:15 AM', progress: 14 },
    { hub: '10th of Ramadan Sort Center', eta: 'Loaded on express van • 11:40 AM', progress: 44 },
    { hub: 'Courier En Route — Live GPS', eta: 'Estimated arrival in 35 mins', progress: 74 },
    { hub: 'Delivered & COD Verified', eta: 'Recipient signature confirmed ✓', progress: 100 },
  ],
}

export function Hero({ copy, lang }: { copy: Copy['hero']; lang: Lang }) {
  const [activeStage, setActiveStage] = useState(2)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 4)
    }, 3600)
    return () => window.clearInterval(timer)
  }, [paused])

  const meta = stageMeta[lang][activeStage]

  return (
    <section id="top" className="relative z-10 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-8 pt-20 sm:gap-12 sm:px-5 sm:pb-12 sm:pt-34 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-16 lg:pt-36">
        {/* Left / Start Editorial Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-bold text-white/90 backdrop-blur-md">
              <span className="pulse-dot h-2 w-2 rounded-full bg-signal" />
              {copy.badge}
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
            className={cx(
              'mt-4 max-w-xl text-[1.85rem] font-extrabold leading-[1.15] sm:mt-6 sm:text-5xl lg:text-[3.85rem] xl:text-[4.25rem]',
              lang === 'en' && 'font-display tracking-tight leading-[1.08] sm:leading-[1.06]',
            )}
          >
            {copy.titleLead}{' '}
            <span className="bg-gradient-to-r from-signal via-signal-bright to-amber bg-clip-text text-transparent">
              {copy.titleAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
            className="mt-3.5 max-w-lg text-sm leading-7 text-white/70 sm:mt-5 sm:text-lg sm:leading-8"
          >
            {copy.lede}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT }}
            className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-3"
          >
            <a href="#preview" className={cx(btnBase, btnPrimary, 'rounded-full px-5 py-3 sm:px-6 sm:py-3.5')}>
              {copy.primary}
              <Icon name="arrow" className={arrowNudge} />
            </a>
            <a href="#register" className={cx(btnBase, btnGhostDark, 'rounded-full px-5 py-3 sm:px-6 sm:py-3.5')}>
              {copy.secondary}
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EASE_OUT }}
            className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3 sm:pt-6 sm:text-sm"
          >
            {copy.assurances.map((item, index) => (
              <li key={item} className="inline-flex items-center gap-2 text-sm text-white/75">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-signal/15 text-signal-bright">
                  <Icon name={assuranceIcons[index] ?? 'check'} className="h-3.5 w-3.5 shrink-0" />
                </span>
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right / End Interactive Live Dispatch Console */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.18, ease: EASE_OUT }}
          className="relative w-full max-w-lg justify-self-center lg:max-w-none lg:justify-self-end"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Ambient glow behind console */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-signal/25 via-transparent to-route/25 blur-2xl"
          />

          {/* Floating live GPS telemetry pill */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.6, ease: EASE_OUT }}
            className="float-y glass-dark pointer-events-none absolute -top-5 end-4 z-20 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2 shadow-2xl sm:flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-go/20 text-go">
              <Icon name="route" className="h-4 w-4" />
            </span>
            <div className="text-start">
              <p className="font-display text-[11px] font-bold text-white" dir="ltr">
                LIVE GPS • 99.4%
              </p>
              <p className="text-[10px] text-white/60">
                {lang === 'ar' ? 'تغطية 27 محافظة' : '27 Governorates Active'}
              </p>
            </div>
          </motion.div>

          {/* Main Interactive Console Card */}
          <article className="glass-dark relative overflow-hidden rounded-3xl p-4 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.75)] sm:rounded-[2rem] sm:p-7">
            {/* Subtle top scanner light */}
            <div aria-hidden="true" className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-[2px]" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-signal-bright">
                  {copy.console.badge}
                </p>
                <h2 className={cx('mt-1 text-lg font-bold text-white sm:text-xl', lang === 'en' && 'font-display tracking-tight')}>
                  {copy.console.title}
                </h2>
              </div>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeStage}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  className={cx(
                    'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold',
                    activeStage === 3
                      ? 'bg-go/20 text-go ring-1 ring-go/30'
                      : 'bg-signal/20 text-signal-bright ring-1 ring-signal/30',
                  )}
                >
                  <span
                    className={cx(
                      'h-1.5 w-1.5 rounded-full',
                      activeStage === 3 ? 'bg-go' : 'pulse-dot bg-signal',
                    )}
                  />
                  {copy.console.stages[activeStage]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Waybill & Barcode Header */}
            <div className="mt-4 flex items-end justify-between gap-3 rounded-2xl border border-white/10 bg-[#06111e]/75 px-3.5 py-2.5 sm:mt-5 sm:gap-4 sm:px-4 sm:py-3.5">
              <div>
                <p className="text-[10px] font-medium text-white/50 sm:text-[11px]">{copy.console.waybillLabel}</p>
                <p className="mt-0.5 font-display text-lg font-extrabold tracking-wider text-white sm:text-2xl">
                  <span dir="ltr">{copy.console.sample}</span>
                </p>
              </div>
              <div aria-hidden="true" className="barcode-bars h-7 w-18 text-white/30 sm:h-9 sm:w-24" />
            </div>

            {/* Interactive 4-Stage Progress Track */}
            <div className="mt-6">
              <div className="relative mb-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r from-route via-signal to-amber"
                  animate={{ width: `${meta.progress}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                />
              </div>

              <ol className="grid grid-cols-4 gap-1.5">
                {copy.console.stages.map((stage, index) => {
                  const state =
                    index < activeStage ? 'done' : index === activeStage ? 'current' : 'upcoming'
                  return (
                    <li key={stage} className="flex flex-col items-center text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setPaused(true)
                          setActiveStage(index)
                        }}
                        className={cx(
                          'group flex flex-col items-center gap-2 rounded-xl px-1 py-1.5 transition',
                          state === 'current' && 'bg-white/6',
                        )}
                      >
                        <motion.span
                          animate={{ scale: state === 'current' ? 1.12 : 1 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                          className={cx(
                            'flex h-8 w-8 items-center justify-center rounded-full transition-colors',
                            state === 'done' && 'bg-go/20 text-go ring-1 ring-go/40',
                            state === 'current' && 'bg-signal text-white shadow-[0_0_20px_rgba(255,84,18,0.65)]',
                            state === 'upcoming' && 'bg-white/6 text-white/40 ring-1 ring-white/10 group-hover:text-white/75',
                          )}
                        >
                          <Icon name={stageIcons[index] ?? 'check'} className="h-3.5 w-3.5" />
                        </motion.span>
                        <span
                          className={cx(
                            'text-[11px] leading-tight transition-colors',
                            state === 'upcoming' ? 'text-white/45' : 'font-semibold text-white',
                          )}
                        >
                          {stage}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>

              {/* Live Telemetry Readout */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-3.5 flex flex-wrap items-center justify-between gap-1.5 rounded-xl border border-white/8 bg-white/[0.04] px-3 py-2 text-[11px] sm:mt-4 sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-xs"
                >
                  <span className="flex items-center gap-2 font-semibold text-white/90">
                    <Icon name="pin" className="h-3.5 w-3.5 shrink-0 text-route" />
                    {meta.hub}
                  </span>
                  <span className="text-[11px] text-white/55">{meta.eta}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Instant Track Input */}
            <form
              className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-white/15 sm:bg-white/8 sm:p-1.5"
              onSubmit={(event) => {
                event.preventDefault()
                const data = new FormData(event.currentTarget)
                const waybill = String(data.get('waybill') ?? '')
                window.dispatchEvent(new CustomEvent('track-waybill', { detail: waybill }))
                document.querySelector('#preview')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <label className="flex flex-1 items-center gap-2.5 rounded-full border border-white/12 bg-white/8 px-4 py-2.5 text-sm sm:border-0 sm:bg-transparent sm:py-0">
                <span className="sr-only">{copy.console.waybillLabel}</span>
                <Icon name="search" className="h-4 w-4 shrink-0 text-white/55" />
                <input
                  name="waybill"
                  className="w-full bg-transparent text-white outline-none placeholder:text-white/45"
                  placeholder={copy.console.placeholder}
                />
              </label>
              <button type="submit" className={cx(btnBase, btnPrimary, 'rounded-full px-5 py-2.5')}>
                {copy.console.action}
              </button>
            </form>
          </article>
        </motion.div>
      </div>
    </section>
  )
}
