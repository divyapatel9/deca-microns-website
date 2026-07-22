import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react'
import Logo from './Logo.jsx'
import LangSwitcher from './LangSwitcher.jsx'
import siteConfig from '../config/siteConfig.js'

const links = [
  { to: '/', key: 'home' },
  { to: '/products', key: 'products' },
  { to: '/quality', key: 'quality' },
  
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
]

export default function Navbar() {
  const { t } = useTranslation()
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
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
    >
      <div
        className={`overflow-hidden border-b border-ink-900/5 bg-gradient-to-r from-mist-100 via-[#e1e6eb] to-mist-50 text-brand-600 transition-all duration-500 ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-14 opacity-100'
        }`}
      >
        <div className="container-page flex h-14 items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={`tel:${c.phone}`} className="inline-flex items-center gap-2 transition hover:text-copper-500">
              <Phone className="h-4 w-4" />
              <span>{c.phone}</span>
            </a>
            <a href={`mailto:${c.email}`} className="inline-flex items-center gap-2 transition hover:text-copper-500">
              <Mail className="h-4 w-4" />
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
                className="grid h-9 w-9 place-items-center rounded-full border border-ink-900/10 bg-mist-50/80 transition hover:border-copper-500 hover:text-copper-500"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`border-b border-ink-900/10 transition-all duration-500 ${
          scrolled ? 'bg-mist-50/95 shadow-soft backdrop-blur-xl' : 'bg-mist-50/90 shadow-soft'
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
                  `group relative px-3.5 py-2 text-[0.8rem] font-semibold uppercase tracking-[0.08em] transition-colors duration-300 ${
                    isActive ? 'text-ink-900' : 'text-brand-700/70 hover:text-ink-900'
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
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-semibold text-mist-50 transition-all duration-300 hover:bg-brand-600"
            >
              {t('nav.quote')}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-ink-900/20 text-ink-900 transition lg:hidden"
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
            className="overflow-hidden border-t border-ink-900/10 bg-mist-50 lg:hidden"
          >
            <div className="container-page flex flex-col py-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `border-b border-ink-900/5 px-1 py-3.5 text-sm font-semibold uppercase tracking-wide ${
                      isActive ? 'text-copper-500' : 'text-brand-600'
                    }`
                  }
                >
                  {t(`nav.${l.key}`)}
                </NavLink>
              ))}
              <div className="mt-4 flex items-center justify-between gap-3">
                <LangSwitcher />
                <Link to="/contact" className="btn-primary flex-1">
                  {t('nav.quote')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
