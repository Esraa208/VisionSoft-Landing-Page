import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Copy, Lang } from '../content'
import { cx } from '../cx'
import { Icon, type IconName } from './Icon'
import { EASE_OUT, Reveal } from './Motion'
import { SectionHeading } from './SectionHeading'
import { btnBase, btnPrimary } from './styles'

const stageIcons: IconName[] = ['clock', 'warehouse', 'truck', 'check']
const sampleCodes = ['VS-0482-7731', 'VS-9910-4420']

export function Preview({ copy, lang }: { copy: Copy['preview']; lang: Lang }) {
  const [code, setCode] = useState('')
  const [shown, setShown] = useState('')
  const [error, setError] = useState('')
  const [scanning, setScanning] = useState(false)

  function triggerSearch(raw: string) {
    const next = raw.trim()
    setCode(next)
    if (next.length < 3) {
      setError(copy.error)
      setShown('')
      setScanning(false)
      return
    }
    setError('')
    setScanning(true)
    window.setTimeout(() => {
      setScanning(false)
      setShown(next)
    }, 420)
  }

  useEffect(() => {
    const onTrack = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail ?? ''
      triggerSearch(detail)
    }
    window.addEventListener('track-waybill', onTrack)
    return () => window.removeEventListener('track-waybill', onTrack)
  }, [copy.error])

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    triggerSearch(code)
  }

  return (
    <section id="preview" className="bg-section-tracker relative overflow-hidden px-4 py-12 text-white sm:px-5 sm:py-20 lg:py-28">
      {/* Tactical dark vault atmosphere + animated horizon beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/50 to-transparent"
      />
      <div aria-hidden="true" className="map-dots pointer-events-none absolute inset-0 opacity-55" />
      <div
        aria-hidden="true"
        className="orb-drift pointer-events-none absolute -top-24 start-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-signal/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="orb-drift-reverse pointer-events-none absolute -bottom-24 end-10 h-72 w-72 rounded-full bg-route/16 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          lede={copy.lede}
          lang={lang}
          tone="dark"
        />

        <Reveal delay={0.1} className="mx-auto mt-7 max-w-3xl sm:mt-10">
          <form
            onSubmit={onSubmit}
            className="glass-dark rounded-3xl p-4 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.75)] sm:rounded-[2rem] sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 text-sm font-semibold text-white/85">
                <Icon name="pin" className="h-4 w-4 text-signal" />
                {copy.fieldLabel}
              </p>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-white/45">{lang === 'ar' ? 'جرّب:' : 'Try:'}</span>
                {sampleCodes.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => triggerSearch(sample)}
                    className="rounded-full border border-white/12 bg-white/6 px-2.5 py-1 font-display text-[11px] font-semibold text-white/80 transition hover:border-signal/50 hover:bg-signal/15 hover:text-white"
                    dir="ltr"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-white/15 bg-[#06111e]/80 px-4 py-3 text-sm text-white transition focus-within:border-signal focus-within:ring-4 focus-within:ring-signal/20">
                <Icon name="search" className="h-4 w-4 shrink-0 text-white/50" />
                <input
                  id="waybill"
                  name="waybill"
                  value={code}
                  placeholder={copy.placeholder}
                  className="w-full bg-transparent text-white outline-none placeholder:text-white/40"
                  onChange={(event) => setCode(event.target.value)}
                />
              </label>
              <button type="submit" className={cx(btnBase, btnPrimary, 'rounded-full px-7 py-3')}>
                <Icon name="search" className="h-4 w-4" />
                {copy.button}
              </button>
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="mt-3 text-center text-sm font-medium text-rose-400"
                  role="alert"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Waybill Output Area */}
            <div className="mt-6">
              <AnimatePresence mode="wait">
                {scanning ? (
                  <motion.div
                    key="scanning"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#06111e]/80 px-6 py-10 text-center"
                  >
                    <div className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-1" />
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-signal/20 text-signal-bright">
                      <Icon name="route" className="h-5 w-5 animate-pulse" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-white/85">
                      {lang === 'ar' ? 'جاري فحص شبكة الشحن...' : 'Scanning dispatch network...'}
                    </p>
                  </motion.div>
                ) : shown ? (
                  <motion.div
                    key={shown}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                    className="relative overflow-hidden rounded-3xl bg-white text-ink shadow-2xl"
                  >
                    {/* Top Ticket Header */}
                    <div className="bg-canvas/70 px-5 py-4 sm:px-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0 text-start">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-mist">
                            {copy.resultLabel}
                          </p>
                          <p className="mt-0.5 font-display text-xl font-extrabold tracking-wide text-ink">
                            <span dir="ltr">{shown}</span>
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-signal-soft px-3.5 py-1.5 text-xs font-bold text-signal-deep ring-1 ring-signal/20">
                          <span className="pulse-dot h-2 w-2 rounded-full bg-signal" />
                          {copy.result}
                        </span>
                      </div>

                      {/* 4-Stage Waybill Tracker */}
                      <ol className="relative mt-5 grid grid-cols-4">
                        <span aria-hidden="true" className="absolute start-[12.5%] end-[12.5%] top-3.5 h-[2px] bg-line" />
                        <span aria-hidden="true" className="absolute start-[12.5%] top-3.5 h-[2px] w-[14%] bg-signal" />
                        {copy.stages.map((stage, index) => {
                          const current = index === 0
                          return (
                            <li key={stage} className="relative flex flex-col items-center gap-2 text-center">
                              <span
                                className={cx(
                                  'flex h-7 w-7 items-center justify-center rounded-full',
                                  current
                                    ? 'bg-signal text-white shadow-[0_0_16px_rgba(255,84,18,0.5)]'
                                    : 'bg-white text-mist ring-1 ring-line',
                                )}
                              >
                                <Icon name={stageIcons[index] ?? 'check'} className="h-3.5 w-3.5" />
                              </span>
                              <span
                                className={cx(
                                  'text-[11px] leading-tight',
                                  current ? 'font-bold text-ink' : 'text-mist',
                                )}
                              >
                                {stage}
                              </span>
                            </li>
                          )
                        })}
                      </ol>
                    </div>

                    {/* Perforated Ticket Divider with Notches */}
                    <div className="relative flex items-center">
                      <span aria-hidden="true" className="-ms-3 h-6 w-6 rounded-full bg-[#091a2d]" />
                      <div aria-hidden="true" className="ticket-divider h-[2px] flex-1" />
                      <span aria-hidden="true" className="-me-3 h-6 w-6 rounded-full bg-[#091a2d]" />
                    </div>

                    {/* Manifest Details */}
                    <dl className="grid gap-3.5 px-4 py-4 text-start sm:gap-4 sm:px-6 sm:py-5">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4">
                        <div className="sm:col-span-6">
                          <dt className="text-xs font-medium text-mist">{copy.senderLabel}</dt>
                          <dd className="mt-1 text-sm font-bold text-ink">{copy.sender}</dd>
                        </div>
                        <div className="sm:col-span-6">
                          <dt className="text-xs font-medium text-mist">{copy.recipientLabel}</dt>
                          <dd className="mt-1 text-sm font-bold text-ink">
                            {copy.recipient}{' '}
                            <span dir="ltr" className="font-medium text-mist">
                              ({copy.recipientPhone})
                            </span>
                          </dd>
                        </div>
                      </div>
                      <div className="rounded-2xl bg-canvas px-4 py-3">
                        <dt className="text-xs font-medium text-mist">{copy.addressLabel}</dt>
                        <dd className="mt-1 text-sm font-semibold leading-6 text-ink">{copy.address}</dd>
                      </div>
                      <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
                        <div>
                          <dt className="text-xs font-medium text-mist">{copy.contentLabel}</dt>
                          <dd className="mt-1 text-sm font-bold text-ink">
                            {copy.quantityLabel} <span dir="ltr">{copy.quantity}</span>
                          </dd>
                        </div>
                        <div aria-hidden="true" className="barcode-bars hidden h-8 w-28 text-ink/25 sm:block" />
                        <div className="text-end">
                          <dt className="text-xs font-medium text-mist">{copy.totalLabel}</dt>
                          <dd className="mt-0.5 font-display text-xl font-extrabold text-signal-deep">
                            <span dir="ltr">{copy.total}</span>
                          </dd>
                        </div>
                      </div>
                    </dl>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-7 text-center text-sm text-white/60 sm:flex-row"
                  >
                    <Icon name="box" className="h-4 w-4 shrink-0 text-signal" />
                    <span>{copy.empty}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
