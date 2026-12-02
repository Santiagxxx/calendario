// Efectos sutiles de cajita de música con Web Audio API (sin archivos externos).

let audioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function playTone(ctx, freq, startOffset, duration, gainPeak = 0.08) {
  const now = ctx.currentTime + startOffset
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.setValueAtTime(freq, now)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.03)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + duration + 0.02)
}

export function playDoorChime(enabled = true) {
  if (!enabled) return
  const ctx = getAudioContext()
  if (!ctx) return
  // Acorde cálido navideño (Do mayor 9)
  playTone(ctx, 523.25, 0, 0.55, 0.06)
  playTone(ctx, 659.25, 0.1, 0.6, 0.055)
  playTone(ctx, 783.99, 0.2, 0.7, 0.05)
  playTone(ctx, 1046.5, 0.34, 0.9, 0.045)
}

export function playTileOpenChime(enabled = true) {
  if (!enabled) return
  const ctx = getAudioContext()
  if (!ctx) return
  playTone(ctx, 659.25, 0, 0.35, 0.05)
  playTone(ctx, 880, 0.09, 0.45, 0.045)
}

export function playLockedTap(enabled = true) {
  if (!enabled) return
  const ctx = getAudioContext()
  if (!ctx) return
  playTone(ctx, 293.66, 0, 0.16, 0.035)
  playTone(ctx, 261.63, 0.09, 0.2, 0.03)
}
