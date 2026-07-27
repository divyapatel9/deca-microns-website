import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useQuoteModal } from '../context/QuoteModalContext.jsx'
import RFQForm from './RFQForm.jsx'

const EASE = [0.16, 1, 0.3, 1]

export default function QuoteModal() {
  const { open, closeQuoteModal } = useQuoteModal()

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && closeQuoteModal()
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, closeQuoteModal])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto px-4 py-10 sm:items-center sm:py-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <motion.div
            className="fixed inset-0 bg-ink-900/70 backdrop-blur-sm"
            onClick={closeQuoteModal}
            aria-hidden
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Request a quote"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative z-10 w-full max-w-2xl"
          >
            <button
              onClick={closeQuoteModal}
              aria-label="Close"
              className="absolute -top-12 right-0 grid h-10 w-10 place-items-center border border-mist-50/25 bg-mist-50/10 text-mist-50 backdrop-blur-sm transition hover:border-copper-500 hover:text-copper-500 sm:-right-14 sm:-top-2"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6">
              <span className="kicker kicker-light">Request a Quote</span>
              <h2 className="mt-4 display text-3xl leading-tight text-white sm:text-4xl">Tell us what you need</h2>
              <p className="mt-2 text-sm text-mist-100/75">
                Share a few details and we&apos;ll come back with the right grade and a tailored quote within one
                business day.
              </p>
            </div>

            <RFQForm onClose={closeQuoteModal} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
