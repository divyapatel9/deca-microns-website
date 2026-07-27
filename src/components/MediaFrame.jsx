import { useState } from 'react'
import { motion } from 'framer-motion'
import { ImageIcon } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]

// Image plate with a graceful, engineered-drawing fallback and a thin
// brass corner-tick frame — the site's recurring "specification plate"
// motif, used instead of rounded card corners.
// - src: image URL
// - label: shown in the fallback so a missing photo still reads intentionally
// - icon: optional lucide icon component for the fallback
export default function MediaFrame({
  src,
  alt = '',
  label,
  icon: Icon = ImageIcon,
  className = '',
  rounded = '',
  overlay = false,
  ticks = true,
  children,
  parallax = false,
}) {
  const [failed, setFailed] = useState(false)
  const showFallback = failed || !src

  return (
    <div className={`relative overflow-hidden ${rounded} ${className}`}>
      {showFallback ? (
        <div className="absolute inset-0 bg-gradient-to-br from-mist-50 via-[#EFEBDF] to-[#E2DAC4]">
          <div className="absolute inset-0 bg-grid-fade [background-size:22px_22px] opacity-[0.1]" />
          <div className="absolute inset-0 bg-noise opacity-[0.14]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
            <span className="grid h-14 w-14 place-items-center border border-copper-500/35 text-copper-500">
              <Icon className="h-6 w-6" />
            </span>
            {label && (
              <span className="px-6 font-mono text-[0.68rem] font-medium uppercase tracking-[0.28em] text-brand-600/70">
                {label}
              </span>
            )}
          </div>
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
          initial={parallax ? { scale: 1.1 } : false}
          whileInView={parallax ? { scale: 1 } : undefined}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
        />
      )}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/15 to-transparent" />
      )}
      {ticks && (
        <>
          <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-copper-500/70" />
          <span className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r border-t border-copper-500/70" />
          <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b border-l border-copper-500/70" />
          <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b border-r border-copper-500/70" />
        </>
      )}
      {children}
    </div>
  )
}
