import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from 'motion/react'
import type { Challenge } from '../../data/types'
import { ChallengeCard } from './ChallengeCard'
import { useStrings } from '../../i18n'
import { playSwipe, playAccept } from '../../lib/sound'
import { tap } from '../../lib/haptics'
import './CardStack.css'

interface Props {
  deck: Challenge[]
  onAccept: (c: Challenge) => void
  onPass: (c: Challenge) => void
}

const SWIPE_DISTANCE = 90
const SWIPE_VELOCITY = 500

export function CardStack({ deck, onAccept, onPass }: Props) {
  const s = useStrings()
  const top = deck[0]
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-240, 240], [-11, 11])
  const acceptOpacity = useTransform(x, [24, 110], [0, 1])
  const passOpacity = useTransform(x, [-110, -24], [1, 0])
  // exitX: set before removal so the exit animation knows its direction
  const exitX = useRef(0)
  const [dragging, setDragging] = useState(false)

  function fling(c: Challenge, dir: 1 | -1) {
    exitX.current = dir * 480
    if (dir === 1) {
      playAccept()
      tap()
      onAccept(c)
    } else {
      playSwipe()
      onPass(c)
    }
  }

  if (!top) return null

  return (
    <div className="stack">
      <div className="stack__cards">
        <AnimatePresence initial={false}>
          {deck
            .slice(0, 3)
            .reverse()
            .map((c) => {
              const index = deck.indexOf(c)
              const isTop = index === 0
              return (
                <motion.div
                  key={c.id}
                  className="stack__card"
                  style={isTop ? { x, rotate, zIndex: 3 } : { zIndex: 3 - index }}
                  animate={{
                    scale: 1 - index * 0.045,
                    y: index * -13,
                    opacity: index === 2 ? 0.55 : 1,
                  }}
                  initial={false}
                  exit={{
                    x: exitX.current,
                    opacity: 0,
                    rotate: exitX.current > 0 ? 14 : -14,
                    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  drag={isTop ? 'x' : false}
                  dragElastic={0.7}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragStart={() => setDragging(true)}
                  onDragEnd={(_, info) => {
                    setDragging(false)
                    const { offset, velocity } = info
                    if (
                      offset.x > SWIPE_DISTANCE ||
                      velocity.x > SWIPE_VELOCITY
                    ) {
                      fling(c, 1)
                    } else if (
                      offset.x < -SWIPE_DISTANCE ||
                      velocity.x < -SWIPE_VELOCITY
                    ) {
                      fling(c, -1)
                    }
                  }}
                >
                  <ChallengeCard challenge={c} />
                  {isTop && (
                    <>
                      <motion.div
                        className="stack__verdict stack__verdict--accept"
                        style={{ opacity: acceptOpacity }}
                      >
                        {s.deck.accept}
                      </motion.div>
                      <motion.div
                        className="stack__verdict stack__verdict--pass"
                        style={{ opacity: passOpacity }}
                      >
                        {s.deck.notNow}
                      </motion.div>
                    </>
                  )}
                </motion.div>
              )
            })}
        </AnimatePresence>
      </div>

      <p className={`stack__hint ${dragging ? 'is-hidden' : ''}`}>
        {s.deck.swipeHint}
      </p>

      <div className="stack__actions">
        <button
          className="stack__action stack__action--pass"
          onClick={() => fling(top, -1)}
          aria-label={s.deck.notNow}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <button
          className="stack__action stack__action--accept"
          onClick={() => fling(top, 1)}
          aria-label={s.deck.accept}
        >
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
