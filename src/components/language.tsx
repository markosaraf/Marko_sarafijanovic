'use client'

import { Children, cloneElement, createContext, isValidElement, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import messages from '@/lib/translations.json'
import styles from './language.module.css'

export const languages = ['de', 'en', 'fr', 'it', 'sr'] as const
export type Language = typeof languages[number]
const names = { de: 'Deutsch', en: 'English', fr: 'Français', it: 'Italiano', sr: 'Srpski' }
const valid = (value: unknown): value is Language => languages.includes(value as Language)
const key = 'marko-site-language'
const indices = { de: 0, fr: 1, it: 2, sr: 3 }
const catalogue: Record<string, string[]> = messages
type Parameters = Record<string, string | number>
export function translate(text: string, language: Language, parameters?: Parameters) {
  const normalized = text.replace(/\s+/g, ' ').trim()
  const translated = language === 'en' ? undefined : catalogue[normalized]?.[indices[language]]
  const result = translated ? (/^[.,;]/.test(translated) ? '' : (text.match(/^\s*/)?.[0] ?? '')) + translated + (text.match(/\s*$/)?.[0] ?? '') : text
  return parameters ? result.replace(/\{(\w+)\}/g, (match, name) => String(parameters[name] ?? match)) : result
}

const LanguageContext = createContext({ language: 'en' as Language, select: (_language: Language) => {}, t: (text: string, parameters?: Parameters) => translate(text, 'en', parameters) })
export const useLanguage = () => useContext(LanguageContext)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  useEffect(() => {
    const read = () => {
      let saved: string | null = null
      try { saved = localStorage.getItem(key) } catch {}
      const requested = new URLSearchParams(location.search).get('lang')
      const cookie = document.cookie.match(/(?:^|; )site-language=(de|en|fr|it|sr)(?:;|$)/)?.[1]
      setLanguage(valid(requested) ? requested : valid(saved) ? saved : valid(cookie) ? cookie : 'en')
    }
    read()
    window.addEventListener('popstate', read)
    const sync = (event: StorageEvent) => { if (event.key === key && valid(event.newValue)) setLanguage(event.newValue) }
    window.addEventListener('storage', sync)
    return () => { window.removeEventListener('popstate', read); window.removeEventListener('storage', sync) }
  }, [])
  useEffect(() => { document.documentElement.lang = language === 'sr' ? 'sr-Latn' : language }, [language])
  const value = useMemo(() => ({ language, t: (text: string, parameters?: Parameters) => translate(text, language, parameters), select: (next: Language) => {
    if (!valid(next)) return
    setLanguage(next)
    try { localStorage.setItem(key, next) } catch {}
    document.cookie = `site-language=${next}; Path=/; Max-Age=31536000; SameSite=Lax`
    const url = new URL(location.href)
    url.searchParams.set('lang', next)
    history.replaceState(history.state, '', url)
  } }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function LanguageSwitcher() {
  const { language, select, t } = useLanguage()
  return <nav className={styles.switcher} aria-label={t('Language')} data-language-switcher>
    {languages.map(locale => <button type="button" key={locale} lang={locale === 'sr' ? 'sr-Latn' : locale}
      aria-label={names[locale]} title={names[locale]} aria-pressed={language === locale}
      onClick={() => select(locale)}>{locale.toUpperCase()}</button>)}
  </nav>
}

// Translate authored React text and accessible labels without changing the
// DOM behind React, event handlers, refs, keys, embedded posts or source code.
function localize(node: ReactNode, language: Language): ReactNode {
  if (typeof node === 'string') return translate(node, language)
  if (Array.isArray(node)) return Children.map(node, child => localize(child, language))
  if (!isValidElement<Record<string, unknown>>(node)) return node
  if (node.type === Localized || node.props.translate === 'no' || ['script', 'style', 'code', 'pre'].includes(String(node.type))) return node
  const props: Record<string, unknown> = {}
  for (const name of ['title', 'alt', 'aria-label', 'placeholder', 'label']) {
    if (typeof node.props[name] === 'string') props[name] = translate(node.props[name], language)
  }
  if (node.props.children != null) props.children = localize(node.props.children as ReactNode, language)
  return cloneElement(node, props)
}
export function Localized({ children }: { children: ReactNode }) {
  return localize(children, useLanguage().language)
}
