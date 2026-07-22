import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, PhoneCall } from 'lucide-react'
import Reveal from './Reveal.jsx'
import siteConfig from '../config/siteConfig.js'

export default function CTASection({ className = 'py-24 sm:py-28' }) {
  return (
    <section className={className}>
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-ink-900 px-6 py-10 text-mist-50 shadow-lift sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-[0.12]" />
          <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.16]" />
          <motion.div
            aria-hidden
            animate={{ y: [0, -24, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-copper-500/15 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
            <Reveal>
              <div>
                <span className="kicker kicker-light">Need a production-ready grade?</span>
                <h2 className="mt-6 max-w-2xl display text-4xl leading-[1.05] sm:text-5xl">
                  Tell us the spec for <span className="italic text-copper-500">your next batch.</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg text-mist-100/72">
                  Share your target micron, surface treatment and volume. We will respond within one business day with
                  the right grade and a tailored quote for PAN India delivery.
                </p>
              </div>
            </Reveal>
            <Reveal direction="left">
              <div className="flex flex-col items-start gap-4 lg:items-end">
                <Link to="/contact" className="btn-accent w-full justify-center sm:w-auto">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                className="group inline-flex items-center gap-3 text-mist-100/80 transition hover:text-mist-50"
              >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-mist-50/15 bg-mist-50/8 transition group-hover:border-copper-500">
                    <PhoneCall className="h-4 w-4" />
                  </span>
                  <span className="font-semibold">{siteConfig.contact.phone}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
