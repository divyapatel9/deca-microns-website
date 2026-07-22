import { Target, Eye, Gem, HeartHandshake, Leaf, Users, UserRound, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition.jsx'
import PageHero from '../components/PageHero.jsx'
import MediaFrame from '../components/MediaFrame.jsx'
import Reveal from '../components/Reveal.jsx'
import CTASection from '../components/CTASection.jsx'
import { Kicker, Title, Lead, StatStrip } from '../components/primitives.jsx'
import images from '../config/images.js'

const values = [
  { icon: Gem, title: 'Quality first', desc: 'Uncompromising standards, from ore selection to the final sealed bag.' },
  { icon: HeartHandshake, title: 'Partnership', desc: 'We measure our success by the success of the customers we supply.' },
  { icon: Leaf, title: 'Sustainability', desc: 'Responsible sourcing, water recycling and disciplined dust control.' },
  { icon: Users, title: 'People', desc: 'A skilled, safety-first team that takes pride in consistency.' },
]

const stats = [
  { value: '2', suffix: ' minerals', label: 'Specialist focus' },
  { value: '8–22', suffix: ' µm', label: 'D97 range' },
  { value: 'PAN', suffix: '-India', label: 'Delivery coverage' },
  { value: '100', suffix: '%', label: 'Batches tested' },
]

const founders = [
  { name: 'Bharat Patel', role: 'Sourcing & plant operations', bio: 'Leads sourcing and plant operations — the person who decides which deposits are good enough to become Deca Microns product.' },
  { name: 'Asim Patel', role: 'Sales & customer relationships', bio: 'Leads sales and customer relationships, turning technical specs into long-term supply partnerships across India.' },
  { name: 'Bhavik Patel', role: 'Finance & business development', bio: "Leads finance and business development, keeping the company's growth as disciplined as its production process." },
  { name: 'Partner 4 — Name needed', role: 'Role to be confirmed', bio: 'Placeholder for the fourth founding partner — add their day-to-day responsibility once confirmed.' },
]

function PersonPlaceholder({ large = false, label }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-brand-100 via-mist-100 to-brand-200 transition duration-500 grayscale group-hover:grayscale-0 ${large ? 'aspect-[5/4]' : 'aspect-[4/3]'}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(46,74,147,0.20),transparent_34%),linear-gradient(145deg,rgba(255,255,255,0.3),transparent)]" />
      <div className="absolute inset-0 grid place-items-center text-brand-600/35"><UserRound className={large ? 'h-24 w-24' : 'h-16 w-16'} strokeWidth={1} /></div>
      <span className="absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-900/45">{label}</span>
    </div>
  )
}

function FounderCard({ founder, index }) {
  return (
    <Reveal delay={index * 0.1}>
      <article className="group relative h-full overflow-hidden border border-ink-900/10 bg-mist-50 shadow-soft transition-shadow duration-500 hover:shadow-lift">
        <div className="pointer-events-none absolute inset-3 z-10 border border-copper-500/0 transition-colors duration-300 group-hover:border-copper-500/80" />
        <PersonPlaceholder label="Portrait placeholder" />
        <div className="relative p-6 sm:p-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper-500">Founding Partner</p>
          <h3 className="mt-3 display text-2xl leading-tight text-ink-900">{founder.name}</h3>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-600/65">{founder.role}</p>
          <p className="mt-5 text-sm leading-relaxed text-brand-600/70">{founder.bio}</p>
        </div>
      </article>
    </Reveal>
  )
}

export default function About() {
  return (
    <PageTransition>
      <PageHero breadcrumb="About" eyebrow="About Deca Microns" title="Specialists in" titleAccent="precision carbonates." subtitle="We exist to make high-performance calcite and dolomite accessible, consistent and easy to source — for manufacturers everywhere." />

      <section className="section">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <MediaFrame src={images.factory} alt="Deca Microns facility" label="Our Facility" className="aspect-[5/6] shadow-lift" parallax />
              <div className="absolute -bottom-7 -left-5 hidden bg-ink-900 px-8 py-6 text-mist-50 shadow-lift sm:block"><div className="display text-4xl">Mine → Micron</div><p className="mt-1 text-xs uppercase tracking-[0.18em] text-mist-100/60">Full control</p></div>
            </div>
          </Reveal>
          <Reveal direction="left">
            <div className="lg:pl-6"><Kicker>Our story</Kicker><Title className="mt-6">Built on geology, <span className="italic text-copper-500">refined by science</span></Title><div className="mt-6 space-y-5 leading-relaxed text-brand-600/70"><p>Deca Microns was founded with a focused mission: to produce ground carbonate minerals that perform predictably in the world's most demanding applications. <em className="text-brand-600/50">(Placeholder — share your real story and we'll slot it in.)</em></p><p>By controlling the journey from carefully selected calcite and dolomite deposits through precision micronizing and optional surface coating, we deliver grades engineered to exact specifications.</p><p>Today we serve customers across India and international markets — combining industrial scale with the responsiveness of a specialist partner.</p></div></div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-mist-100/60">
        <div className="container-page"><div className="max-w-3xl"><Kicker>Founded 2023</Kicker><Title className="mt-6">Four partners. <span className="italic text-copper-500">One standard.</span></Title><Lead className="mt-6">Deca Microns was founded in 2023 as a partnership — built by four people who backed one idea: that manufacturers should never have to compromise on consistency.</Lead></div><div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{founders.map((founder, index) => <FounderCard key={founder.name} founder={founder} index={index} />)}</div></div>
      </section>

      <section className="bg-mist-100 py-20"><div className="container-page"><StatStrip stats={stats} /></div></section>

      <section className="section"><div className="container-page grid gap-16 lg:grid-cols-2"><Reveal><div className="border-l-2 border-copper-500 pl-8"><Target className="h-8 w-8 text-copper-500" /><h3 className="mt-5 display text-3xl text-ink-900">Our mission</h3><p className="mt-4 leading-relaxed text-brand-600/70">To deliver consistently high-quality calcite and dolomite that helps our customers build better products — backed by dependable service and responsible practices.</p></div></Reveal><Reveal direction="left"><div className="border-l-2 border-copper-500 pl-8"><Eye className="h-8 w-8 text-copper-500" /><h3 className="mt-5 display text-3xl text-ink-900">Our vision</h3><p className="mt-4 leading-relaxed text-brand-600/70">To be a globally recognized name in specialty carbonate minerals — known for precision, reliability and partnership across every market we serve.</p></div></Reveal></div></section>

      <section className="relative overflow-hidden bg-ink-900 py-24 text-white sm:py-28"><div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-15" /><div className="container-page relative"><div className="max-w-2xl"><Kicker light>What drives us</Kicker><Title light className="mt-6">Our core values</Title></div><div className="mt-14 grid gap-x-16 md:grid-cols-2">{values.map((v, i) => <Reveal key={v.title} delay={(i % 2) * 0.08}><div className="group flex items-start gap-6 border-b border-white/10 py-8"><span className="display text-3xl text-white/15">{String(i + 1).padStart(2, '0')}</span><div><div className="flex items-center gap-3"><v.icon className="h-5 w-5 text-copper-500" /><h3 className="display text-xl text-white">{v.title}</h3></div><p className="mt-2 text-sm leading-relaxed text-mist-100/60">{v.desc}</p></div></div></Reveal>)}</div></div></section>

      <section className="relative overflow-hidden bg-ink-900 py-24 text-white sm:py-28"><div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-15" /><div className="container-page relative"><div className="max-w-3xl"><Kicker light>The people behind the standard</Kicker><Title light className="mt-6">Experience you can measure in years, not promises.</Title><Lead light className="mt-6 max-w-xl">Every batch passes through hands that have done this for a decade or more.</Lead></div><div className="mt-14 grid gap-5 lg:grid-cols-[1.25fr_0.9fr]"><Reveal><motion.article initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="flex h-full flex-col justify-between border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-10"><div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper-500">Lab Head</p><h3 className="mt-4 display text-3xl leading-tight text-white sm:text-4xl">Head of Quality &amp; Mineral Sciences</h3><p className="mt-6 max-w-2xl text-sm leading-relaxed text-mist-100/70">With more than 15 years in mining, calcium carbonate and dolomite processing, the quality lead guides every batch through whiteness, particle size and purity testing before it leaves the plant — nothing ships without their sign-off.</p></div><span className="mt-10 inline-flex w-fit border border-copper-500/60 px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-copper-500">15+ YEARS</span></motion.article></Reveal><div className="grid gap-5"><Reveal delay={0.12}><article className="border border-white/15 bg-white/[0.06] p-6 sm:p-7"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper-500">Tier 2 · 8+ years each</p><h3 className="mt-3 display text-2xl text-white">Senior Plant Operators</h3><p className="mt-4 text-sm leading-relaxed text-mist-100/65">Two experienced operators keep the micronizing and classification lines inside spec, shift after shift, with more than eight years each on the plant floor.</p></article></Reveal><Reveal delay={0.24}><article className="border border-white/15 bg-white/[0.06] p-6 sm:p-7"><div className="flex items-center gap-4"><div className="grid h-14 w-14 shrink-0 place-items-center border border-copper-500/50 text-copper-500"><Plus className="h-6 w-6" strokeWidth={1.5} /></div><div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper-500">Tier 3</p><h3 className="mt-1 display text-2xl text-white">Field &amp; Production Manager</h3></div></div><p className="mt-5 text-sm leading-relaxed text-mist-100/65">The field and production manager keeps machinery, scheduling and on-ground operations running without surprises.</p></article></Reveal></div></div><p className="mt-10 border-t border-white/10 pt-6 text-sm italic text-mist-100/55">Backed by a skilled team of plant labour who load, pack and move every batch safely to dispatch.</p></div></section>

      <CTASection />
    </PageTransition>
  )
}
