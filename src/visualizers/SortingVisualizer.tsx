import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'
import { sleep } from '@/lib/utils'

const DEFAULT = [45, 12, 67, 23, 89, 34, 56, 10, 78, 28]
const BASE = 0xA00

export default function SortingVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [arr, setArr]         = useState<number[]>([...DEFAULT])
  const [cmp, setCmp]         = useState<number[]>([])
  const [done, setDone]       = useState<number[]>([])
  const [running, setRunning] = useState(false)
  const [speed, setSpeed]     = useState(5)
  const stopRef               = useRef(false)

  useEffect(() => {
    updateMem(arr.slice(0, 8).map((v, i) => ({ addr: memAddr(BASE, i), val: v })))
  }, [arr])

  const delay = () => Math.max(40, 580 - speed * 52)

  function reset() {
    stopRef.current = true
    setTimeout(() => {
      setArr([...DEFAULT]); setCmp([]); setDone([]); setRunning(false)
      stopRef.current = false
      addLog('Array reset to defaults.')
    }, 100)
  }

  async function bubbleSort() {
    if (running) return
    stopRef.current = false; setRunning(true); setDone([])
    const a = [...arr]; const n = a.length
    addLog('<b>BUBBLE SORT</b> — O(n²) | comparing adjacent pairs')
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (stopRef.current) { setRunning(false); return }
        setCmp([j, j + 1])
        await sleep(delay())
        if (a[j] > a[j + 1]) {
          if (soundOn) Sound.swap(a[j])
          ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
          setArr([...a])
        }
      }
      setDone(p => [...p, n - 1 - i])
    }
    setDone(a.map((_, i) => i)); setCmp([])
    if (soundOn) Sound.success()
    addLog(`<b>BUBBLE SORT COMPLETE</b> → ${a.join(', ')}`)
    setRunning(false)
  }

  async function selectionSort() {
    if (running) return
    stopRef.current = false; setRunning(true); setDone([])
    const a = [...arr]; const n = a.length
    addLog('<b>SELECTION SORT</b> — O(n²) | finds minimum each pass')
    for (let i = 0; i < n - 1; i++) {
      let mi = i
      for (let j = i + 1; j < n; j++) {
        if (stopRef.current) { setRunning(false); return }
        setCmp([i, j, mi])
        await sleep(delay())
        if (a[j] < a[mi]) mi = j
      }
      if (mi !== i) {
        if (soundOn) Sound.swap(a[i])
        ;[a[i], a[mi]] = [a[mi], a[i]]
        setArr([...a])
      }
      setDone(p => [...p, i])
    }
    setDone(a.map((_, i) => i)); setCmp([])
    if (soundOn) Sound.success()
    addLog(`<b>SELECTION SORT COMPLETE</b> → ${a.join(', ')}`)
    setRunning(false)
  }

  async function insertionSort() {
    if (running) return
    stopRef.current = false; setRunning(true); setDone([])
    const a = [...arr]; const n = a.length
    addLog('<b>INSERTION SORT</b> — O(n²) | builds sorted portion left')
    for (let i = 1; i < n; i++) {
      if (stopRef.current) { setRunning(false); return }
      const key = a[i]; let j = i - 1
      setCmp([i])
      await sleep(delay())
      while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j]; j--
        setArr([...a]); setCmp([j + 1])
        if (soundOn) Sound.swap(a[j + 1])
        await sleep(delay())
      }
      a[j + 1] = key; setArr([...a])
      setDone(p => [...p, i])
    }
    setDone(a.map((_, i) => i)); setCmp([])
    if (soundOn) Sound.success()
    addLog(`<b>INSERTION SORT COMPLETE</b> → ${a.join(', ')}`)
    setRunning(false)
  }

  async function quickSort() {
    if (running) return
    stopRef.current = false; setRunning(true); setDone([])
    const a = [...arr]
    addLog('<b>QUICK SORT</b> — O(n log n) avg | pivot partitioning')

    async function partition(lo: number, hi: number): Promise<number> {
      const pivot = a[hi]; let i = lo - 1
      for (let j = lo; j < hi; j++) {
        if (stopRef.current) return lo
        setCmp([j, hi])
        await sleep(delay())
        if (a[j] <= pivot) {
          i++
          if (soundOn) Sound.swap(a[i])
          ;[a[i], a[j]] = [a[j], a[i]]
          setArr([...a])
        }
      }
      ;[a[i + 1], a[hi]] = [a[hi], a[i + 1]]
      setArr([...a])
      return i + 1
    }

    async function qs(lo: number, hi: number) {
      if (lo < hi && !stopRef.current) {
        const p = await partition(lo, hi)
        setDone(prev => [...prev, p])
        await qs(lo, p - 1)
        await qs(p + 1, hi)
      }
    }

    await qs(0, a.length - 1)
    if (!stopRef.current) {
      setDone(a.map((_, i) => i)); setCmp([])
      if (soundOn) Sound.success()
      addLog(`<b>QUICK SORT COMPLETE</b> → ${a.join(', ')}`)
    }
    setRunning(false)
  }

  const maxVal = Math.max(...arr)
  const ops = document.getElementById('ops-portal')

  return (
    <>
      <div className="flex flex-col items-center gap-2 w-full px-4">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim">[ SORTING VISUALIZER ]</p>
        <div className="flex items-end gap-1 h-44 w-full justify-center">
          {arr.map((v, i) => {
            const h = Math.round((v / maxVal) * 160) + 14
            const isCmp  = cmp.includes(i)
            const isDone = done.includes(i)
            return (
              <div
                key={i}
                className={`flex flex-col items-center justify-end flex-1 min-w-[20px] border border-b-0
                  transition-all duration-150
                  ${isCmp  ? 'border-red-neon   bg-red-950   text-red-neon'
                  : isDone ? 'border-green-neon bg-green-dark text-green-neon'
                  : 'border-green-dim bg-terminal-bg2 text-green-dim'}`}
                style={{ height: `${h}px` }}
              >
                <span className="font-mono text-[8px] pb-0.5">{v}</span>
              </div>
            )
          })}
        </div>
      </div>

      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TBtn variant="primary" onClick={bubbleSort}    disabled={running}>Bubble Sort</TBtn>
          <TBtn variant="primary" onClick={selectionSort} disabled={running}>Selection Sort</TBtn>
          <TBtn variant="primary" onClick={insertionSort} disabled={running}>Insertion Sort</TBtn>
          <TBtn variant="primary" onClick={quickSort}     disabled={running}>Quick Sort</TBtn>
          <TBtn variant="danger"  onClick={reset}>Reset</TBtn>
          <div className="flex items-center gap-2 ml-2">
            <span className="font-mono text-[9px] text-green-dim">SPEED:</span>
            <input
              type="range" min={1} max={10} value={speed} step={1}
              onChange={e => setSpeed(Number(e.target.value))}
              className="w-20 accent-green-500"
            />
            <span className="font-mono text-[9px] text-green-neon">{speed}x</span>
          </div>
        </div>,
        ops
      )}
    </>
  )
}
