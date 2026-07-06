import { useMemo } from 'react'
import type { LogEntry } from '../../data/types'
import { dailyCounts } from '../../lib/streak'
import './ActivityChart.css'

interface Props {
  log: LogEntry[]
}

const DAYS = 28
const W = 336
const H = 96
const GAP = 4
const BAR = (W - GAP * (DAYS - 1)) / DAYS

/** Daily completions, last four weeks. One color, quiet baseline, no chart junk. */
export function ActivityChart({ log }: Props) {
  const days = useMemo(() => dailyCounts(log, DAYS), [log])
  const max = Math.max(2, ...days.map((d) => d.count))

  return (
    <svg
      className="achart"
      viewBox={`0 0 ${W} ${H + 4}`}
      role="img"
      aria-label={`Completions per day, last ${DAYS} days`}
      preserveAspectRatio="none"
    >
      {days.map((d, i) => {
        const h = d.count === 0 ? 3 : Math.max(6, (d.count / max) * H)
        return (
          <rect
            key={d.key}
            x={i * (BAR + GAP)}
            y={H - h}
            width={BAR}
            height={h}
            rx={2}
            className={d.count === 0 ? 'achart__bar is-empty' : 'achart__bar'}
          />
        )
      })}
    </svg>
  )
}
