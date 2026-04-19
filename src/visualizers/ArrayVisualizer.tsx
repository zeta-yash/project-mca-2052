import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'
import { sleep } from '@/lib/utils'

const BASE = 0x300

export default function ArrayVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [arr, setArr]           = useState<number[]>([15, 8, 42, 23, 4, 16, 7])
  const [val, setVal]           = useState('99')
  const [pos, setPos]           = useState('0')
  const [key, setKey]           = useState('23')
  const [highlights, setHL]     = useState<Record<number, string>>({})
  const [running, setRunning]   = useState(false)

  useEffect(() => {
    updateMem(arr.slice(0, 8).map((v, i) => ({ addr: memAddr(BASE, i), val: v, isNew: false })))
  }, [arr])

  function insert() {
    const p = parseInt(pos), v = parseInt(val)
    if (isNaN(p) || isNaN(v) || p < 0 || p > arr.length) { addLog(`<span style="color:var(--red)">Invalid position</span>`); return }
    if (soundOn) Sound.insert()
    setArr(a => { const n = [...a]; n.splice(p, 0, v); return n })
    addLog(`<b>INSERT</b> ${v} at pos ${p}`)
  }

  function deleteAt() {
    const p = parseInt(pos)
    if (isNaN(p) || p < 0 || p >= arr.length) { addLog(`<span style="color:var(--red)">Invalid position</span>`); return }
    if (soundOn) Sound.delete()
    const v = arr[p]
    setArr(a => { const n = [...a]; n.splice(p, 1); return n })
    addLog(`<b>DELETE</b> arr[${p}]=${v} removed`)
  }

  async function linearSearch() {
    if (running) return
    const k = parseInt(key)
    if (isNaN(k)) return
    setRunning(true)
    addLog(`<b>LINEAR SEARCH</b> key=${k}`)
    for (let i = 0; i < arr.length; i++) {
      setHL({ [i]: 'amber' })
      if (soundOn) Sound.traverse()
      await sleep(300)
      if (arr[i] === k) {
        setHL({ [i]: 'green' })
        addLog(`<b>FOUND</b> ${k} at index <b>${i}</b>`)
        setRunning(false); return
      }
    }
    setHL({})
    addLog(`<span style="color:var(--red)">NOT FOUND — ${k} not in array</span>`)
    setRunning(false)
  }

  async function bubbleSort() {
    if (running) return
    setRunning(true)
    addLog('<b>BUBBLE SORT</b> started...')
    const a = [...arr]
    const n = a.length
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setHL({ [j]: 'amber', [j + 1]: 'amber' })
        if (soundOn) Sound.swap(a[j])
        await sleep(200)
        if (a[j] > a[j + 1]) { const t = a[j]; a[j] = a[j+1]; a[j+1] = t; setArr([...a]) }
      }
      setHL(p => { const c = {...p}; delete c[n-1-i]; c[n-1-i] = 'green'; return c })
    }
    setHL(Object.fromEntries(a.map((_, i) => [i, 'green'])))
    if (soundOn) Sound.success()
    addLog(`<b>SORT COMPLETE</b> → ${a.join(', ')}`)
    setRunning(false)
  }

  const colorMap: Record<string, string> = {
    amber: 'border-amber-neon text-amber-neon bg-amber-950',
    green: 'border-green-neon text-green-neon bg-green-dark',
  }

  const ops = document.getElementById('ops-portal')

  return (
    <>
      {/* Canvas */}
      <div className="flex flex-col items-center gap-4">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim">[ ARRAY MEMORY ]</p>
        <div className="flex gap-1 flex-wrap justify-center">
          {arr.map((v, i) => (
            <div key={i} className="flex flex-col items-center gap-0.5">
              <div className={`w-12 h-10 border flex items-center justify-center font-vt text-base
                transition-all duration-200
                ${colorMap[highlights[i]] ?? 'border-green-dim text-green-dim'}`}>
                {v}
              </div>
              <span className="font-mono text-[8px] text-green-dim">[{i}]</span>
            </div>
          ))}
        </div>
        <p className="font-mono text-[9px] text-green-dim">SIZE: {arr.length}</p>
      </div>

      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput type="number" value={val} onChange={e => setVal(e.target.value)} placeholder="VALUE" className="w-16" />
          <TInput type="number" value={pos} onChange={e => setPos(e.target.value)} placeholder="POS" className="w-14" />
          <TBtn variant="primary" onClick={insert} disabled={running}>Insert</TBtn>
          <TBtn onClick={deleteAt} disabled={running}>Delete</TBtn>
          <div className="w-px h-6 bg-terminal-border mx-1" />
          <TInput type="number" value={key} onChange={e => setKey(e.target.value)} placeholder="KEY" className="w-16" />
          <TBtn onClick={linearSearch} disabled={running}>Linear Search</TBtn>
          <TBtn variant="primary" onClick={bubbleSort} disabled={running}>Bubble Sort</TBtn>
          <TBtn variant="danger" onClick={() => { setArr([15,8,42,23,4,16,7]); setHL({}); addLog('Array reset.') }} disabled={running}>Reset</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
