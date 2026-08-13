import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { CheckCircle2, Loader2, Send, AlertTriangle } from 'lucide-react'
import products from '../data/products.js'
import siteConfig from '../config/siteConfig.js'

const EASE = [0.16, 1, 0.3, 1]

const initial = {
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  buyerType: 'Domestic',
  product: '',
  quantity: '',
  message: '',
}

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const EMAILJS_CONFIGURED = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY)

// Vite inlines VITE_* at build time, so a missing variable is a deploy-time
// mistake that would otherwise only surface when a customer hits submit.
// Warn loudly in the console as soon as the form module loads.
if (!EMAILJS_CONFIGURED) {
  console.warn(
    '[Deca Microns] EmailJS is not configured. Enquiry forms will show an error on submit. ' +
      'Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY ' +
      '(locally in .env, or in the Vercel project Environment Variables) and rebuild.',
  )
}

// Upper bound on a send so the button can never stay stuck on "Sending...".
const SEND_TIMEOUT_MS = 20000

export default function RFQForm({ compact = false, onClose }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Required'
    if (!form.company.trim()) err.company = 'Required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Valid email required'
    if (!form.phone.trim()) err.phone = 'Required'
    if (!form.product) err.product = 'Select a product'
    setErrors(err)
    return Object.keys(err).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Guard re-entrant submits (double click, or Enter key in a text field).
    if (status === 'sending') return
    if (!validate()) return
    setStatus('sending')

    if (!EMAILJS_CONFIGURED) {
      console.error(
        '[Deca Microns] Enquiry not sent: EmailJS environment variables are missing at build time. ' +
          'Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY and redeploy.',
      )
      setStatus('error')
      return
    }

    let timeoutId
    try {
      await Promise.race([
        emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            name: form.name,
            company: form.company,
            email: form.email,
            phone: form.phone,
            country: form.country || 'Not specified',
            buyer_type: form.buyerType,
            product: form.product,
            quantity: form.quantity || 'Not specified',
            message: form.message || 'No additional details provided.',
            to_email: siteConfig.contact.email,
          },
          { publicKey: EMAILJS_PUBLIC_KEY },
        ),
        new Promise((_, reject) => {
          timeoutId = setTimeout(
            () => reject(new Error(`EmailJS request timed out after ${SEND_TIMEOUT_MS}ms`)),
            SEND_TIMEOUT_MS,
          )
        }),
      ])
      setStatus('success')
      setForm(initial)
    } catch (err) {
      // Covers network failure, EmailJS rejection and the timeout above —
      // in every case the form leaves the "sending" state.
      console.error('[Deca Microns] EmailJS send failed:', err)
      setStatus('error')
    } finally {
      clearTimeout(timeoutId)
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="flex flex-col items-center gap-4 border border-ink-900/10 bg-mist-50 p-12 text-center shadow-soft"
      >
        <CheckCircle2 className="h-14 w-14 text-copper-500" />
        <h3 className="display text-2xl text-ink-900">Enquiry received</h3>
        <p className="max-w-md text-brand-600/70">
          Thank you. Our team will review your requirement and respond within one business day with a tailored quote.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <button onClick={() => setStatus('idle')} className="btn-ghost">
            Submit another enquiry
          </button>
          {onClose && (
            <button onClick={onClose} className="btn-primary">
              Close
            </button>
          )}
        </div>
      </motion.div>
    )
  }

  const field = (label, key, type = 'text', extra = {}) => (
    <div className={extra.full ? 'sm:col-span-2' : ''}>
      <label className="mb-1.5 block font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-brand-600/60">
        {label} {extra.required && <span className="text-copper-500">*</span>}
      </label>
      <input
        type={type}
        value={form[key]}
        onChange={update(key)}
        placeholder={extra.placeholder}
        className={`w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-brand-600/50 focus:border-copper-500 ${
          errors[key] ? 'border-red-400' : 'border-ink-900/20'
        }`}
      />
      {errors[key] && <p className="mt-1 text-xs text-red-500">{errors[key]}</p>}
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="border border-ink-900/10 bg-mist-50 p-7 shadow-soft sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        {field('Full Name', 'name', 'text', { required: true, placeholder: 'Jane Doe' })}
        {field('Company', 'company', 'text', { required: true, placeholder: 'ABC Company' })}
        {field('Email', 'email', 'email', { required: true, placeholder: 'you@company.com' })}
        {field('Phone / WhatsApp', 'phone', 'text', { required: true, placeholder: '+91 90333 02498' })}

        {!compact && field('Country', 'country', 'text', { placeholder: 'India / UAE / ...' })}

        {!compact && (
          <div>
            <label className="mb-1.5 block font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-brand-600/60">Buyer Type</label>
            <select
              value={form.buyerType}
              onChange={update('buyerType')}
              className="w-full border-0 border-b border-ink-900/20 bg-transparent px-0 py-2.5 text-sm text-ink-900 outline-none focus:border-copper-500"
            >
              <option>Domestic</option>
              <option>Export</option>
              <option>Distributor / Trader</option>
            </select>
          </div>
        )}

        <div>
          <label className="mb-1.5 block font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-brand-600/60">
            Product of Interest <span className="text-copper-500">*</span>
          </label>
          <select
            value={form.product}
            onChange={update('product')}
            className={`w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm text-ink-900 outline-none focus:border-copper-500 ${
              errors.product ? 'border-red-400' : 'border-ink-900/20'
            }`}
          >
            <option value="">Select a grade</option>
            {products.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="Custom">Custom / Not sure</option>
          </select>
          {errors.product && <p className="mt-1 text-xs text-red-500">{errors.product}</p>}
        </div>

        {field('Est. Quantity (MT / month)', 'quantity', 'text', { placeholder: 'e.g. 50 MT' })}

        <div className="sm:col-span-2">
          <label className="mb-1.5 block font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-brand-600/60">Requirement Details</label>
          <textarea
            rows={compact ? 3 : 4}
            value={form.message}
            onChange={update('message')}
            placeholder="Tell us about your application, target specs, packaging and delivery location."
            className="w-full border-0 border-b border-ink-900/20 bg-transparent px-0 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-brand-600/50 focus:border-copper-500"
          />
        </div>
      </div>

      {status === 'error' && (
        <div className="mt-6 flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Something went wrong sending your enquiry. Please try again, or reach us directly at{' '}
            <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold underline">
              {siteConfig.contact.email}
            </a>{' '}
            / <a href={`tel:${siteConfig.contact.phone}`} className="font-semibold underline">{siteConfig.contact.phone}</a>.
          </p>
        </div>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn-primary mt-6 w-full sm:w-auto">
        {status === 'sending' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Submit Enquiry <Send className="h-4 w-4" />
          </>
        )}
      </button>
      <p className="mt-4 text-xs text-brand-600/70">
        We respect your privacy. Your details are used only to respond to this enquiry.
      </p>
    </form>
  )
}
