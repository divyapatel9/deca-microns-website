import { PhoneCall, ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import siteConfig from '../config/siteConfig.js'
import { useQuoteModal } from '../context/QuoteModalContext.jsx'

export default function CTASection({ className = 'py-24 sm:py-28' }) {
  const { openQuoteModal } = useQuoteModal()
  return (
    <section className={className}>
      <div className="container-page">
        <div className="relative overflow-hidden border border-white/10 bg-ink-900 px-6 py-10 text-mist-50 shadow-lift sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-[0.12]" />
          <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.16]" />
          <span className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t border-copper-500/60" />
          <span className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r border-t border-copper-500/60" />
          <span className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b border-l border-copper-500/60" />
          <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-copper-500/60" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
            <Reveal>
              <div>
                <span className="kicker kicker-light">Need a production-ready grade?</span>
                <h2 className="mt-6 max-w-2xl display text-4xl leading-[1.05] sm:text-5xl">
                  Tell us the spec for <span className="italic text-copper-500">your next batch.</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg font-light text-mist-100/75">
                  Share your target micron, surface treatment and volume. We will respond within one business day with
                  the right grade and a tailored quote for PAN India delivery.
                </p>
              </div>
            </Reveal>
            <Reveal direction="left">
              <div className="flex flex-col items-start gap-4 lg:items-end">
                <button type="button" onClick={openQuoteModal} className="btn-accent w-full justify-center sm:w-auto">
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="group inline-flex items-center gap-3 text-mist-100/80 transition hover:text-mist-50"
                >
                  <span className="grid h-11 w-11 place-items-center border border-mist-50/15 bg-mist-50/8 transition group-hover:border-copper-500">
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
