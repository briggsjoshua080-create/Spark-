import { useEffect, useState } from 'react'
import './SplashScreen.css'

/* How long the splash stays before fading (draw ≈1.15s + wordmark ≈0.6s) */
const SPLASH_HOLD_MS = 2050
const SPLASH_HOLD_REDUCED_MS = 700
const SPLASH_FADE_MS = 320

interface Props {
  onDone: () => void
}

/*
 * Launch splash: the outline spark draws itself on (stroke-dasharray /
 * stroke-dashoffset), then the wordmark fades in. The overlay is opaque
 * #15100C, so the app can mount behind it without any flash of light.
 * With prefers-reduced-motion the finished logo shows immediately.
 */
export function SplashScreen({ onDone }: Props) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const hold = reduced ? SPLASH_HOLD_REDUCED_MS : SPLASH_HOLD_MS
    const fadeTimer = window.setTimeout(() => setLeaving(true), hold)
    const doneTimer = window.setTimeout(onDone, hold + SPLASH_FADE_MS)
    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onDone])

  return (
    <div
      className={`splash ${leaving ? 'splash--leaving' : ''}`}
      aria-hidden="true"
    >
      <svg
        className="splash__mark"
        viewBox="0 0 96 96"
        width="88"
        height="88"
      >
        <g
          fill="none"
          stroke="var(--ember)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="splash__stroke splash__stroke--main"
            pathLength={1}
            d="M48 10 C50.5 31 57 41.5 78 48 C57 54.5 50.5 65 48 86 C45.5 65 39 54.5 18 48 C39 41.5 45.5 31 48 10 Z"
          />
          <path
            className="splash__stroke splash__stroke--ray1"
            pathLength={1}
            d="M72 20 L79 13"
          />
          <path
            className="splash__stroke splash__stroke--ray2"
            pathLength={1}
            d="M17 83 L24 76"
          />
        </g>
      </svg>
      <span className="splash__wordmark">Spark</span>
    </div>
  )
}
