export interface MemEntry {
  addr: string
  val: number | string   // string for graph node labels, number for all others
  isNew?: boolean
}

export interface VisualizerProps {
  addLog: (html: string) => void
  updateMem: (entries: MemEntry[]) => void
}

export function memAddr(base: number, index: number, step = 4): string {
  return '0x' + (base + index * step).toString(16).toUpperCase().padStart(4, '0')
}
