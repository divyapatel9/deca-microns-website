import { Target, Eye, Gem, HeartHandshake, Leaf, Users, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition.jsx'
import Seo from '../components/Seo.jsx'
import MediaFrame from '../components/MediaFrame.jsx'
import Reveal from '../components/Reveal.jsx'
import { Kicker, Title, Lead, StatStrip } from '../components/primitives.jsx'
import images from '../config/images.js'

const EASE = [0.16, 1, 0.3, 1]

const values = [
  { icon: Gem, title: 'Quality first', desc: 'Uncompromising standards, from ore selection to the final sealed bag.' },
  { icon: HeartHandshake, title: 'Partnership', desc: 'We measure our success by the success of the customers we supply.' },
  { icon: Leaf, title: 'Sustainability', desc: 'Responsible sourcing, water recycling and disciplined dust control.' },
  { icon: Users, title: 'People', desc: 'A skilled, safety-first team that takes pride in consistency.' },
]

const stats = [
  { value: '2', suffix: ' minerals', label: 'Specialist focus' },
  { value: '8–25', suffix: ' µm', label: 'D97 range' },
  { value: 'PAN', suffix: '-India', label: 'Delivery coverage' },
  { value: '100', suffix: '%', label: 'Batches tested' },
]

const founders = [
  { name: 'Bharat Patel', role: 'Sourcing & plant operations', bio: 'Leads sourcing and plant operations — the person who decides which deposits are good enough to become Deca Microns product.' },
  { name: 'Asim Patel', role: 'Sales & customer relationships', bio: 'Leads sales and customer relationships, turning technical specs into long-term supply partnerships across India.' },
  { name: 'Bhavik Patel', role: 'Finance & business development', bio: "Leads finance and business development, keeping the company's growth as disciplined as its production process." },
  { name: 'Mahendra Patel', role: 'Operations & logistics', bio: 'Leads operations and logistics, making sure every batch that leaves the plant reaches its destination — packaged, documented and on schedule.' },
]

// No portraits are used for the founders — instead of a placeholder photo,
// each card leans into an engraved-plaque treatment: an oversized index
// numeral standing in for imagery, and the name itself revealed
// letter-by-letter as the card's focal moment.
function FounderCard({ founder, index }) {
  const letters = founder.name.split('')
  return (
    <Reveal delay={index * 0.1}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="group relative overflow-hidden border border-white/10 bg-ink-900 p-6 sm:p-7"
      >
        <span className="pointer-events-none absolute left-0 top-0 z-10 h-4 w-4 border-l border-t border-copper-500/0 transition-colors duration-300 group-hover:border-copper-500/80" />
        <span className="pointer-events-none absolute right-0 top-0 z-10 h-4 w-4 border-r border-t border-copper-500/0 transition-colors duration-300 group-hover:border-copper-500/80" />
        <span className="pointer-events-none absolute bottom-0 left-0 z-10 h-4 w-4 border-b border-l border-copper-500/0 transition-colors duration-300 group-hover:border-copper-500/80" />
        <span className="pointer-events-none absolute bottom-0 right-0 z-10 h-4 w-4 border-b border-r border-copper-500/0 transition-colors duration-300 group-hover:border-copper-500/80" />

        <span
          aria-hidden
          className="pointer-events-none absolute -right-3 -top-7 select-none font-display text-[6.5rem] leading-none text-white/[0.05] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-copper-500/10"
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="relative">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-copper-500">Founding Partner</p>

          <h3 className="mt-4 flex flex-wrap display text-2xl leading-tight text-white sm:text-[1.7rem]">
            {letters.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: 0.25 + i * 0.025, ease: EASE }}
              >
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            ))}
          </h3>

          <span className="mt-4 block h-px w-8 bg-copper-500/50 transition-all duration-500 ease-out group-hover:w-16 group-hover:bg-copper-500" />

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-mist-100/55">{founder.role}</p>
          <p className="mt-3 text-xs leading-relaxed text-mist-100/65">{founder.bio}</p>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function About() {
  return (
    <PageTransition>
      <Seo
        title="About Deca Microns | Calcium Carbonate Manufacturer in Gujarat, India"
        description="Deca Microns is a calcite and dolomite powder manufacturer based in Palanpur, Gujarat, founded in 2023. Meet the team behind our mineral processing, quality control and production operations."
        keywords="calcium carbonate manufacturer Gujarat, calcite powder manufacturer Palanpur, dolomite powder manufacturer Banaskantha, industrial mineral processing India"
      />
      <section className="relative overflow-hidden pb-24 pt-36 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-[0.05]" />
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <MediaFrame src={images.factory} alt="Deca Microns facility" label="Our Facility" className="aspect-[4/3] shadow-lift" parallax />
              <div className="absolute -bottom-7 -left-5 hidden bg-ink-900 px-8 py-6 text-mist-50 shadow-lift sm:block"><div className="display text-4xl">Mine → Micron</div><p className="mt-1 text-xs uppercase tracking-[0.18em] text-mist-100/60">Full control</p></div>
            </div>
          </Reveal>
          <Reveal direction="left">
            <div className="lg:pl-6"><Kicker>Our story</Kicker><Title className="mt-6">Built on geology, <span className="italic text-copper-500">refined by science</span></Title><div className="mt-6 space-y-5 font-light leading-relaxed text-brand-600/75"><p>Deca Microns was founded with a focused mission: to produce ground carbonate minerals that perform predictably in the world's most demanding applications.</p><p>By controlling the journey from carefully selected calcite and dolomite deposits through precision micronizing and optional surface coating, we deliver grades engineered to exact specifications.</p><p>Today we serve customers across India and international markets — combining industrial scale with the responsiveness of a specialist partner.</p></div></div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-mist-100/60">
        <div className="container-page"><div className="max-w-3xl"><Kicker>Founded 2023</Kicker><Title className="mt-6">Four partners. <span className="italic text-copper-500">One standard.</span></Title><Lead className="mt-6">Deca Microns was founded in 2023 as a partnership — built by four people who backed one idea: that manufacturers should never have to compromise on consistency.</Lead></div><div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{founders.map((founder, index) => <FounderCard key={founder.name} founder={founder} index={index} />)}</div></div>
      </section>

      <section className="relative overflow-hidden bg-ink-900 py-24 text-white sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-15" />
        <div className="container-page relative">
          <div className="max-w-3xl">
            <Kicker light>People Behind the Precision</Kicker>
            <Title light className="mt-6">Experience You Can Rely On.</Title>
            <Lead light className="mt-6 max-w-xl">
              Experienced professionals oversee every stage of our mineral powder manufacturing process — from raw
              material selection and processing to micronization, classification, laboratory testing and final
              dispatch.
            </Lead>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-[1.25fr_0.9fr]">
            <Reveal>
              <motion.article
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: EASE }}
                className="flex h-full flex-col justify-between border border-white/15 bg-white/[0.05] p-7 sm:p-10"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper-500">Quality &amp; Mineral Sciences</p>
                  <h3 className="mt-4 display text-3xl leading-tight text-white sm:text-4xl">Head of Quality &amp; Mineral Sciences</h3>
                  <p className="mt-6 max-w-2xl text-sm leading-relaxed text-mist-100/70">
                    With more than 15 years of hands-on experience in mineral processing, calcium carbonate, calcite
                    and dolomite, our Head of Quality &amp; Mineral Sciences brings deep technical knowledge to every
                    stage of production at Deca Microns.
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist-100/70">
                    The role extends beyond routine laboratory testing. It involves evaluating incoming raw
                    materials, understanding their mineral characteristics and monitoring the processing conditions
                    required to achieve consistent finished-powder performance. Particular attention is given to key
                    parameters including calcium carbonate content, chemical purity, whiteness, particle size
                    distribution, powder fineness and batch-to-batch consistency.
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist-100/70">
                    Working closely with the production and plant operations teams, our quality head helps ensure
                    that grinding, micronization and classification processes remain aligned with the required
                    product specifications. Finished material is assessed against defined quality parameters before
                    approval for packing and dispatch.
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist-100/70">
                    This combination of mineral knowledge, laboratory discipline and practical plant-floor experience
                    allows Deca Microns to maintain tighter control over the quality of its calcium carbonate,
                    calcite and dolomite powders and provide customers with dependable, consistent material for
                    industrial applications.
                  </p>
                </div>
                <span className="mt-10 inline-flex w-fit border border-copper-500/60 px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-copper-500">15+ YEARS EXPERIENCE</span>
              </motion.article>
            </Reveal>

            <div className="grid gap-5">
              <Reveal delay={0.12}>
                <article className="border border-white/15 bg-white/[0.05] p-6 sm:p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper-500">Plant Operations</p>
                  <h3 className="mt-3 display text-2xl text-white">Senior Plant Operators</h3>
                  <p className="mt-4 text-sm leading-relaxed text-mist-100/65">
                    Our senior plant operators bring 8+ years of hands-on experience each in mineral grinding,
                    micronization, classification and plant operations. Their experience helps maintain stable
                    processing conditions across production shifts, supporting consistent particle size, powder
                    fineness and product quality in every production run.
                  </p>
                  <span className="mt-5 inline-flex w-fit border border-copper-500/60 px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-copper-500">8+ YEARS EACH</span>
                </article>
              </Reveal>
              <Reveal delay={0.24}>
                <article className="border border-white/15 bg-white/[0.05] p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <div className="grid h-14 w-14 shrink-0 place-items-center border border-copper-500/50 text-copper-500">
                      <Plus className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper-500">Production &amp; Field Operations</p>
                      <h3 className="mt-1 display text-2xl text-white">Field &amp; Production Manager</h3>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-mist-100/65">
                    Our field and production management team coordinates machinery, production scheduling, manpower
                    and day-to-day plant operations to keep manufacturing efficient and controlled. From raw material
                    handling to grinding, classification and packing, close attention to each stage helps us maintain
                    reliable production and consistent output.
                  </p>
                  <span className="mt-5 inline-flex w-fit border border-copper-500/60 px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-copper-500">PRODUCTION · MACHINERY · OPERATIONS</span>
                </article>
              </Reveal>
            </div>
          </div>

          <p className="mt-10 border-t border-white/10 pt-6 text-sm italic text-mist-100/55">Backed by a skilled team of plant labour who load, pack and move every batch safely to dispatch.</p>
        </div>
      </section>

      <section className="bg-mist-100 py-20"><div className="container-page"><StatStrip stats={stats} /></div></section>

      <section className="section"><div className="container-page grid gap-16 lg:grid-cols-2"><Reveal><div className="border-l-2 border-copper-500 pl-8"><Target className="h-8 w-8 text-copper-500" /><h3 className="mt-5 display text-3xl text-ink-900">Our mission</h3><p className="mt-4 leading-relaxed text-brand-600/70">To deliver consistently high-quality calcite and dolomite that helps our customers build better products — backed by dependable service and responsible practices.</p></div></Reveal><Reveal direction="left"><div className="border-l-2 border-copper-500 pl-8"><Eye className="h-8 w-8 text-copper-500" /><h3 className="mt-5 display text-3xl text-ink-900">Our vision</h3><p className="mt-4 leading-relaxed text-brand-600/70">To be a globally recognized name in specialty carbonate minerals — known for precision, reliability and partnership across every market we serve.</p></div></Reveal></div></section>

      <section className="relative overflow-hidden bg-ink-900 py-24 text-white sm:py-28"><div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-15" /><div className="container-page relative"><div className="max-w-2xl"><Kicker light>What drives us</Kicker><Title light className="mt-6">Our core values</Title></div><div className="mt-14 grid gap-x-16 md:grid-cols-2">{values.map((v, i) => <Reveal key={v.title} delay={(i % 2) * 0.08}><div className="group flex items-start gap-6 border-b border-white/10 py-8"><span className="display text-3xl text-white/15">{String(i + 1).padStart(2, '0')}</span><div><div className="flex items-center gap-3"><v.icon className="h-5 w-5 text-copper-500" /><h3 className="display text-xl text-white">{v.title}</h3></div><p className="mt-2 text-sm leading-relaxed text-mist-100/60">{v.desc}</p></div></div></Reveal>)}</div></div></section>

    </PageTransition>
  )
}
