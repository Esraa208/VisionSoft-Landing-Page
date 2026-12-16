import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { fetchCompanyConfig } from '../services/companyConfig'
import { defaultCompanyConfig } from './defaultCompany'
import type { CompanyConfig } from './types'

const CompanyContext = createContext<CompanyConfig>(defaultCompanyConfig)

export function CompanyProvider({ children }: { children: ReactNode }) {
  const [company, setCompany] = useState<CompanyConfig>(defaultCompanyConfig)

  useEffect(() => {
    const controller = new AbortController()
    fetchCompanyConfig(controller.signal).then((loaded) => {
      setCompany(loaded)
    })
    return () => controller.abort()
  }, [])

  useLayoutEffect(() => {
    const { theme, brand } = company
    const rootStyle = document.documentElement.style

    rootStyle.setProperty('--color-signal', theme.primary)
    rootStyle.setProperty('--color-signal-bright', `color-mix(in srgb, ${theme.primary} 82%, white)`)
    rootStyle.setProperty('--color-signal-soft', `color-mix(in srgb, ${theme.primary} 12%, white)`)
    rootStyle.setProperty('--color-signal-deep', `color-mix(in srgb, ${theme.primary} 78%, black)`)

    rootStyle.setProperty('--color-route', theme.secondary)
    rootStyle.setProperty('--color-route-soft', `color-mix(in srgb, ${theme.secondary} 12%, white)`)
    rootStyle.setProperty('--color-route-deep', `color-mix(in srgb, ${theme.secondary} 72%, black)`)

    rootStyle.setProperty('--color-amber', theme.accent)

    rootStyle.setProperty('--color-ink', theme.darkBg)
    rootStyle.setProperty('--color-navy', `color-mix(in srgb, ${theme.darkBg} 88%, #1e3a5f)`)
    rootStyle.setProperty('--color-panel', `color-mix(in srgb, ${theme.darkBg} 76%, #2a4c75)`)

    rootStyle.setProperty('--color-canvas', theme.lightBg)
    rootStyle.setProperty('--color-canvas-deep', `color-mix(in srgb, ${theme.lightBg} 92%, #b8aa94)`)

    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', theme.darkBg)
    }

    const iconHref = brand.faviconUrl || brand.logoUrl
    if (iconHref) {
      const iconLink = document.querySelector('link[rel="icon"]')
      if (iconLink) {
        iconLink.setAttribute('href', iconHref)
      }
    }
  }, [company])

  return <CompanyContext.Provider value={company}>{children}</CompanyContext.Provider>
}

export function useCompany(): CompanyConfig {
  return useContext(CompanyContext)
}
