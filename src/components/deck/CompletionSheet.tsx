import { useState } from 'react'
import type { Challenge, ChallengeAction } from '../../data/types'
import { useL, useStrings } from '../../i18n'
import { badgeById } from '../../data/badges'
import { Sheet } from '../ui/Sheet'
import { Button } from '../ui/Button'
import { CoachPanel } from '../coach/CoachPanel'
import './CompletionSheet.css'

interface Props {
  open: boolean
  challenge: Challenge | null
  action: ChallengeAction
  xpGained: number
  newBadges: string[]
  onNoteChange: (note: string) => void
  onClose: () => void
}

export function CompletionSheet({
  open,
  challenge,
  action,
  xpGained,
  newBadges,
  onNoteChange,
  onClose,
}: Props) {
  const s = useStrings()
  const l = useL()
  const [note, setNote] = useState('')
  const done = action === 'done'

  if (!challenge) return null

  return (
    <Sheet open={open} onClose={onClose} dismissable={false}>
      <div className="csheet">
        <header className="csheet__head">
          <h2 className="csheet__title">
            {done ? s.completion.doneTitle : s.completion.skipTitle}
          </h2>
          <p className="csheet__sub">
            {done ? s.completion.doneSub : s.completion.skipSub}
          </p>
          {done && xpGained > 0 && (
            <div className="csheet__xp">{s.deck.xpLabel(xpGained)}</div>
          )}
        </header>

        {newBadges.length > 0 && (
          <div className="csheet__badges">
            {newBadges.map((id) => {
              const b = badgeById(id)
              if (!b) return null
              return (
                <div key={id} className="csheet__badge">
                  <span className="csheet__badge-kicker">
                    {s.completion.badgeEarned}
                  </span>
                  <span className="csheet__badge-name">{l(b.name)}</span>
                </div>
              )
            })}
          </div>
        )}

        <label className="csheet__note-label" htmlFor="completion-note">
          {s.completion.noteLabel}
        </label>
        <textarea
          id="completion-note"
          className="csheet__note"
          rows={2}
          placeholder={s.completion.notePlaceholder}
          value={note}
          onChange={(e) => {
            setNote(e.target.value)
            onNoteChange(e.target.value)
          }}
        />

        <CoachPanel
          challengeText={l(challenge.text)}
          action={action}
          note={note}
        />

        <Button
          variant="primary"
          size="lg"
          className="csheet__continue"
          onClick={() => {
            setNote('')
            onClose()
          }}
        >
          {s.completion.continueBtn}
        </Button>
      </div>
    </Sheet>
  )
}
