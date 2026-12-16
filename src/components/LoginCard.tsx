import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Copy, Lang } from '../content'
import { displayFont } from '../content'
import { cx } from '../cx'
import { DeliveryBackdrop } from './DeliveryScene'
import { Icon } from './Icon'
import { Mark } from './Mark'
import { EASE_OUT } from './Motion'
import { arrowNudge, btnBase, btnPrimary } from './styles'

const fieldClass =
  'w-full rounded-2xl border border-white/12 bg-white/6 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-signal focus:bg-white/10 focus:ring-4 focus:ring-signal/20'

export function LoginCard({ copy, lang }: { copy: Copy; lang: Lang }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (email.trim().length < 3 || password.length < 4) {
      setError(copy.login.error)
      return
    }
    setError(copy.login.error)
  }

  return (
    <main id="main" className="relative grid min-h-screen place-items-center overflow-hidden bg-ink px-4 py-24 text-white sm:px-5 sm:py-32">
      <DeliveryBackdrop />

      <motion.form
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        onSubmit={onSubmit}
        className="glass-dark relative z-10 w-full max-w-md overflow-hidden rounded-3xl p-5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] sm:rounded-[2rem] sm:p-9"
      >
        <div aria-hidden="true" className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-[2px]" />

        <div className="flex flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-signal to-signal-bright text-white shadow-[0_14px_30px_-10px_color-mix(in_srgb,var(--color-signal)_80%,transparent)]">
            <Mark className="h-9 w-9" />
          </span>
          <h1 className={cx('mt-5 text-2xl font-extrabold text-white', displayFont(lang))}>
            {copy.login.title}
          </h1>
          <p className="mt-1.5 text-xs text-white/55">{copy.nav.brand}</p>
        </div>

        <label className="mt-7 grid gap-2 text-sm font-semibold text-white/85">
          {copy.login.email}
          <input
            type="text"
            autoComplete="username"
            dir="ltr"
            className={fieldClass}
            placeholder={copy.login.emailPh}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>

        <label className="mt-4 grid gap-2 text-sm font-semibold text-white/85">
          {copy.login.password}
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              autoComplete="current-password"
              dir="ltr"
              className={cx(fieldClass, 'pe-11')}
              placeholder={copy.login.passwordPh}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              className="absolute end-3.5 top-1/2 -translate-y-1/2 text-white/50 transition hover:text-white"
              aria-label={showPass ? 'Hide password' : 'Show password'}
            >
              <Icon name="eye" className="h-4 w-4" />
            </button>
          </div>
        </label>

        {error && (
          <p className="mt-3 text-sm font-medium text-rose-400" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className={cx(btnBase, btnPrimary, 'mt-6 w-full rounded-2xl py-3.5')}>
          {copy.login.submit}
          <Icon name="arrow" className={arrowNudge} />
        </button>

        <Link
          to={`/${lang}`}
          className="mt-5 block text-center text-sm font-semibold text-white/60 transition hover:text-white"
        >
          {copy.nav.brand}
        </Link>
      </motion.form>
    </main>
  )
}
