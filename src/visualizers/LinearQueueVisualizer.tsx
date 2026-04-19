import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'

let qid = 700
interface QNode { id: number; val: number }
const BASE = 0x550

export default function LinearQueueVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [queue, setQueue] = useState<QNode[]>([
    { id: qid++, val: 10 }, { id: qid++, val: 20 }, { id: qid++, val: 30 }
  ])
  const [val, setVal] = useState('40')

  useEffect(() => {
    updateMem(queue.slice(0, 6).map((n, i) => ({ addr: memAddr(BASE, i), val: n.val })))
  }, [queue])

  function enqueue() {
    const v = parseInt(val); if (isNaN(v)) return
    if (soundOn) Sound.enqueue()
    setQueue(p => [...p, { id: qid++, val: v }])
    addLog(`<b>ENQUEUE</b> ${v} → added at rear`)
  }
  function dequeue() {
    if (!queue.length) { if (soundOn) Sound.error(); addLog(`<span style="color:var(--red)">UNDERFLOW</span>`); return }
    if (soundOn) Sound.dequeue()
    addLog(`<b>DEQUEUE</b> → removed front=${queue[0].val}`)
    setQueue(p => p.slice(1))
  }

  const ops = document.getElementById('ops-portal')

  return (
    <>
      <div className="flex flex-col items-center gap-3">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim">[ LINEAR QUEUE (LINKED) ]</p>
        <div className="flex items-center gap-0.5">
          {queue.length === 0
            ? <span className="font-mono text-[10px] text-green-dim">FRONT → NULL ← REAR</span>
            : <>
                <span className="font-mono text-[9px] text-amber-neon mr-1">FRONT→</span>
                {queue.map((n, i) => (
                  <div key={n.id} className="flex items-center gap-0.5">
                    <div className="border border-green-dim text-green-dim font-vt text-base px-3 py-1.5 min-w-[44px] text-center">
                      {n.val}
                    </div>
                    <span className="font-mono text-[9px] text-green-dim">→</span>
                  </div>
                ))}
                <span className="font-mono text-[9px] text-green-neon ml-0.5">NULL ←REAR</span>
              </>
          }
        </div>
        <p className="font-mono text-[9px] text-green-dim">SIZE: {queue.length}</p>
      </div>

      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput type="number" value={val} onChange={e => setVal(e.target.value)} placeholder="VALUE" className="w-16" />
          <TBtn variant="primary" onClick={enqueue}>Enqueue</TBtn>
          <TBtn onClick={dequeue}>Dequeue</TBtn>
          <TBtn onClick={() => addLog(`isEmpty → ${queue.length === 0 ? 'YES' : 'NO'}`)}>isEmpty</TBtn>
          <TBtn variant="danger" onClick={() => { setQueue([]); addLog('Queue cleared.') }}>Clear</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
