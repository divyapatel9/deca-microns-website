import { useEffect, useRef, useState } from 'react'
import { useInView, motion } from 'framer-motion'

export default function StatCounter({ value, suffix = '', label, decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf
    const duration = 1600
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-IN')

  return (
    <motion.div ref={ref} className="text-center">
      <div className="font-display text-4xl font-extrabold text-ink-900 sm:text-5xl">
        {formatted}
        <span className="text-copper-500">{suffix}</span>
      </div>
      <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">{label}</p>
    </motion.div>
  )
}
