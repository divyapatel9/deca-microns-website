import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import products from '../data/products.js'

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

export default function RFQForm({ compact = false }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success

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
    if (!validate()) return
    setStatus('sending')
    // ===== Placeholder submit handler =====
    // Wire this to your email service / API / backend.
    // e.g. await fetch('/api/rfq', { method: 'POST', body: JSON.stringify(form) })
    await new Promise((r) => setTimeout(r, 1200))
    console.log('RFQ submitted:', form)
    setStatus('success')
    setForm(initial)
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4 rounded-[1.5rem] border border-ink-900/10 bg-white p-12 text-center shadow-soft"
      >
        <CheckCircle2 className="h-14 w-14 text-copper-500" />
        <h3 className="display text-2xl text-ink-900">Enquiry received</h3>
        <p className="max-w-md text-brand-600/65">
          Thank you. Our team will review your requirement and respond within one business day with a tailored quote.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-ghost mt-2">
          Submit another enquiry
        </button>
      </motion.div>
    )
  }

  const field = (label, key, type = 'text', extra = {}) => (
    <div className={extra.full ? 'sm:col-span-2' : ''}>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-brand-600/60">
        {label} {extra.required && <span className="text-copper-500">*</span>}
      </label>
      <input
        type={type}
        value={form[key]}
        onChange={update(key)}
        placeholder={extra.placeholder}
        className={`w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-brand-600/35 focus:border-copper-500 ${
          errors[key] ? 'border-red-400' : 'border-ink-900/20'
        }`}
      />
      {errors[key] && <p className="mt-1 text-xs text-red-500">{errors[key]}</p>}
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="rounded-[1.5rem] border border-ink-900/10 bg-white p-7 shadow-soft sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        {field('Full Name', 'name', 'text', { required: true, placeholder: 'Jane Doe' })}
        {field('Company', 'company', 'text', { required: true, placeholder: 'Acme Industries' })}
        {field('Email', 'email', 'email', { required: true, placeholder: 'you@company.com' })}
        {field('Phone / WhatsApp', 'phone', 'text', { required: true, placeholder: '+91 90333 02498' })}

        {!compact && field('Country', 'country', 'text', { placeholder: 'India / UAE / ...' })}

        {!compact && (
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-brand-600/60">Buyer Type</label>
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
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-brand-600/60">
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
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-brand-600/60">Requirement Details</label>
          <textarea
            rows={compact ? 3 : 4}
            value={form.message}
            onChange={update('message')}
            placeholder="Tell us about your application, target specs, packaging and delivery location."
            className="w-full border-0 border-b border-ink-900/20 bg-transparent px-0 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-brand-600/35 focus:border-copper-500"
          />
        </div>
      </div>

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
      <p className="mt-4 text-xs text-brand-600/45">
        We respect your privacy. Your details are used only to respond to this enquiry.
      </p>
    </form>
  )
}
