import type { LogEntry } from '../data/types'

/** Local-timezone day key, e.g. "2026-07-06" */
export function dayKey(ts: number): string {
  const d = new Date(ts)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function previousDayKey(key: string): string {
  const [y, m, d] = key.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  date.setDate(date.getDate() - 1)
  return dayKey(date.getTime())
}

/** Days (calendar) with at least one completed challenge. */
export function completionDays(log: LogEntry[]): Set<string> {
  const days = new Set<string>()
  for (const e of log) {
    if (e.action === 'done') days.add(dayKey(e.at))
  }
  return days
}

/** Current streak: consecutive days ending today or yesterday. */
export function currentStreak(log: LogEntry[], now = Date.now()): number {
  const days = completionDays(log)
  if (days.size === 0) return 0
  const today = dayKey(now)
  const yesterday = previousDayKey(today)
  let cursor = days.has(today) ? today : days.has(yesterday) ? yesterday : null
  if (!cursor) return 0
  let streak = 0
  while (days.has(cursor)) {
    streak += 1
    cursor = previousDayKey(cursor)
  }
  return streak
}

export function bestStreak(log: LogEntry[]): number {
  const days = [...completionDays(log)].sort()
  let best = 0
  let run = 0
  let prev: string | null = null
  for (const day of days) {
    run = prev !== null && previousDayKey(day) === prev ? run + 1 : 1
    best = Math.max(best, run)
    prev = day
  }
  return best
}

/** Completions per local day for the last n days, oldest first. */
export function dailyCounts(
  log: LogEntry[],
  nDays: number,
  now = Date.now(),
): { key: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const e of log) {
    if (e.action !== 'done') continue
    const key = dayKey(e.at)
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  const out: { key: string; count: number }[] = []
  const d = new Date(now)
  d.setDate(d.getDate() - (nDays - 1))
  for (let i = 0; i < nDays; i++) {
    const key = dayKey(d.getTime())
    out.push({ key, count: counts.get(key) ?? 0 })
    d.setDate(d.getDate() + 1)
  }
  return out
}
