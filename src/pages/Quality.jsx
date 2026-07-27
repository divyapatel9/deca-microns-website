import { FlaskConical, Microscope, ClipboardCheck, Droplets, SunMedium, Gauge, Scale, Wind, ArrowRight } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import MediaFrame from '../components/MediaFrame.jsx'
import Reveal from '../components/Reveal.jsx'
import CTASection from '../components/CTASection.jsx'
import { Kicker, Title, Lead } from '../components/primitives.jsx'
import images from '../config/images.js'

const tests = [
  { icon: SunMedium, title: 'Brightness, tone & whiteness', desc: 'We measure brightness, tone and whiteness to make sure the powder gives the right visual result for paints, paper, plastics and other light-coloured products.' },
  { icon: Gauge, title: 'Particle size distribution', desc: 'We use a Malvern Mastersizer 3000 laser-diffraction analyzer to measure particle size distribution and confirm the specified D97 range, while bulk density is checked for handling and packing control.' },
  { icon: FlaskConical, title: 'Chemical composition & pH', desc: 'For calcite we check calcium carbonate content; for dolomite we check its calcium-magnesium carbonate chemistry, together with pH, acid-insoluble matter and relevant impurities against the agreed grade specification.' },
  { icon: Droplets, title: 'Moisture, oil absorption & flow', desc: 'Moisture, oil absorption and bulk density are checked because they influence binder demand, powder flow, packing and processing in paints, plastics, rubber, paper and construction.' },
]

const qcPhotos = [
  { eyebrow: 'Particle size', title: 'Malvern Mastersizer 3000', desc: 'Laser diffraction confirms the D97 range on every consignment.', photo: images.qcMastersizer, alt: 'Malvern Mastersizer laser-diffraction particle size analyzer' },
  { eyebrow: 'Chemistry & pH', title: 'Wet-chemistry titration', desc: 'CaCO₃ content, pH and acid-insolubles, checked against the agreed spec.', photo: images.qcTitration, alt: 'Titration analysis in the QC lab' },
  { eyebrow: 'Sample preparation', title: 'Weighed before it is tested', desc: 'Every sample is weighed precisely before CaO, MgO and other composition checks — the whiteness meter sits at the same bench.', photo: images.qcWhitenessMeter, alt: 'Analyst weighing a powder sample on an analytical balance, with a whiteness meter alongside' },
]

const stages = [
  { number: '01', title: 'Select the mineral', desc: 'Raw calcite and dolomite are assessed for chemistry, colour, moisture and visible contamination before they enter the process.' },
  { number: '02', title: 'Crush, mill and classify', desc: 'Controlled size reduction and air classification establish the target particle-size distribution instead of relying on a coarse sieve number alone.' },
  { number: '03', title: 'Finish to the application', desc: 'The material is supplied uncoated or treated with stearic acid when polymer compatibility, moisture resistance or processing efficiency calls for it.' },
  { number: '04', title: 'Release the batch', desc: 'Final checks are recorded against the agreed specification, with lot identity and packing details retained for traceability through dispatch.' },
]

const standards = [
  { icon: Scale, title: 'Specify the measurement', desc: 'A number without a method is not a useful specification. Brightness, whiteness and colour are reported with the applicable measurement reference and test conditions.' },
  { icon: ClipboardCheck, title: 'Match the grade to the process', desc: 'Finer is not automatically better: particle size affects surface area, dispersion, finish, energy demand and cost, so grade selection starts with the formulation.' },
  { icon: Wind, title: 'Control the process environment', desc: 'Dust control, clean handling, moisture discipline and careful packing protect the powder between the final test and the customer’s production line.' },
]

export default function Quality() {
  return (
    <PageTransition>
      <Seo
        title="Quality Control & Testing | Calcium Carbonate Manufacturer — Deca Microns"
        description="In-house quality control for calcite and dolomite powder — particle size distribution on a Malvern Mastersizer, whiteness, chemical purity and moisture testing on every batch before dispatch."
        keywords="calcium carbonate quality control, micronized calcite powder testing, particle size distribution, high purity dolomite powder, batch tested calcium carbonate"
      />
      <PageHero
        breadcrumb="Quality"
        eyebrow="Quality & Process Control"
        title="Consistency"
        titleAccent="you can build on."
        subtitle="Quality is not a decorative claim or a final-stage stamp. It is a set of measurements, decisions and records that keep each mineral grade inside the specification your process depends on."
        video="/deca-ball-mill.mp4"
      />

      <section className="pt-10 pb-8 sm:pt-14 sm:pb-10">
        <div className="container-page grid items-start gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div>
              <Kicker>In-house QC lab</Kicker>
              <Title className="mt-6">We test the variables that change your result</Title>
              <Lead className="mt-6">The useful question is not whether a powder is simply “high quality.” It is whether its chemistry, colour, size distribution, moisture and surface condition stay controlled for the application it is entering.</Lead>
              <div className="mt-10 divide-y divide-ink-900/10 border-y border-ink-900/10">
                {tests.map((test, index) => (
                  <Reveal key={test.title} delay={index * 0.06} as="div">
                    <div className="flex gap-5 py-6">
                      <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center border border-ink-900/15 text-copper-500"><test.icon className="h-5 w-5" /></span>
                      <div><h3 className="font-display text-xl text-ink-900">{test.title}</h3><p className="mt-2 text-sm leading-relaxed text-brand-600/70">{test.desc}</p></div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal direction="left">
            <div className="relative lg:sticky lg:top-28">
              <MediaFrame src={images.labMicroscope} alt="Laboratory testing" label="QC Laboratory" icon={Microscope} className="aspect-[4/5] shadow-lift" parallax />
              <div className="mt-5 border-l-2 border-copper-500 pl-5 text-sm leading-relaxed text-brand-600/70">Every lot is treated as a controlled material input—not a generic white powder. The target is repeatable behaviour after it reaches your line.</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <Kicker>Inside the lab</Kicker>
            <Title className="mt-6">The instruments behind every number</Title>
            <Lead className="mt-6">Real equipment, on our own floor, run by the same people every time — not a claim made on a data sheet.</Lead>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {qcPhotos.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.1}>
                <figure className="group relative overflow-hidden border border-ink-900/10 shadow-soft">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={item.photo}
                      alt={item.alt}
                      className="h-full w-full object-cover grayscale contrast-105 transition duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/15 to-transparent" />
                  <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-copper-500/70" />
                  <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-copper-500/70" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-copper-400">{item.eyebrow}</p>
                    <p className="mt-2 display text-xl leading-tight text-white">{item.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-mist-100/70">{item.desc}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-24 text-white sm:py-28">
        <div className="container-page">
          <div className="max-w-2xl"><Kicker light>From mineral to release</Kicker><Title light className="mt-6">A quality decision at every stage</Title><Lead light className="mt-6">The finished certificate is only as reliable as the process behind it. Our control logic follows the material from source selection to sealed dispatch.</Lead></div>
          <div className="mt-14 grid border-t border-white/15 lg:grid-cols-4">
            {stages.map((stage, index) => <Reveal key={stage.number} delay={index * 0.08} as="div"><div className="border-b border-white/15 p-6 first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0"><div className="font-display text-4xl text-copper-500">{stage.number}</div><h3 className="mt-8 font-display text-xl text-white">{stage.title}</h3><p className="mt-3 text-sm leading-relaxed text-mist-100/70">{stage.desc}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-mist-100 py-24 sm:py-28">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div><Kicker>Technical discipline</Kicker><Title className="mt-6">The standard is the one your process can use</Title><Lead className="mt-6">We keep the conversation practical: define the end use, agree the measurable targets, validate the grade, then repeat the same checks lot after lot.</Lead></div>
            <div className="grid gap-px bg-ink-900/15 sm:grid-cols-3">{standards.map((item, index) => <Reveal key={item.title} delay={index * 0.08} as="div"><div className="h-full bg-mist-50 p-6"><item.icon className="h-5 w-5 text-copper-500" /><h3 className="mt-8 font-display text-xl text-ink-900">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-brand-600/70">{item.desc}</p></div></Reveal>)}</div>
          </div>
          <div className="mt-16 border-t border-ink-900/15 pt-6 text-xs leading-relaxed text-brand-600/65">Measurement references such as ISO 2469 / TAPPI T452 for brightness, ASTM E313 for whiteness, and ISO 11664-4 for L*a*b* colour are used as relevant to the customer’s application. These references describe test methods; they are not presented here as company certifications.</div>
        </div>
      </section>

      <section className="section">
        <div className="container-page flex flex-col items-start justify-between gap-6 border-t border-ink-900/10 pt-8 sm:flex-row sm:items-center"><div><Kicker>Talk specification</Kicker><h2 className="mt-4 font-display text-2xl text-ink-900">Need help choosing a grade or test target?</h2></div><a href="/contact" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-900"><span className="ul-grow text-copper-500">Speak with our team</span><ArrowRight className="h-4 w-4 text-copper-500 transition-transform group-hover:translate-x-1" /></a></div>
      </section>

      <CTASection className="pt-8 pb-24 sm:pt-12 sm:pb-28" />
    </PageTransition>
  )
}
