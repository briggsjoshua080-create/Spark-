import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { GUIDES } from '../data/guides'
import { useL, useStrings } from '../i18n'
import './LibraryScreen.css'

export function LibraryScreen() {
  const s = useStrings()
  const l = useL()
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div className="library">
      <header className="library__head">
        <h1 className="library__title">{s.library.title}</h1>
        <p className="library__sub">{s.library.subtitle}</p>
      </header>

      <div className="library__scroll">
        {GUIDES.map((guide) => {
          const open = openId === guide.id
          return (
            <article
              key={guide.id}
              className={`library__item${open ? ' is-open' : ''}`}
            >
              <button
                className="library__row"
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : guide.id)}
              >
                <span className="library__item-title">{l(guide.title)}</span>
                <svg
                  className="library__chevron"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path
                    d="M8 10l4 4 4-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    className="library__body-wrap"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="library__body">{l(guide.body)}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          )
        })}
      </div>
    </div>
  )
}
