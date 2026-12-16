export type IconName =
  | 'check'
  | 'search'
  | 'arrow'
  | 'stack'
  | 'grid'
  | 'lang'
  | 'pin'
  | 'user'
  | 'pen'
  | 'code'
  | 'flag'
  | 'clock'
  | 'users'
  | 'headset'
  | 'eye'
  | 'phone'
  | 'window'
  | 'box'
  | 'truck'
  | 'shield'
  | 'wallet'
  | 'spark'
  | 'bolt'
  | 'route'
  | 'map'
  | 'warehouse'
  | 'mail'
  | 'chat'
  | 'refresh'
  | 'call'
  | 'eyeOff'
  | 'apple'
  | 'android'
  | 'linkedin'
  | 'facebook'
  | 'instagram'
  | 'x'
  | 'lock'

export function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  const common = { viewBox: '0 0 24 24', className, 'aria-hidden': true as const, fill: 'none' }
  switch (name) {
    case 'check':
      return (
        <svg {...common}>
          <path d="M5 12.5 9.2 17 19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'search':
      return (
        <svg {...common} className={`${className} mirror`}>
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...common} className={`${className} mirror`}>
          <path d="M4 12h16M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'stack':
      return (
        <svg {...common}>
          <path d="m12 3 8 4.5-8 4.5L4 7.5 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="m4 12 8 4.5 8-4.5M4 16.5 12 21l8-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )
    case 'grid':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'lang':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4 12h16M12 4c2.4 2.6 3.6 5.2 3.6 8s-1.2 5.4-3.6 8c-2.4-2.6-3.6-5.2-3.6-8s1.2-5.4 3.6-8Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'pin':
      return (
        <svg {...common}>
          <path d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'user':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 19.2c1.2-2.6 3.5-4 6.5-4s5.3 1.4 6.5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'pen':
      return (
        <svg {...common}>
          <path d="M4 20h4L19 9l-4-4L4 16v4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="m13 7 4 4" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'code':
      return (
        <svg {...common}>
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'flag':
      return (
        <svg {...common}>
          <path d="M6 21V4M6 5h9l-1.5 3.5L15 12H6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 8v4.5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'users':
      return (
        <svg {...common}>
          <circle cx="9" cy="9" r="2.6" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="10" r="2.1" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.8 18c.7-2.2 2.4-3.4 4.2-3.4s3.5 1.2 4.2 3.4M13.2 14.8c1.5-.2 3 .4 3.8 2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'headset':
      return (
        <svg {...common}>
          <path d="M5 13v-1a7 7 0 0 1 14 0v1" stroke="currentColor" strokeWidth="1.6" />
          <rect x="3.5" y="13" width="4" height="6" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
          <rect x="16.5" y="13" width="4" height="6" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'eye':
      return (
        <svg {...common}>
          <path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...common}>
          <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11 18h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'window':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3 9h18" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'box':
      return (
        <svg {...common}>
          <path d="m12 3 8 4v10l-8 4-8-4V7l8-4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 12 20 7.5M12 12v9M12 12 4 7.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'truck':
      return (
        <svg {...common} className={`${className} mirror`}>
          <path d="M3 7h11v8H3V7Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M14 10h4l3 3v2h-7v-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="7" cy="17.5" r="1.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17" cy="17.5" r="1.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3 19 6v6c0 4.2-2.8 6.8-7 8-4.2-1.2-7-3.8-7-8V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )
    case 'wallet':
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3 10h18" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="14" r="1" fill="currentColor" />
        </svg>
      )
    case 'spark':
      return (
        <svg {...common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'bolt':
      return (
        <svg {...common}>
          <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      )
    case 'route':
      return (
        <svg {...common}>
          <circle cx="6" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
    case 'map':
      return (
        <svg {...common}>
          <path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9 4v14M15 6v14" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'warehouse':
      return (
        <svg {...common}>
          <path d="M3 20V9l9-5 9 5v11" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M7 20v-7h10v7M7 16.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5.5" width="18" height="13" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="m4 7.5 8 5.5 8-5.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )
    case 'chat':
      return (
        <svg {...common}>
          <path d="M4.5 20 5.7 16.4A8 8 0 1 1 8.3 19L4.5 20Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.2 9.4c.3 2 2.4 4.2 4.6 4.8l1.1-1.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'refresh':
      return (
        <svg {...common}>
          <path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5V9h-4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'call':
      return (
        <svg {...common}>
          <path
            d="M5.5 4.5h3.2l1.6 3.8-2 1.6a13 13 0 0 0 5.8 5.8l1.6-2 3.8 1.6v3.2a1.8 1.8 0 0 1-1.9 1.8A15.5 15.5 0 0 1 3.7 6.4 1.8 1.8 0 0 1 5.5 4.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'eyeOff':
      return (
        <svg {...common}>
          <path
            d="M3 3l18 18M10.6 10.6a2.4 2.4 0 0 0 3.3 3.3M9.9 6.7A10.7 10.7 0 0 1 12 6.5c6 0 9.5 5.5 9.5 5.5a16.8 16.8 0 0 1-3.4 3.9M6.2 8.2A16.2 16.2 0 0 0 2.5 12S6 17.5 12 17.5c1.3 0 2.5-.3 3.6-.7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'apple':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
          <path d="M16.37 12.68c-.02-2.2 1.8-3.27 1.88-3.32-1.03-1.5-2.62-1.7-3.18-1.73-1.34-.14-2.64.8-3.32.8-.7 0-1.76-.79-2.9-.76-1.47.02-2.84.87-3.6 2.19-1.55 2.69-.4 6.66 1.1 8.83.75 1.07 1.63 2.27 2.78 2.23 1.13-.05 1.55-.72 2.91-.72 1.35 0 1.74.72 2.92.69 1.21-.02 1.97-1.08 2.7-2.16.87-1.25 1.22-2.48 1.24-2.54-.03-.01-2.51-.96-2.53-3.51Zm-2.19-6.43c.61-.75 1.03-1.78.91-2.82-.88.04-1.96.59-2.59 1.33-.55.64-1.05 1.7-.92 2.71.99.08 1.99-.49 2.6-1.22Z" />
        </svg>
      )
    case 'android':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
          <path d="M4.6 3.55a1.2 1.2 0 0 0-.6 1.05v14.8a1.2 1.2 0 0 0 .6 1.05l.12.06L13 12.2v-.4L4.72 3.5l-.12.05Zm11.27 11.24-2.77-2.77v-.04l2.77-2.77.08.05 3.28 1.86c.94.53.94 1.4 0 1.93l-3.28 1.87-.08-.13Zm-1.01 1.01L13.1 14 5.73 21.37c.3.26.78.28 1.31-.02l7.82-5.55Zm0-7.6L7.04 2.65c-.53-.3-1.01-.28-1.31-.02L13.1 10l1.76-1.8Z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.04-1.62-4.78-4.18-4.78-1.93 0-2.8 1.06-3.28 1.8V8.5H9.6c.04.95 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47v5.91h3.38v-6.48h.26Z" />
        </svg>
      )
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
          <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.31-.13-2.48-.13-2.46 0-4.14 1.5-4.14 4.25V9.6H7.4v3.2h2.77V21h3.33Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
        </svg>
      )
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
          <path d="M18.24 3.5h2.98l-6.51 7.44L22.36 21h-6l-4.7-6.14L6.28 21H3.3l6.96-7.95L2.94 3.5h6.15l4.24 5.61L18.24 3.5Zm-1.05 15.72h1.65L8.18 5.19H6.41l10.78 14.03Z" />
        </svg>
      )
    case 'lock':
      return (
        <svg {...common}>
          <rect x="4.5" y="10.5" width="15" height="9.5" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 10.5V7.8a4 4 0 1 1 8 0v2.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="15.2" r="1.2" fill="currentColor" />
        </svg>
      )
  }
}
