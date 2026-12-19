import { useMemo, useRef, useState } from 'react'
import type { Challenge, ChallengeAction } from '../data/types'
import { challengeById } from '../data/challenges'
import { tierDef, tierForXp, tierProgress, MAX_TIER } from '../data/tiers'
import { useL, useStrings } from '../i18n'
import { useProgress } from '../store/progress'
import { buildDeck } from '../lib/deck'
import { CardStack } from '../components/deck/CardStack'
import { CategoryBar, type CategoryFilter } from '../components/deck/CategoryBar'
import { ActiveChallenge } from '../components/deck/ActiveChallenge'
import { CompletionSheet } from '../components/deck/CompletionSheet'
import { LevelUpOverlay } from '../components/deck/LevelUpOverlay'
import { Button } from '../components/ui/Button'
import { playComplete, playSkip } from '../lib/sound'
import { burstEmbers } from '../lib/celebrate'
import { success } from '../lib/haptics'
import './DeckScreen.css'

interface Result {
  challenge: Challenge
  action: ChallengeAction
  xpGained: number
  newBadges: string[]
  newTier: number | null
}

export function DeckScreen() {
  const s = useStrings()
  const l = useL()
  const xp = useProgress((st) => st.xp)
  const log = useProgress((st) => st.log)
  const active = useProgress((st) => st.active)
  const passedIds = useProgress((st) => st.passedIds)
  const acceptChallenge = useProgress((st) => st.acceptChallenge)
  const passChallenge = useProgress((st) => st.passChallenge)
  const resolveActive = useProgress((st) => st.resolveActive)
  const attachNoteToLatest = useProgress((st) => st.attachNoteToLatest)
  const clearPassed = useProgress((st) => st.clearPassed)

  const [result, setResult] = useState<Result | null>(null)
  const [levelUpTier, setLevelUpTier] = useState<number | null>(null)
  const [category, setCategory] = useState<CategoryFilter>('all')
  const noteRef = useRef('')

  const currentTier = tierForXp(xp)
  const deck = useMemo(
    () => buildDeck(log, currentTier, passedIds),
    [log, currentTier, passedIds],
  )
  const filteredDeck = useMemo(
    () =>
      category === 'all' ? deck : deck.filter((c) => c.category === category),
    [deck, category],
  )

  const activeChallenge = active ? challengeById(active.challengeId) : null

  function handleResolve(action: ChallengeAction) {
    if (!activeChallenge) return
    if (action === 'done') {
      playComplete()
      success()
      burstEmbers()
    } else {
      playSkip()
    }
    const res = resolveActive(action, activeChallenge.tier)
    setResult({ challenge: activeChallenge, action, ...res })
  }

  function closeResult() {
    if (noteRef.current.trim()) attachNoteToLatest(noteRef.current)
    noteRef.current = ''
    const pendingTier = result?.newTier ?? null
    setResult(null)
    if (pendingTier) setLevelUpTier(pendingTier)
  }

  const def = tierDef(currentTier)
  const nextDef = currentTier < MAX_TIER ? tierDef(currentTier + 1) : null
  const progress = tierProgress(xp)

  return (
    <div className="deck">
      <header className="deck__head">
        <div className="deck__head-row">
          <span className="deck__wordmark">{s.common.appName}</span>
          <span className="deck__xp-total">
            {xp} {s.common.xp}
          </span>
        </div>
        <div className="deck__tier-row">
          <span className="deck__tier-name">
            {s.common.tier} {currentTier} · {l(def.name)}
          </span>
          <span className="deck__tier-next">
            {nextDef ? s.deck.nextTierAt(nextDef.threshold) : s.deck.maxTier}
          </span>
        </div>
        <div
          className="deck__bar"
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="deck__bar-fill"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {active && activeChallenge ? (
        <ActiveChallenge
          challenge={activeChallenge}
          acceptedAt={active.acceptedAt}
          onDone={() => handleResolve('done')}
          onSkip={() => handleResolve('skip')}
        />
      ) : (
        <>
          <CategoryBar value={category} onChange={setCategory} />
          {filteredDeck.length > 0 ? (
            <CardStack
              deck={filteredDeck}
              onAccept={(c) => acceptChallenge(c.id)}
              onPass={(c) => passChallenge(c.id)}
            />
          ) : (
            <div className="deck__empty">
              <h2 className="deck__empty-title">
                {category === 'all' && deck.length === 0
                  ? s.deck.emptyTitle
                  : s.deck.emptyFilterTitle}
              </h2>
              <p className="deck__empty-body">
                {category === 'all' && deck.length === 0
                  ? s.deck.emptyBody
                  : s.deck.emptyFilterBody}
              </p>
              {passedIds.length > 0 && (
                <Button variant="ghost" onClick={clearPassed}>
                  {s.deck.reshuffle}
                </Button>
              )}
            </div>
          )}
        </>
      )}

      <CompletionSheet
        open={result !== null}
        challenge={result?.challenge ?? null}
        action={result?.action ?? 'done'}
        xpGained={result?.xpGained ?? 0}
        newBadges={result?.newBadges ?? []}
        onNoteChange={(n) => (noteRef.current = n)}
        onClose={closeResult}
      />

      <LevelUpOverlay tier={levelUpTier} onClose={() => setLevelUpTier(null)} />
    </div>
  )
}
