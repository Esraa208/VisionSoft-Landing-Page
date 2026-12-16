import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useInView, useScroll, useSpring } from 'framer-motion'
import { cx } from '../cx'

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-signal via-amber to-route rtl:origin-right"
    />
  )
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SpotlightCard({
  children,
  className,
  tone = 'light',
}: {
  children: ReactNode
  className?: string
  tone?: 'light' | 'dark'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0, active: false })

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={cx('relative overflow-hidden', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background:
            tone === 'dark'
              ? `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, color-mix(in srgb, var(--color-signal) 18%, transparent), transparent 65%)`
              : `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, color-mix(in srgb, var(--color-signal) 9%, transparent), transparent 65%)`,
        }}
      />
      {children}
    </div>
  )
}

export function CountUpValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!inView) return
    // Match leading numeric part like "50,000+", "99.4%", "1,500+", keep "24/7" static
    if (value.includes('/')) {
      setDisplay(value)
      return
    }
    const match = value.match(/^([\d,]+(?:\.\d+)?)(.*)$/)
    if (!match) {
      setDisplay(value)
      return
    }
    const rawNum = match[1].replace(/,/g, '')
    const suffix = match[2] ?? ''
    const target = parseFloat(rawNum)
    const decimals = rawNum.includes('.') ? rawNum.split('.')[1].length : 0
    const hasCommas = match[1].includes(',')

    let frame = 0
    const duration = 1200
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = target * eased
      const formatted = decimals > 0
        ? current.toFixed(decimals)
        : Math.round(current).toLocaleString('en-US')
      setDisplay(`${hasCommas || decimals === 0 ? formatted : current.toFixed(decimals)}${suffix}`)
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setDisplay(value)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <span ref={ref} dir="ltr">
      {display}
    </span>
  )
}
