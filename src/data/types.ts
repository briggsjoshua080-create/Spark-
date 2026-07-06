export type Lang = 'en' | 'de' | 'fr'

export type Localized = Record<Lang, string>

export interface Challenge {
  id: string
  tier: number
  text: Localized
  tip: Localized
}

export interface TierDef {
  tier: number
  name: Localized
  /** cumulative XP required to unlock this tier */
  threshold: number
}

export interface BadgeDef {
  id: string
  name: Localized
  desc: Localized
}

export type ChallengeAction = 'done' | 'skip'

export interface LogEntry {
  challengeId: string
  tier: number
  xp: number
  at: number
  action: ChallengeAction
}
