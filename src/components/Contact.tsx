import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Copy, Lang } from '../content'
import { displayFont } from '../content'
import { cx } from '../cx'
import { Icon } from './Icon'
import { EASE_OUT, Reveal, SpotlightCard } from './Motion'
import { SectionHeading } from './SectionHeading'
import { arrowNudge, btnBase, btnGhost, btnPrimary } from './styles'

type Role = 'client' | 'courier'

interface ClientFormState {
  nameAr: string
  nameEn: string
  storeName: string
  phone: string
  username: string
  password: string
  address: string
  returnsAddress: string
  allowOpen: boolean
}

interface CourierFormState {
  nameAr: string
  nameEn: string
  phone: string
  nationalId: string
  username: string
  password: string
  address: string
}

type FieldName = 'nameAr' | 'nameEn' | 'phone' | 'nationalId' | 'username' | 'password'
type Errors = Partial<Record<FieldName, string>>

const initialClientForm: ClientFormState = {
  nameAr: '',
  nameEn: '',
  storeName: '',
  phone: '',
  username: '',
  password: '',
  address: '',
  returnsAddress: '',
  allowOpen: false,
}

const initialCourierForm: CourierFormState = {
  nameAr: '',
  nameEn: '',
  phone: '',
  nationalId: '',
  username: '',
  password: '',
  address: '',
}

const fieldClass =
  'w-full rounded-2xl border border-line bg-canvas py-3 text-sm text-ink outline-none transition placeholder:text-mist/65 focus:border-signal focus:bg-white focus:ring-4 focus:ring-signal/15'

export function Contact({ copy, lang }: { copy: Copy['contact']; lang: Lang }) {
  const [role, setRole] = useState<Role>('client')
  const [clientForm, setClientForm] = useState<ClientFormState>(initialClientForm)
  const [courierForm, setCourierForm] = useState<CourierFormState>(initialCourierForm)
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setErrors({})
  }, [lang])

  useEffect(() => {
    const onSelectRole = (event: Event) => {
      const nextRole = (event as CustomEvent<Role>).detail
      if (nextRole === 'client' || nextRole === 'courier') {
        setRole(nextRole)
        setErrors({})
        setReady(false)
      }
    }
    window.addEventListener('select-register-role', onSelectRole)
    return () => window.removeEventListener('select-register-role', onSelectRole)
  }, [])

  function switchRole(nextRole: Role) {
    if (nextRole === role) return
    setRole(nextRole)
    setErrors({})
    setReady(false)
  }

  function resetCurrentForm() {
    if (role === 'client') {
      setClientForm(initialClientForm)
    } else {
      setCourierForm(initialCourierForm)
    }
    setErrors({})
  }

  const activeTitle = role === 'client' ? copy.tabs.client : copy.tabs.courier

  const message = useMemo(() => {
    if (role === 'client') {
      const lines = [
        copy.tabs.client,
        `${copy.nameAr}: ${clientForm.nameAr.trim()}`,
      ]
      if (clientForm.nameEn.trim()) lines.push(`${copy.nameEn}: ${clientForm.nameEn.trim()}`)
      if (clientForm.storeName.trim()) lines.push(`${copy.storeName}: ${clientForm.storeName.trim()}`)
      lines.push(`${copy.phone}: ${clientForm.phone.trim()}`)
      lines.push(`${copy.username}: ${clientForm.username.trim()}`)
      if (clientForm.address.trim()) lines.push(`${copy.address}: ${clientForm.address.trim()}`)
      if (clientForm.returnsAddress.trim()) lines.push(`${copy.returnsAddress}: ${clientForm.returnsAddress.trim()}`)
      lines.push(`${copy.allowOpen}: ${clientForm.allowOpen ? copy.allowOpenYes : copy.allowOpenNo}`)
      return lines.join('\n')
    }

    const lines = [
      copy.tabs.courier,
      `${copy.nameAr}: ${courierForm.nameAr.trim()}`,
    ]
    if (courierForm.nameEn.trim()) lines.push(`${copy.nameEn}: ${courierForm.nameEn.trim()}`)
    lines.push(`${copy.phone}: ${courierForm.phone.trim()}`)
    if (courierForm.nationalId.trim()) lines.push(`${copy.nationalId}: ${courierForm.nationalId.trim()}`)
    lines.push(`${copy.username}: ${courierForm.username.trim()}`)
    if (courierForm.address.trim()) lines.push(`${copy.address}: ${courierForm.address.trim()}`)
    return lines.join('\n')
  }, [clientForm, copy, courierForm, role])

  function validate(): Errors {
    const next: Errors = {}
    const current = role === 'client' ? clientForm : courierForm

    if (current.nameAr.trim().length < 2) {
      next.nameAr = copy.errors.nameAr
    }
    if (current.nameEn.trim() && !/[A-Za-z]/.test(current.nameEn)) {
      next.nameEn = copy.errors.nameEn
    }
    const phoneDigits = current.phone.replace(/[^\d]/g, '')
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      next.phone = copy.errors.phone
    }
    if (role === 'courier') {
      const idDigits = courierForm.nationalId.replace(/\s+/g, '')
      if (idDigits.length > 0 && !/^\d{14}$/.test(idDigits)) {
        next.nationalId = copy.errors.nationalId
      }
    }
    if (current.username.trim().length < 3 || /\s/.test(current.username)) {
      next.username = copy.errors.username
    }
    if (current.password.length < 6) {
      next.password = copy.errors.password
    }

    return next
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setReady(true)
    }
  }

  const hasWhatsapp = Boolean(copy.whatsappPhone)
  const hasEmail = Boolean(copy.studioEmail)
  const hasPhone = Boolean(copy.callPhone.display && copy.callPhone.href)
  const channelCount = [hasWhatsapp, hasEmail, hasPhone].filter(Boolean).length

  const channelGridClass =
    channelCount === 1
      ? 'mx-auto max-w-md grid-cols-1'
      : channelCount === 2
        ? 'mx-auto max-w-3xl md:grid-cols-2'
        : 'md:grid-cols-3'

  const whatsappHref = `https://wa.me/${copy.whatsappPhone}?text=${encodeURIComponent(message)}`
  const mailHref = `mailto:${copy.studioEmail}?subject=${encodeURIComponent(activeTitle)}&body=${encodeURIComponent(message)}`

  return (
    <section id="contact" className="bg-section-contact relative overflow-hidden px-4 py-12 sm:px-5 sm:py-20 lg:py-28">
      {/* Warm editorial spotlight mesh + drifting accents */}
      <div aria-hidden="true" className="daylight-dots pointer-events-none absolute inset-0 opacity-65" />
      <div
        aria-hidden="true"
        className="orb-drift pointer-events-none absolute start-1/2 top-16 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-signal/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="orb-drift-reverse pointer-events-none absolute -start-20 bottom-12 h-72 w-72 rounded-full bg-go/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} lang={lang} />

        {/* Direct Contact Strip */}
        {channelCount > 0 && (
          <Reveal delay={0.08} className="mx-auto mt-8 max-w-4xl">
            <p className="text-center text-xs font-bold uppercase tracking-wider text-mist">{copy.reachTitle}</p>
            <ul className={cx('mt-3 grid gap-3', channelGridClass)}>
              {hasEmail && (
                <li>
                  <SpotlightCard className="h-full rounded-2xl bg-card ring-1 ring-ink/8 transition hover:ring-signal/40">
                    <a href={`mailto:${copy.studioEmail}`} className="flex h-full items-center gap-3 px-3.5 py-3 sm:gap-3.5 sm:px-4 sm:py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal-deep sm:h-11 sm:w-11">
                        <Icon name="mail" className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-mist">{copy.emailLabel}</span>
                        <span dir="ltr" className="block truncate text-xs font-bold text-ink sm:text-sm">
                          {copy.studioEmail}
                        </span>
                      </span>
                    </a>
                  </SpotlightCard>
                </li>
              )}
              {hasWhatsapp && (
                <li>
                  <SpotlightCard className="h-full rounded-2xl bg-card ring-1 ring-ink/8 transition hover:ring-go/40">
                    <a
                      href={`https://wa.me/${copy.whatsappPhone}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-full items-center gap-3 px-3.5 py-3 sm:gap-3.5 sm:px-4 sm:py-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-go-soft text-go-deep sm:h-11 sm:w-11">
                        <Icon name="chat" className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-mist">{copy.whatsappLabel}</span>
                        <span dir="ltr" className="font-display text-xs font-bold text-ink sm:text-sm">
                          +{copy.whatsappPhone}
                        </span>
                      </span>
                    </a>
                  </SpotlightCard>
                </li>
              )}
              {hasPhone && (
                <li>
                  <SpotlightCard className="h-full rounded-2xl bg-card ring-1 ring-ink/8 transition hover:ring-route/40">
                    <a href={copy.callPhone.href} className="flex h-full items-center gap-3 px-3.5 py-3 sm:gap-3.5 sm:px-4 sm:py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-route-soft text-route-deep sm:h-11 sm:w-11">
                        <Icon name="call" className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-mist">{copy.callLabel}</span>
                        <span dir="ltr" className="font-display text-xs font-bold text-ink sm:text-sm">
                          {copy.callPhone.display}
                        </span>
                      </span>
                    </a>
                  </SpotlightCard>
                </li>
              )}
            </ul>
          </Reveal>
        )}

        {/* Dual Role Registration Card (Shipper / Client & Courier) */}
        <Reveal delay={0.14} className="mx-auto mt-6 max-w-4xl">
          <div
            id="register"
            className="overflow-hidden rounded-3xl bg-card p-4 text-ink shadow-[0_28px_80px_-34px_rgba(6,16,27,0.32)] ring-1 ring-ink/8 sm:rounded-[2rem] sm:p-8"
          >
            {/* Role Tab Switcher */}
            <div
              role="tablist"
              aria-label={copy.title}
              className="mb-6 grid grid-cols-2 gap-1.5 rounded-2xl border border-line bg-canvas p-1.5"
            >
              {(['client', 'courier'] as const).map((tabRole) => {
                const active = role === tabRole
                return (
                  <button
                    key={tabRole}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchRole(tabRole)}
                    className={cx(
                      'relative z-10 flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-bold transition-colors sm:gap-2 sm:px-3 sm:py-2.5 sm:text-sm',
                      active ? 'text-white' : 'text-mist hover:text-ink',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="register-role-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-signal to-signal-bright shadow-md"
                      />
                    )}
                    <Icon name={tabRole === 'client' ? 'user' : 'truck'} className="h-4 w-4 shrink-0" />
                    <span>{copy.tabs[tabRole]}</span>
                  </button>
                )
              })}
            </div>

            {ready ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="py-4 text-center"
              >
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-go-soft text-go-deep ring-4 ring-go/15">
                  <Icon name="check" className="h-8 w-8" />
                </span>
                <h3 className={cx('mt-5 text-2xl font-extrabold', displayFont(lang))}>{copy.successTitle}</h3>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-mist">{copy.successBody}</p>
                {(hasWhatsapp || hasEmail) && (
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    {hasWhatsapp && (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-go-deep px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-go"
                      >
                        <Icon name="chat" className="h-4 w-4" />
                        {copy.whatsapp}
                      </a>
                    )}
                    {hasEmail && (
                      <a href={mailHref} className={cx(btnBase, btnGhost, 'flex-1 rounded-2xl px-5 py-3.5')}>
                        <Icon name="mail" className="h-4 w-4" />
                        {copy.emailCta}
                      </a>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  className="mt-5 text-sm font-bold text-signal-deep underline underline-offset-4 transition hover:text-signal"
                  onClick={() => setReady(false)}
                >
                  {copy.edit}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <AnimatePresence mode="wait">
                  {role === 'client' ? (
                    <motion.div
                      key="client-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className="grid gap-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={copy.nameAr} error={errors.nameAr} htmlFor="client-name-ar" required>
                          <input
                            id="client-name-ar"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.nameArPh}
                            value={clientForm.nameAr}
                            onChange={(e) => setClientForm({ ...clientForm, nameAr: e.target.value })}
                          />
                        </Field>
                        <Field label={copy.nameEn} error={errors.nameEn} htmlFor="client-name-en">
                          <input
                            id="client-name-en"
                            dir="ltr"
                            autoComplete="off"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.nameEnPh}
                            value={clientForm.nameEn}
                            onChange={(e) => setClientForm({ ...clientForm, nameEn: e.target.value })}
                          />
                        </Field>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={copy.storeName} htmlFor="client-store">
                          <input
                            id="client-store"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.storeNamePh}
                            value={clientForm.storeName}
                            onChange={(e) => setClientForm({ ...clientForm, storeName: e.target.value })}
                          />
                        </Field>
                        <Field label={copy.phone} error={errors.phone} htmlFor="client-phone" required>
                          <input
                            id="client-phone"
                            dir="ltr"
                            inputMode="tel"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.phonePh}
                            value={clientForm.phone}
                            onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                          />
                        </Field>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={copy.username} error={errors.username} htmlFor="client-username" required>
                          <input
                            id="client-username"
                            dir="ltr"
                            autoComplete="username"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.usernamePh}
                            value={clientForm.username}
                            onChange={(e) => setClientForm({ ...clientForm, username: e.target.value })}
                          />
                        </Field>
                        <Field label={copy.password} error={errors.password} htmlFor="client-password" required>
                          <div className="relative">
                            <input
                              id="client-password"
                              type={showPass ? 'text' : 'password'}
                              autoComplete="new-password"
                              dir="ltr"
                              className={cx(fieldClass, 'ps-4 pe-11')}
                              placeholder={copy.passwordPh}
                              value={clientForm.password}
                              onChange={(e) => setClientForm({ ...clientForm, password: e.target.value })}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPass((v) => !v)}
                              className="absolute end-3 top-1/2 -translate-y-1/2 text-mist transition hover:text-ink"
                              aria-label={showPass ? 'Hide password' : 'Show password'}
                            >
                              <Icon name={showPass ? 'eye' : 'eyeOff'} className="h-4 w-4" />
                            </button>
                          </div>
                        </Field>
                      </div>

                      <Field label={copy.address} htmlFor="client-address">
                        <input
                          id="client-address"
                          className={cx(fieldClass, 'px-4')}
                          placeholder={copy.addressPh}
                          value={clientForm.address}
                          onChange={(e) => setClientForm({ ...clientForm, address: e.target.value })}
                        />
                      </Field>

                      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                        <Field label={copy.returnsAddress} htmlFor="client-returns">
                          <input
                            id="client-returns"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.returnsAddressPh}
                            value={clientForm.returnsAddress}
                            onChange={(e) => setClientForm({ ...clientForm, returnsAddress: e.target.value })}
                          />
                        </Field>

                        <div className="flex h-[46px] shrink-0 items-center justify-between gap-3 rounded-2xl border border-line bg-canvas/70 px-3.5">
                          <span id="client-open-label" className="whitespace-nowrap text-xs font-semibold text-ink sm:text-sm">
                            {copy.allowOpen}
                          </span>
                          <button
                            type="button"
                            id="client-open"
                            role="switch"
                            dir="ltr"
                            aria-checked={clientForm.allowOpen}
                            aria-labelledby="client-open-label"
                            onClick={() => setClientForm({ ...clientForm, allowOpen: !clientForm.allowOpen })}
                            className={cx(
                              'relative h-6 w-10 shrink-0 rounded-full p-0.5 transition-colors',
                              clientForm.allowOpen ? 'bg-signal' : 'bg-canvas-deep',
                            )}
                          >
                            <span
                              className={cx(
                                'block h-5 w-5 rounded-full bg-white shadow-sm transition-transform',
                                clientForm.allowOpen ? 'translate-x-4' : 'translate-x-0',
                              )}
                            />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="courier-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className="grid gap-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={copy.nameAr} error={errors.nameAr} htmlFor="courier-name-ar" required>
                          <input
                            id="courier-name-ar"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.nameArPh}
                            value={courierForm.nameAr}
                            onChange={(e) => setCourierForm({ ...courierForm, nameAr: e.target.value })}
                          />
                        </Field>
                        <Field label={copy.nameEn} error={errors.nameEn} htmlFor="courier-name-en">
                          <input
                            id="courier-name-en"
                            dir="ltr"
                            autoComplete="off"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.nameEnPh}
                            value={courierForm.nameEn}
                            onChange={(e) => setCourierForm({ ...courierForm, nameEn: e.target.value })}
                          />
                        </Field>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={copy.phone} error={errors.phone} htmlFor="courier-phone" required>
                          <input
                            id="courier-phone"
                            dir="ltr"
                            inputMode="tel"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.phonePh}
                            value={courierForm.phone}
                            onChange={(e) => setCourierForm({ ...courierForm, phone: e.target.value })}
                          />
                        </Field>
                        <Field label={copy.nationalId} error={errors.nationalId} htmlFor="courier-nid">
                          <input
                            id="courier-nid"
                            dir="ltr"
                            inputMode="numeric"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.nationalIdPh}
                            value={courierForm.nationalId}
                            onChange={(e) => setCourierForm({ ...courierForm, nationalId: e.target.value })}
                          />
                        </Field>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label={copy.username} error={errors.username} htmlFor="courier-username" required>
                          <input
                            id="courier-username"
                            dir="ltr"
                            autoComplete="username"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.usernamePh}
                            value={courierForm.username}
                            onChange={(e) => setCourierForm({ ...courierForm, username: e.target.value })}
                          />
                        </Field>
                        <Field label={copy.password} error={errors.password} htmlFor="courier-password" required>
                          <div className="relative">
                            <input
                              id="courier-password"
                              type={showPass ? 'text' : 'password'}
                              autoComplete="new-password"
                              dir="ltr"
                              className={cx(fieldClass, 'ps-4 pe-11')}
                              placeholder={copy.passwordPh}
                              value={courierForm.password}
                              onChange={(e) => setCourierForm({ ...courierForm, password: e.target.value })}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPass((v) => !v)}
                              className="absolute end-3 top-1/2 -translate-y-1/2 text-mist transition hover:text-ink"
                              aria-label={showPass ? 'Hide password' : 'Show password'}
                            >
                              <Icon name={showPass ? 'eye' : 'eyeOff'} className="h-4 w-4" />
                            </button>
                          </div>
                        </Field>
                      </div>

                      <Field label={copy.address} htmlFor="courier-address">
                        <input
                          id="courier-address"
                          className={cx(fieldClass, 'px-4')}
                          placeholder={copy.addressPh}
                          value={courierForm.address}
                          onChange={(e) => setCourierForm({ ...courierForm, address: e.target.value })}
                        />
                      </Field>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                  <button
                    type="button"
                    onClick={resetCurrentForm}
                    className={cx(btnBase, btnGhost, 'rounded-2xl px-4 py-2.5 text-xs sm:px-5 sm:py-3 sm:text-sm')}
                  >
                    {copy.reset}
                  </button>
                  <button
                    type="submit"
                    className={cx(btnBase, btnPrimary, 'rounded-2xl px-5 py-2.5 text-xs sm:px-7 sm:py-3.5 sm:text-sm')}
                  >
                    {role === 'client' ? copy.submitClient : copy.submitCourier}
                    <Icon name="arrow" className={arrowNudge} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  error,
  required = false,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="grid content-start gap-1.5 self-start text-sm font-semibold text-ink">
      <span>
        {label} {required && <span className="text-signal">*</span>}
      </span>
      {children}
      {error && (
        <span className="text-xs font-medium text-alert" role="alert">
          {error}
        </span>
      )}
    </label>
  )
}
