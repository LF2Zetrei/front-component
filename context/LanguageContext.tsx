// context/LanguageContext.tsx
"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { Locale, Translations, Namespace } from "@/types/i18n"
import { en } from "@/locales/en"

const translations: Record<Locale, Translations> = { en }

type LanguageContextValue = {
  locale: Locale
  setLocale: (l: Locale) => void
  ns: <K extends Namespace>(namespace: K) => Translations[K]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'
  const saved = localStorage.getItem('catbut-locale')
  return (saved === 'en') ? saved : 'en' 
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    localStorage.setItem('catbut-locale', locale)
  }, [locale])

  const ns = <K extends Namespace>(namespace: K): Translations[K] => {
    return translations[locale][namespace]
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, ns }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}