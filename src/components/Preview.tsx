import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { ShipmentRecord } from '../config/types'
import type { Copy, Lang } from '../content'
import { cx } from '../cx'
import { looksLikePhoneQuery, trackByPhone, trackByWaybill, verifyWaybillLast4 } from '../services/tracking'
import { Icon, type IconName } from './Icon'
import { EASE_OUT, Reveal } from './Motion'
import { SectionHeading } from './SectionHeading'
import { btnBase, btnPrimary } from './styles'

type SearchMode = 'waybill' | 'phone'

const stageIcons: IconName[] = ['clock', 'warehouse', 'truck', 'check']
const stageLineWidths = ['14%', '38%', '64%', '88%']

export function Preview({ copy, lang }: { copy: Copy['preview']; lang: Lang }) {
  const [resolvedMode, setResolvedMode] = useState<SearchMode>('waybill')
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState('')
  const [scanning, setScanning] = useState(false)

  const [shipments, setShipments] = useState<ShipmentRecord[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)

  const [last4, setLast4] = useState('')
  const [verifyError, setVerifyError] = useState('')
  const [verifying, setVerifying] = useState(false)

  const runSearch = useCallback(
    async (raw: string) => {
      const trimmed = raw.trim()
      setQuery(trimmed)
      setNotFound('')
      setLast4('')
      setVerifyError('')

      if (trimmed.length < 3) {
        setError(copy.error)
        setShipments([])
        setScanning(false)
        return
      }

      const nextMode: SearchMode = looksLikePhoneQuery(trimmed) ? 'phone' : 'waybill'
      setResolvedMode(nextMode)
      setError('')
      setScanning(true)
      setShipments([])
      setSelectedIndex(0)

      try {
        if (nextMode === 'waybill') {
          const result = await trackByWaybill(trimmed, lang)
          setScanning(false)
          if (!result) {
            setNotFound(copy.notFoundWaybill)
            return
          }
          setShipments([result])
        } else {
          const list = await trackByPhone(trimmed, lang)
          setScanning(false)
          if (list.length === 0) {
            setNotFound(copy.notFoundPhone)
            return
          }
          setShipments(list)
        }
      } catch {
        setScanning(false)
        setNotFound(nextMode === 'waybill' ? copy.notFoundWaybill : copy.notFoundPhone)
      }
    },
    [copy.error, copy.notFoundPhone, copy.notFoundWaybill, lang],
  )

  useEffect(() => {
    const onTrack = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail ?? ''
      void runSearch(detail)
    }
    window.addEventListener('track-waybill', onTrack)
    return () => window.removeEventListener('track-waybill', onTrack)
  }, [runSearch])

  function onSubmitSearch(event: FormEvent) {
    event.preventDefault()
    void runSearch(query)
  }

  async function onSubmitVerify(event: FormEvent) {
    event.preventDefault()
    const current = shipments[selectedIndex]
    if (!current) return

    const cleanLast4 = last4.replace(/[^\d]/g, '')
    if (cleanLast4.length !== 4) {
      setVerifyError(copy.verifyError)
      return
    }

    setVerifying(true)
    setVerifyError('')
    const res = await verifyWaybillLast4(current.waybill, cleanLast4, lang)
    setVerifying(false)

    if (!res.verified || !res.details) {
      setVerifyError(copy.verifyError)
      return
    }

    setShipments((prev) =>
      prev.map((item, idx) =>
        idx === selectedIndex ? { ...item, isUnlocked: true, details: res.details } : item,
      ),
    )
  }

  const activeShipment = shipments[selectedIndex]
  const activeStage = activeShipment?.stageIndex ?? 0
  const progressWidth = stageLineWidths[activeStage] ?? '14%'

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
          <div className="glass-dark rounded-3xl p-4 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.75)] sm:rounded-[2rem] sm:p-7">
            <p className="flex items-center gap-2 text-sm font-semibold text-white/85">
              <Icon name="pin" className="h-4 w-4 text-signal" />
              {copy.fieldLabel}
            </p>

            {/* Unified Search Input Form (Waybill OR Shipment Phone) */}
            <form onSubmit={onSubmitSearch} className="mt-4 flex flex-col gap-3 sm:flex-row">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-white/15 bg-ink/80 px-4 py-3 text-sm text-white transition focus-within:border-signal focus-within:ring-4 focus-within:ring-signal/20">
                <Icon name="search" className="h-4 w-4 shrink-0 text-white/50" />
                <input
                  id="waybill"
                  name="waybill"
                  value={query}
                  placeholder={copy.placeholder}
                  className="w-full bg-transparent text-white outline-none placeholder:text-white/40"
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <button type="submit" className={cx(btnBase, btnPrimary, 'rounded-full px-7 py-3')}>
                <Icon name="search" className="h-4 w-4" />
                {copy.button}
              </button>
            </form>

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

            {/* Waybill / Phone Output Area */}
            <div className="mt-6">
              <AnimatePresence mode="wait">
                {scanning ? (
                  <motion.div
                    key="scanning"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink/80 px-6 py-10 text-center"
                  >
                    <div className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-1" />
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-signal/20 text-signal-bright">
                      <Icon name="route" className="h-5 w-5 animate-pulse" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-white/85">
                      {lang === 'ar' ? 'جاري فحص شبكة الشحن...' : 'Scanning dispatch network...'}
                    </p>
                  </motion.div>
                ) : notFound ? (
                  <motion.div
                    key="not-found"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/10 px-4 py-7 text-center text-sm text-rose-200"
                    role="status"
                  >
                    <Icon name="box" className="h-5 w-5 text-rose-300" />
                    <span>{notFound}</span>
                  </motion.div>
                ) : activeShipment ? (
                  <motion.div
                    key={`${resolvedMode}-${activeShipment.waybill}`}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                    className="space-y-4"
                  >
                    {/* Multi-Shipment Selector (shown when Phone lookup returns > 1 active shipment) */}
                    {resolvedMode === 'phone' && shipments.length > 1 && (
                      <div className="rounded-2xl border border-white/12 bg-ink/70 p-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-white/85">
                            {copy.shipmentsFoundLabel} ({shipments.length})
                          </span>
                          <span className="text-white/50">{copy.deliveredHint}</span>
                        </div>
                        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                          {shipments.map((item, idx) => {
                            const selected = idx === selectedIndex
                            return (
                              <li key={item.waybill}>
                                <button
                                  type="button"
                                  onClick={() => setSelectedIndex(idx)}
                                  className={cx(
                                    'flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-start transition',
                                    selected
                                      ? 'border-signal bg-signal/15 text-white shadow-sm'
                                      : 'border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25 hover:text-white',
                                  )}
                                >
                                  <div>
                                    <span dir="ltr" className="block font-display text-sm font-extrabold">
                                      {item.waybill}
                                    </span>
                                    <span className="mt-0.5 block text-[11px] text-white/60">
                                      {item.status[lang]}
                                    </span>
                                  </div>
                                  {item.details?.total && (
                                    <span dir="ltr" className="font-display text-xs font-bold text-signal-bright">
                                      {item.details.total}
                                    </span>
                                  )}
                                </button>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    )}

                    {/* Shipment Ticket */}
                    <div className="relative overflow-hidden rounded-3xl bg-white text-ink shadow-2xl">
                      {/* Top Ticket Header */}
                      <div className="bg-canvas/70 px-5 py-4 sm:px-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="min-w-0 text-start">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-mist">
                              {copy.resultLabel}
                            </p>
                            <p className="mt-0.5 font-display text-xl font-extrabold tracking-wide text-ink">
                              <span dir="ltr">{activeShipment.waybill}</span>
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-2 rounded-full bg-signal-soft px-3.5 py-1.5 text-xs font-bold text-signal-deep ring-1 ring-signal/20">
                            <span className="pulse-dot h-2 w-2 rounded-full bg-signal" />
                            {activeShipment.status[lang]}
                          </span>
                        </div>

                        {/* 4-Stage Waybill Tracker */}
                        <ol className="relative mt-5 grid grid-cols-4">
                          <span aria-hidden="true" className="absolute start-[12.5%] end-[12.5%] top-3.5 h-[2px] bg-line" />
                          <span
                            aria-hidden="true"
                            style={{ width: progressWidth }}
                            className="absolute start-[12.5%] top-3.5 h-[2px] bg-signal transition-all duration-500"
                          />
                          {copy.stages.map((stage, index) => {
                            const done = index < activeStage
                            const current = index === activeStage
                            return (
                              <li key={stage} className="relative flex flex-col items-center gap-2 text-center">
                                <span
                                  className={cx(
                                    'flex h-7 w-7 items-center justify-center rounded-full transition-colors',
                                    done
                                      ? 'bg-signal-soft text-signal-deep ring-1 ring-signal/30'
                                      : current
                                        ? 'bg-signal text-white shadow-[0_0_16px_color-mix(in_srgb,var(--color-signal)_50%,transparent)]'
                                        : 'bg-white text-mist ring-1 ring-line',
                                  )}
                                >
                                  <Icon name={stageIcons[index] ?? 'check'} className="h-3.5 w-3.5" />
                                </span>
                                <span
                                  className={cx(
                                    'text-[11px] leading-tight',
                                    current || done ? 'font-bold text-ink' : 'text-mist',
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
                        <span aria-hidden="true" className="-ms-3 h-6 w-6 rounded-full bg-navy" />
                        <div aria-hidden="true" className="ticket-divider h-[2px] flex-1" />
                        <span aria-hidden="true" className="-me-3 h-6 w-6 rounded-full bg-navy" />
                      </div>

                      {/* Manifest Details (Blurred until Last-4 Verified in Waybill mode) */}
                      <div className="relative">
                        {activeShipment.isUnlocked && activeShipment.details ? (
                          <dl className="grid gap-3.5 px-4 py-4 text-start sm:gap-4 sm:px-6 sm:py-5">
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4">
                              <div className="sm:col-span-6">
                                <dt className="text-xs font-medium text-mist">{copy.senderLabel}</dt>
                                <dd className="mt-1 text-sm font-bold text-ink">{activeShipment.details.sender}</dd>
                              </div>
                              <div className="sm:col-span-6">
                                <dt className="text-xs font-medium text-mist">{copy.recipientLabel}</dt>
                                <dd className="mt-1 text-sm font-bold text-ink">
                                  {activeShipment.details.recipient}{' '}
                                  <span dir="ltr" className="font-medium text-mist">
                                    ({activeShipment.details.recipientPhone})
                                  </span>
                                </dd>
                              </div>
                            </div>
                            <div className="rounded-2xl bg-canvas px-4 py-3">
                              <dt className="text-xs font-medium text-mist">{copy.addressLabel}</dt>
                              <dd className="mt-1 text-sm font-semibold leading-6 text-ink">
                                {activeShipment.details.address}
                              </dd>
                            </div>
                            <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
                              <div>
                                <dt className="text-xs font-medium text-mist">{copy.contentLabel}</dt>
                                <dd className="mt-1 text-sm font-bold text-ink">
                                  {copy.quantityLabel} <span dir="ltr">{activeShipment.details.quantity}</span>
                                </dd>
                              </div>
                              <div aria-hidden="true" className="barcode-bars hidden h-8 w-28 text-ink/25 sm:block" />
                              <div className="text-end">
                                <dt className="text-xs font-medium text-mist">{copy.totalLabel}</dt>
                                <dd className="mt-0.5 font-display text-xl font-extrabold text-signal-deep">
                                  <span dir="ltr">{activeShipment.details.total}</span>
                                </dd>
                              </div>
                            </div>
                          </dl>
                        ) : (
                          <>
                            {/* Blurred placeholder rows so private shipment details are never exposed in DOM before verification */}
                            <dl
                              aria-hidden="true"
                              className="pointer-events-none grid select-none gap-3.5 px-4 py-5 text-start opacity-60 blur-md sm:gap-4 sm:px-6 sm:py-6"
                            >
                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4">
                                <div className="sm:col-span-6">
                                  <dt className="text-xs font-medium text-mist">{copy.senderLabel}</dt>
                                  <dd className="mt-1 text-sm font-bold text-ink">•••••••• ••••••</dd>
                                </div>
                                <div className="sm:col-span-6">
                                  <dt className="text-xs font-medium text-mist">{copy.recipientLabel}</dt>
                                  <dd className="mt-1 text-sm font-bold text-ink">•••••• (010••••••••)</dd>
                                </div>
                              </div>
                              <div className="rounded-2xl bg-canvas px-4 py-3">
                                <dt className="text-xs font-medium text-mist">{copy.addressLabel}</dt>
                                <dd className="mt-1 text-sm font-semibold text-ink">
                                  •••••••• : •••••• ••••••• ••••••• •••
                                </dd>
                              </div>
                              <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
                                <div>
                                  <dt className="text-xs font-medium text-mist">{copy.contentLabel}</dt>
                                  <dd className="mt-1 text-sm font-bold text-ink">{copy.quantityLabel} •</dd>
                                </div>
                                <div className="text-end">
                                  <dt className="text-xs font-medium text-mist">{copy.totalLabel}</dt>
                                  <dd className="mt-0.5 font-display text-xl font-extrabold text-signal-deep">
                                    •••••
                                  </dd>
                                </div>
                              </div>
                            </dl>

                            {/* Privacy Verification Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-white/65 p-4 backdrop-blur-[2px]">
                              <form
                                onSubmit={onSubmitVerify}
                                className="w-full max-w-sm rounded-2xl border border-line bg-white p-4 text-center shadow-[0_20px_50px_-15px_rgba(6,16,27,0.22)] sm:p-5"
                              >
                                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-signal-soft text-signal-deep ring-1 ring-signal/20">
                                  <Icon name="lock" className="h-5 w-5" />
                                </span>
                                <h3 className="mt-2.5 text-sm font-extrabold text-ink">{copy.privacyTitle}</h3>
                                <p className="mt-1 text-xs leading-relaxed text-mist">{copy.privacyBody}</p>

                                <div className="mt-3.5 flex gap-2">
                                  <input
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={4}
                                    dir="ltr"
                                    aria-label={copy.last4Placeholder}
                                    placeholder={copy.last4Placeholder}
                                    value={last4}
                                    onChange={(event) => {
                                      setLast4(event.target.value.replace(/[^\d]/g, '').slice(0, 4))
                                      if (verifyError) setVerifyError('')
                                    }}
                                    className="w-28 rounded-xl border border-line bg-canvas px-3 py-2 text-center font-display text-sm font-extrabold tracking-[0.25em] text-ink outline-none transition placeholder:tracking-normal placeholder:font-sans placeholder:text-xs placeholder:font-medium placeholder:text-mist/70 focus:border-signal focus:bg-white focus:ring-4 focus:ring-signal/15"
                                  />
                                  <button
                                    type="submit"
                                    disabled={verifying}
                                    className={cx(btnBase, btnPrimary, 'flex-1 rounded-xl px-4 py-2 text-xs sm:text-sm')}
                                  >
                                    {copy.verifyButton}
                                  </button>
                                </div>

                                {verifyError && (
                                  <p className="mt-2 text-xs font-semibold text-alert" role="alert">
                                    {verifyError}
                                  </p>
                                )}
                              </form>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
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
          </div>
        </Reveal>
      </div>
    </section>
  )
}
