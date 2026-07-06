import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { ChallengeAction } from '../../data/types'
import { useLang, useStrings } from '../../i18n'
import { Button } from '../ui/Button'
import './CoachPanel.css'

interface Props {
  challengeText: string
  action: ChallengeAction
  note: string
}

type Phase = 'idle' | 'loading' | 'reply' | 'fallback'

export function CoachPanel({ challengeText, action, note }: Props) {
  const s = useStrings()
  const lang = useLang()
  const [phase, setPhase] = useState<Phase>('idle')
  const [reply, setReply] = useState('')

  async function askCoach() {
    setPhase('loading')
    try {
      const res = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challenge: challengeText, action, note, lang }),
      })
      if (!res.ok) throw new Error(`coach ${res.status}`)
      const data = (await res.json()) as { reply?: string }
      if (!data.reply) throw new Error('empty reply')
      setReply(data.reply)
      setPhase('reply')
    } catch {
      const pool = s.coach.offlineFallbacks
      setReply(pool[Math.floor(Math.random() * pool.length)])
      setPhase('fallback')
    }
  }

  return (
    <div className="coach">
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'idle' && (
          <motion.div key="idle" exit={{ opacity: 0 }}>
            <Button variant="ghost" onClick={askCoach} className="coach__ask">
              <CoachGlyph />
              {s.completion.askCoach}
            </Button>
          </motion.div>
        )}
        {phase === 'loading' && (
          <motion.p
            key="loading"
            className="coach__thinking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <span className="coach__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            {s.coach.thinking}
          </motion.p>
        )}
        {(phase === 'reply' || phase === 'fallback') && (
          <motion.blockquote
            key="reply"
            className="coach__reply"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="coach__label">
              <CoachGlyph />
              {s.coach.title}
            </span>
            {phase === 'fallback' && (
              <p className="coach__error">{s.coach.error}</p>
            )}
            <p className="coach__text">{reply}</p>
          </motion.blockquote>
        )}
      </AnimatePresence>
    </div>
  )
}

function CoachGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3Z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="18.5" cy="5" r="1.4" fill="currentColor" opacity="0.55" />
    </svg>
  )
}
