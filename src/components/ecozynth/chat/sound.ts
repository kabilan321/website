/**
 * A soft two-note "pop" made with the Web Audio API (no sound file to download).
 * Browsers only allow sound after the visitor has clicked, tapped or pressed a key on the
 * page, so the sound plays only when that has happened; otherwise it is skipped quietly.
 */
let ctx: AudioContext | null = null

const getContext = (): AudioContext | null => {
  if (typeof window === 'undefined' || !('AudioContext' in window)) return null
  try {
    ctx ??= new AudioContext()
    return ctx
  } catch {
    return null
  }
}

/** Call on the visitor's first click / tap / key press so later sounds are allowed. */
export const unlockSound = () => {
  const c = getContext()
  if (c && c.state === 'suspended') void c.resume().catch(() => undefined)
}

export const playPop = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const c = getContext()
  if (!c || c.state !== 'running') return
  const now = c.currentTime
  const notes: [number, number][] = [
    [660, 0],
    [990, 0.09],
  ]
  for (const [freq, at] of notes) {
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now + at)
    gain.gain.setValueAtTime(0.0001, now + at)
    gain.gain.exponentialRampToValueAtTime(0.08, now + at + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + at + 0.18)
    osc.connect(gain).connect(c.destination)
    osc.start(now + at)
    osc.stop(now + at + 0.2)
  }
}
