/**
 * WebAudio-synthesized sound cues — no audio files, works offline.
 * iOS requires the AudioContext to be created/resumed inside a user gesture,
 * so every play call routes through ensureContext().
 */

let ctx: AudioContext | null = null
let enabled = true

export function setSoundEnabled(on: boolean) {
  enabled = on
}

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    if (!ctx) ctx = new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

interface Tone {
  freq: number
  at: number
  dur: number
  gain?: number
  type?: OscillatorType
}

function playTones(tones: Tone[]) {
  if (!enabled) return
  const ac = ensureContext()
  if (!ac) return
  const now = ac.currentTime
  for (const t of tones) {
    const osc = ac.createOscillator()
    const g = ac.createGain()
    osc.type = t.type ?? 'sine'
    osc.frequency.value = t.freq
    const peak = t.gain ?? 0.08
    g.gain.setValueAtTime(0, now + t.at)
    g.gain.linearRampToValueAtTime(peak, now + t.at + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, now + t.at + t.dur)
    osc.connect(g).connect(ac.destination)
    osc.start(now + t.at)
    osc.stop(now + t.at + t.dur + 0.05)
  }
}

/** Soft tick when a card is swiped away. */
export function playSwipe() {
  playTones([{ freq: 220, at: 0, dur: 0.08, gain: 0.05, type: 'triangle' }])
}

/** Warm rising confirmation when a challenge is accepted. */
export function playAccept() {
  playTones([
    { freq: 392, at: 0, dur: 0.12, type: 'triangle' },
    { freq: 523.25, at: 0.09, dur: 0.16, type: 'triangle' },
  ])
}

/** Bright completion chime — the reward moment. */
export function playComplete() {
  playTones([
    { freq: 523.25, at: 0, dur: 0.18, type: 'triangle', gain: 0.09 },
    { freq: 659.25, at: 0.1, dur: 0.2, type: 'triangle', gain: 0.09 },
    { freq: 783.99, at: 0.2, dur: 0.34, type: 'triangle', gain: 0.1 },
  ])
}

/** Gentle, unjudging tone for a skip. */
export function playSkip() {
  playTones([
    { freq: 329.63, at: 0, dur: 0.14, type: 'sine', gain: 0.05 },
    { freq: 293.66, at: 0.11, dur: 0.2, type: 'sine', gain: 0.05 },
  ])
}

/** Full ascending arpeggio for a tier unlock. */
export function playLevelUp() {
  playTones([
    { freq: 392, at: 0, dur: 0.16, type: 'triangle', gain: 0.09 },
    { freq: 523.25, at: 0.11, dur: 0.16, type: 'triangle', gain: 0.09 },
    { freq: 659.25, at: 0.22, dur: 0.16, type: 'triangle', gain: 0.1 },
    { freq: 783.99, at: 0.33, dur: 0.3, type: 'triangle', gain: 0.11 },
    { freq: 1046.5, at: 0.46, dur: 0.5, type: 'sine', gain: 0.08 },
  ])
}
