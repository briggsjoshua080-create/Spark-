/**
 * Vibration is a bonus on Android only — iOS Safari ignores navigator.vibrate.
 * All primary feedback in Spark is visual + audio; this is a harmless extra.
 */
export function vibrate(pattern: number | number[]) {
  try {
    navigator.vibrate?.(pattern)
  } catch {
    /* unsupported — fine */
  }
}

export const tap = () => vibrate(10)
export const success = () => vibrate([15, 60, 25])
export const levelUp = () => vibrate([20, 80, 20, 80, 40])
