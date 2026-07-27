import { Link } from 'react-router-dom'
import { ArrowRight, Layers, ScanLine } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import MediaFrame from '../components/MediaFrame.jsx'
import CTASection from '../components/CTASection.jsx'
import Reveal from '../components/Reveal.jsx'
import { Title, Lead } from '../components/primitives.jsx'
import products, { coatingNote } from '../data/products.js'

export default function Products() {
  return (
    <PageTransition>
      <Seo
        title="Calcite & Dolomite Powder Manufacturer | GCC Supplier India — Deca Microns"
        description="Micronized calcite powder and dolomite powder, 8–25 micron D97, coated or uncoated with stearic acid. Ground calcium carbonate manufacturer and supplier for paints, plastics, rubber, paper and construction industries."
        keywords="calcite powder supplier, dolomite powder supplier, micronized calcium carbonate, coated calcium carbonate, GCC powder manufacturer"
      />
      <PageHero
        breadcrumb="Products"
        eyebrow="Our Minerals"
        title="Calcite and dolomite,"
        titleAccent="precisely milled."
        subtitle="Two carbonate minerals, each engineered to a specified D97 between 8 and 25 microns — and each available with an optional stearic-acid surface coating."
        video="/deca-raw-material.mp4"
      />

      {/* Intro line */}
      <section className="pt-8 pb-0 sm:pt-12">
        <div className="container-page grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <Reveal>
            <Title>
              We focus on <span className="italic text-copper-500">two minerals</span> — and refine them relentlessly.
            </Title>
          </Reveal>
          <Reveal direction="left">
            <Lead>
              Both grades share the same controlled particle size range and the same coating option, so you can specify
              exactly what your process needs.
            </Lead>
          </Reveal>
        </div>
      </section>

      {/* Quick in-page navigation */}
      <div className="container-page mt-6">
        <nav className="flex flex-wrap gap-2">
          {products.map((p) => (
            <a
              key={p.slug}
              href={`#${p.slug}`}
              className="border border-ink-900/15 bg-mist-50 px-4 py-2 font-mono text-[0.72rem] font-medium uppercase tracking-[0.08em] text-ink-900/80 transition-colors hover:border-copper-500 hover:text-copper-500"
            >
              {p.name}
            </a>
          ))}
        </nav>
      </div>

      {/* Alternating product blocks with full details (inline) */}
      <section className="section">
        <div className="container-page space-y-24">
          {products.map((p, i) => {
            const reversed = i % 2 === 1
            return (
              <Reveal key={p.slug}>
                <article id={p.slug} className="grid items-start gap-12 lg:grid-cols-2">
                  <div className={`lg:sticky lg:top-28 lg:self-start ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="relative">
                      <MediaFrame
                        src={p.image}
                        alt={p.name}
                        label={p.name}
                        icon={ScanLine}
                        className="aspect-[4/3] shadow-lift"
                        parallax
                      />
                      <span className="absolute left-5 top-5 border border-ink-900/10 bg-mist-50 px-4 py-2 font-mono text-[0.68rem] font-medium tracking-[0.16em] text-ink-900 shadow-soft">
                        D97 · 8–25 µm
                      </span>
                    </div>
                  </div>
                  <div className={reversed ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'}>
                    <span className="display text-lg italic text-copper-500">{p.formula}</span>
                    <h2 className="mt-2 display text-4xl text-ink-900 sm:text-5xl">{p.name}</h2>
                    <p className="mt-2 font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-brand-600/75">
                      {p.mineral}
                    </p>
                    <p className="mt-6 font-light leading-relaxed text-brand-600/75">{p.description}</p>

                    <div className="mt-8 flex items-center gap-3 text-sm text-brand-600">
                      <span className="grid h-9 w-9 place-items-center border border-copper-500/40 text-copper-500">
                        <Layers className="h-4 w-4" />
                      </span>
                      {coatingNote}
                    </div>

                    {/* Highlights as hairline figures */}
                    {p.highlights?.length ? (
                      <div className="mt-8 flex divide-x divide-ink-900/10">
                        {p.highlights.map((h) => (
                          <div key={h.label} className="flex-1 pr-5 first:pl-0 [&:not(:first-child)]:pl-5">
                            <div className="display text-2xl text-ink-900">{h.value}</div>
                            <p className="mt-1 font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-brand-600/75">{h.label}</p>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {/* Specifications */}
                    <div className="mt-10">
                      <h3 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-brand-600/60">Specifications</h3>
                      <dl className="mt-4 divide-y divide-ink-900/10 border-y border-ink-900/10">
                        {Object.entries(p.specs).map(([k, v]) => (
                          <div key={k} className="grid grid-cols-[1fr_auto] items-baseline gap-6 py-3 sm:grid-cols-[0.8fr_1.2fr]">
                            <dt className="text-sm text-brand-600/60">{k}</dt>
                            <dd className="display text-ink-900">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Packaging */}
                    {p.packaging?.length ? (
                      <div className="mt-8">
                        <h4 className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-brand-600/60">Packaging</h4>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {p.packaging.map((pkg) => (
                            <li key={pkg} className="border border-ink-900/15 bg-mist-50 px-3 py-1 text-xs text-ink-900/80">{pkg}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {/* Actions */}
                    <div className="mt-8 flex flex-wrap items-center gap-7">
                      <Link to="/contact" className="group link-arrow text-ink-900">
                        <span className="ul-grow">Request a sample</span>
                        <ArrowRight className="h-4 w-4 text-copper-500 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      <CTASection />
    </PageTransition>
  )
}
