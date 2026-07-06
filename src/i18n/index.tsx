import { useEffect } from 'react'
import type { Lang, Localized } from '../data/types'
import { useSettings } from '../store/settings'
import { en, type Dict } from './en'
import { de } from './de'
import { fr } from './fr'

const DICTS: Record<Lang, Dict> = { en, de, fr }

/** Full typed dictionary for the active language. */
export function useStrings(): Dict {
  const lang = useSettings((s) => s.lang)
  return DICTS[lang]
}

export function useLang(): Lang {
  return useSettings((s) => s.lang)
}

/** Resolve a localized data field ({en, de, fr}) for the active language. */
export function useL() {
  const lang = useSettings((s) => s.lang)
  return (loc: Localized) => loc[lang]
}

/** Keeps <html lang> in sync for accessibility and text rendering. */
export function useHtmlLang() {
  const lang = useSettings((s) => s.lang)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
}

export const LANG_LABELS: Record<Lang, string> = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
}
