import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'

const CAP = 6
const BASE = 0x500

export default function CircQueueVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [items, setItems] = useState<(number | null)[]>(Array(CAP).fill(null))
  const [front, setFront] = useState(-1)
  const [rear,  setRear]  = useState(-1)
  const [val,   setVal]   = useState('10')

  const isEmpty = front === -1
  const isFull  = !isEmpty && (rear + 1) % CAP === front

  useEffect(() => {
    const data = items.filter(x => x !== null) as number[]
    updateMem(data.slice(0, 6).map((v, i) => ({ addr: memAddr(BASE, i), val: v })))
  }, [items])

  function enqueue() {
    const v = parseInt(val); if (isNaN(v)) return
    if (isFull) { if (soundOn) Sound.error(); addLog(`<span style="color:var(--red)">OVERFLOW — queue full</span>`); return }
    if (soundOn) Sound.enqueue()
    setItems(prev => {
      const a = [...prev]
      const nr = isEmpty ? 0 : (rear + 1) % CAP
      const nf = isEmpty ? 0 : front
      a[nr] = v
      setFront(nf); setRear(nr)
      return a
    })
    addLog(`<b>ENQUEUE</b> ${v} | front=${isEmpty ? 0 : front} rear=${isEmpty ? 0 : (rear + 1) % CAP}`)
  }

  function dequeue() {
    if (isEmpty) { if (soundOn) Sound.error(); addLog(`<span style="color:var(--red)">UNDERFLOW — queue empty</span>`); return }
    if (soundOn) Sound.dequeue()
    const v = items[front]
    setItems(prev => { const a = [...prev]; a[front] = null; return a })
    if (front === rear) { setFront(-1); setRear(-1); addLog(`<b>DEQUEUE</b> ${v} | queue now empty`) }
    else { const nf = (front + 1) % CAP; setFront(nf); addLog(`<b>DEQUEUE</b> ${v} | new front=${nf}`) }
  }

  // Circular ring positions
  const cx = 150, cy = 120, r = 90
  const positions = Array(CAP).fill(0).map((_, i) => {
    const angle = (i / CAP) * 2 * Math.PI - Math.PI / 2
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
  })

  const ops = document.getElementById('ops-portal')

  return (
    <>
      <div className="flex flex-col items-center gap-2">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim">[ CIRCULAR QUEUE ]</p>
        <svg width={300} height={240} viewBox="0 0 300 240">
          {positions.map((p, i) => {
            const isFrontSlot = !isEmpty && i === front
            const isRearSlot  = !isEmpty && i === rear
            const filled = items[i] !== null
            return (
              <g key={i}>
                <rect
                  x={p.x - 20} y={p.y - 14} width={40} height={28}
                  fill={filled ? 'rgba(57,255,20,0.08)' : '#020d02'}
                  stroke={isFrontSlot ? '#ffaa00' : isRearSlot ? '#39ff14' : '#0d2a08'}
                  strokeWidth={isFrontSlot || isRearSlot ? 1.5 : 1}
                />
                <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={12}
                  fill={filled ? '#39ff14' : '#1a5c0a'} fontFamily="VT323, monospace">
                  {filled ? items[i] : '-'}
                </text>
                {isFrontSlot && <text x={p.x} y={p.y - 18} textAnchor="middle" fontSize={8} fill="#ffaa00" fontFamily="Share Tech Mono">F</text>}
                {isRearSlot  && <text x={p.x} y={p.y + 28} textAnchor="middle" fontSize={8} fill="#39ff14" fontFamily="Share Tech Mono">R</text>}
              </g>
            )
          })}
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={9} fill="#1a5c0a" fontFamily="Share Tech Mono">
            {isEmpty ? 'EMPTY' : `${!isEmpty ? items.filter(x=>x!==null).length : 0}/${CAP}`}
          </text>
        </svg>
        <div className="flex gap-4 font-mono text-[9px]">
          <span className="text-amber-neon">F = FRONT</span>
          <span className="text-green-neon">R = REAR</span>
        </div>
      </div>
      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput type="number" value={val} onChange={e => setVal(e.target.value)} placeholder="VALUE" className="w-16" />
          <TBtn variant="primary" onClick={enqueue}>Enqueue</TBtn>
          <TBtn onClick={dequeue}>Dequeue</TBtn>
          <TBtn onClick={() => addLog(`isEmpty → ${isEmpty ? 'YES' : 'NO'}`)}>isEmpty</TBtn>
          <TBtn onClick={() => addLog(`isFull → ${isFull ? 'YES' : 'NO'}`)}>isFull</TBtn>
          <TBtn variant="danger" onClick={() => { setItems(Array(CAP).fill(null)); setFront(-1); setRear(-1); addLog('Queue reset.') }}>Reset</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
