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
        className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition ${
          light
            ? 'border-white/25 text-white hover:bg-white/10'
            : 'border-slate-200 text-ink-900 hover:border-ink-900/30'
        }`}
        aria-label="Select language"
      >
        <Globe className="h-4 w-4" />
        {current.label}
        <ChevronDown className={`h-3.5 w-3.5 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-xl border border-slate-100 bg-white py-1 shadow-soft">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                i18n.changeLanguage(l.code)
                setOpen(false)
              }}
              className="flex w-full items-center justify-between px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              {l.name}
              {l.code === current.code && <Check className="h-4 w-4 text-copper-500" />}
            </button>
          ))}
          <p className="border-t border-slate-100 px-4 py-2 text-[11px] text-slate-400">
            More languages coming soon
          </p>
        </div>
      )}
    </div>
  )
}
