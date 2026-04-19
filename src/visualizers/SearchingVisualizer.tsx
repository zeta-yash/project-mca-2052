import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'
import { sleep } from '@/lib/utils'

const BASE = 0xB00

export default function SearchingVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [arr, setArr]         = useState<number[]>([4, 8, 15, 16, 23, 42, 55, 67])
  const [key, setKey]         = useState('23')
  const [highlights, setHL]   = useState<Record<number, string>>({})
  const [running, setRunning] = useState(false)

  useEffect(() => {
    updateMem(arr.slice(0, 8).map((v, i) => ({ addr: memAddr(BASE, i), val: v })))
  }, [arr])

  async function linearSearch() {
    if (running) return
    const k = parseInt(key); if (isNaN(k)) return
    setRunning(true); setHL({})
    addLog(`<b>LINEAR SEARCH</b> key=${k} | O(n)`)
    for (let i = 0; i < arr.length; i++) {
      setHL({ [i]: 'amber' })
      if (soundOn) Sound.traverse()
      await sleep(350)
      if (arr[i] === k) {
        setHL({ [i]: 'green' })
        addLog(`<b>FOUND</b> ${k} at index <b>${i}</b> after ${i + 1} comparisons`)
        setRunning(false); return
      }
    }
    setHL({})
    addLog(`<span style="color:var(--red)">NOT FOUND — ${k} not in array (${arr.length} comparisons)</span>`)
    setRunning(false)
  }

  async function binarySearch() {
    if (running) return
    const k = parseInt(key); if (isNaN(k)) return
    setRunning(true); setHL({})
    const sorted = [...arr].sort((a, b) => a - b)
    setArr(sorted)
    addLog(`<b>BINARY SEARCH</b> key=${k} | array sorted | O(log n)`)
    let lo = 0, hi = sorted.length - 1, steps = 0
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2)
      steps++
      setHL({ [lo]: 'dim', [hi]: 'dim', [mid]: 'amber' })
      if (soundOn) Sound.traverse()
      await sleep(500)
      if (sorted[mid] === k) {
        setHL({ [mid]: 'green' })
        addLog(`<b>FOUND</b> ${k} at index <b>${mid}</b> after ${steps} comparisons`)
        setRunning(false); return
      }
      if (sorted[mid] < k) lo = mid + 1
      else hi = mid - 1
    }
    setHL({})
    addLog(`<span style="color:var(--red)">NOT FOUND — ${k} not in array (${steps} comparisons)</span>`)
    setRunning(false)
  }

  const colorMap: Record<string, string> = {
    amber: 'border-amber-neon text-amber-neon',
    green: 'border-green-neon text-green-neon bg-green-dark',
    dim:   'border-green-dim  text-green-dim  opacity-50',
  }

  const ops = document.getElementById('ops-portal')

  return (
    <>
      <div className="flex flex-col items-center gap-4">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim">[ SEARCH ARRAY ]</p>
        <div className="flex gap-1 flex-wrap justify-center">
          {arr.map((v, i) => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              <div className={`w-12 h-10 border flex items-center justify-center font-vt text-base transition-all duration-200 ${colorMap[highlights[i]] ?? 'border-green-dim text-green-dim'}`}>
                {v}
              </div>
              <span className="font-mono text-[8px] text-green-dim">[{i}]</span>
            </div>
          ))}
        </div>
        {running && (
          <p className="font-mono text-[9px] text-amber-neon animate-blink">SEARCHING...</p>
        )}
      </div>

      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput type="number" value={key} onChange={e => setKey(e.target.value)} placeholder="SEARCH KEY" className="w-24" />
          <TBtn variant="primary" onClick={linearSearch} disabled={running}>Linear Search</TBtn>
          <TBtn variant="primary" onClick={binarySearch} disabled={running}>Binary Search</TBtn>
          <TBtn variant="danger" onClick={() => { setArr([4,8,15,16,23,42,55,67]); setHL({}); addLog('Array reset.') }} disabled={running}>Reset</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
