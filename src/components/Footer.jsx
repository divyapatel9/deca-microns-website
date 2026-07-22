import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Youtube, ArrowRight } from 'lucide-react'
import Logo from './Logo.jsx'
import siteConfig from '../config/siteConfig.js'

const explore = [
  { to: '/products', label: 'Products' },
  { to: '/quality', label: 'Quality & Certifications' },
]
const company = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
  { to: '/contact', label: 'Request a Quote' },
]

export default function Footer() {
  const { t } = useTranslation()
  const c = siteConfig.contact
  const socials = [
    { href: siteConfig.social.linkedin, Icon: Linkedin },
    { href: siteConfig.social.instagram, Icon: Instagram },
    { href: siteConfig.social.facebook, Icon: Facebook },
    { href: siteConfig.social.youtube, Icon: Youtube },
  ]

  return (
    <footer className="relative overflow-hidden bg-[#EDF0F3] text-ink-900">
      <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:24px_24px] opacity-[0.06]" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.12]" />
      <div className="container-page relative py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-brand-600/65">
              {siteConfig.shortDescription} Serving paints, plastics, paper, rubber, adhesives, construction, pharma, food and agriculture.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, Icon }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink-900/10 bg-mist-50/70 text-brand-600/80 transition hover:border-copper-500 hover:text-copper-500"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-ink-900">{t('footer.explore')}</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {explore.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-brand-600/70 transition hover:text-copper-500">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-ink-900">{t('footer.company')}</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {company.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-brand-600/70 transition hover:text-copper-500">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-ink-900">{t('footer.contact')}</h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-500" />
                <span className="text-brand-600/70">{c.addressLines.join(', ')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-copper-500" />
                <a href={`tel:${c.phone}`} className="text-brand-600/70 hover:text-copper-500">{c.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-copper-500" />
                <a href={`mailto:${c.email}`} className="text-brand-600/70 hover:text-copper-500">{c.email}</a>
              </li>
            </ul>
            <Link to="/contact" className="btn-accent mt-6">
              {t('cta.quote')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-900/10 pt-7 text-xs text-brand-600/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.company}. {t('footer.rights')}
          </p>
          <p>{t('footer.builtFor')}</p>
        </div>
      </div>
    </footer>
  )
}
