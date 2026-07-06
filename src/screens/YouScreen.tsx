import { useState } from 'react'
import type { Lang } from '../data/types'
import { LANG_LABELS, useStrings } from '../i18n'
import { useSettings } from '../store/settings'
import { useProgress } from '../store/progress'
import { setSoundEnabled } from '../lib/sound'
import { Button } from '../components/ui/Button'
import { Sheet } from '../components/ui/Sheet'
import './YouScreen.css'

const LANGS: Lang[] = ['en', 'de', 'fr']
const APP_VERSION = '1.0.0'

export function YouScreen() {
  const s = useStrings()
  const lang = useSettings((st) => st.lang)
  const setLang = useSettings((st) => st.setLang)
  const soundOn = useSettings((st) => st.soundOn)
  const setSoundOn = useSettings((st) => st.setSoundOn)
  const resetProgress = useProgress((st) => st.resetAll)
  const [confirmOpen, setConfirmOpen] = useState(false)

  function toggleSound() {
    const next = !soundOn
    setSoundOn(next)
    setSoundEnabled(next)
  }

  function eraseAll() {
    resetProgress()
    // wipe settings too, then reload into onboarding
    localStorage.removeItem('spark-settings')
    localStorage.removeItem('spark-progress')
    window.location.reload()
  }

  return (
    <div className="you">
      <header className="you__head">
        <h1 className="you__title">{s.settings.title}</h1>
      </header>

      <div className="you__scroll">
        <section className="you__section">
          <h2 className="you__label">{s.settings.language}</h2>
          <div className="you__langs" role="group" aria-label={s.settings.language}>
            {LANGS.map((code) => (
              <button
                key={code}
                className={`you__lang ${lang === code ? 'is-active' : ''}`}
                onClick={() => setLang(code)}
              >
                {LANG_LABELS[code]}
              </button>
            ))}
          </div>
        </section>

        <section className="you__section">
          <button
            className="you__toggle-row"
            onClick={toggleSound}
            role="switch"
            aria-checked={soundOn}
          >
            <span className="you__toggle-label">{s.settings.sound}</span>
            <span className={`you__switch ${soundOn ? 'is-on' : ''}`}>
              <span className="you__switch-thumb" />
            </span>
          </button>
        </section>

        <section className="you__section">
          <h2 className="you__label">{s.settings.privacyTitle}</h2>
          <p className="you__body">{s.settings.privacyBody}</p>
        </section>

        <section className="you__section">
          <h2 className="you__label">{s.settings.resetTitle}</h2>
          <p className="you__body">{s.settings.resetBody}</p>
          <Button variant="danger" onClick={() => setConfirmOpen(true)}>
            {s.settings.resetBtn}
          </Button>
        </section>

        <p className="you__about">
          {s.settings.about} {APP_VERSION}
        </p>
      </div>

      <Sheet open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <div className="you__confirm">
          <p className="you__confirm-text">{s.settings.resetConfirm}</p>
          <Button variant="danger" size="lg" onClick={eraseAll}>
            {s.settings.resetYes}
          </Button>
          <Button variant="quiet" onClick={() => setConfirmOpen(false)}>
            {s.common.cancel}
          </Button>
        </div>
      </Sheet>
    </div>
  )
}
