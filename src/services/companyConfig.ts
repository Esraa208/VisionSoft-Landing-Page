import { defaultCompanyConfig } from '../config/defaultCompany'
import type { CompanyConfig } from '../config/types'

export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? ''

type PartialCompanyConfig = {
  brand?: Partial<CompanyConfig['brand']>
  theme?: Partial<CompanyConfig['theme']>
  contact?: Partial<CompanyConfig['contact']>
  apps?: CompanyConfig['apps'] | null
  slaRate?: string
  heroStats?: CompanyConfig['heroStats']
  governorates?: Partial<CompanyConfig['governorates']>
  networkRegions?: CompanyConfig['networkRegions']
  services?: CompanyConfig['services']
}

function mergeCompanyConfig(remote: PartialCompanyConfig): CompanyConfig {
  const base = defaultCompanyConfig
  return {
    brand: {
      ...base.brand,
      ...remote.brand,
      name: {
        ...base.brand.name,
        ...remote.brand?.name,
      },
    },
    theme: {
      ...base.theme,
      ...remote.theme,
    },
    contact: remote.contact
      ? {
          email: remote.contact.email,
          whatsapp: remote.contact.whatsapp,
          phone: remote.contact.phone,
          social: remote.contact.social ?? [],
        }
      : {},
    apps: remote.apps && (remote.apps.androidHref?.trim() || remote.apps.iosHref?.trim()) ? remote.apps : undefined,
    slaRate: remote.slaRate ?? base.slaRate,
    heroStats: Array.isArray(remote.heroStats) ? remote.heroStats : base.heroStats,
    governorates: {
      ar: Array.isArray(remote.governorates?.ar) ? remote.governorates.ar : base.governorates.ar,
      en: Array.isArray(remote.governorates?.en) ? remote.governorates.en : base.governorates.en,
    },
    networkRegions:
      Array.isArray(remote.networkRegions) && remote.networkRegions.length > 0
        ? remote.networkRegions
        : base.networkRegions,
    services: Array.isArray(remote.services) ? remote.services : base.services,
  }
}

export async function fetchCompanyConfig(signal?: AbortSignal): Promise<CompanyConfig> {
  if (!API_BASE_URL) {
    return defaultCompanyConfig
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/public/site-config`, {
      signal,
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      return defaultCompanyConfig
    }
    const payload = (await response.json()) as PartialCompanyConfig
    return mergeCompanyConfig(payload)
  } catch {
    return defaultCompanyConfig
  }
}
