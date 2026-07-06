import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Lang } from '../data/types'
import type { CategoryFilter } from '../lib/deck'

function detectLang(): Lang {
  const nav = navigator.language?.toLowerCase() ?? 'en'
  if (nav.startsWith('de')) return 'de'
  if (nav.startsWith('fr')) return 'fr'
  return 'en'
}

interface SettingsState {
  lang: Lang
  soundOn: boolean
  onboarded: boolean
  categoryFilter: CategoryFilter
  setLang: (lang: Lang) => void
  setSoundOn: (on: boolean) => void
  completeOnboarding: () => void
  setCategoryFilter: (category: CategoryFilter) => void
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      lang: detectLang(),
      soundOn: true,
      onboarded: false,
      categoryFilter: 'all',
      setLang: (lang) => set({ lang }),
      setSoundOn: (soundOn) => set({ soundOn }),
      completeOnboarding: () => set({ onboarded: true }),
      setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
    }),
    { name: 'spark-settings' },
  ),
)
