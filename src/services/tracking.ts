import type { Lang, LocalizedText, ShipmentDetails, ShipmentRecord, VerifyLast4Result } from '../config/types'
import { API_BASE_URL } from './companyConfig'

const ONE_DAY_MS = 24 * 60 * 60 * 1000

interface MockShipmentSeed {
  waybill: string
  phone: string
  status: LocalizedText
  stageIndex: 0 | 1 | 2 | 3
  hoursSinceDelivered?: number
  details: { ar: ShipmentDetails; en: ShipmentDetails }
}

const MOCK_SHIPMENTS: MockShipmentSeed[] = [
  {
    waybill: 'VS-0482-7731',
    phone: '01013123001',
    status: { ar: 'قيد التوصيل', en: 'Out for delivery' },
    stageIndex: 2,
    details: {
      ar: {
        sender: 'متجر تجربة (عميل تجربة)',
        recipient: 'احمد',
        recipientPhone: '01013123001',
        address: 'الشرقية : العاشر من رمضان | مجاوره 72 عماره رقم 180',
        quantity: '1',
        total: '1,200.0',
      },
      en: {
        sender: 'Trial store (trial customer)',
        recipient: 'Ahmed',
        recipientPhone: '01013123001',
        address: 'Sharqia: 10th of Ramadan | beside 72, building 180',
        quantity: '1',
        total: '1,200.0',
      },
    },
  },
  {
    waybill: 'VS-9910-4420',
    phone: '01013123001',
    status: { ar: 'تم التسليم', en: 'Delivered' },
    stageIndex: 3,
    // Delivered 6 hours ago -> still visible within the 24h window
    hoursSinceDelivered: 6,
    details: {
      ar: {
        sender: 'متجر النور للإلكترونيات',
        recipient: 'احمد',
        recipientPhone: '01013123001',
        address: 'القاهرة : مدينة نصر | شارع عباس العقاد عمارة 44',
        quantity: '2',
        total: '2,450.0',
      },
      en: {
        sender: 'Al-Nour Electronics Store',
        recipient: 'Ahmed',
        recipientPhone: '01013123001',
        address: 'Cairo: Nasr City | Abbas El-Akkad St, bldg 44',
        quantity: '2',
        total: '2,450.0',
      },
    },
  },
  {
    waybill: 'VS-1102-3300',
    phone: '01013123001',
    status: { ar: 'تم التسليم', en: 'Delivered' },
    stageIndex: 3,
    // Delivered 72 hours (3 days) ago -> automatically excluded from phone search list
    hoursSinceDelivered: 72,
    details: {
      ar: {
        sender: 'متجر السعادة',
        recipient: 'احمد',
        recipientPhone: '01013123001',
        address: 'الجيزة : الدقي | شارع التحرير رقم 19',
        quantity: '1',
        total: '650.0',
      },
      en: {
        sender: 'Happiness Store',
        recipient: 'Ahmed',
        recipientPhone: '01013123001',
        address: 'Giza: Dokki | El-Tahrir St, No. 19',
        quantity: '1',
        total: '650.0',
      },
    },
  },
  {
    waybill: 'VS-7750-1988',
    phone: '01122334492',
    status: { ar: 'مخزن الشحن', en: 'Shipping warehouse' },
    stageIndex: 1,
    details: {
      ar: {
        sender: 'براند أزياء القاهرة',
        recipient: 'سارة محمود',
        recipientPhone: '01122334492',
        address: 'الإسكندرية : سموحة | شارع فوزي معاذ رقم 12',
        quantity: '3',
        total: '1,850.0',
      },
      en: {
        sender: 'Cairo Fashion Brand',
        recipient: 'Sara Mahmoud',
        recipientPhone: '01122334492',
        address: 'Alexandria: Smouha | Fawzy Moaz St, No. 12',
        quantity: '3',
        total: '1,850.0',
      },
    },
  },
]

function normalizeWaybill(raw: string): string {
  return raw.trim().toUpperCase()
}

function normalizePhone(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '')
  if (digits.startsWith('20') && digits.length === 12) {
    return `0${digits.slice(2)}`
  }
  return digits
}

function resolveDeliveredAt(seed: MockShipmentSeed): string | null {
  if (seed.stageIndex !== 3 || seed.hoursSinceDelivered == null) return null
  return new Date(Date.now() - seed.hoursSinceDelivered * 60 * 60 * 1000).toISOString()
}

function buildFallbackSeed(waybill: string): MockShipmentSeed {
  return {
    ...MOCK_SHIPMENTS[0],
    waybill: normalizeWaybill(waybill),
    status: { ar: 'بانتظار الموافقة', en: 'Waiting for approval' },
    stageIndex: 0,
  }
}

export function isExpiredDelivered(
  shipment: Pick<ShipmentRecord, 'stageIndex' | 'deliveredAt'>,
  now = Date.now(),
): boolean {
  if (shipment.stageIndex !== 3 || !shipment.deliveredAt) {
    return false
  }
  const deliveredMs = Date.parse(shipment.deliveredAt)
  if (Number.isNaN(deliveredMs)) {
    return false
  }
  return now - deliveredMs > ONE_DAY_MS
}

export function looksLikePhoneQuery(raw: string): boolean {
  const trimmed = raw.trim()
  if (!trimmed || /[A-Za-z\u0600-\u06FF]/.test(trimmed)) {
    return false
  }
  const digits = trimmed.replace(/[^\d]/g, '')
  return digits.length >= 10 && digits.length <= 15
}

export async function trackByWaybill(waybill: string, _lang: Lang): Promise<ShipmentRecord | null> {
  const normalized = normalizeWaybill(waybill)
  if (normalized.length < 3) {
    return null
  }

  if (API_BASE_URL) {
    const response = await fetch(
      `${API_BASE_URL}/api/public/tracking?waybill=${encodeURIComponent(normalized)}`,
      { headers: { Accept: 'application/json' } },
    )
    if (response.status === 404) return null
    if (!response.ok) throw new Error('Tracking request failed')
    const data = (await response.json()) as ShipmentRecord | null
    if (!data) return null
    return {
      ...data,
      isUnlocked: false,
      details: undefined,
    }
  }

  await new Promise((resolve) => window.setTimeout(resolve, 360))
  const found = MOCK_SHIPMENTS.find((item) => item.waybill === normalized) ?? buildFallbackSeed(normalized)

  return {
    waybill: found.waybill,
    status: found.status,
    stageIndex: found.stageIndex,
    deliveredAt: resolveDeliveredAt(found),
    isUnlocked: false,
  }
}

export async function verifyWaybillLast4(
  waybill: string,
  last4: string,
  lang: Lang,
): Promise<VerifyLast4Result> {
  const normalized = normalizeWaybill(waybill)
  const cleanLast4 = last4.replace(/[^\d]/g, '')
  if (cleanLast4.length !== 4) {
    return { verified: false }
  }

  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/api/public/tracking/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ waybill: normalized, last4: cleanLast4 }),
    })
    if (!response.ok) {
      return { verified: false }
    }
    return (await response.json()) as VerifyLast4Result
  }

  await new Promise((resolve) => window.setTimeout(resolve, 260))
  const found = MOCK_SHIPMENTS.find((item) => item.waybill === normalized) ?? buildFallbackSeed(normalized)
  const expectedLast4 = found.phone.slice(-4)

  if (cleanLast4 !== expectedLast4) {
    return { verified: false }
  }

  return {
    verified: true,
    details: found.details[lang],
  }
}

export async function trackByPhone(phone: string, lang: Lang): Promise<ShipmentRecord[]> {
  const normalized = normalizePhone(phone)
  if (normalized.length < 8) {
    return []
  }

  if (API_BASE_URL) {
    const response = await fetch(
      `${API_BASE_URL}/api/public/tracking?phone=${encodeURIComponent(normalized)}`,
      { headers: { Accept: 'application/json' } },
    )
    if (response.status === 404) return []
    if (!response.ok) throw new Error('Phone tracking request failed')
    const data = (await response.json()) as ShipmentRecord[]
    const list = Array.isArray(data) ? data : []
    return list
      .filter((item) => !isExpiredDelivered(item))
      .map((item) => ({ ...item, isUnlocked: true }))
  }

  await new Promise((resolve) => window.setTimeout(resolve, 360))
  const matches = MOCK_SHIPMENTS.filter((item) => normalizePhone(item.phone) === normalized)

  return matches
    .map((seed): ShipmentRecord => ({
      waybill: seed.waybill,
      status: seed.status,
      stageIndex: seed.stageIndex,
      deliveredAt: resolveDeliveredAt(seed),
      isUnlocked: true,
      details: seed.details[lang],
    }))
    .filter((item) => !isExpiredDelivered(item))
}
