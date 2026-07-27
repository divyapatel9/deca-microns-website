import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react'
import Logo from './Logo.jsx'
import LangSwitcher from './LangSwitcher.jsx'
import siteConfig from '../config/siteConfig.js'
import { useQuoteModal } from '../context/QuoteModalContext.jsx'

const links = [
  { to: '/', key: 'home' },
  { to: '/products', key: 'products' },
  { to: '/quality', key: 'quality' },

  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
]

export default function Navbar() {
  const { t } = useTranslation()
  const { openQuoteModal } = useQuoteModal()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const c = siteConfig.contact
  const socials = [
    { href: siteConfig.social.facebook, Icon: Facebook },
    { href: siteConfig.social.instagram, Icon: Instagram },
    { href: siteConfig.social.linkedin, Icon: Linkedin },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-500">
      {/* Masthead strip — a solid instrument-panel bar, not a soft gradient */}
      <div
        className={`overflow-hidden bg-ink-900 text-mist-100/80 transition-all duration-500 ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-14 opacity-100'
        }`}
      >
        <div className="container-page flex h-14 items-center justify-between gap-4 font-mono text-[0.78rem]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={`tel:${c.phone}`} className="inline-flex items-center gap-2 transition hover:text-copper-500">
              <Phone className="h-3.5 w-3.5" />
              <span>{c.phone}</span>
            </a>
            <a href={`mailto:${c.email}`} className="inline-flex items-center gap-2 transition hover:text-copper-500">
              <Mail className="h-3.5 w-3.5" />
              <span>{c.email}</span>
            </a>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            {socials.map(({ href, Icon }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="grid h-8 w-8 place-items-center border border-white/15 transition hover:border-copper-500 hover:text-copper-500"
                aria-label="Social link"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`border-b border-ink-900/12 bg-mist-50 transition-all duration-500 ${
          scrolled ? 'shadow-soft' : ''
        }`}
      >
        <nav className="container-page flex h-[4.75rem] items-center justify-between gap-6 py-3 sm:h-20">
          <Logo />

          <div className="hidden flex-1 items-center justify-center lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `group relative px-3.5 py-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isActive ? 'text-ink-900' : 'text-brand-600/70 hover:text-ink-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {t(`nav.${l.key}`)}
                    <span
                      className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left scale-x-0 bg-copper-500 transition-transform duration-300 group-hover:scale-x-100 ${
                        isActive ? 'scale-x-100' : ''
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-4 lg:flex">
            <LangSwitcher />
            <button
              type="button"
              onClick={openQuoteModal}
              className="group inline-flex items-center gap-2 bg-ink-900 px-6 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-mist-50 transition-all duration-300 hover:bg-copper-500"
            >
              {t('nav.quote')}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>

          <button
            className="grid h-11 w-11 place-items-center border border-ink-900/20 text-ink-900 transition lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-ink-900/10 bg-mist-50 lg:hidden"
          >
            <div className="container-page flex flex-col py-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `border-b border-ink-900/8 px-1 py-3.5 font-mono text-sm font-medium uppercase tracking-wide ${
                      isActive ? 'text-copper-500' : 'text-brand-600'
                    }`
                  }
                >
                  {t(`nav.${l.key}`)}
                </NavLink>
              ))}
              <div className="mt-4 flex items-center justify-between gap-3">
                <LangSwitcher />
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    openQuoteModal()
                  }}
                  className="btn-primary flex-1"
                >
                  {t('nav.quote')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
