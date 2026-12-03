import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { Copy, Lang } from '../content'
import { cx } from '../cx'
import { Icon } from './Icon'
import { Mark } from './Mark'
import { EASE_OUT, Reveal, SpotlightCard } from './Motion'
import { SectionHeading } from './SectionHeading'

interface HubRegion {
  id: string
  label: { ar: string; en: string }
  x: number
  y: number
  eta: { ar: string; en: string }
  sla: string
  fleet: string
  event: { ar: string; en: string }
  color: string
}

const REGIONS: HubRegion[] = [
  {
    id: 'cairo',
    label: { ar: 'القاهرة الكبرى', en: 'Greater Cairo' },
    x: 245,
    y: 135,
    eta: { ar: 'نفس اليوم', en: 'Same Day' },
    sla: '99.6%',
    fleet: '140+',
    event: {
      ar: 'تم استلام 38 شحنة من مركز القاهرة الرئيسي • الآن',
      en: '38 parcels dispatched from Cairo Central Hub • Just now',
    },
    color: '#FF5412',
  },
  {
    id: 'alex',
    label: { ar: 'الإسكندرية', en: 'Alexandria' },
    x: 105,
    y: 78,
    eta: { ar: '24 ساعة', en: '24 Hours' },
    sla: '99.4%',
    fleet: '65+',
    event: {
      ar: 'شحنة #VS-8841 وصلت مخزن الإسكندرية • منذ دقيقة',
      en: 'Parcel #VS-8841 arrived at Alexandria Hub • 1m ago',
    },
    color: '#0EA5E9',
  },
  {
    id: 'delta',
    label: { ar: 'الدلتا والقناة', en: 'Delta & Canal' },
    x: 375,
    y: 92,
    eta: { ar: '24 ساعة', en: '24 Hours' },
    sla: '99.2%',
    fleet: '85+',
    event: {
      ar: 'تسليم مؤكد وتحصيل فوري في المنصورة • منذ دقيقتين',
      en: 'Verified delivery & COD settled in Mansoura • 2m ago',
    },
    color: '#10B981',
  },
  {
    id: 'upper',
    label: { ar: 'صعيد مصر', en: 'Upper Egypt' },
    x: 270,
    y: 230,
    eta: { ar: '48 ساعة', en: '48 Hours' },
    sla: '98.9%',
    fleet: '55+',
    event: {
      ar: 'انطلاق قافلة التوصيل السريع إلى أسيوط • الآن',
      en: 'Express linehaul departed toward Asyut • Active',
    },
    color: '#FFB020',
  },
]

const ROUTES = [
  { id: 'r1', d: 'M 245 135 Q 175 82 105 78', from: '#FF5412', to: '#0EA5E9', dur: '3.4s' },
  { id: 'r2', d: 'M 245 135 Q 312 95 375 92', from: '#FF5412', to: '#10B981', dur: '3.0s' },
  { id: 'r3', d: 'M 245 135 Q 285 182 270 230', from: '#FF5412', to: '#FFB020', dur: '3.8s' },
  { id: 'r4', d: 'M 105 78 Q 160 185 270 230', from: '#0EA5E9', to: '#FFB020', dur: '4.6s' },
]

export function Work({ copy, lang }: { copy: Copy['work']; lang: Lang }) {
  return (
    <section id="work" className="bg-section-work relative overflow-hidden px-4 py-12 sm:px-5 sm:py-20 lg:py-28">
      {/* Modern ambient background accents */}
      <div aria-hidden="true" className="daylight-dots pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="orb-drift pointer-events-none absolute -end-24 top-16 h-80 w-80 rounded-full bg-route/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="orb-drift-reverse pointer-events-none absolute -start-24 bottom-12 h-80 w-80 rounded-full bg-signal/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} lang={lang} />

        <div className="mt-8 grid items-center gap-7 sm:mt-12 sm:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Staggered Trust Pillars */}
          <ul className="grid gap-3 sm:gap-4">
            {copy.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.1} y={20}>
                <motion.li
                  whileHover={{ x: lang === 'ar' ? -5 : 5 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                >
                  <SpotlightCard className="group flex items-center gap-3.5 rounded-2xl bg-white/90 px-4 py-3.5 shadow-[0_14px_34px_-24px_rgba(6,16,27,0.22)] ring-1 ring-ink/8 backdrop-blur-md transition-shadow hover:shadow-[0_22px_48px_-24px_rgba(6,16,27,0.28)] sm:gap-4 sm:px-5 sm:py-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-signal to-signal-bright text-white shadow-[0_10px_22px_-8px_rgba(255,84,18,0.7)] transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
                      <Icon name="check" className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <span className="text-sm font-bold text-ink sm:text-base">{item.title}</span>
                  </SpotlightCard>
                </motion.li>
              </Reveal>
            ))}
          </ul>

          {/* Signature Interactive Live Dispatch Command Hub */}
          <Reveal delay={0.14} y={26}>
            <LiveNetworkHub copy={copy} lang={lang} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function LiveNetworkHub({ copy, lang }: { copy: Copy['work']; lang: Lang }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // Subtle 3D tilt physics
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 180, damping: 24 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 180, damping: 24 })

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REGIONS.length)
    }, 3400)
    return () => window.clearInterval(id)
  }, [paused])

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function handleMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
    setPaused(false)
  }

  const activeHub = REGIONS[activeIndex]

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#0c2038] via-[#071526] to-[#050d17] p-4 text-white shadow-[0_34px_90px_-28px_rgba(6,16,27,0.85)] sm:rounded-[2rem] sm:p-7"
    >
      {/* Top animated scanner beam */}
      <div aria-hidden="true" className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-[2px]" />

      {/* Subtle ambient glow tied to active hub color */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: activeHub.color }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full opacity-20 blur-3xl"
      />

      {/* Header: Brand + Live Network Pill */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-navy shadow-lg ring-2 ring-white/15">
            <Mark className="h-7 w-7" />
          </span>
          <div>
            <p className={cx('text-lg font-extrabold leading-tight text-white', lang === 'en' && 'font-display tracking-tight')}>
              Vision Soft
            </p>
            <p className="text-xs text-white/60">{copy.panel}</p>
          </div>
        </div>

        <span className="glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-white/90">
          <span className="pulse-dot h-2 w-2 rounded-full bg-go" />
          {lang === 'ar' ? 'الشبكة تعمل الآن' : 'Network Live'}
        </span>
      </div>

      {/* Interactive Live Radar & Animated Cargo Network Map */}
      <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#050e1a]/90 p-3">
        <div aria-hidden="true" className="map-dots pointer-events-none absolute inset-0 opacity-70" />

        {/* Centered rotating radar sweep behind Cairo Hub */}
        <div
          aria-hidden="true"
          className="radar-sweep pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55"
        />

        <svg viewBox="0 0 480 270" className="relative z-10 h-44 w-full sm:h-60" fill="none">
          <defs>
            {ROUTES.map((route) => (
              <linearGradient key={route.id} id={`grad-${route.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={route.from} />
                <stop offset="100%" stopColor={route.to} />
              </linearGradient>
            ))}
            <filter id="glow-packet" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Concentric tactical radar rings centered on Cairo Hub */}
          <circle cx="245" cy="135" r="46" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 5" />
          <circle cx="245" cy="135" r="92" stroke="rgba(255,255,255,0.06)" />
          <circle cx="245" cy="135" r="140" stroke="rgba(255,255,255,0.04)" />

          {/* Animated Shipping Routes + Traveling Cargo Packets */}
          {ROUTES.map((route) => (
            <g key={route.id}>
              {/* Base faint path */}
              <path d={route.d} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
              {/* Animated dashed energy route */}
              <path
                d={route.d}
                stroke={`url(#grad-${route.id})`}
                strokeWidth="2.2"
                strokeDasharray="5 10"
                strokeLinecap="round"
                className="route-path"
              />
              {/* Live moving cargo packet dot along route */}
              <circle r="3.6" fill="#ffffff" filter="url(#glow-packet)">
                <animateMotion dur={route.dur} repeatCount="indefinite" path={route.d} />
              </circle>
            </g>
          ))}

          {/* Interactive Hub Nodes */}
          {REGIONS.map((hub, idx) => {
            const isActive = idx === activeIndex
            return (
              <g
                key={hub.id}
                onClick={() => {
                  setPaused(true)
                  setActiveIndex(idx)
                }}
                className="cursor-pointer"
              >
                {isActive && (
                  <>
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r="14"
                      stroke={hub.color}
                      strokeWidth="1.5"
                      className="sonar-ring"
                      style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
                    />
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r="14"
                      stroke={hub.color}
                      strokeWidth="1.5"
                      className="sonar-ring-delayed"
                      style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
                    />
                  </>
                )}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isActive ? 8 : 5.5}
                  fill={hub.color}
                  stroke="#050e1a"
                  strokeWidth="2.5"
                />
                {/* Hub Label Pill */}
                <g transform={`translate(${hub.x}, ${hub.y - 17})`}>
                  <rect
                    x="-46"
                    y="-12"
                    width="92"
                    height="20"
                    rx="10"
                    fill={isActive ? 'rgba(255,255,255,0.16)' : 'rgba(5,14,26,0.78)'}
                    stroke={isActive ? hub.color : 'rgba(255,255,255,0.14)'}
                    strokeWidth="1"
                  />
                  <text
                    x="0"
                    y="2"
                    textAnchor="middle"
                    fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.75)'}
                    fontSize="10"
                    fontWeight={isActive ? '700' : '500'}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {hub.label[lang]}
                  </text>
                </g>
              </g>
            )
          })}
        </svg>

        {/* Live Telemetry Metrics Strip inside the Map */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeHub.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="relative z-10 mt-2 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center"
          >
            <div className="rounded-xl bg-white/[0.04] px-2 py-2">
              <p className="text-[10px] text-white/50">{lang === 'ar' ? 'زمن التوصيل' : 'Avg Delivery'}</p>
              <p className="mt-0.5 text-xs font-bold text-white sm:text-sm">{activeHub.eta[lang]}</p>
            </div>
            <div className="rounded-xl bg-white/[0.04] px-2 py-2">
              <p className="text-[10px] text-white/50">{lang === 'ar' ? 'دقة المواعيد' : 'On-Time SLA'}</p>
              <p className="mt-0.5 font-display text-xs font-extrabold text-go sm:text-sm" dir="ltr">
                {activeHub.sla}
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.04] px-2 py-2">
              <p className="text-[10px] text-white/50">{lang === 'ar' ? 'أسطول نشط' : 'Active Fleet'}</p>
              <p className="mt-0.5 font-display text-xs font-extrabold text-signal-bright sm:text-sm" dir="ltr">
                {activeHub.fleet}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Region Selector Pills */}
      <div className="relative z-10 mt-4 flex flex-wrap gap-2">
        {REGIONS.map((hub, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={hub.id}
              type="button"
              onClick={() => {
                setPaused(true)
                setActiveIndex(idx)
              }}
              className={cx(
                'relative rounded-full px-3 py-1.5 text-xs font-bold transition',
                isActive
                  ? 'text-white'
                  : 'border border-white/10 bg-white/[0.04] text-white/65 hover:border-white/25 hover:text-white',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="work-region-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-signal to-signal-bright shadow-[0_6px_18px_-6px_rgba(255,84,18,0.85)]"
                />
              )}
              {hub.label[lang]}
            </button>
          )
        })}
      </div>

      {/* Live Dispatch Activity Ticker */}
      <div className="relative z-10 mt-4 flex items-center gap-2.5 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-signal/20 text-signal-bright">
          <Icon name="truck" className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeHub.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="truncate font-medium text-white/85"
            >
              {activeHub.event[lang]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
