import { useState } from 'react'
import { motion } from 'framer-motion'
import { ImageIcon } from 'lucide-react'

// Image with a graceful, premium gradient fallback.
// - src: image URL (stock placeholder or your own /public asset)
// - label: shown in the fallback so a missing photo still reads intentionally
// - icon: optional lucide icon component for the fallback
export default function MediaFrame({
  src,
  alt = '',
  label,
  icon: Icon = ImageIcon,
  className = '',
  rounded = 'rounded-[1.75rem]',
  overlay = false,
  children,
  parallax = false,
}) {
  const [failed, setFailed] = useState(false)
  const showFallback = failed || !src

  return (
    <div className={`relative overflow-hidden ${rounded} ${className}`}>
      {showFallback ? (
        <div className="absolute inset-0 bg-gradient-to-br from-[#EDF0F3] via-[#f7f9fb] to-[#dfe6ef]">
          <div className="absolute inset-0 bg-grid-fade [background-size:22px_22px] opacity-[0.08]" />
          <div className="absolute inset-0 bg-noise opacity-[0.14]" />
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-copper-500/15 blur-3xl" />
          <div className="absolute -left-8 bottom-0 h-44 w-44 rounded-full bg-brand-200/30 blur-3xl" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-copper-500/30 text-copper-500">
              <Icon className="h-6 w-6" />
            </span>
            {label && (
              <span className="px-6 text-xs font-medium uppercase tracking-[0.25em] text-brand-600/70">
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
          initial={parallax ? { scale: 1.12 } : false}
          whileInView={parallax ? { scale: 1 } : undefined}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/15 to-transparent" />
      )}
      {children}
    </div>
  )
}
