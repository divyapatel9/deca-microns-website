import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import PageTransition from '../components/PageTransition.jsx'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <PageTransition>
      <Seo title="Page Not Found | Deca Microns" description="The page you're looking for doesn't exist." noindex />
      <section className="relative grid min-h-screen place-items-center overflow-hidden bg-ink-900 px-6 text-center text-white">
        <div className="pointer-events-none absolute inset-0 bg-grid-fade [background-size:28px_28px] opacity-[0.08]" />
        <div className="relative">
          <p className="font-display text-8xl text-copper-500">404</p>
          <h1 className="mt-5 font-display text-3xl text-white">Page not found</h1>
          <p className="mt-3 font-light text-mist-100/70">The page you're looking for has drifted off the grid.</p>
          <Link to="/" className="btn-accent mt-9">
            <Home className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}
