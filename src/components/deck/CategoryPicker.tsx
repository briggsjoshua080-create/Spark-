import type { Category } from '../../data/types'
import type { CategoryFilter } from '../../lib/deck'
import { useStrings } from '../../i18n'
import './CategoryPicker.css'

interface Props {
  value: CategoryFilter
  onChange: (value: CategoryFilter) => void
}

const CATEGORIES: Category[] = ['attractive', 'stranger', 'service', 'social']

export function CategoryPicker({ value, onChange }: Props) {
  const s = useStrings()
  const options: CategoryFilter[] = ['all', ...CATEGORIES]

  return (
    <div
      className="catpick"
      role="group"
      aria-label={s.categories.ariaLabel}
    >
      {options.map((opt) => (
        <button
          key={opt}
          className={`catpick__chip ${value === opt ? 'is-active' : ''}`}
          onClick={() => onChange(opt)}
        >
          {s.categories[opt]}
        </button>
      ))}
    </div>
  )
}
