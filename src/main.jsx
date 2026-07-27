import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './i18n'
import './index.css'
import App from './App.jsx'
import { QuoteModalProvider } from './context/QuoteModalContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <QuoteModalProvider>
        <App />
      </QuoteModalProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
