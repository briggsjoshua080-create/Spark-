export type Lang = 'en' | 'de' | 'fr'

export type Localized = Record<Lang, string>

/** Who the challenge is aimed at — used by the deck's category filter */
export type Category =
  | 'attractive'
  | 'stranger'
  | 'friends'
  | 'service'
  | 'colleague'
  | 'coldRomantic'
  | 'coldStranger'
  | 'coldService'
  | 'coldFriends'
  | 'coldFamily'

/** Where an opener naturally fits — reserved for a future place filter */
export type Setting =
  | 'street'
  | 'cafe'
  | 'gym'
  | 'beach'
  | 'mall'
  | 'bar'
  | 'bookstore'
  | 'transit'
  | 'event'

export interface Challenge {
  id: string
  tier: number
  category: Category
  setting?: Setting
  text: Localized
  tip: Localized
}

export interface TierDef {
  tier: number
  name: Localized
  /** cumulative XP required to unlock this tier */
  threshold: number
}

/** A long-form reading guide shown in the Library tab */
export interface GuideDef {
  id: string
  title: Localized
  body: Localized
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
