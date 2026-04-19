export const pad = (n: number, width = 2): string =>
  String(n).padStart(width, '0')

export const formatUptime = (seconds: number): string => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${pad(m)}:${pad(s)}`
}

export const clamp = (min: number, val: number, max: number): number =>
  Math.min(max, Math.max(min, val))

export const sleep = (ms: number): Promise<void> =>
  new Promise(r => setTimeout(r, ms))

export const randomId = (): number =>
  Math.floor(Math.random() * 100000)
