import { createContext, useCallback, useContext, useState } from 'react'

const QuoteModalContext = createContext(null)

export function QuoteModalProvider({ children }) {
  const [open, setOpen] = useState(false)
  const openQuoteModal = useCallback(() => setOpen(true), [])
  const closeQuoteModal = useCallback(() => setOpen(false), [])

  return (
    <QuoteModalContext.Provider value={{ open, openQuoteModal, closeQuoteModal }}>
      {children}
    </QuoteModalContext.Provider>
  )
}

export function useQuoteModal() {
  const ctx = useContext(QuoteModalContext)
  if (!ctx) throw new Error('useQuoteModal must be used within a QuoteModalProvider')
  return ctx
}
