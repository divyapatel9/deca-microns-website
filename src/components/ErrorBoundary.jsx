import { Component } from 'react'
import siteConfig from '../config/siteConfig.js'

// Without a boundary, any uncaught render error unmounts the whole React
// tree and the visitor sees a blank white page. This keeps the failure
// contained and still surfaces the real error to the console for debugging.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, errorInfo) {
    // Never swallow the error — developers still need the real stack.
    console.error('Unhandled UI error:', error, errorInfo)
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children

    return (
      <section className="grid min-h-screen place-items-center bg-ink-900 px-6 text-center text-white">
        <div className="max-w-lg">
          <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.32em] text-copper-500">
            Something went wrong
          </p>
          <h1 className="mt-6 display text-3xl leading-tight text-white sm:text-4xl">
            This page ran into an unexpected error.
          </h1>
          <p className="mt-5 font-light leading-relaxed text-mist-100/70">
            Please reload the page. If the problem continues, contact us directly and we will help straight away.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={() => window.location.reload()} className="btn-accent">
              Reload page
            </button>
            <a href={`mailto:${siteConfig.contact.email}`} className="text-sm font-semibold text-copper-500 underline">
              {siteConfig.contact.email}
            </a>
          </div>

          {import.meta.env.DEV && (
            <pre className="mt-10 overflow-x-auto border border-white/15 bg-white/[0.04] p-4 text-left font-mono text-[0.7rem] leading-relaxed text-mist-100/70">
              {String(error?.stack || error)}
            </pre>
          )}
        </div>
      </section>
    )
  }
}
