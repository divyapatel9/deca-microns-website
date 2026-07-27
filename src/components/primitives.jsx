import { Check } from 'lucide-react'
import Reveal from './Reveal.jsx'

// ---------------------------------------------------------------
// Editorial layout primitives — deliberately NOT card boxes.
// Hierarchy comes from type scale, weight and negative space;
// each "point" presentation has its own distinct visual language.
// ---------------------------------------------------------------

// Section label: brass rule + uppercase mono kicker
export function Kicker({ children, light = false, className = '' }) {
  return <span className={`kicker ${light ? 'kicker-light' : ''} ${className}`}>{children}</span>
}

// Monumental serif section title
export function Title({ children, light = false, className = '' }) {
  return (
    <h2
      className={`display text-[2.1rem] leading-[1.08] sm:text-4xl lg:text-[2.9rem] ${
        light ? 'text-white' : 'text-ink-900'
      } ${className}`}
    >
      {children}
    </h2>
  )
}

export function Lead({ children, light = false, className = '' }) {
  return (
    <p className={`text-lg font-light leading-relaxed ${light ? 'text-mist-100/75' : 'text-brand-600/75'} ${className}`}>
      {children}
    </p>
  )
}

// FEATURE LIST — hairline-separated rows with a squared, outlined icon
// plate. No boxes; rows reveal a brass rule on hover.
export function FeatureList({ items, light = false }) {
  return (
    <ul className="divide-y divide-current/10">
      {items.map((it, i) => (
        <Reveal key={it.title} delay={i * 0.06} as="li">
          <div
            className={`group relative flex items-start gap-5 py-6 ${
              light ? 'text-mist-100' : 'text-ink-900'
            }`}
          >
            <span className="absolute left-0 top-0 h-full w-px scale-y-0 bg-copper-500 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
            <span
              className={`mt-0.5 grid h-11 w-11 shrink-0 place-items-center border transition-colors duration-300 ${
                light
                  ? 'border-white/20 text-copper-500 group-hover:border-copper-500'
                  : 'border-ink-900/15 text-copper-500 group-hover:border-copper-500'
              }`}
            >
              <it.icon className="h-5 w-5" />
            </span>
            <div className="pl-1">
              <h3 className="display text-xl">{it.title}</h3>
              <p className={`mt-1.5 text-[0.95rem] leading-relaxed ${light ? 'text-mist-100/65' : 'text-brand-600/65'}`}>
                {it.desc}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  )
}

// CHECK ROWS — refined ticked list, hairline separated (no boxes)
export function CheckList({ items, light = false, columns = 1 }) {
  return (
    <ul className={`grid gap-x-10 gap-y-0 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
      {items.map((it, i) => (
        <li
          key={it}
          className={`flex items-center gap-3 border-b py-3.5 text-[0.95rem] ${
            light ? 'border-white/10 text-mist-100/85' : 'border-ink-900/10 text-brand-600'
          }`}
        >
          <Check className="h-4 w-4 shrink-0 text-copper-500" />
          {it}
        </li>
      ))}
    </ul>
  )
}

// NUMBERED STEPS — horizontal timeline with a connecting hairline and
// large translucent serif numerals. Distinct from feature rows.
export function NumberedSteps({ steps, light = false }) {
  return (
    <div className="relative grid gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
      <div
        className={`pointer-events-none absolute left-0 right-0 top-7 hidden h-px lg:block ${
          light ? 'bg-white/15' : 'bg-ink-900/10'
        }`}
      />
      {steps.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.1}>
          <div className="relative px-1">
            <div className="flex items-center gap-3">
              <span
                className={`relative z-10 grid h-14 w-14 place-items-center border ${
                  light ? 'border-white/20 bg-ink-900 text-copper-500' : 'border-ink-900/15 bg-mist-50 text-copper-500'
                }`}
              >
                <s.icon className="h-6 w-6" />
              </span>
              <span className={`display text-5xl leading-none ${light ? 'text-white/15' : 'text-ink-900/12'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className={`mt-5 display text-lg ${light ? 'text-white' : 'text-ink-900'}`}>{s.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${light ? 'text-mist-100/60' : 'text-brand-600/60'}`}>
              {s.desc}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

// STAT STRIP — large figures separated by vertical hairlines (no boxes)
export function StatStrip({ stats, light = false }) {
  return (
    <div
      className={`grid grid-cols-2 gap-y-10 lg:grid-cols-4 ${
        light ? 'divide-white/15' : 'divide-ink-900/10'
      } lg:divide-x`}
    >
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08}>
          <div className="px-2 text-center lg:px-8">
            <div className={`display text-4xl sm:text-5xl ${light ? 'text-white' : 'text-ink-900'}`}>
              {s.value}
              <span className="text-copper-500">{s.suffix}</span>
            </div>
            <p
              className={`mt-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.22em] ${
                light ? 'text-mist-100/70' : 'text-brand-600/75'
              }`}
            >
              {s.label}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
