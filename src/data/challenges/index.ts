import type { Challenge } from '../types'
import { tier01 } from './tier01'
import { tier02 } from './tier02'
import { tier03 } from './tier03'
import { tier04 } from './tier04'
import { tier05 } from './tier05'
import { tier06 } from './tier06'
import { tier07 } from './tier07'
import { tier08 } from './tier08'
import { tier09 } from './tier09'
import { tier10 } from './tier10'
import { coldRomantic } from './coldRomantic'
import { coldStrangers } from './coldStrangers'
import { coldService } from './coldService'
import { coldFriends } from './coldFriends'
import { coldFamily } from './coldFamily'

export const CHALLENGES: Challenge[] = [
  ...tier01,
  ...tier02,
  ...tier03,
  ...tier04,
  ...tier05,
  ...tier06,
  ...tier07,
  ...tier08,
  ...tier09,
  ...tier10,
  ...coldRomantic,
  ...coldStrangers,
  ...coldService,
  ...coldFriends,
  ...coldFamily,
]

const byId = new Map(CHALLENGES.map((c) => [c.id, c]))

export function challengeById(id: string): Challenge | undefined {
  return byId.get(id)
}

export function challengesForTier(tier: number): Challenge[] {
  return CHALLENGES.filter((c) => c.tier === tier)
}
