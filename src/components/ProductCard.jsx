import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Gauge } from 'lucide-react'

export default function ProductCard({ product }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group card relative overflow-hidden p-6"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-copper-500/10 blur-2xl transition group-hover:bg-copper-500/20" />
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          {product.category}
        </span>
        {product.tag && (
          <span className="rounded-full bg-copper-500/10 px-3 py-1 text-xs font-semibold text-copper-500">
            {product.tag}
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-xl font-bold text-ink-900">{product.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.short}</p>

      <div className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-500">
        <Gauge className="h-4 w-4 text-copper-500" />
        <span>D50 ≈ {product.micron} µm</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {product.applications.slice(0, 3).map((a) => (
          <span key={a} className="rounded-md bg-slate-50 px-2.5 py-1 text-xs text-slate-500">
            {a}
          </span>
        ))}
      </div>

      <Link
        to={`/products/${product.slug}`}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 transition group-hover:text-copper-500"
      >
        View specifications
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </motion.div>
  )
}
