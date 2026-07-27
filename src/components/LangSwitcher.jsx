import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Globe, Check, ChevronDown } from 'lucide-react'
import { LANGUAGES } from '../i18n/index.js'

export default function LangSwitcher({ light = false }) {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const current = LANGUAGES.find((l) => l.code === i18n.language) || LANGUAGES[0]

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        className={`flex items-center gap-1.5 border px-3 py-2 font-mono text-[0.7rem] font-medium transition ${
          light
            ? 'border-white/25 text-white hover:bg-white/10'
            : 'border-ink-900/20 text-ink-900 hover:border-ink-900/50'
        }`}
        aria-label="Select language"
      >
        <Globe className="h-4 w-4" />
        {current.label}
        <ChevronDown className={`h-3.5 w-3.5 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-40 overflow-hidden border border-ink-900/10 bg-mist-50 py-1 shadow-soft">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                i18n.changeLanguage(l.code)
                setOpen(false)
              }}
              className="flex w-full items-center justify-between px-4 py-2 text-sm text-brand-700 hover:bg-brand-50"
            >
              {l.name}
              {l.code === current.code && <Check className="h-4 w-4 text-copper-500" />}
            </button>
          ))}
          <p className="border-t border-ink-900/8 px-4 py-2 font-mono text-[0.65rem] text-brand-400">
            More languages coming soon
          </p>
        </div>
      )}
    </div>
  )
}
