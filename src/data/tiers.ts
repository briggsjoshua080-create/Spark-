import type { TierDef } from './types'

/** XP awarded for completing a challenge of a given tier */
export function xpForTier(tier: number): number {
  return tier * 10
}

/**
 * Cumulative XP thresholds. Each tier takes roughly five completed
 * challenges of the previous tier to unlock — a steady, earnable climb.
 */
export const TIERS: TierDef[] = [
  {
    tier: 1,
    threshold: 0,
    name: { en: 'Presence', de: 'Präsenz', fr: 'Présence' },
  },
  {
    tier: 2,
    threshold: 50,
    name: { en: 'First Words', de: 'Erste Worte', fr: 'Premiers mots' },
  },
  {
    tier: 3,
    threshold: 150,
    name: { en: 'Small Talk', de: 'Small Talk', fr: 'Brise-glace' },
  },
  {
    tier: 4,
    threshold: 300,
    name: { en: 'Warmth', de: 'Wärme', fr: 'Chaleur' },
  },
  {
    tier: 5,
    threshold: 500,
    name: { en: 'Curiosity', de: 'Neugier', fr: 'Curiosité' },
  },
  {
    tier: 6,
    threshold: 750,
    name: { en: 'The Approach', de: 'Der erste Schritt', fr: 'L’approche' },
  },
  {
    tier: 7,
    threshold: 1050,
    name: { en: 'Compliments', de: 'Komplimente', fr: 'Compliments' },
  },
  {
    tier: 8,
    threshold: 1400,
    name: { en: 'Intent', de: 'Absicht', fr: 'Intention' },
  },
  {
    tier: 9,
    threshold: 1800,
    name: { en: 'Courage', de: 'Mut', fr: 'Courage' },
  },
  {
    tier: 10,
    threshold: 2250,
    name: { en: 'The Ask', de: 'Die Frage', fr: 'La grande question' },
  },
]

export const MAX_TIER = TIERS.length

export function tierForXp(xp: number): number {
  let current = 1
  for (const t of TIERS) {
    if (xp >= t.threshold) current = t.tier
  }
  return current
}

export function tierDef(tier: number): TierDef {
  return TIERS[Math.min(Math.max(tier, 1), MAX_TIER) - 1]
}

/** Progress toward the next tier, 0..1. Returns 1 at max tier. */
export function tierProgress(xp: number): number {
  const current = tierForXp(xp)
  if (current >= MAX_TIER) return 1
  const from = tierDef(current).threshold
  const to = tierDef(current + 1).threshold
  return Math.min(1, (xp - from) / (to - from))
}
