import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'
import { bstInsert, bstDelete, bstSearch, getBSTLayout, inorder, type BSTNode } from './bstUtils'

const BASE = 0x900

export default function BSTOpsVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [root, setRoot] = useState<BSTNode | undefined>(() => {
    let r: BSTNode | undefined
    for (const v of [50, 30, 70, 20, 40]) r = bstInsert(r, v)
    return r
  })
  const [val, setVal] = useState('25')
  const [found, setFound] = useState<number | null>(null)

  useEffect(() => {
    updateMem(inorder(root).slice(0, 8).map((v, i) => ({ addr: memAddr(BASE, i), val: v })))
  }, [root])

  function insert() {
    const v = parseInt(val); if (isNaN(v)) return
    if (soundOn) Sound.insert()
    setRoot(r => bstInsert(r, v))
    addLog(`<b>INSERT</b> ${v} → placed in BST | nodes=${inorder(root).length + 1}`)
  }

  function search() {
    const v = parseInt(val); if (isNaN(v)) return
    if (soundOn) Sound.traverse()
    const res = bstSearch(root, v)
    setFound(res ? v : null)
    setTimeout(() => setFound(null), 2000)
    addLog(res ? `<b>SEARCH</b> ${v} → <b style="color:#39ff14">FOUND</b>` : `<b>SEARCH</b> ${v} → <span style="color:var(--red)">NOT FOUND</span>`)
  }

  function del() {
    const v = parseInt(val); if (isNaN(v)) return
    if (!bstSearch(root, v)) { addLog(`<span style="color:var(--red)">DELETE ${v} — not found in BST</span>`); return }
    if (soundOn) Sound.delete()
    setRoot(r => bstDelete(r, v))
    addLog(`<b>DELETE</b> ${v} → removed from BST`)
  }

  const { nodes, edges } = getBSTLayout(root)
  const ops = document.getElementById('ops-portal')

  return (
    <>
      <svg width="400" height="260" viewBox="0 0 400 260" style={{ maxWidth: '100%' }}>
        {edges.map((e, i) => (
          <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#0d2a08" strokeWidth={1} />
        ))}
        {nodes.map(n => {
          const isFound = found === n.val
          return (
            <g key={n.val}>
              <rect x={n.x - 18} y={n.y - 13} width={36} height={26}
                fill={isFound ? 'rgba(57,255,20,0.2)' : '#020d02'}
                stroke={isFound ? '#39ff14' : '#1a5c0a'} strokeWidth={isFound ? 2 : 1} />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={12}
                fill={isFound ? '#39ff14' : '#1a5c0a'} fontFamily="VT323, monospace">{n.val}</text>
            </g>
          )
        })}
        {nodes.length === 0 && (
          <text x={200} y={130} textAnchor="middle" fontSize={14} fill="#1a5c0a" fontFamily="VT323, monospace">EMPTY BST</text>
        )}
      </svg>

      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput type="number" value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && insert()} placeholder="VALUE" className="w-16" />
          <TBtn variant="primary" onClick={insert}>Insert</TBtn>
          <TBtn onClick={search}>Search</TBtn>
          <TBtn onClick={del}>Delete</TBtn>
          <TBtn onClick={() => addLog(`Inorder: ${inorder(root).join(' → ')}`)}>Inorder</TBtn>
          <TBtn variant="danger" onClick={() => { setRoot(undefined); addLog('BST cleared.') }}>Clear</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
