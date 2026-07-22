import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import HeroParticles from '../components/HeroParticles.jsx'
import MediaFrame from '../components/MediaFrame.jsx'
import images from '../config/images.js'

const ease = [0.22, 1, 0.36, 1]
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.08 + i * 0.06, ease },
  }),
}

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden text-ink-900">
      <HeroParticles />
      <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:28px_28px] opacity-[0.05]" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.1]" />
      <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-brand-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-copper-500/10 blur-3xl" />

      <div className="absolute inset-0">
        <MediaFrame
          src={images.heroQuarry}
          alt="Fine white mineral powder close-up"
          className="h-full w-full"
          rounded="rounded-none"
          overlay
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#EDF0F3]/92 via-[#EDF0F3]/66 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0b1d2f]/12" />
          <div className="absolute inset-0 bg-noise opacity-[0.1]" />

          <div className="container-page relative h-full">
            <motion.div
              initial="hidden"
              animate="show"
              className="absolute left-5 top-[8.75rem] max-w-2xl sm:left-8 lg:left-12"
            >
              <motion.span custom={0} variants={fadeUp} className="kicker">
                Industrial Minerals
              </motion.span>

              <motion.h1
                custom={1}
                variants={fadeUp}
                className="mt-6 max-w-xl display text-[2.7rem] leading-[0.96] text-ink-900 sm:text-6xl lg:text-[5.6rem]"
              >
                Precision mineral powders
                <span className="block italic text-copper-500">for industrial production.</span>
              </motion.h1>

              <motion.p
                custom={2}
                variants={fadeUp}
                className="mt-5 max-w-lg text-base leading-relaxed text-brand-600/78 sm:text-lg"
              >
                Calcite and dolomite engineered for stable brightness, clean dispersion, and dependable batches.
              </motion.p>

              <motion.div custom={3} variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-accent">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/products" className="btn-ghost bg-mist-50/80 backdrop-blur-sm">
                  View Specs
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </MediaFrame>
      </div>
    </section>
  )
}
