import type { IconName } from '../components/Icon'

export type Lang = 'ar' | 'en'

export interface LocalizedText {
  ar: string
  en: string
}

export interface CompanyTheme {
  primary: string
  secondary: string
  accent: string
  darkBg: string
  lightBg: string
  heroBgImage?: string
  heroBgOpacity?: number
}

export interface CompanyBrand {
  name: LocalizedText
  logoUrl?: string
  faviconUrl?: string
}

export type SocialPlatformId = 'facebook' | 'instagram' | 'linkedin' | 'x'

export interface SocialLinkItem {
  id: SocialPlatformId
  href?: string | null
}

export interface CompanyContact {
  whatsapp?: string | null
  email?: string | null
  phone?: {
    display?: string | null
    href?: string | null
  } | null
  social?: SocialLinkItem[] | null
}

export interface CompanyApps {
  title?: LocalizedText
  androidHref?: string | null
  iosHref?: string | null
}

export interface HeroStatItem {
  value: string
}

export interface ServiceItem {
  id: string
  icon: IconName
  tag?: LocalizedText
  title: LocalizedText
  body: LocalizedText
}

export interface NetworkRegionConfig {
  id: string
  label: LocalizedText
  eta: LocalizedText
  sla: string
}

export interface CompanyConfig {
  brand: CompanyBrand
  theme: CompanyTheme
  contact: CompanyContact
  apps?: CompanyApps
  slaRate?: string
  heroStats: HeroStatItem[]
  governorates: {
    ar: string[]
    en: string[]
  }
  networkRegions: NetworkRegionConfig[]
  services: ServiceItem[]
}

export interface ShipmentDetails {
  sender: string
  recipient: string
  recipientPhone: string
  address: string
  quantity: string
  total: string
}

export interface ShipmentRecord {
  waybill: string
  status: LocalizedText
  stageIndex: 0 | 1 | 2 | 3
  deliveredAt?: string | null
  isUnlocked: boolean
  details?: ShipmentDetails
}

export interface VerifyLast4Result {
  verified: boolean
  details?: ShipmentDetails
}
