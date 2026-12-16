import { useEffect, useState } from 'react'
import { useCompany } from '../config/CompanyContext'
import { cx } from '../cx'

function resolveLogoUrl(path?: string): string | undefined {
  const trimmed = path?.trim()
  if (!trimmed) return undefined
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:') || trimmed.startsWith('/')) {
    return trimmed
  }
  return `${import.meta.env.BASE_URL}${trimmed}`
}

export function Mark({
  className = 'h-9 w-9',
  logoUrl,
  alt,
}: {
  className?: string
  logoUrl?: string
  alt?: string
}) {
  const company = useCompany()
  const resolvedLogo = resolveLogoUrl(logoUrl ?? company.brand.logoUrl)
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    setImgFailed(false)
  }, [resolvedLogo])

  if (resolvedLogo && !imgFailed) {
    return (
      <img
        src={resolvedLogo}
        alt={alt ?? company.brand.name.en}
        onError={() => setImgFailed(true)}
        className={cx(className, 'rounded-lg object-contain')}
      />
    )
  }

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path
        d="M9 9.5 16 23l7-13.5"
        fill="none"
        className="stroke-signal"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23" cy="9.5" r="2" className="fill-amber" />
    </svg>
  )
}
