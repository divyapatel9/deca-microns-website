import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'

export default function NotFound() {
  return (
    <PageTransition>
      <section className="grid min-h-screen place-items-center bg-ink-900 px-6 text-center text-white">
        <div>
          <p className="font-display text-7xl font-extrabold text-copper-500">404</p>
          <h1 className="mt-4 font-display text-3xl font-bold">Page not found</h1>
          <p className="mt-3 text-brand-100/70">The page you're looking for has drifted off the grid.</p>
          <Link to="/" className="btn-accent mt-8">
            <Home className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}
