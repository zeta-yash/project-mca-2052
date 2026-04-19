import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'
import { bstInsert, getBSTLayout, inorder, preorder, postorder, type BSTNode } from './bstUtils'

const BASE = 0x800

export default function BSTTraversalVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [root, setRoot]     = useState<BSTNode | undefined>(() => {
    let r: BSTNode | undefined
    for (const v of [50, 30, 70, 20, 40, 60, 80]) r = bstInsert(r, v)
    return r
  })
  const [val, setVal]       = useState('55')
  const [highlighted, setHL] = useState<number[]>([])

  useEffect(() => {
    const io = inorder(root)
    updateMem(io.slice(0, 8).map((v, i) => ({ addr: memAddr(BASE, i), val: v })))
  }, [root])

  function insert() {
    const v = parseInt(val); if (isNaN(v)) return
    if (soundOn) Sound.insert()
    setRoot(r => bstInsert(r, v))
    addLog(`<b>INSERT</b> ${v} into BST`)
  }

  function traverse(type: 'inorder' | 'preorder' | 'postorder') {
    if (soundOn) Sound.click()
    const res = type === 'inorder' ? inorder(root) : type === 'preorder' ? preorder(root) : postorder(root)
    setHL(res)
    addLog(`<b>${type.toUpperCase()}</b>: ${res.join(' → ')}`)
    setTimeout(() => setHL([]), 3000)
  }

  function reset() {
    let r: BSTNode | undefined
    for (const v of [50, 30, 70, 20, 40, 60, 80]) r = bstInsert(r, v)
    setRoot(r); setHL([])
    addLog('BST reset to default.')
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
          const isHL = highlighted.includes(n.val)
          return (
            <g key={n.val}>
              <rect x={n.x - 18} y={n.y - 13} width={36} height={26}
                fill={isHL ? 'rgba(57,255,20,0.15)' : '#020d02'}
                stroke={isHL ? '#39ff14' : '#1a5c0a'} strokeWidth={isHL ? 1.5 : 1} />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={12}
                fill={isHL ? '#39ff14' : '#1a5c0a'} fontFamily="VT323, monospace">{n.val}</text>
            </g>
          )
        })}
      </svg>

      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput type="number" value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && insert()} placeholder="VALUE" className="w-16" />
          <TBtn variant="primary" onClick={insert}>Insert</TBtn>
          <TBtn onClick={() => traverse('inorder')}>Inorder</TBtn>
          <TBtn onClick={() => traverse('preorder')}>Preorder</TBtn>
          <TBtn onClick={() => traverse('postorder')}>Postorder</TBtn>
          <TBtn variant="danger" onClick={reset}>Reset BST</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
