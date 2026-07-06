import type { Challenge } from '../../data/types'
import { xpForTier } from '../../data/tiers'
import { tierDef } from '../../data/tiers'
import { useL, useStrings } from '../../i18n'
import './ChallengeCard.css'

interface Props {
  challenge: Challenge
}

export function ChallengeCard({ challenge }: Props) {
  const l = useL()
  const s = useStrings()
  const tier = tierDef(challenge.tier)
  return (
    <article className="ccard">
      <header className="ccard__meta">
        <span className="ccard__tier">
          {s.common.tier} {challenge.tier} · {l(tier.name)}
        </span>
        <span className="ccard__xp">{s.deck.xpLabel(xpForTier(challenge.tier))}</span>
      </header>
      <p className="ccard__text">{l(challenge.text)}</p>
      <footer className="ccard__tip">
        <span className="ccard__tip-label">{s.deck.tipLabel}</span>
        <p className="ccard__tip-text">{l(challenge.tip)}</p>
      </footer>
    </article>
  )
}
