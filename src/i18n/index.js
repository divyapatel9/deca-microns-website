import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.js'

// =============================================================
// i18n scaffolding — English active now.
// To add a language: create src/i18n/locales/<code>.js,
// import it, add to `resources`, and add to LANGUAGES below.
// =============================================================

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  // { code: 'hi', label: 'HI', name: '\u0939\u093f\u0928\u094d\u0926\u0940' },
  // { code: 'ar', label: 'AR', name: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629' },
]

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
