import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

// A slow focus-pull: each line rises out of a soft blur rather than a
// plain fade, which is what makes this read as considered rather than
// templated.
const reveal = {
  hidden: { opacity: 0, y: 26, filter: 'blur(10px)' },
  show: (i) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.1, delay: 0.2 + i * 0.14, ease: EASE },
  }),
}

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink-900 text-white">
      {/* Factory video — a slow, continuous drift keeps it alive without
          ever pulling focus from the type sitting on top of it */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="ken-burns absolute inset-0 z-0 h-full w-full object-cover opacity-70 grayscale"
        src="/deca-factory.mp4"
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-ink-900/85 via-ink-900/45 to-ink-900/10" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-ink-900/50 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-0 bg-grid-fade [background-size:28px_28px] opacity-[0.08]" />
      <div className="pointer-events-none absolute inset-0 z-0 bg-noise opacity-[0.14]" />

      {/* Oversized index numeral — the monumental corner mark used across the site */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.6, ease: EASE }}
        className="index-mark-light pointer-events-none absolute -right-4 top-16 z-0 hidden text-[16rem] sm:block lg:text-[20rem]"
        aria-hidden
      >
        01
      </motion.span>

      <div className="container-page relative z-10 flex min-h-[100svh] items-center py-32">
        <div className="max-w-2xl">
          <motion.div initial="hidden" animate="show" custom={0} variants={reveal} className="flex items-center gap-4">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              style={{ transformOrigin: 'left' }}
              className="h-px w-10 bg-copper-500"
            />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.32em] text-copper-500">
              Industrial Minerals
            </span>
          </motion.div>

          <h1 className="mt-8 max-w-xl display text-[2.7rem] leading-[1.05] text-white sm:text-6xl lg:text-[5.2rem]">
            <motion.span initial="hidden" animate="show" custom={1} variants={reveal} className="block">
              Minerals,
            </motion.span>
            <motion.span initial="hidden" animate="show" custom={2} variants={reveal} className="block italic text-copper-500">
              engineered for industry.
            </motion.span>
          </h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={3}
            variants={reveal}
            className="mt-7 max-w-md text-base font-light leading-relaxed text-mist-100/75 sm:text-lg"
          >
            Manufacturer of Calcium Carbonate, Calcite and Dolomite powders, produced at our own facility in Gujarat
            with controlled particle size, purity and whiteness.
          </motion.p>
        </div>
      </div>

      {/* Scroll cue — stands in for a call-to-action button without asking for a click */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4, ease: EASE }}
        className="pointer-events-none absolute bottom-9 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">Scroll</span>
        <motion.span
          animate={{ y: [0, 10, 0], opacity: [0.7, 0.15, 0.7] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-9 w-px bg-gradient-to-b from-copper-500 to-transparent"
        />
      </motion.div>
    </section>
  )
}
