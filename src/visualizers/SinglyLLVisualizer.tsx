import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'

let nid = 100
interface LLNode { id: number; val: number }
const BASE = 0x400

export default function SinglyLLVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [nodes, setNodes] = useState<LLNode[]>([
    { id: nid++, val: 10 }, { id: nid++, val: 20 }, { id: nid++, val: 30 }
  ])
  const [val, setVal] = useState('40')
  const [pos, setPos] = useState('1')

  useEffect(() => {
    updateMem(nodes.slice(0, 6).map((n, i) => ({ addr: memAddr(BASE, i), val: n.val, isNew: i === nodes.length - 1 })))
  }, [nodes])

  function insertBeg() {
    const v = parseInt(val); if (isNaN(v)) return
    if (soundOn) Sound.insert()
    setNodes(p => [{ id: nid++, val: v }, ...p])
    addLog(`<b>INSERT BEG</b> — node(${v}) added at head`)
  }
  function insertEnd() {
    const v = parseInt(val); if (isNaN(v)) return
    if (soundOn) Sound.insert()
    setNodes(p => [...p, { id: nid++, val: v }])
    addLog(`<b>INSERT END</b> — node(${v}) added at tail`)
  }
  function insertAfter() {
    const p = parseInt(pos), v = parseInt(val)
    if (isNaN(p) || isNaN(v) || p < 0 || p >= nodes.length) { addLog(`<span style="color:var(--red)">Invalid position</span>`); return }
    if (soundOn) Sound.insert()
    setNodes(nd => { const n = [...nd]; n.splice(p + 1, 0, { id: nid++, val: v }); return n })
    addLog(`<b>INSERT AFTER</b> pos ${p} — node(${v})`)
  }
  function deleteBeg() {
    if (!nodes.length) { if (soundOn) Sound.error(); addLog(`<span style="color:var(--red)">List empty</span>`); return }
    if (soundOn) Sound.delete()
    addLog(`<b>DELETE BEG</b> — removed node(${nodes[0].val})`)
    setNodes(p => p.slice(1))
  }
  function deleteEnd() {
    if (!nodes.length) { if (soundOn) Sound.error(); addLog(`<span style="color:var(--red)">List empty</span>`); return }
    if (soundOn) Sound.delete()
    addLog(`<b>DELETE END</b> — removed node(${nodes[nodes.length - 1].val})`)
    setNodes(p => p.slice(0, -1))
  }

  const ops = document.getElementById('ops-portal')

  return (
    <>
      <div className="flex flex-col items-center gap-3 px-4">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim">[ SINGLY LINKED LIST ]</p>
        <div className="flex items-center gap-1 flex-wrap justify-center">
          <span className="font-mono text-[10px] text-green-dim">HEAD</span>
          <span className="font-mono text-[10px] text-green-dim">→</span>
          {nodes.length === 0
            ? <span className="font-mono text-[10px] text-green-dim">NULL</span>
            : nodes.map((n, i) => (
              <div key={n.id} className="flex items-center gap-1">
                <div className="border border-green-dim text-green-dim font-vt text-base px-3 py-1.5 min-w-[48px] text-center">
                  {n.val}
                </div>
                <span className="font-mono text-[10px] text-green-dim">{i < nodes.length - 1 ? '→' : '→ NULL'}</span>
              </div>
            ))
          }
        </div>
        <p className="font-mono text-[9px] text-green-dim">LENGTH: {nodes.length}</p>
      </div>
      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput type="number" value={val} onChange={e => setVal(e.target.value)} placeholder="VALUE" className="w-16" />
          <TInput type="number" value={pos} onChange={e => setPos(e.target.value)} placeholder="POS" className="w-14" />
          <TBtn variant="primary" onClick={insertBeg}>Ins Beg</TBtn>
          <TBtn variant="primary" onClick={insertEnd}>Ins End</TBtn>
          <TBtn onClick={insertAfter}>Ins After</TBtn>
          <TBtn onClick={deleteBeg}>Del Beg</TBtn>
          <TBtn onClick={deleteEnd}>Del End</TBtn>
          <TBtn variant="danger" onClick={() => { setNodes([]); addLog('List cleared.') }}>Clear</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
