import { Mail, Phone, MapPin, MessageCircle, Clock, ArrowUpRight } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import RFQForm from '../components/RFQForm.jsx'
import { Kicker } from '../components/primitives.jsx'
import siteConfig from '../config/siteConfig.js'

export default function Contact() {
  const c = siteConfig.contact
  const wa = c.whatsapp.replace(/[^0-9]/g, '')
  const items = [
    { Icon: MapPin, label: 'Visit us', value: c.addressLines.join(', '), href: `https://maps.google.com/?q=${encodeURIComponent(c.mapsQuery)}` },
    { Icon: Phone, label: 'Call us', value: c.phone, href: `tel:${c.phone}` },
    { Icon: Mail, label: 'Email us', value: c.email, href: `mailto:${c.email}` },
    { Icon: MessageCircle, label: 'WhatsApp', value: c.phone, href: `https://wa.me/${wa}` },
  ]

  return (
    <PageTransition>
      <Seo
        title="Contact Deca Microns | Request a Quote for Calcium Carbonate Powder"
        description="Get in touch with Deca Microns for calcite powder, dolomite powder and GCC pricing, samples and bulk supply enquiries. Based in Palanpur, Banaskantha, Gujarat, India."
        keywords="calcium carbonate powder price India, bulk calcite powder supplier, dolomite powder wholesale supplier, calcium carbonate manufacturer contact"
      />
      <PageHero
        breadcrumb="Contact"
        eyebrow="Request a Quote"
        title="Let's talk"
        titleAccent="specifications."
        subtitle="Tell us your target micron, surface treatment and volume — we respond within one business day with a tailored quote."
      />

      <section className="section">
        <div className="container-page grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact info — hairline rows, no boxes */}
          <div>
            <Reveal>
              <Kicker>Get in touch</Kicker>
              <h2 className="mt-5 display text-3xl text-ink-900 sm:text-4xl">Reach us directly</h2>
              <p className="mt-4 font-light text-brand-600/75">
                Use any channel below, or the enquiry form. We support both domestic and export buyers.
              </p>
            </Reveal>

            <ul className="mt-10 border-t border-ink-900/10">
              {items.map((it, i) => (
                <Reveal key={it.label} delay={i * 0.06} as="li">
                  <a
                    href={it.href}
                    target={it.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-5 border-b border-ink-900/10 py-5"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center border border-ink-900/15 text-copper-500 transition-colors group-hover:border-copper-500 group-hover:bg-copper-500 group-hover:text-white">
                      <it.Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-brand-600/75">
                        {it.label}
                      </span>
                      <span className="mt-0.5 block truncate font-semibold text-ink-900">{it.value}</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-ink-900/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper-500" />
                  </a>
                </Reveal>
              ))}
            </ul>

            <Reveal>
              <div className="mt-6 flex items-center gap-3 text-sm text-brand-600/75">
                <Clock className="h-5 w-5 text-copper-500" />
                <span>Mon – Sat, 9:30 AM – 6:30 PM IST</span>
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-8 overflow-hidden border border-ink-900/10 shadow-soft">
                <iframe
                  title="Location map"
                  className="h-64 w-full grayscale contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(c.mapsQuery)}&output=embed`}
                />
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div>
            <Reveal direction="left">
              <RFQForm />
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
