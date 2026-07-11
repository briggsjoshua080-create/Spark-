import { motion } from 'motion/react'
import { useStrings } from '../../i18n'
import './TabBar.css'

export type Tab = 'deck' | 'library' | 'progress' | 'you'

interface Props {
  active: Tab
  onChange: (tab: Tab) => void
}

const ICONS: Record<Tab, React.ReactNode> = {
  deck: (
    // stacked cards
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <rect
        x="7"
        y="3.5"
        width="12"
        height="16"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        transform="rotate(6 13 11.5)"
      />
      <rect
        x="4"
        y="4.5"
        width="12"
        height="16"
        rx="2.5"
        fill="var(--bg)"
        stroke="currentColor"
        strokeWidth="1.8"
        transform="rotate(-4 10 12.5)"
      />
    </svg>
  ),
  library: (
    // open book
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 6.6C10.1 5 7.6 4.5 4.5 4.7v13.1c3.1-.2 5.6.3 7.5 1.9 1.9-1.6 4.4-2.1 7.5-1.9V4.7c-3.1-.2-5.6.3-7.5 1.9Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 6.6v13.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  ),
  progress: (
    // rising flame
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 3.5c.6 3-1.8 4.6-3.2 6.4C7.3 11.8 6.5 13.4 6.5 15a5.5 5.5 0 0 0 11 0c0-2.3-1.2-3.8-2.2-5.2-.8-1.1-1.5-2.3-1.3-4.1-1 .5-1.8 1.4-2 2.6-.9-1-1.2-2.9 0-4.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  you: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle
        cx="12"
        cy="8.5"
        r="3.75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M5 20c.8-3.4 3.6-5.25 7-5.25s6.2 1.85 7 5.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
}

export function TabBar({ active, onChange }: Props) {
  const s = useStrings()
  const tabs: { id: Tab; label: string }[] = [
    { id: 'deck', label: s.tabs.deck },
    { id: 'library', label: s.tabs.library },
    { id: 'progress', label: s.tabs.progress },
    { id: 'you', label: s.tabs.you },
  ]
  return (
    <nav className="tabbar" aria-label="Main">
      {tabs.map((t) => (
        <button
          key={t.id}
          className={`tabbar__tab ${active === t.id ? 'is-active' : ''}`}
          aria-current={active === t.id ? 'page' : undefined}
          onClick={() => onChange(t.id)}
        >
          {active === t.id && (
            <motion.span
              layoutId="tab-glow"
              className="tabbar__glow"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          {ICONS[t.id]}
          <span className="tabbar__label">{t.label}</span>
        </button>
      ))}
    </nav>
  )
}
