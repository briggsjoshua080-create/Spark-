import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type Variants,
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

/*
 * The exit direction is delivered through AnimatePresence's `custom` prop so
 * it is read at removal time — a plain `exit={{ x: exitX.current }}` captures
 * the value from the render *before* the swipe and lags one card behind.
 */
const cardVariants: Variants = {
  exit: (dir: number) => ({
    x: dir * 480,
    opacity: 0,
    rotate: dir > 0 ? 14 : -14,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  }),
}

interface SwipeCardProps {
  challenge: Challenge
  index: number
  isTop: boolean
  acceptLabel: string
  passLabel: string
  onDraggingChange: (dragging: boolean) => void
  onSwipe: (c: Challenge, dir: 1 | -1) => void
}

/*
 * Every card owns its drag state (x, rotate, verdict opacities). The values
 * are created fresh on mount and die with the card, so no offset, rotation or
 * listener can leak from one swipe to the next. (The previous version shared
 * one motion value across all cards; the exit animation drove it to ±480 and
 * the next top card inherited that off-screen offset — swiping appeared to
 * stop working after a couple of cards.)
 */
function SwipeCard({
  challenge,
  index,
  isTop,
  acceptLabel,
  passLabel,
  onDraggingChange,
  onSwipe,
}: SwipeCardProps) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-240, 240], [-11, 11])
  const acceptOpacity = useTransform(x, [24, 110], [0, 1])
  const passOpacity = useTransform(x, [-110, -24], [1, 0])

  // A card swiped "later" in a short deck stays mounted and moves to the
  // back of the stack — hard-reset its drag offset the moment it stops
  // being the interactive top card so it returns clean when it comes back.
  useEffect(() => {
    if (!isTop) {
      x.stop()
      x.set(0)
    }
  }, [isTop, x])

  return (
    <motion.div
      className="stack__card"
      style={isTop ? { x, rotate, zIndex: 3 } : { zIndex: 3 - index }}
      animate={{
        scale: 1 - index * 0.045,
        y: index * -13,
        opacity: index === 2 ? 0.55 : 1,
      }}
      initial={false}
      variants={cardVariants}
      exit="exit"
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
      drag={isTop ? 'x' : false}
      dragElastic={0.7}
      dragConstraints={{ left: 0, right: 0 }}
      onDragStart={() => onDraggingChange(true)}
      onDragEnd={(_, info) => {
        onDraggingChange(false)
        const { offset, velocity } = info
        if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) {
          onSwipe(challenge, 1)
        } else if (
          offset.x < -SWIPE_DISTANCE ||
          velocity.x < -SWIPE_VELOCITY
        ) {
          onSwipe(challenge, -1)
        }
      }}
    >
      <ChallengeCard challenge={challenge} />
      {isTop && (
        <>
          <motion.div
            className="stack__verdict stack__verdict--accept"
            style={{ opacity: acceptOpacity }}
          >
            {acceptLabel}
          </motion.div>
          <motion.div
            className="stack__verdict stack__verdict--pass"
            style={{ opacity: passOpacity }}
          >
            {passLabel}
          </motion.div>
        </>
      )}
    </motion.div>
  )
}

export function CardStack({ deck, onAccept, onPass }: Props) {
  const s = useStrings()
  const top = deck[0]
  const exitDir = useRef<1 | -1>(1)
  const [dragging, setDragging] = useState(false)

  function fling(c: Challenge, dir: 1 | -1) {
    exitDir.current = dir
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
        <AnimatePresence initial={false} custom={exitDir.current}>
          {deck
            .slice(0, 3)
            .reverse()
            .map((c) => {
              const index = deck.indexOf(c)
              return (
                <SwipeCard
                  key={c.id}
                  challenge={c}
                  index={index}
                  isTop={index === 0}
                  acceptLabel={s.deck.accept}
                  passLabel={s.deck.notNow}
                  onDraggingChange={setDragging}
                  onSwipe={fling}
                />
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
