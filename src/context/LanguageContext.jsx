import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { T } from '../data/translations.js'
import { store } from '../utils/storage.js'

const Ctx = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = store.get('setu_lang', 'en')
    return ['en', 'hi', 'mr'].includes(saved) ? saved : 'en'
  })

  const setLang = useCallback((nextLang) => {
    const valid = ['en', 'hi', 'mr'].includes(nextLang) ? nextLang : 'en'
    store.set('setu_lang', valid)
    document.documentElement.lang = valid
    setLangState(valid)
  }, [])

  useEffect(() => {
    store.set('setu_lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = useCallback((k) => {
    const entry = T[k]
    if (!entry) return k
    return entry[lang] ?? entry.en ?? k
  }, [lang])

  const tx = useCallback((o) => {
    if (!o) return ''
    if (typeof o === 'string') return o
    return o[lang] ?? o.en ?? ''
  }, [lang])

  return (
    <Ctx.Provider value={{ lang, setLang, t, tx }}>
      <div key={lang} className="notranslate" translate="no">
        {children}
      </div>
    </Ctx.Provider>
  )
}

export const useLang = () => useContext(Ctx)
