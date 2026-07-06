import { useMemo } from 'react'
import { useProgress } from '../store/progress'
import { useL, useStrings } from '../i18n'
import { TIERS, tierForXp } from '../data/tiers'
import { BADGES } from '../data/badges'
import { bestStreak, currentStreak } from '../lib/streak'
import { ActivityChart } from '../components/progress/ActivityChart'
import './ProgressScreen.css'

export function ProgressScreen() {
  const s = useStrings()
  const l = useL()
  const xp = useProgress((st) => st.xp)
  const log = useProgress((st) => st.log)
  const earnedBadges = useProgress((st) => st.badges)

  const doneCount = useMemo(
    () => log.filter((e) => e.action === 'done').length,
    [log],
  )
  const streak = useMemo(() => currentStreak(log), [log])
  const best = useMemo(() => bestStreak(log), [log])
  const currentTier = tierForXp(xp)

  return (
    <div className="prog">
      <header className="prog__head">
        <h1 className="prog__title">{s.progress.title}</h1>
      </header>

      <div className="prog__scroll">
        <div className="prog__stats">
          <div className="prog__stat">
            <span className="prog__stat-value prog__stat-value--ember">
              {streak}
              <FlameGlyph active={streak > 0} />
            </span>
            <span className="prog__stat-label">{s.progress.streak}</span>
          </div>
          <div className="prog__stat">
            <span className="prog__stat-value">{best}</span>
            <span className="prog__stat-label">{s.progress.bestStreak}</span>
          </div>
          <div className="prog__stat">
            <span className="prog__stat-value">{doneCount}</span>
            <span className="prog__stat-label">{s.progress.completed}</span>
          </div>
          <div className="prog__stat">
            <span className="prog__stat-value">{xp}</span>
            <span className="prog__stat-label">{s.progress.xpTotal}</span>
          </div>
        </div>

        {doneCount === 0 ? (
          <p className="prog__empty">{s.progress.empty}</p>
        ) : (
          <section className="prog__section">
            <h2 className="prog__section-title">{s.progress.activity}</h2>
            <ActivityChart log={log} />
          </section>
        )}

        <section className="prog__section">
          <h2 className="prog__section-title">{s.progress.tiers}</h2>
          <ol className="prog__tiers">
            {TIERS.map((t) => {
              const unlocked = t.tier <= currentTier
              const isCurrent = t.tier === currentTier
              return (
                <li
                  key={t.tier}
                  className={`prog__tier ${
                    isCurrent ? 'is-current' : unlocked ? 'is-unlocked' : 'is-locked'
                  }`}
                >
                  <span className="prog__tier-num">{t.tier}</span>
                  <span className="prog__tier-name">{l(t.name)}</span>
                  <span className="prog__tier-meta">
                    {unlocked ? (
                      `${t.threshold} ${s.common.xp}`
                    ) : (
                      <LockGlyph />
                    )}
                  </span>
                </li>
              )
            })}
          </ol>
        </section>

        <section className="prog__section">
          <h2 className="prog__section-title">{s.progress.badges}</h2>
          <ul className="prog__badges">
            {BADGES.map((b) => {
              const earned = Boolean(earnedBadges[b.id])
              return (
                <li
                  key={b.id}
                  className={`prog__badge ${earned ? 'is-earned' : ''}`}
                >
                  <span className="prog__badge-name">{l(b.name)}</span>
                  <span className="prog__badge-desc">{l(b.desc)}</span>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}

function FlameGlyph({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      style={{ opacity: active ? 1 : 0.35 }}
    >
      <path
        d="M12 3.5c.6 3-1.8 4.6-3.2 6.4C7.3 11.8 6.5 13.4 6.5 15a5.5 5.5 0 0 0 11 0c0-2.3-1.2-3.8-2.2-5.2-.8-1.1-1.5-2.3-1.3-4.1-1 .5-1.8 1.4-2 2.6-.9-1-1.2-2.9 0-4.8Z"
        fill="currentColor"
      />
    </svg>
  )
}

function LockGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <rect
        x="5.5"
        y="10.5"
        width="13"
        height="9"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}
