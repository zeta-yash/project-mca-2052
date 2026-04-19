import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { sleep } from '@/lib/utils'

const DEFAULT_NODES = ['A', 'B', 'C', 'D', 'E']
const DEFAULT_EDGES: [string, string][] = [['A','B'],['A','C'],['B','D'],['C','D'],['D','E']]

interface GNode { id: string; x: number; y: number }

const LAYOUT: Record<string, { x: number; y: number }> = {
  A: { x: 200, y: 30  },
  B: { x: 80,  y: 110 },
  C: { x: 320, y: 110 },
  D: { x: 200, y: 190 },
  E: { x: 200, y: 270 },
}

export default function GraphVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [nodes, setNodes] = useState<string[]>([...DEFAULT_NODES])
  const [edges, setEdges] = useState<[string, string][]>([...DEFAULT_EDGES])
  const [fromN, setFrom]  = useState('A')
  const [toN,   setTo]    = useState('B')
  const [start, setStart] = useState('A')
  const [visited, setVisited] = useState<string[]>([])
  const [running, setRunning] = useState(false)
  const [newNode, setNewNode] = useState('F')

  function addEdge() {
    const f = fromN.toUpperCase().trim(), t = toN.toUpperCase().trim()
    if (!f || !t || f === t) return
    let ns = [...nodes]
    if (!ns.includes(f)) ns = [...ns, f]
    if (!ns.includes(t)) ns = [...ns, t]
    setNodes(ns)
    if (!edges.find(([a, b]) => (a === f && b === t) || (a === t && b === f))) {
      setEdges(p => [...p, [f, t]])
      if (soundOn) Sound.insert()
      addLog(`<b>EDGE</b> ${f} — ${t} added`)
    } else {
      addLog(`Edge ${f}—${t} already exists`)
    }
  }

  function addNodeOnly() {
    const n = newNode.toUpperCase().trim()
    if (!n || nodes.includes(n)) { addLog(`Node ${n} already exists`); return }
    setNodes(p => [...p, n])
    if (soundOn) Sound.blip()
    addLog(`<b>NODE</b> ${n} added`)
  }

  async function runDFS() {
    if (running) return
    setRunning(true); setVisited([])
    const adj: Record<string, string[]> = {}
    nodes.forEach(n => { adj[n] = [] })
    edges.forEach(([a, b]) => { adj[a]?.push(b); adj[b]?.push(a) })
    const vis = new Set<string>()
    const order: string[] = []

    async function dfs(v: string) {
      vis.add(v); order.push(v)
      setVisited([...order])
      if (soundOn) Sound.traverse()
      await sleep(400)
      for (const nb of (adj[v] || [])) {
        if (!vis.has(nb)) await dfs(nb)
      }
    }

    const s = start.toUpperCase()
    if (!nodes.includes(s)) { addLog(`<span style="color:var(--red)">Node ${s} not found</span>`); setRunning(false); return }
    await dfs(s)
    if (soundOn) Sound.success()
    addLog(`<b>DFS</b> from ${s}: ${order.join(' → ')}`)
    updateMem(order.map((n, i) => ({ addr: `0xE0${i.toString(16).padStart(2,'0').toUpperCase()}`, val: n })))
    setRunning(false)
  }

  async function runBFS() {
    if (running) return
    setRunning(true); setVisited([])
    const adj: Record<string, string[]> = {}
    nodes.forEach(n => { adj[n] = [] })
    edges.forEach(([a, b]) => { adj[a]?.push(b); adj[b]?.push(a) })
    const s = start.toUpperCase()
    if (!nodes.includes(s)) { addLog(`<span style="color:var(--red)">Node ${s} not found</span>`); setRunning(false); return }
    const vis = new Set<string>([s])
    const queue = [s], order: string[] = []
    while (queue.length) {
      const v = queue.shift()!
      order.push(v)
      setVisited([...order])
      if (soundOn) Sound.traverse()
      await sleep(450)
      for (const nb of (adj[v] || [])) {
        if (!vis.has(nb)) { vis.add(nb); queue.push(nb) }
      }
    }
    if (soundOn) Sound.success()
    addLog(`<b>BFS</b> from ${s}: ${order.join(' → ')}`)
    updateMem(order.map((n, i) => ({ addr: `0xF0${i.toString(16).padStart(2,'0').toUpperCase()}`, val: n })))
    setRunning(false)
  }

  function reset() {
    setNodes([...DEFAULT_NODES]); setEdges([...DEFAULT_EDGES])
    setVisited([]); setRunning(false)
    addLog('Graph reset to default.')
  }

  // Dynamic layout: use LAYOUT for known nodes, place new nodes in a circle
  function getPos(id: string, idx: number): { x: number; y: number } {
    if (LAYOUT[id]) return LAYOUT[id]
    const angle = (idx / nodes.length) * 2 * Math.PI - Math.PI / 2
    return { x: 200 + 100 * Math.cos(angle), y: 150 + 100 * Math.sin(angle) }
  }

  const ops = document.getElementById('ops-portal')

  return (
    <>
      <div className="flex gap-4 items-start">
        <svg width={400} height={300} viewBox="0 0 400 300" style={{ maxWidth: '100%' }}>
          {edges.map(([a, b], i) => {
            const pa = getPos(a, nodes.indexOf(a))
            const pb = getPos(b, nodes.indexOf(b))
            return <line key={i} x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke="#0d2a08" strokeWidth={1} />
          })}
          {nodes.map((n, i) => {
            const p = getPos(n, i)
            const isVis = visited.includes(n)
            return (
              <g key={n}>
                <circle cx={p.x} cy={p.y} r={18}
                  fill={isVis ? 'rgba(57,255,20,0.15)' : '#020d02'}
                  stroke={isVis ? '#39ff14' : '#1a5c0a'}
                  strokeWidth={isVis ? 1.5 : 1} />
                <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={13}
                  fill={isVis ? '#39ff14' : '#1a5c0a'} fontFamily="VT323, monospace">{n}</text>
              </g>
            )
          })}
        </svg>

        {/* Adjacency mini-matrix */}
        <div className="flex-shrink-0">
          <p className="font-mono text-[8px] text-green-dim mb-1 tracking-wide">ADJ MATRIX</p>
          <table className="border-collapse">
            <thead>
              <tr>
                <td className="w-4" />
                {nodes.slice(0,5).map(n => (
                  <td key={n} className="font-mono text-[8px] text-green-dim text-center w-5">{n}</td>
                ))}
              </tr>
            </thead>
            <tbody>
              {nodes.slice(0,5).map(r => (
                <tr key={r}>
                  <td className="font-mono text-[8px] text-green-dim pr-1">{r}</td>
                  {nodes.slice(0,5).map(c => {
                    const connected = r !== c && edges.some(([a, b]) => (a === r && b === c) || (a === c && b === r))
                    return (
                      <td key={c} className={`font-mono text-[8px] text-center w-5 ${connected ? 'text-green-neon' : 'text-green-dim'}`}>
                        {connected ? '1' : '0'}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <TInput value={fromN} onChange={e => setFrom(e.target.value)} placeholder="FROM" className="w-12 uppercase" maxLength={1} />
          <TInput value={toN}   onChange={e => setTo(e.target.value)}   placeholder="TO"   className="w-12 uppercase" maxLength={1} />
          <TBtn variant="primary" onClick={addEdge} disabled={running}>Add Edge</TBtn>
          <TInput value={newNode} onChange={e => setNewNode(e.target.value)} placeholder="NODE" className="w-12 uppercase" maxLength={1} />
          <TBtn onClick={addNodeOnly} disabled={running}>Add Node</TBtn>
          <div className="w-px h-6 bg-terminal-border mx-1" />
          <TInput value={start} onChange={e => setStart(e.target.value)} placeholder="START" className="w-14 uppercase" maxLength={1} />
          <TBtn variant="primary" onClick={runDFS} disabled={running}>Run DFS</TBtn>
          <TBtn variant="primary" onClick={runBFS} disabled={running}>Run BFS</TBtn>
          <TBtn variant="danger"  onClick={reset}>Reset</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
