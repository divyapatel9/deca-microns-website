import { Link } from 'react-router-dom'
import { ArrowRight, Microscope, FlaskConical, Factory, Truck, ScanLine, Layers } from 'lucide-react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition.jsx'
import CTASection from '../components/CTASection.jsx'
import Hero from '../sections/Hero.jsx'
import ProductCompare from '../components/ProductCompare.jsx'
import { Kicker, Title, Lead, NumberedSteps } from '../components/primitives.jsx'
import images from '../config/images.js'
import applications from '../data/applications.js'

const why = [
  { icon: Microscope, title: 'Micron-precise control', desc: 'Air-classification mills held to a specified D97 between 8 and 22 microns, lot after lot.' },
  { icon: FlaskConical, title: 'Lab-verified quality', desc: 'Whiteness, particle size and purity checked before every consignment leaves the plant.' },
  { icon: Layers, title: 'Coated or uncoated', desc: 'Uncoated grades or 1.0-1.5% stearic-acid coating for polymer and dispersion systems.' },
  { icon: Truck, title: 'Reliable dispatch', desc: 'Packaging, documentation and logistics handled end-to-end for PAN India supply.' },
]

const process = [
  { icon: Factory, title: 'Selection', desc: 'High-purity calcite and dolomite sourced from curated deposits.' },
  { icon: ScanLine, title: 'Micronizing', desc: 'Precision grinding and classification to a target D97 of 8-22 microns.' },
  { icon: Layers, title: 'Finishing', desc: 'Uncoated grade or stearic-acid surface treatment, based on the application.' },
  { icon: FlaskConical, title: 'Quality control', desc: 'Whiteness, particle size distribution and purity verified against the spec.' },
  { icon: Truck, title: 'Dispatch', desc: 'Bags, jumbo bags and bulk formats shipped across India.' },
]

export default function Home() {
  return (
    <PageTransition>
      <Hero />

      <section className="grid min-h-[680px] lg:grid-cols-[55%_45%]">
        <motion.div className="relative min-h-[480px] overflow-hidden bg-ink-900" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <motion.img src={images.lab} alt="Quality control laboratory" className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 1 }} whileInView={{ opacity: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.6 }} />
          <div className="absolute inset-0 bg-[#2E4A93] mix-blend-multiply" />
          <div className="absolute inset-0 bg-[#EDF0F3] mix-blend-screen opacity-30" />
          <motion.img src={images.lab} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover grayscale contrast-125" initial={{ opacity: 0 }} whileInView={{ opacity: 0.72 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.6 }} />
          <div className="absolute inset-0 bg-[#2E4A93]/75 mix-blend-multiply" />
        </motion.div>
        <div className="flex items-center bg-[#10182B] px-7 py-16 sm:px-12 lg:px-20 lg:py-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } } }} className="flex items-center justify-between gap-5 border-b border-white/15 pb-5">
              <span className="kicker kicker-light">Who we are</span><span className="font-mono text-[10px] tracking-[0.18em] text-white/55">EST. 2023</span>
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } } }}><Title light className="mt-9">Built for manufacturers who cannot afford variability</Title></motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } } }}>
              <p className="mt-7 text-lg leading-relaxed text-[#C4C9D1]">We are a mineral processing plant, not a trading desk. From mineral selection and micronizing to coating, testing and dispatch, every stage is managed to keep particle size, whiteness and moisture inside spec.</p>
              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4">
                <Link to="/about" className="group text-sm font-semibold text-white"><span className="ul-grow text-copper-500">Our story</span><ArrowRight className="ml-2 inline h-4 w-4 text-copper-500 transition-transform group-hover:translate-x-1" /></Link>
                <Link to="/quality" className="group text-sm font-semibold text-white"><span className="ul-grow text-copper-500">How we ensure quality</span><ArrowRight className="ml-2 inline h-4 w-4 text-copper-500 transition-transform group-hover:translate-x-1" /></Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ProductCompare />

      <section className="relative isolate min-h-[760px] overflow-hidden bg-[#10182B] text-white">
        <motion.img src={images.factoryLine} alt="Grinding and classification line" className="ken-burns absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10182B]/90 via-[#10182B]/55 to-[#10182B]/10" />
        <div className="container-page relative flex min-h-[760px] flex-col justify-between py-24 sm:py-28">
          <div className="max-w-2xl">
            <Kicker light>Why Deca Microns</Kicker>
            <Title light className="mt-6">Built around repeatable process performance</Title>
            <Lead light className="mt-6 max-w-xl">We focus on the details that affect your production line: consistent micron range, stable brightness, low moisture and dependable packaging.</Lead>
          </div>
          <motion.div initial={{ opacity: 0, filter: 'blur(12px)' }} whileInView={{ opacity: 1, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.5 }} className="grid border border-white/10 bg-white/[0.08] p-4 backdrop-blur-[20px] sm:grid-cols-2 lg:grid-cols-4 lg:p-0">
            {why.map((it, i) => { const Icon = it.icon; return <motion.div key={it.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.4, delay: i * 0.1 }} className="border-white/15 p-4 sm:p-5 lg:border-r lg:last:border-r-0">
              <div className="flex items-center justify-between"><span className="font-display text-3xl text-copper-500">0{i + 1}</span><Icon className="h-5 w-5 text-white" /></div>
              <h3 className="mt-6 font-display text-lg font-semibold text-white">{it.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#C4C9D1]">{it.desc}</p>
            </motion.div> })}
          </motion.div>
        </div>
      </section>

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
              <div className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mist-100/55"><span className="h-px w-10 bg-copper-500" />8 application environments / one controlled standard</div>
            </div>
          </div>

          <div className="mt-14 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((application, index) => {
              const Icon = application.icon
              return (
                <motion.div key={application.slug} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.06 }} className="group border-b border-r border-white/15 p-5 transition-colors hover:bg-white/[0.06] sm:p-6">
                  <div className="flex items-center justify-between"><span className="font-display text-3xl text-copper-500">{String(index + 1).padStart(2, '0')}</span><Icon className="h-5 w-5 text-white/65 transition-colors group-hover:text-copper-500" /></div>
                  <h3 className="mt-8 font-display text-xl font-semibold text-white">{application.name}</h3>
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
