import type { Category } from '../../data/types'
import { useStrings } from '../../i18n'
import './CategoryBar.css'

export type CategoryFilter = Category | 'all'

/** Filter options shown above the deck — 'all' first, then every tagged category. */
const CATEGORY_FILTERS: CategoryFilter[] = [
  'all',
  'attractive',
  'stranger',
  'friends',
  'service',
  'colleague',
  'coldRomantic',
  'coldStranger',
  'coldService',
  'coldFriends',
  'coldFamily',
]

interface Props {
  value: CategoryFilter
  onChange: (value: CategoryFilter) => void
}

export function CategoryBar({ value, onChange }: Props) {
  const s = useStrings()
  return (
    <div className="catbar" role="tablist" aria-label={s.deck.categories.all}>
      {CATEGORY_FILTERS.map((cat) => (
        <button
          key={cat}
          type="button"
          role="tab"
          aria-selected={value === cat}
          className={`catbar__chip${value === cat ? ' is-active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {s.deck.categories[cat]}
        </button>
      ))}
    </div>
  )
}
