import { useEffect, useState } from 'react'
import { MessageCircle, ArrowUp } from 'lucide-react'
import siteConfig from '../config/siteConfig.js'

export default function FloatingActions() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const wa = siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${wa}`}
        target="_blank"
        rel="noreferrer"
        className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-soft transition duration-300 hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="grid h-12 w-12 place-items-center rounded-full bg-ink-900 text-mist-50 shadow-soft transition duration-300 hover:scale-105 hover:bg-brand-800"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}
