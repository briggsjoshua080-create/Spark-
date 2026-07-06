import type { LogEntry } from '../data/types'
import { tierForXp } from '../data/tiers'
import { currentStreak, dayKey } from './streak'

interface BadgeContext {
  log: LogEntry[]
  xp: number
}

type Check = (ctx: BadgeContext) => boolean

function doneCount(log: LogEntry[]): number {
  return log.filter((e) => e.action === 'done').length
}

const CHECKS: Record<string, Check> = {
  'first-spark': ({ log }) => doneCount(log) >= 1,
  kindling: ({ log }) => doneCount(log) >= 5,
  'steady-flame': ({ log }) => doneCount(log) >= 15,
  bonfire: ({ log }) => doneCount(log) >= 40,
  wildfire: ({ log }) => doneCount(log) >= 100,
  'streak-3': ({ log }) => currentStreak(log) >= 3,
  'streak-7': ({ log }) => currentStreak(log) >= 7,
  'streak-14': ({ log }) => currentStreak(log) >= 14,
  'streak-30': ({ log }) => currentStreak(log) >= 30,
  'tier-3': ({ xp }) => tierForXp(xp) >= 3,
  'tier-5': ({ xp }) => tierForXp(xp) >= 5,
  'tier-8': ({ xp }) => tierForXp(xp) >= 8,
  'tier-10': ({ xp }) => tierForXp(xp) >= 10,
  'brave-heart': ({ log }) =>
    log.some((e) => e.action === 'done' && e.tier >= 7),
  'hot-streak': ({ log }) => {
    const perDay = new Map<string, number>()
    for (const e of log) {
      if (e.action !== 'done') continue
      const k = dayKey(e.at)
      perDay.set(k, (perDay.get(k) ?? 0) + 1)
      if ((perDay.get(k) ?? 0) >= 3) return true
    }
    return false
  },
  comeback: ({ log }) => {
    const done = log
      .filter((e) => e.action === 'done')
      .sort((a, b) => a.at - b.at)
    for (let i = 1; i < done.length; i++) {
      const gapDays = (done[i].at - done[i - 1].at) / 86_400_000
      if (gapDays >= 3) return true
    }
    return false
  },
}

/** Returns badge ids earned now but not yet in `already`. */
export function newlyEarnedBadges(
  ctx: BadgeContext,
  already: Record<string, number>,
): string[] {
  const fresh: string[] = []
  for (const [id, check] of Object.entries(CHECKS)) {
    if (!already[id] && check(ctx)) fresh.push(id)
  }
  return fresh
}
