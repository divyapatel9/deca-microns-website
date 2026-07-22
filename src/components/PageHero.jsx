import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'

export default function PageHero({ eyebrow, title, titleAccent, subtitle, breadcrumb }) {
  return (
    <section className="py-24 sm:py-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-ink-900/8 bg-mist-50/70 px-6 py-10 text-ink-900 shadow-soft backdrop-blur-md sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-[0.05]" />
          <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.12]" />
          <motion.div
            aria-hidden
            animate={{ y: [0, -22, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full bg-copper-500/12 blur-3xl"
          />
          <motion.div
            aria-hidden
            animate={{ y: [0, 18, 0] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-200/24 blur-3xl"
          />
          <div className="relative">
            {breadcrumb && (
              <Reveal>
                <nav className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-brand-700/45">
                  <Link to="/" className="transition hover:text-copper-500">
                    Home
                  </Link>
                  <span className="text-copper-500">/</span>
                  <span className="text-brand-600/70">{breadcrumb}</span>
                </nav>
              </Reveal>
            )}
            {eyebrow && (
              <Reveal>
                <span className="kicker">{eyebrow}</span>
              </Reveal>
            )}
            <Reveal delay={0.06}>
              <h1 className="mt-6 max-w-4xl display text-[2.6rem] font-semibold leading-[1.04] text-ink-900 sm:text-6xl lg:text-[4.2rem]">
                {title}
                {titleAccent && <span className="italic text-copper-500"> {titleAccent}</span>}
              </h1>
            </Reveal>
            {subtitle && (
              <Reveal delay={0.12}>
                <p className="mt-7 max-w-2xl text-lg leading-relaxed text-brand-600/70">{subtitle}</p>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
