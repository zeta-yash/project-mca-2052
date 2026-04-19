import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'

let did = 500
interface DNode { id: number; val: number }
const BASE = 0x600

export default function DoublyLLVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [nodes, setNodes] = useState<DNode[]>([
    { id: did++, val: 5 }, { id: did++, val: 10 }, { id: did++, val: 20 }, { id: did++, val: 30 }
  ])
  const [val, setVal] = useState('35')
  const [pos, setPos] = useState('1')

  useEffect(() => {
    updateMem(nodes.slice(0, 6).map((n, i) => ({ addr: memAddr(BASE, i, 8), val: n.val, isNew: false })))
  }, [nodes])

  const ins = (fn: (p: DNode[]) => DNode[], msg: string) => {
    if (soundOn) Sound.insert()
    setNodes(fn)
    addLog(msg)
  }
  const del = (fn: (p: DNode[]) => DNode[], msg: string) => {
    if (!nodes.length) { if (soundOn) Sound.error(); addLog(`<span style="color:var(--red)">List empty</span>`); return }
    if (soundOn) Sound.delete()
    setNodes(fn)
    addLog(msg)
  }

  const ops = document.getElementById('ops-portal')

  return (
    <>
      <div className="flex flex-col items-center gap-3 px-4">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim">[ DOUBLY LINKED LIST ]</p>
        <div className="flex items-center gap-0.5 flex-wrap justify-center">
          <span className="font-mono text-[9px] text-green-dim">NULL ⇄</span>
          {nodes.map((n, i) => (
            <div key={n.id} className="flex items-center gap-0.5">
              <div className="border border-green-dim text-green-dim font-vt text-base px-3 py-1.5 min-w-[44px] text-center">
                {n.val}
              </div>
              <span className="font-mono text-[9px] text-green-dim">{i < nodes.length - 1 ? '⇄' : '⇄ NULL'}</span>
            </div>
          ))}
          {nodes.length === 0 && <span className="font-mono text-[10px] text-green-dim">NULL</span>}
        </div>
        <p className="font-mono text-[9px] text-green-dim">LENGTH: {nodes.length}</p>
      </div>

      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput type="number" value={val} onChange={e => setVal(e.target.value)} placeholder="VALUE" className="w-16" />
          <TInput type="number" value={pos} onChange={e => setPos(e.target.value)} placeholder="POS" className="w-14" />
          <TBtn variant="primary" onClick={() => { const v = parseInt(val); if (!isNaN(v)) ins(p => [{ id: did++, val: v }, ...p], `<b>INS BEG</b> → ${v}`) }}>Ins Beg</TBtn>
          <TBtn variant="primary" onClick={() => { const v = parseInt(val); if (!isNaN(v)) ins(p => [...p, { id: did++, val: v }], `<b>INS END</b> → ${v}`) }}>Ins End</TBtn>
          <TBtn onClick={() => {
            const p = parseInt(pos), v = parseInt(val)
            if (!isNaN(p) && !isNaN(v) && p >= 0 && p < nodes.length)
              ins(nd => { const n = [...nd]; n.splice(p + 1, 0, { id: did++, val: v }); return n }, `<b>INS AFTER</b> pos ${p} → ${v}`)
          }}>Ins After</TBtn>
          <TBtn onClick={() => del(p => p.slice(1), `<b>DEL BEG</b> → removed ${nodes[0]?.val}`)}>Del Beg</TBtn>
          <TBtn onClick={() => del(p => p.slice(0, -1), `<b>DEL END</b> → removed ${nodes[nodes.length - 1]?.val}`)}>Del End</TBtn>
          <TBtn variant="danger" onClick={() => { setNodes([]); addLog('List cleared.') }}>Clear</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
