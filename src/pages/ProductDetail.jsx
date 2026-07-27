import { useParams, Link, Navigate } from 'react-router-dom'
import { Download, ArrowRight, Package, Layers, ArrowLeft, ScanLine } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import MediaFrame from '../components/MediaFrame.jsx'
import Reveal from '../components/Reveal.jsx'
import RFQForm from '../components/RFQForm.jsx'
import { getProduct, coatingNote } from '../data/products.js'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  if (!product) return <Navigate to="/products" replace />

  return (
    <PageTransition>
      <Seo
        title={`${product.name} Manufacturer in India | Deca Microns`}
        description={`${product.intro} Manufactured in Gujarat, India — available uncoated or stearic acid coated.`}
        keywords={`${product.name.toLowerCase()} manufacturer, ${product.name.toLowerCase()} supplier, micronized ${product.mineral.toLowerCase()}, coated ${product.name.toLowerCase()}, ${product.name.toLowerCase()} India`}
      />
      <PageHero
        breadcrumb={`Products / ${product.name}`}
        eyebrow={product.mineral}
        title={product.name}
        subtitle={product.intro}
      />

      {/* Overview — image + lead */}
      <section className="section">
        <div className="container-page">
          <Link to="/products" className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-brand-600/60 transition hover:text-ink-900">
            <ArrowLeft className="h-4 w-4" /> All products
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative">
                <MediaFrame
                  src={product.image}
                  alt={product.name}
                  label={product.name}
                  icon={ScanLine}
                  className="aspect-[4/3] shadow-lift"
                  parallax
                />
                <div className="absolute -bottom-6 -right-4 hidden bg-copper-500 px-7 py-5 text-white shadow-glow sm:block">
                  <div className="display text-3xl italic">{product.formula}</div>
                </div>
              </div>
            </Reveal>
            <Reveal direction="left">
              <div className="lg:pl-6">
                <span className="kicker">Overview</span>
                <p className="mt-6 text-lg font-light leading-relaxed text-brand-600/80">{product.description}</p>

                {/* highlights as hairline figures */}
                <div className="mt-9 flex divide-x divide-ink-900/10">
                  {product.highlights.map((h) => (
                    <div key={h.label} className="flex-1 pr-6 first:pl-0 [&:not(:first-child)]:pl-6">
                      <div className="display text-3xl text-ink-900">{h.value}</div>
                      <p className="mt-1 font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-brand-600/75">
                        {h.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-9 flex items-center gap-3 text-sm text-brand-600">
                  <span className="grid h-9 w-9 place-items-center border border-copper-500/40 text-copper-500">
                    <Layers className="h-4 w-4" />
                  </span>
                  {coatingNote}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Specs + packaging + enquiry */}
      <section className="bg-mist-100 py-24 sm:py-28">
        <div className="container-page grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Reveal>
              <span className="kicker">Technical data</span>
              <h2 className="mt-5 display text-3xl text-ink-900 sm:text-4xl">Specifications</h2>
            </Reveal>

            {/* spec rows — hairline separated, no boxed table */}
            <Reveal>
              <dl className="mt-10 border-t border-ink-900/12">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-6 border-b border-ink-900/10 py-4">
                    <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-brand-600/75">{k}</dt>
                    <dd className="display text-right text-lg text-ink-900">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-brand-600/65">
                Typical values; customizable to your requirement.
              </p>
            </Reveal>

            {/* packaging — inline tags via hairline, no boxes */}
            <Reveal>
              <h3 className="mt-14 display text-2xl text-ink-900">Packaging</h3>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {product.packaging.map((a) => (
                  <li key={a} className="flex items-center gap-2.5 text-sm text-brand-600/80">
                    <Package className="h-4 w-4 text-copper-500" /> {a}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="link-arrow mt-12 text-ink-900"
              >
                <Download className="h-4 w-4 text-copper-500" />
                <span className="ul-grow">Download Technical Data Sheet (PDF)</span>
              </a>
            </Reveal>
          </div>

          {/* Sticky enquiry */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal direction="left">
              <span className="kicker">Enquire</span>
              <h3 className="mt-5 display text-2xl text-ink-900">
                Request {product.name}
              </h3>
              <p className="mt-2 text-sm text-brand-600/60">
                Pricing, samples and full data sheet for domestic or export supply.
              </p>
              <div className="mt-6">
                <RFQForm compact />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
