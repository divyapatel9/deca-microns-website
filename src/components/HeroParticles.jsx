import { useMemo } from 'react'
import { motion } from 'framer-motion'

// Decorative mineral "micron" particles drifting in the hero.
export default function HeroParticles({ count = 26 }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 6,
        delay: Math.random() * 4,
        duration: 6 + Math.random() * 8,
        opacity: 0.15 + Math.random() * 0.5,
      })),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-brand-300"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.size,
            height: d.size,
            opacity: d.opacity,
          }}
          animate={{ y: [0, -30, 0], opacity: [d.opacity, d.opacity * 1.6, d.opacity] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
