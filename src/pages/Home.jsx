import { Link } from 'react-router-dom'
import { ArrowRight, FlaskConical, Factory, Truck, ScanLine, Layers, Gauge, SunMedium, ClipboardCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition.jsx'
import Seo from '../components/Seo.jsx'
import CTASection from '../components/CTASection.jsx'
import Hero from '../sections/Hero.jsx'
import ProductCompare from '../components/ProductCompare.jsx'
import { Kicker, Title, Lead, NumberedSteps } from '../components/primitives.jsx'
import images from '../config/images.js'
import applications from '../data/applications.js'

const EASE = [0.16, 1, 0.3, 1]

const productStrip = ['Calcite', 'GCC', 'Dolomite', 'Coated Minerals']

const proofPoints = [
  { icon: Factory, label: 'In-house Manufacturing' },
  { icon: Gauge, label: 'Controlled Particle Size' },
  { icon: SunMedium, label: 'Consistent Whiteness' },
  { icon: ClipboardCheck, label: 'Batch-wise Quality Control' },
]

const process = [
  { icon: Factory, title: 'Selection', desc: 'High-purity calcite and dolomite sourced from curated deposits.' },
  { icon: ScanLine, title: 'Micronizing', desc: 'Precision grinding and classification to a target D97 of 8-25 microns.' },
  { icon: Layers, title: 'Finishing', desc: 'Uncoated grade or stearic-acid surface treatment, based on the application.' },
  { icon: FlaskConical, title: 'Quality control', desc: 'Whiteness, particle size distribution and purity verified against the spec.' },
  { icon: Truck, title: 'Dispatch', desc: 'Bags, jumbo bags and bulk formats shipped across India.' },
]

export default function Home() {
  return (
    <PageTransition>
      <Seo
        title="Deca Microns | Calcium Carbonate, Calcite & Dolomite Powder Manufacturer in India"
        description="Deca Microns manufactures micronized calcium carbonate, calcite powder and dolomite powder for paints, plastics, masterbatch, rubber, paper, adhesives and construction. GCC manufacturer and exporter based in Gujarat, India."
        keywords="calcium carbonate manufacturer, calcite powder manufacturer, dolomite powder manufacturer, GCC manufacturer India, ground calcium carbonate supplier"
      />
      <Hero />

      {/* Product strip — what we make, in one glance */}
      <div className="border-b border-white/10 bg-ink-900 py-5">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-between">
          {productStrip.map((item, i) => (
            <span key={item} className="flex items-center gap-x-4">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-mist-100/80">{item}</span>
              {i < productStrip.length - 1 && <span className="hidden h-3 w-px bg-copper-500/40 sm:block" />}
            </span>
          ))}
        </div>
      </div>

      {/* Proof points — immediately beneath, before anything else is asked of the visitor */}
      <div className="bg-mist-50 py-6">
        <div className="container-page grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
          {proofPoints.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 shrink-0 text-copper-500" />
              <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.06em] text-ink-900/80">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="grid min-h-[680px] lg:grid-cols-[55%_45%]">
        <motion.div className="relative min-h-[480px] overflow-hidden bg-ink-900" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <motion.img src={images.lab} alt="Deca Microns plant floor, mineral processing in progress" className="absolute inset-0 h-full w-full object-cover grayscale contrast-125" initial={{ opacity: 0 }} whileInView={{ opacity: 0.75 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.8, ease: EASE }} />
          <div className="absolute inset-0 bg-ink-900/78 mix-blend-multiply" />
        </motion.div>
        <div className="flex items-center bg-ink-900 px-7 py-16 sm:px-12 lg:px-20 lg:py-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }} className="flex items-center justify-between gap-5 border-b border-white/15 pb-5">
              <span className="kicker kicker-light">Who we are</span><span className="font-mono text-[10px] tracking-[0.18em] text-white/70">EST. 2023</span>
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}><Title light className="mt-9">Built for manufacturers who cannot afford variability</Title></motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}>
              <p className="mt-7 text-lg font-light leading-relaxed text-mist-100/75">We are a mineral processing plant, not a trading desk. From mineral selection and micronizing to coating, testing and dispatch, every stage is managed to keep particle size, whiteness and moisture inside spec.</p>
              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4">
                <Link to="/about" className="group text-sm font-semibold text-white"><span className="ul-grow text-copper-500">Our story</span><ArrowRight className="ml-2 inline h-4 w-4 text-copper-500 transition-transform group-hover:translate-x-1" /></Link>
                <Link to="/quality" className="group text-sm font-semibold text-white"><span className="ul-grow text-copper-500">How we ensure quality</span><ArrowRight className="ml-2 inline h-4 w-4 text-copper-500 transition-transform group-hover:translate-x-1" /></Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ProductCompare />

      <section className="py-24 sm:py-28">
        <div className="container-page">
          <div className="mx-auto max-w-5xl px-0 py-8 sm:py-12">
            <div className="max-w-2xl">
              <Kicker>From ore to order</Kicker>
              <Title className="mt-6">A controlled process from raw mineral to finished batch</Title>
            </div>
            <div className="mt-14">
              <NumberedSteps steps={process} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-24 text-white sm:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <Kicker light>Where it is used</Kicker>
              <Title light className="mt-6">Mineral performance that travels across industries.</Title>
            </div>
            <div className="max-w-xl lg:justify-self-end">
              <Lead light>From coatings and plastics to paper, rubber, adhesives, construction, pharma, food and agriculture, our grades are engineered to stay predictable inside your process.</Lead>
              <div className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-100/70"><span className="h-px w-10 bg-copper-500" />8 application environments / one controlled standard</div>
            </div>
          </div>

          <div className="mt-14 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((application, index) => {
              const Icon = application.icon
              return (
                <motion.div key={application.slug} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }} className="group border-b border-r border-white/15 p-5 transition-colors hover:bg-white/[0.05] sm:p-6">
                  <div className="flex items-center justify-between"><span className="font-display text-3xl text-copper-500">{String(index + 1).padStart(2, '0')}</span><Icon className="h-5 w-5 text-white/65 transition-colors group-hover:text-copper-500" /></div>
                  <h3 className="mt-8 font-display text-xl text-white">{application.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-100/70">{application.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-copper-500">{application.grades.length === 2 ? 'Calcite + Dolomite' : 'Calcite grade'}</span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  )
}
