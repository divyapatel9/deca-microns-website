import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'

export default function PageHero({ eyebrow, title, titleAccent, subtitle, breadcrumb, video }) {
  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="container-page">
        <div className="relative overflow-hidden border border-ink-900/10 bg-mist-50 px-6 py-12 text-ink-900 sm:px-10 sm:py-16">
          {video && (
            <>
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover opacity-[0.55] grayscale contrast-110 brightness-110"
                src={video}
              />
              {/* Wash concentrated over the text zone (top-left) — the video
                  stays clearly visible toward the lower-right of the panel */}
              <div className="absolute inset-0 bg-gradient-to-br from-mist-50/90 via-mist-50/45 to-mist-50/5" />
            </>
          )}
          <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:26px_26px] opacity-[0.05]" />
          <span className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t border-copper-500/70" />
          <span className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r border-t border-copper-500/70" />
          <span className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b border-l border-copper-500/70" />
          <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-copper-500/70" />

          <div className="relative">
            {breadcrumb && (
              <Reveal>
                <nav className="mb-6 flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-brand-700/70">
                  <Link to="/" className="transition hover:text-copper-500">
                    Home
                  </Link>
                  <span className="text-copper-500">/</span>
                  <span className="text-brand-600/70">{breadcrumb}</span>
                </nav>
              </Reveal>
            )}
            {eyebrow && (
              <Reveal>
                <span className="kicker">{eyebrow}</span>
              </Reveal>
            )}
            <Reveal delay={0.06}>
              <h1 className="mt-6 max-w-4xl display text-[2.6rem] leading-[1.04] text-ink-900 sm:text-6xl lg:text-[4.2rem]">
                {title}
                {titleAccent && <span className="italic text-copper-500"> {titleAccent}</span>}
              </h1>
            </Reveal>
            {subtitle && (
              <Reveal delay={0.12}>
                <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-brand-600/75">{subtitle}</p>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
