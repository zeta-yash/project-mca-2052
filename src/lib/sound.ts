let ctx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
    } catch { return null }
  }
  return ctx
}

function beep(freq: number, dur: number, type: OscillatorType = 'square', vol = 0.2): void {
  const c = getCtx()
  if (!c) return
  try {
    const o = c.createOscillator()
    const g = c.createGain()
    o.connect(g)
    g.connect(c.destination)
    o.frequency.value = freq
    o.type = type
    g.gain.setValueAtTime(vol, c.currentTime)
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur)
    o.start()
    o.stop(c.currentTime + dur)
  } catch { /* silent fail */ }
}

export const Sound = {
  click: () => beep(800, 0.04, 'square', 0.12),
  blip: () => beep(440, 0.08, 'square', 0.18),
  pop: () => beep(300, 0.08, 'square', 0.18),
  error: () => beep(110, 0.3, 'sawtooth', 0.35),
  success: () => {
    beep(523, 0.07, 'sine', 0.18)
    setTimeout(() => beep(659, 0.07, 'sine', 0.18), 100)
    setTimeout(() => beep(784, 0.15, 'sine', 0.18), 200)
  },
  compile: () => {
    [0, 55, 110, 165, 220].forEach((t, i) =>
      setTimeout(() => beep(280 + i * 90, 0.04, 'square', 0.1), t)
    )
  },
  boot: () => beep(180, 0.3, 'sine', 0.25),
  powerDown: () => {
    const c = getCtx()
    if (!c) return
    try {
      const o = c.createOscillator()
      const g = c.createGain()
      o.connect(g)
      g.connect(c.destination)
      o.type = 'sine'
      o.frequency.setValueAtTime(380, c.currentTime)
      o.frequency.linearRampToValueAtTime(50, c.currentTime + 0.7)
      g.gain.setValueAtTime(0.25, c.currentTime)
      g.gain.linearRampToValueAtTime(0, c.currentTime + 0.7)
      o.start()
      o.stop(c.currentTime + 0.7)
    } catch { /* silent fail */ }
  },
  swap: (val: number) => beep(260 + val * 2, 0.03, 'square', 0.07),
  insert: () => beep(660, 0.06, 'triangle', 0.15),
  delete: () => beep(220, 0.08, 'triangle', 0.15),
  traverse: () => beep(520, 0.04, 'sine', 0.1),
  enqueue: () => beep(500, 0.06, 'square', 0.15),
  dequeue: () => beep(350, 0.06, 'square', 0.15),
}
