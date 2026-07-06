import type { Challenge, LogEntry } from '../data/types'
import { CHALLENGES } from '../data/challenges'
import { dayKey } from './streak'

/** Deterministic seeded shuffle (mulberry32) so the deck order is stable per day. */
function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr]
  let s = seed
  const rand = () => {
    s |= 0
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

function daySeed(now = Date.now()): number {
  const key = dayKey(now)
  let h = 0
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0
  return h
}

/**
 * Build today's deck:
 * 1. Uncompleted challenges from the current tier first,
 * 2. then uncompleted from lower tiers (spaced practice),
 * 3. then completed ones from unlocked tiers (repeatable).
 * Cards the user swiped "not now" this session go to the back of their group.
 */
export function buildDeck(
  log: LogEntry[],
  currentTier: number,
  passedIds: string[],
  now = Date.now(),
): Challenge[] {
  const doneIds = new Set(
    log.filter((e) => e.action === 'done').map((e) => e.challengeId),
  )
  const unlocked = CHALLENGES.filter((c) => c.tier <= currentTier)
  const seed = daySeed(now)

  const freshCurrent = seededShuffle(
    unlocked.filter((c) => c.tier === currentTier && !doneIds.has(c.id)),
    seed,
  )
  const freshLower = seededShuffle(
    unlocked.filter((c) => c.tier < currentTier && !doneIds.has(c.id)),
    seed ^ 0x9e3779b9,
  )
  const replayable = seededShuffle(
    unlocked.filter((c) => doneIds.has(c.id)),
    seed ^ 0x85ebca6b,
  )

  const passed = new Set(passedIds)
  const order = [...freshCurrent, ...freshLower, ...replayable]
  const active = order.filter((c) => !passed.has(c.id))
  const deferred = order.filter((c) => passed.has(c.id))
  return [...active, ...deferred]
}
