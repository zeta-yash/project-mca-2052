import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'

interface Node { id: number; val: number }
let nid = 0
const BASE = 0x200

export default function LinkedStackVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [stack, setStack] = useState<Node[]>([
    { id: nid++, val: 10 }, { id: nid++, val: 20 }, { id: nid++, val: 30 }
  ])
  const [val, setVal] = useState('40')

  useEffect(() => {
    updateMem([...stack].reverse().slice(0, 6).map((n, i) => ({
      addr: memAddr(BASE, i),
      val: n.val,
      isNew: i === 0,
    })))
  }, [stack])

  function push() {
    const v = parseInt(val)
    if (isNaN(v)) return
    if (soundOn) Sound.blip()
    setStack(p => [...p, { id: nid++, val: v }])
    addLog(`<b>PUSH ${v}</b> → new node allocated | top=${v} | size=${stack.length + 1}`)
  }
  function pop() {
    if (!stack.length) { if (soundOn) Sound.error(); addLog(`<span style="color:var(--red)">UNDERFLOW</span>`); return }
    if (soundOn) Sound.pop()
    const v = stack[stack.length - 1].val
    setStack(p => p.slice(0, -1))
    addLog(`<b>POP</b> → node freed | value=${v} | size=${stack.length - 1}`)
  }
  function peek() {
    if (!stack.length) { addLog(`<span style="color:var(--red)">Stack empty</span>`); return }
    if (soundOn) Sound.click()
    addLog(`<b>PEEK</b> → top = <b>${stack[stack.length - 1].val}</b>`)
  }

  const ops = document.getElementById('ops-portal')

  return (
    <>
      <div className="flex flex-col items-center gap-1">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim mb-2">[ LINKED STACK ]</p>
        {stack.length === 0
          ? <div className="font-mono text-[10px] text-green-dim">EMPTY — NULL</div>
          : [...stack].reverse().map((n, i) => (
            <div key={n.id} className="flex items-center gap-1">
              <div className={`w-36 h-9 border flex items-center justify-center font-vt text-lg relative
                ${i === 0 ? 'border-green-neon text-green-neon bg-green-dark' : 'border-green-dim text-green-dim'}`}>
                {i === 0 && <span className="absolute -left-10 font-mono text-[9px] text-green-neon">TOP &gt;</span>}
                {n.val}
              </div>
              <span className="font-mono text-[9px] text-green-dim">→</span>
            </div>
          ))
        }
        {stack.length > 0 && <div className="font-mono text-[10px] text-green-dim mt-1">NULL</div>}
      </div>
      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput type="number" value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && push()} placeholder="VALUE" className="w-20" />
          <TBtn variant="primary" onClick={push}>Push</TBtn>
          <TBtn onClick={pop}>Pop</TBtn>
          <TBtn onClick={peek}>Peek</TBtn>
          <TBtn onClick={() => addLog(`isEmpty → ${stack.length === 0 ? 'YES' : 'NO'}`)}>isEmpty</TBtn>
          <TBtn variant="danger" onClick={() => { setStack([]); addLog('Stack cleared.') }}>Clear</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
