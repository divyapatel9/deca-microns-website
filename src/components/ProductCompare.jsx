import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import products from '../data/products.js'
import images from '../config/images.js'
import { Title, Lead } from './primitives.jsx'

const calcite = products.find((p) => p.slug === 'calcite')
const dolomite = products.find((p) => p.slug === 'dolomite')

const compare = {
  calcite: {
    title: 'Calcite',
    product: calcite,
    bg: images.calcitePanelBg,
    summary: 'The consistent whitener behind paints, plastics, paper and construction — the same brightness, batch after batch.',
    specs: [
      { label: 'Whiteness', value: 96, suffix: '%' },
      { label: 'D97 Range', value: '8–24', suffix: ' µm' },
      { label: 'CaCO₃ Purity', value: 96, suffix: '%' },
    ],
    more: ['Moisture ≤ 0.2%', 'Oil absorption 14–20 g/100g', 'Available coated and uncoated'],
  },
  dolomite: {
    title: 'Dolomite',
    product: dolomite,
    bg: images.dolomitePanelBg,
    summary: "A harder, more durable filler for plastics, rubber, sealants and construction, where performance can't drift between lots.",
    specs: [
      { label: 'MgO', value: '19–21', suffix: '%' },
      { label: 'D97 Range', value: '8–25', suffix: ' µm' },
      { label: 'Whiteness', value: 97, suffix: '%+' },
    ],
    more: ['Moisture ≤ 0.2%', 'Acid insolubles < 1%', 'Available coated and uncoated'],
  },
}

function AnimatedNumber({ value, suffix, active }) {
  const numeric = typeof value === 'number'
  const [display, setDisplay] = useState(numeric ? 0 : value)

  useEffect(() => {
    if (!numeric || !active) return undefined
    let frame
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / 550, 1)
      const eased = 1 - (1 - progress) ** 3
      setDisplay(value * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, numeric, value])

  return <>{numeric ? display.toFixed(Number.isInteger(value) ? 0 : 1) : value}{suffix}</>
}

function Stat({ spec, active }) {
  return (
    <div className="min-w-0 flex-1 py-1 sm:px-5 first:pl-0 last:pr-0">
      <div className="font-display text-3xl leading-none text-copper-500 sm:text-[2.5rem]"><AnimatedNumber {...spec} active={active} /></div>
      <div className="mt-3 font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-white/65">{spec.label}</div>
    </div>
  )
}

function ProductPanel({ item, selected, animate }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className={`${selected ? 'block' : 'hidden lg:block'}`}>
      <div className="etched-panel relative overflow-hidden border border-copper-500/70 bg-ink-900 p-5 shadow-lift sm:p-7">
        {/* Real plant photo as a dimmed, graphite-toned watermark — never
            competing with the spec data sitting on top of it */}
        <img src={item.bg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-[0.22] grayscale contrast-125" />
        <div className="absolute inset-0 bg-ink-900/88" />
        <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.14]" />

        <span className="pointer-events-none absolute left-0 top-0 z-10 h-5 w-5 border-l border-t border-copper-500" />
        <span className="pointer-events-none absolute right-0 top-0 z-10 h-5 w-5 border-r border-t border-copper-500" />
        <span className="pointer-events-none absolute bottom-0 left-0 z-10 h-5 w-5 border-b border-l border-copper-500" />
        <span className="pointer-events-none absolute bottom-0 right-0 z-10 h-5 w-5 border-b border-r border-copper-500" />

        <div className="relative z-10">
          <div>
            <div className="whitespace-nowrap font-mono text-[0.62rem] font-medium uppercase tracking-[0.16em] text-copper-500">Material spec / {item.product.mineral}</div>
            <h3 className="mt-4 display text-3xl text-white">{item.title}</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-mist-100/70">{item.summary}</p>
          </div>

          <div className="mt-8 flex divide-x divide-white/15 border-y border-white/10 py-4">
            {item.specs.map((spec) => <Stat key={spec.label} spec={spec} active={animate} />)}
          </div>

          <button type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} className="mt-5 inline-flex items-center gap-2 font-mono text-[0.65rem] font-medium uppercase tracking-[0.16em] text-copper-500 transition hover:text-white">
            View specs <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
          </button>
          <div className={`grid overflow-hidden transition-all duration-300 ease-out ${expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
            <div className="min-h-0">
              <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-3">
                {item.more.map((line) => <div key={line} className="text-xs leading-relaxed text-mist-100/70">{line}</div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductCompare() {
  const [mobile, setMobile] = useState('calcite')
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.25 })

  return (
    <section ref={sectionRef} className="bg-mist-50 py-24 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="kicker mx-auto justify-center">What we make</span>
          <Title className="mt-6">Two minerals. One non-negotiable standard.</Title>
          <Lead className="mt-5">Calcite brings brightness and consistency to every batch. Dolomite brings hardness and magnesium balance. Both are held to the same controlled micron range — coated or uncoated, engineered for your process, not adjusted after the fact.</Lead>
        </div>
        <div className="mx-auto mt-10 max-w-[24rem] border border-ink-900/15 bg-brand-100 p-1 lg:hidden">
          <div className="grid grid-cols-2 gap-px">
            {['calcite', 'dolomite'].map((key) => <button key={key} type="button" onClick={() => setMobile(key)} className={`py-2 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] transition ${mobile === key ? 'bg-ink-900 text-white' : 'text-brand-600'}`}>{key}</button>)}
          </div>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <ProductPanel item={compare.calcite} selected={mobile === 'calcite'} animate={inView} />
          <ProductPanel item={compare.dolomite} selected={mobile === 'dolomite'} animate={inView} />
        </div>
      </div>
    </section>
  )
}
