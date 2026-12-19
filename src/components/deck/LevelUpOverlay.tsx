import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { tierDef } from '../../data/tiers'
import { useL, useStrings } from '../../i18n'
import { Button } from '../ui/Button'
import { burstLevelUp } from '../../lib/celebrate'
import { playLevelUp } from '../../lib/sound'
import { levelUp as hapticLevelUp } from '../../lib/haptics'
import './LevelUpOverlay.css'

interface Props {
  tier: number | null
  onClose: () => void
}

export function LevelUpOverlay({ tier, onClose }: Props) {
  const s = useStrings()
  const l = useL()

  useEffect(() => {
    if (tier !== null) {
      playLevelUp()
      hapticLevelUp()
      const t = window.setTimeout(burstLevelUp, 350)
      return () => window.clearTimeout(t)
    }
  }, [tier])

  return (
    <AnimatePresence>
      {tier !== null && (
        <motion.div
          className="levelup"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42 }}
        >
          <motion.div
            className="levelup__content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.15 }}
          >
            <span className="levelup__kicker">{s.completion.levelUpTitle}</span>
            <motion.div
              className="levelup__number"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 0.35 }}
            >
              {tier}
            </motion.div>
            <h2 className="levelup__name">{l(tierDef(tier).name)}</h2>
            <p className="levelup__body">
              {s.completion.levelUpBody(l(tierDef(tier).name))}
            </p>
            <Button variant="primary" size="lg" onClick={onClose}>
              {s.common.continue}
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
