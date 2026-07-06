import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ChallengeAction, LogEntry } from '../data/types'
import { tierForXp, xpForTier } from '../data/tiers'
import { newlyEarnedBadges } from '../lib/badges'

export const CHALLENGE_WINDOW_MS = 5 * 60 * 1000

interface ActiveChallenge {
  challengeId: string
  acceptedAt: number
}

export interface ResolveResult {
  xpGained: number
  newTier: number | null
  newBadges: string[]
}

interface ProgressState {
  xp: number
  log: LogEntry[]
  /** notes are private, keyed by log index timestamp */
  notes: Record<number, string>
  badges: Record<string, number>
  active: ActiveChallenge | null
  /** ids swiped "not now" — recycled to the back of the deck */
  passedIds: string[]
  acceptChallenge: (challengeId: string) => void
  cancelActive: () => void
  passChallenge: (challengeId: string) => void
  resolveActive: (
    action: ChallengeAction,
    tier: number,
    note?: string,
  ) => ResolveResult
  /** attach/update the private note on the most recent log entry */
  attachNoteToLatest: (note: string) => void
  /** bring "not now" cards back into rotation */
  clearPassed: () => void
  resetAll: () => void
}

const initial = {
  xp: 0,
  log: [] as LogEntry[],
  notes: {} as Record<number, string>,
  badges: {} as Record<string, number>,
  active: null as ActiveChallenge | null,
  passedIds: [] as string[],
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initial,

      acceptChallenge: (challengeId) =>
        set({ active: { challengeId, acceptedAt: Date.now() } }),

      cancelActive: () => set({ active: null }),

      passChallenge: (challengeId) =>
        set((s) => ({
          passedIds: s.passedIds.includes(challengeId)
            ? s.passedIds
            : [...s.passedIds, challengeId],
        })),

      resolveActive: (action, tier, note) => {
        const s = get()
        if (!s.active) return { xpGained: 0, newTier: null, newBadges: [] }
        const at = Date.now()
        const xpGained = action === 'done' ? xpForTier(tier) : 0
        const entry: LogEntry = {
          challengeId: s.active.challengeId,
          tier,
          xp: xpGained,
          at,
          action,
        }
        const log = [...s.log, entry]
        const xp = s.xp + xpGained
        const tierBefore = tierForXp(s.xp)
        const tierAfter = tierForXp(xp)
        const fresh = newlyEarnedBadges({ log, xp }, s.badges)
        const badges = { ...s.badges }
        for (const id of fresh) badges[id] = at
        const notes =
          note && note.trim()
            ? { ...s.notes, [at]: note.trim() }
            : s.notes
        set({
          xp,
          log,
          notes,
          badges,
          active: null,
          // a resolved card no longer needs to be deferred
          passedIds: s.passedIds.filter((id) => id !== entry.challengeId),
        })
        return {
          xpGained,
          newTier: tierAfter > tierBefore ? tierAfter : null,
          newBadges: fresh,
        }
      },

      attachNoteToLatest: (note) =>
        set((s) => {
          const last = s.log[s.log.length - 1]
          if (!last) return s
          const trimmed = note.trim()
          if (!trimmed) return s
          return { notes: { ...s.notes, [last.at]: trimmed } }
        }),

      clearPassed: () => set({ passedIds: [] }),

      resetAll: () => set({ ...initial }),
    }),
    { name: 'spark-progress' },
  ),
)
