import { motion } from 'framer-motion'

// Weighty, grounded scroll reveal — a measured rise, never a bounce.
const EASE = [0.16, 1, 0.3, 1]

const variants = {
  hidden: (d) => ({
    opacity: 0,
    y: d === 'up' ? 22 : d === 'down' ? -22 : 0,
    x: d === 'left' ? 22 : d === 'right' ? -22 : 0,
  }),
  show: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: { duration: 0.7, ease: EASE },
  },
}

export default function Reveal({ children, direction = 'up', delay = 0, className = '', as = 'div' }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      custom={direction}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  )
}
