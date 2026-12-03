import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Copy, Lang } from '../content'
import { displayFont } from '../content'
import { cx } from '../cx'
import { Icon } from './Icon'
import { EASE_OUT, Reveal, SpotlightCard } from './Motion'
import { SectionHeading } from './SectionHeading'
import { arrowNudge, btnBase, btnGhost, btnPrimary } from './styles'

type FieldName =
  | 'customerAr'
  | 'customerEn'
  | 'name'
  | 'phone'
  | 'login'
  | 'governorate'
  | 'area'
  | 'address'
  | 'pickup'
  | 'returns'
  | 'password'
  | 'confirm'
type Errors = Partial<Record<FieldName, string>>

const fieldClass =
  'w-full rounded-2xl border border-line bg-canvas py-3 text-sm text-ink outline-none transition placeholder:text-mist/65 focus:border-signal focus:bg-white focus:ring-4 focus:ring-signal/15'

const wizardSteps = {
  ar: ['بيانات التاجر', 'عناوين الاستلام', 'الأمان والتأكيد'],
  en: ['Merchant Info', 'Pickup & Returns', 'Security & Finish'],
}

export function Contact({ copy, lang }: { copy: Copy['contact']; lang: Lang }) {
  const [step, setStep] = useState(0)
  const [customerAr, setCustomerAr] = useState('')
  const [customerEn, setCustomerEn] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [login, setLogin] = useState('')
  const [governorate, setGovernorate] = useState('')
  const [area, setArea] = useState('')
  const [address, setAddress] = useState('')
  const [pickup, setPickup] = useState('')
  const [returns, setReturns] = useState('')
  const [allowOpen, setAllowOpen] = useState(false)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setErrors({})
  }, [lang])

  const message = useMemo(() => {
    return [
      copy.title,
      `${copy.customerAr}: ${customerAr}`,
      `${copy.customerEn}: ${customerEn}`,
      `${copy.name}: ${name}`,
      `${copy.phone}: ${phone}`,
      `${copy.login}: ${login}`,
      `${copy.governorate}: ${governorate}`,
      `${copy.area}: ${area}`,
      `${copy.address}: ${address}`,
      `${copy.pickup}: ${pickup}`,
      `${copy.returns}: ${returns}`,
      `${copy.allowOpen}: ${allowOpen ? copy.allowOpenYes : copy.allowOpenNo}`,
    ].join('\n')
  }, [address, allowOpen, area, copy, customerAr, customerEn, governorate, login, name, phone, pickup, returns])

  function validateStep(targetStep: number): Errors {
    const next: Errors = {}
    if (targetStep === 0 || targetStep === -1) {
      if (customerAr.trim().length < 2) next.customerAr = copy.errors.customerAr
      if (customerEn.trim().length < 2 || !/[A-Za-z]/.test(customerEn)) next.customerEn = copy.errors.customerEn
      if (name.trim().length < 2) next.name = copy.errors.name
      const digits = phone.replace(/[^\d]/g, '')
      if (digits.length < 8 || digits.length > 15) next.phone = copy.errors.phone
      if (login.trim().length < 3 || /\s/.test(login)) next.login = copy.errors.login
    }
    if (targetStep === 1 || targetStep === -1) {
      if (!governorate) next.governorate = copy.errors.governorate
      if (!area) next.area = copy.errors.area
      if (address.trim().length < 6) next.address = copy.errors.address
      if (pickup.trim().length < 6) next.pickup = copy.errors.pickup
      if (returns.trim().length < 6) next.returns = copy.errors.returns
    }
    if (targetStep === 2 || targetStep === -1) {
      if (password.length < 8) next.password = copy.errors.password
      if (password !== confirm) next.confirm = copy.errors.confirm
    }
    return next
  }

  function handleNext() {
    const nextErrors = validateStep(step)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setStep((s) => Math.min(s + 1, 2))
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (step < 2) {
      handleNext()
      return
    }
    const nextErrors = validateStep(-1)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setReady(true)
    }
  }

  const whatsappHref = `https://wa.me/${copy.whatsappPhone}?text=${encodeURIComponent(message)}`
  const mailHref = `mailto:${copy.studioEmail}?subject=${encodeURIComponent(copy.title)}&body=${encodeURIComponent(message)}`
  const labels = wizardSteps[lang]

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
        <Reveal delay={0.08} className="mx-auto mt-8 max-w-3xl">
          <p className="text-center text-xs font-bold uppercase tracking-wider text-mist">{copy.reachTitle}</p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            <li>
              <SpotlightCard className="rounded-2xl bg-card ring-1 ring-ink/8 transition hover:ring-go/40">
                <a
                  href={`https://wa.me/${copy.whatsappPhone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 px-4 py-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-go-soft text-go-deep">
                    <Icon name="chat" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-mist">{copy.whatsappLabel}</span>
                    <span dir="ltr" className="font-display text-sm font-bold text-ink">
                      +{copy.whatsappPhone}
                    </span>
                  </span>
                </a>
              </SpotlightCard>
            </li>
            <li>
              <SpotlightCard className="rounded-2xl bg-card ring-1 ring-ink/8 transition hover:ring-signal/40">
                <a
                  href={`mailto:${copy.studioEmail}`}
                  className="flex items-center gap-3.5 px-4 py-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal-deep">
                    <Icon name="mail" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-mist">{copy.emailLabel}</span>
                    <span dir="ltr" className="truncate text-sm font-bold text-ink">
                      {copy.studioEmail}
                    </span>
                  </span>
                </a>
              </SpotlightCard>
            </li>
          </ul>
        </Reveal>

        {/* 3-Step Interactive Merchant Registration Card */}
        <Reveal delay={0.14} className="mx-auto mt-6 max-w-3xl">
          <div
            id="register"
            className="overflow-hidden rounded-3xl bg-card p-4 text-ink shadow-[0_28px_80px_-34px_rgba(6,16,27,0.32)] ring-1 ring-ink/8 sm:rounded-[2rem] sm:p-8"
          >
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
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-go-deep px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-go"
                  >
                    <Icon name="chat" className="h-4 w-4" />
                    {copy.whatsapp}
                  </a>
                  <a
                    href={mailHref}
                    className={cx(btnBase, btnGhost, 'flex-1 rounded-2xl px-5 py-3.5')}
                  >
                    <Icon name="mail" className="h-4 w-4" />
                    {copy.emailCta}
                  </a>
                </div>
                <button
                  type="button"
                  className="mt-5 text-sm font-bold text-signal-deep underline underline-offset-4 transition hover:text-signal"
                  onClick={() => setReady(false)}
                >
                  {copy.edit}
                </button>
              </motion.div>
            ) : (
              <>
                {/* Stepper Header */}
                <div className="mb-5 sm:mb-7">
                  <ol className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {labels.map((label, idx) => {
                      const active = idx === step
                      const completed = idx < step
                      return (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() => {
                              if (idx < step) setStep(idx)
                            }}
                            className={cx(
                              'flex w-full flex-col items-start gap-2 rounded-2xl p-2.5 text-start transition sm:flex-row sm:items-center sm:px-3.5',
                              active
                                ? 'bg-signal-soft ring-1 ring-signal/25'
                                : completed
                                  ? 'bg-go-soft/70 hover:bg-go-soft'
                                  : 'bg-canvas/70 opacity-70',
                            )}
                          >
                            <span
                              className={cx(
                                'flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold',
                                active
                                  ? 'bg-signal text-white'
                                  : completed
                                    ? 'bg-go text-white'
                                    : 'bg-white text-mist ring-1 ring-line',
                              )}
                            >
                              {completed ? <Icon name="check" className="h-3.5 w-3.5" /> : idx + 1}
                            </span>
                            <span className={cx('text-xs font-bold leading-tight sm:text-sm', active ? 'text-ink' : 'text-mist')}>
                              {label}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ol>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-canvas-deep">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-signal to-amber"
                      animate={{ width: `${((step + 1) / 3) * 100}%` }}
                      transition={{ duration: 0.4, ease: EASE_OUT }}
                    />
                  </div>
                </div>

                <form onSubmit={onSubmit} noValidate>
                  <AnimatePresence mode="wait">
                    {step === 0 && (
                      <motion.div
                        key="step-0"
                        initial={{ opacity: 0, x: lang === 'ar' ? -18 : 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: lang === 'ar' ? 18 : -18 }}
                        transition={{ duration: 0.28, ease: EASE_OUT }}
                        className="grid gap-4"
                      >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label={copy.customerAr} error={errors.customerAr} htmlFor="biz-customer-ar" required>
                            <input
                              id="biz-customer-ar"
                              dir="rtl"
                              className={cx(fieldClass, 'px-4')}
                              placeholder={copy.customerArPh}
                              value={customerAr}
                              onChange={(event) => setCustomerAr(event.target.value)}
                            />
                          </Field>
                          <Field label={copy.customerEn} error={errors.customerEn} htmlFor="biz-customer-en" required>
                            <input
                              id="biz-customer-en"
                              dir="ltr"
                              autoComplete="off"
                              className={cx(fieldClass, 'px-4')}
                              placeholder={copy.customerEnPh}
                              value={customerEn}
                              onChange={(event) => setCustomerEn(event.target.value)}
                            />
                          </Field>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label={copy.name} error={errors.name} htmlFor="biz-name" required>
                            <input
                              id="biz-name"
                              className={cx(fieldClass, 'px-4')}
                              placeholder={copy.namePh}
                              value={name}
                              onChange={(event) => setName(event.target.value)}
                            />
                          </Field>
                          <Field label={copy.phone} error={errors.phone} htmlFor="biz-phone" required>
                            <input
                              id="biz-phone"
                              dir="ltr"
                              inputMode="tel"
                              className={cx(fieldClass, 'px-4')}
                              placeholder={copy.phonePh}
                              value={phone}
                              onChange={(event) => setPhone(event.target.value)}
                            />
                          </Field>
                        </div>
                        <Field label={copy.login} error={errors.login} htmlFor="biz-login" required>
                          <input
                            id="biz-login"
                            dir="ltr"
                            autoComplete="username"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.loginPh}
                            value={login}
                            onChange={(event) => setLogin(event.target.value)}
                          />
                        </Field>
                      </motion.div>
                    )}

                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: lang === 'ar' ? -18 : 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: lang === 'ar' ? 18 : -18 }}
                        transition={{ duration: 0.28, ease: EASE_OUT }}
                        className="grid gap-4"
                      >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label={copy.governorate} error={errors.governorate} htmlFor="biz-gov" required>
                            <select
                              id="biz-gov"
                              className={cx(fieldClass, 'field-select ps-4')}
                              value={governorate}
                              onChange={(event) => setGovernorate(event.target.value)}
                            >
                              <option value="">{copy.governoratePh}</option>
                              {copy.governorates.map((item) => (
                                <option key={item} value={item}>
                                  {item}
                                </option>
                              ))}
                            </select>
                          </Field>
                          <Field label={copy.area} error={errors.area} htmlFor="biz-area" required>
                            <select
                              id="biz-area"
                              className={cx(fieldClass, 'field-select ps-4')}
                              value={area}
                              onChange={(event) => setArea(event.target.value)}
                            >
                              <option value="">{copy.areaPh}</option>
                              {copy.areas.map((item) => (
                                <option key={item} value={item}>
                                  {item}
                                </option>
                              ))}
                            </select>
                          </Field>
                        </div>
                        <Field label={copy.address} error={errors.address} htmlFor="biz-address" required>
                          <input
                            id="biz-address"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.addressPh}
                            value={address}
                            onChange={(event) => setAddress(event.target.value)}
                          />
                        </Field>
                        <Field label={copy.pickup} error={errors.pickup} htmlFor="biz-pickup" required>
                          <input
                            id="biz-pickup"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.pickupPh}
                            value={pickup}
                            onChange={(event) => setPickup(event.target.value)}
                          />
                        </Field>
                        <Field label={copy.returns} error={errors.returns} htmlFor="biz-returns" required>
                          <input
                            id="biz-returns"
                            className={cx(fieldClass, 'px-4')}
                            placeholder={copy.returnsPh}
                            value={returns}
                            onChange={(event) => setReturns(event.target.value)}
                          />
                        </Field>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: lang === 'ar' ? -18 : 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: lang === 'ar' ? 18 : -18 }}
                        transition={{ duration: 0.28, ease: EASE_OUT }}
                        className="grid gap-4"
                      >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label={copy.password} error={errors.password} htmlFor="biz-password" required>
                            <div className="relative">
                              <input
                                id="biz-password"
                                type={showPass ? 'text' : 'password'}
                                autoComplete="new-password"
                                dir="ltr"
                                className={cx(fieldClass, 'ps-4 pe-11')}
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                              />
                              <button
                                type="button"
                                onClick={() => setShowPass((v) => !v)}
                                className="absolute end-3 top-1/2 -translate-y-1/2 text-mist transition hover:text-ink"
                                aria-label={showPass ? 'Hide password' : 'Show password'}
                              >
                                <Icon name="eye" className="h-4 w-4" />
                              </button>
                            </div>
                          </Field>
                          <Field label={copy.confirm} error={errors.confirm} htmlFor="biz-confirm" required>
                            <input
                              id="biz-confirm"
                              type={showPass ? 'text' : 'password'}
                              autoComplete="new-password"
                              dir="ltr"
                              className={cx(fieldClass, 'px-4')}
                              value={confirm}
                              onChange={(event) => setConfirm(event.target.value)}
                            />
                          </Field>
                        </div>

                        <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-canvas/70 px-4 py-3.5">
                          <span id="biz-open-label" className="text-sm font-semibold text-ink">
                            {copy.allowOpen}
                          </span>
                          <button
                            type="button"
                            id="biz-open"
                            role="switch"
                            dir="ltr"
                            aria-checked={allowOpen}
                            aria-labelledby="biz-open-label"
                            onClick={() => setAllowOpen((value) => !value)}
                            className={cx(
                              'relative h-7 w-12 shrink-0 rounded-full p-0.5 transition-colors',
                              allowOpen ? 'bg-signal' : 'bg-canvas-deep',
                            )}
                          >
                            <span
                              className={cx(
                                'block h-6 w-6 rounded-full bg-white shadow-sm transition-transform',
                                allowOpen ? 'translate-x-5' : 'translate-x-0',
                              )}
                            />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Wizard Navigation Controls */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => Math.max(s - 1, 0))}
                        className={cx(btnBase, btnGhost, 'rounded-2xl px-5 py-3')}
                      >
                        {lang === 'ar' ? 'السابق' : 'Back'}
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-mist">
                        {lang === 'ar' ? `الخطوة ${step + 1} من 3` : `Step ${step + 1} of 3`}
                      </span>
                    )}

                    {step < 2 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className={cx(btnBase, btnPrimary, 'rounded-2xl px-6 py-3')}
                      >
                        {lang === 'ar' ? 'التالي' : 'Continue'}
                        <Icon name="arrow" className={arrowNudge} />
                      </button>
                    ) : (
                      <button type="submit" className={cx(btnBase, btnPrimary, 'rounded-2xl px-7 py-3.5')}>
                        {copy.submit}
                        <Icon name="arrow" className={arrowNudge} />
                      </button>
                    )}
                  </div>
                </form>
              </>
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
