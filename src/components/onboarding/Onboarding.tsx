import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Lang } from '../../data/types'
import { LANG_LABELS, useStrings } from '../../i18n'
import { useSettings } from '../../store/settings'
import { Button } from '../ui/Button'
import './Onboarding.css'

const LANGS: Lang[] = ['en', 'de', 'fr']

export function Onboarding() {
  const s = useStrings()
  const lang = useSettings((st) => st.lang)
  const setLang = useSettings((st) => st.setLang)
  const completeOnboarding = useSettings((st) => st.completeOnboarding)
  const [step, setStep] = useState(0)

  const slides = [
    {
      key: 'welcome',
      title: s.onboarding.slides.welcomeTitle,
      body: s.onboarding.slides.welcomeBody,
    },
    {
      key: 'how',
      title: s.onboarding.slides.howTitle,
      body: s.onboarding.slides.howBody,
    },
    {
      key: 'privacy',
      title: s.onboarding.slides.privacyTitle,
      body: s.onboarding.slides.privacyBody,
    },
  ]

  const last = step === slides.length - 1

  return (
    <div className="onb">
      <div className="onb__lang" role="group" aria-label={s.onboarding.slides.languageTitle}>
        {LANGS.map((code) => (
          <button
            key={code}
            className={`onb__lang-btn ${lang === code ? 'is-active' : ''}`}
            onClick={() => setLang(code)}
          >
            {LANG_LABELS[code]}
          </button>
        ))}
      </div>

      <div className="onb__body">
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[step].key + lang}
            className="onb__slide"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && <SparkMark />}
            <h1 className="onb__title">{slides[step].title}</h1>
            <p className="onb__text">{slides[step].body}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="onb__footer">
        <div className="onb__dots" aria-hidden="true">
          {slides.map((sl, i) => (
            <span
              key={sl.key}
              className={`onb__dot ${i === step ? 'is-active' : ''}`}
            />
          ))}
        </div>
        <Button
          variant="primary"
          size="lg"
          className="onb__cta"
          onClick={() =>
            last ? completeOnboarding() : setStep((v) => v + 1)
          }
        >
          {last ? s.onboarding.start : s.onboarding.next}
        </Button>
        {!last && (
          <Button variant="quiet" onClick={completeOnboarding}>
            {s.onboarding.skip}
          </Button>
        )}
      </footer>
    </div>
  )
}

function SparkMark() {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      width="72"
      height="72"
      className="onb__mark"
      aria-hidden="true"
      initial={{ scale: 0.7, opacity: 0, rotate: -12 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.1 }}
    >
      <path
        d="M32 6l5.2 15.4L52 26.5l-14.8 5.1L32 47l-5.2-15.4L12 26.5l14.8-5.1L32 6Z"
        fill="var(--ember)"
      />
      <circle cx="49" cy="12" r="3.4" fill="var(--ember-dim)" />
      <circle cx="15" cy="46" r="2.6" fill="var(--ember-dim)" />
    </motion.svg>
  )
}
