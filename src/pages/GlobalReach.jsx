import { Ship, FileCheck2, PackageCheck, Globe2, Clock, Headphones } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import MediaFrame from '../components/MediaFrame.jsx'
import Reveal from '../components/Reveal.jsx'
import CTASection from '../components/CTASection.jsx'
import { Kicker, Title, Lead, FeatureList } from '../components/primitives.jsx'
import siteConfig from '../config/siteConfig.js'
import images from '../config/images.js'

const regions = [
  { name: 'India — PAN India', note: 'Nationwide domestic supply' },
  { name: 'Middle East', note: 'UAE, Saudi Arabia, Qatar' },
  { name: 'Africa', note: 'East & West Africa' },
  { name: 'South Asia', note: 'Nepal, Bangladesh, Sri Lanka' },
  { name: 'Southeast Asia', note: 'Vietnam, Indonesia, Malaysia' },
  { name: 'Europe', note: 'Select EU markets' },
]

const capabilities = [
  { icon: FileCheck2, title: 'Export documentation', desc: 'Complete paperwork — invoice, packing list, COA, COO and more.' },
  { icon: PackageCheck, title: 'Custom packaging', desc: '25/50 kg bags, jumbo bags and bulk to suit your handling.' },
  { icon: Ship, title: 'Logistics coordination', desc: 'FOB / CIF shipments via major Indian ports.' },
  { icon: Clock, title: 'On-time dispatch', desc: 'Planned production for reliable lead times.' },
  { icon: Headphones, title: 'Dedicated export desk', desc: 'A single point of contact for international buyers.' },
  { icon: Globe2, title: 'Multi-currency quotes', desc: 'Transparent pricing tailored to your market.' },
]

export default function GlobalReach() {
  return (
    <PageTransition>
      <Seo
        title="Calcium Carbonate Exporter | PAN India & Global Supply — Deca Microns"
        description="Domestic and export supply of calcite and dolomite powder from Gujarat, India — PAN India delivery plus export documentation, custom packaging and logistics to the Middle East, Africa, South Asia and beyond."
        keywords="calcium carbonate exporter India, dolomite powder exporter, bulk calcite powder supplier, PAN India mineral supplier, GCC export Gujarat"
      />
      <PageHero
        breadcrumb="Global Reach"
        eyebrow="Domestic & Export"
        title="From our facility"
        titleAccent="to the world."
        subtitle="A streamlined export operation built to make sourcing precision minerals from India effortless — wherever you are."
      />

      {/* Regions — editorial list beside logistics image */}
      <section className="section">
        <div className="container-page grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div>
              <Kicker>Markets served</Kicker>
              <Title className="mt-6">Trusted across regions</Title>
              <Lead className="mt-6">Representative markets.</Lead>
              <ul className="mt-10 border-t border-ink-900/10">
                {regions.map((r, i) => (
                  <li
                    key={r.name}
                    className="group flex items-center justify-between gap-4 border-b border-ink-900/10 py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="display text-base text-copper-500">{String(i + 1).padStart(2, '0')}</span>
                      <span className="display text-xl text-ink-900">{r.name}</span>
                    </span>
                    <span className="hidden text-sm text-brand-600/75 sm:block">{r.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal direction="left">
            <div className="relative lg:sticky lg:top-28">
              <MediaFrame
                src={images.worldLogistics}
                alt="Global logistics"
                label="Worldwide Shipping"
                icon={Ship}
                className="aspect-[4/5] shadow-lift"
                parallax
              />
              <div className="absolute -right-4 bottom-12 hidden bg-copper-500 px-7 py-5 text-white shadow-glow sm:block">
                <div className="display text-4xl">18+</div>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/80">Countries</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities — dark band, feature list (no boxes) */}
      <section className="relative overflow-hidden bg-ink-900 py-24 text-white sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-15" />
        <div className="pointer-events-none absolute inset-0 bg-noise" />
        <div className="container-page relative grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <Kicker light>Export capabilities</Kicker>
              <Title light className="mt-6">
                Everything handled, end to end
              </Title>
              <Lead light className="mt-6">
                From your first enquiry to delivered goods, our export desk manages the details.
              </Lead>
              <a href={`mailto:${siteConfig.contact.email}`} className="btn-accent mt-9">
                Start an export enquiry
              </a>
            </div>
          </Reveal>
          <Reveal direction="left">
            <FeatureList items={capabilities} light />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  )
}
