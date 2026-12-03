import type { Lang } from '../content'
import { cx } from '../cx'
import { Reveal } from './Motion'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  lede?: string
  lang: Lang
  tone?: 'light' | 'dark'
  align?: 'center' | 'start'
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  lang,
  tone = 'light',
  align = 'center',
}: SectionHeadingProps) {
  const dark = tone === 'dark'
  const centered = align === 'center'

  return (
    <Reveal className={cx('max-w-2xl', centered ? 'mx-auto text-center' : 'text-start')}>
      <p
        className={cx(
          'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide',
          dark
            ? 'border border-white/12 bg-white/8 text-signal-bright backdrop-blur-md'
            : 'border border-signal/15 bg-signal-soft text-signal-deep',
        )}
      >
        <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-signal" />
        {eyebrow}
      </p>
      <h2
        className={cx(
          'mt-3 text-2xl font-extrabold leading-[1.2] sm:mt-4 sm:text-4xl lg:text-[2.65rem]',
          dark ? 'text-white' : 'text-ink',
          lang === 'en' && 'font-display tracking-tight',
        )}
      >
        {title}
      </h2>
      {lede ? (
        <p
          className={cx(
            'mt-2.5 text-xs leading-relaxed sm:mt-3.5 sm:text-base',
            centered && 'mx-auto max-w-xl',
            dark ? 'text-white/65' : 'text-mist',
          )}
        >
          {lede}
        </p>
      ) : null}
    </Reveal>
  )
}
