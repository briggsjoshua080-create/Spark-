import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import type { Challenge } from '../../data/types'
import { useL, useStrings } from '../../i18n'
import { CHALLENGE_WINDOW_MS } from '../../store/progress'
import { Button } from '../ui/Button'
import './ActiveChallenge.css'

interface Props {
  challenge: Challenge
  acceptedAt: number
  onDone: () => void
  onSkip: () => void
}

const RADIUS = 84
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function ActiveChallenge({ challenge, acceptedAt, onDone, onSkip }: Props) {
  const s = useStrings()
  const l = useL()
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [])

  const elapsed = now - acceptedAt
  const remaining = Math.max(0, CHALLENGE_WINDOW_MS - elapsed)
  const expired = remaining <= 0
  const fraction = remaining / CHALLENGE_WINDOW_MS
  const mm = Math.floor(remaining / 60000)
  const ss = Math.floor((remaining % 60000) / 1000)

  return (
    <motion.div
      className="active"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="active__head">
        <h1 className="active__title">{s.timer.title}</h1>
        <p className="active__sub">{s.timer.subtitle}</p>
      </header>

      <div className="active__ring-wrap" role="timer" aria-live="off">
        <svg
          className="active__ring"
          viewBox="0 0 200 200"
          width="200"
          height="200"
        >
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            stroke="var(--surface-3)"
            strokeWidth="6"
          />
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            stroke={expired ? 'var(--ink-faint)' : 'var(--ember)'}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - fraction)}
            transform="rotate(-90 100 100)"
            style={{ transition: 'stroke-dashoffset 0.25s linear' }}
          />
        </svg>
        <div className="active__time">
          {expired ? (
            <span className="active__time-expired">0:00</span>
          ) : (
            <span className="active__time-num">
              {mm}:{String(ss).padStart(2, '0')}
            </span>
          )}
        </div>
      </div>

      <p className="active__challenge">{l(challenge.text)}</p>
      {expired && <p className="active__expired-note">{s.timer.expired}</p>}

      <div className="active__actions">
        <Button variant="primary" size="lg" onClick={onDone}>
          {s.timer.done}
        </Button>
        <Button variant="quiet" onClick={onSkip}>
          {s.timer.skip}
        </Button>
      </div>
    </motion.div>
  )
}
