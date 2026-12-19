import confetti from 'canvas-confetti'

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Ember palette — warm sparks, not rainbow party confetti */
/* Canvas can't read CSS variables, so resolve the tokens at burst time */
const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()
const embers = () =>
  ['--ember-bright', '--ember', '--ink', '--ember-deep'].map(token)

/** Rising ember burst from the bottom center — the completion moment. */
export function burstEmbers() {
  if (reducedMotion()) return
  confetti({
    particleCount: 70,
    spread: 70,
    origin: { x: 0.5, y: 0.85 },
    startVelocity: 42,
    gravity: 0.65,
    scalar: 0.9,
    ticks: 180,
    colors: embers(),
    disableForReducedMotion: true,
  })
  confetti({
    particleCount: 30,
    spread: 120,
    origin: { x: 0.5, y: 0.85 },
    startVelocity: 28,
    gravity: 0.5,
    scalar: 0.6,
    ticks: 220,
    colors: embers(),
    disableForReducedMotion: true,
  })
}

/** Bigger two-sided volley for a tier unlock. */
export function burstLevelUp() {
  if (reducedMotion()) return
  const opts = {
    startVelocity: 45,
    gravity: 0.7,
    ticks: 240,
    colors: embers(),
    disableForReducedMotion: true,
  }
  confetti({ ...opts, particleCount: 60, spread: 60, angle: 60, origin: { x: 0, y: 0.75 } })
  confetti({ ...opts, particleCount: 60, spread: 60, angle: 120, origin: { x: 1, y: 0.75 } })
  window.setTimeout(() => {
    confetti({ ...opts, particleCount: 80, spread: 100, origin: { x: 0.5, y: 0.7 } })
  }, 250)
}
