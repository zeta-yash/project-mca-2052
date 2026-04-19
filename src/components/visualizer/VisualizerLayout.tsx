import { useState, useCallback } from 'react'
import { useApp } from '@/context/AppContext'
import { MODULE_MAP } from '@/constants/modules'
import TopBar from '@/components/layout/TopBar'
import CodePanel from '@/components/visualizer/CodePanel'
import TerminalLog, { type LogLine } from '@/components/visualizer/TerminalLog'
import ExitCard from '@/components/visualizer/ExitCard'

// Visualizer imports
import ArrayVisualizer        from '@/visualizers/ArrayVisualizer'
import SinglyLLVisualizer     from '@/visualizers/SinglyLLVisualizer'
import StaticStackVisualizer  from '@/visualizers/StaticStackVisualizer'
import LinkedStackVisualizer  from '@/visualizers/LinkedStackVisualizer'
import CircQueueVisualizer    from '@/visualizers/CircQueueVisualizer'
import LinearQueueVisualizer  from '@/visualizers/LinearQueueVisualizer'
import DoublyLLVisualizer     from '@/visualizers/DoublyLLVisualizer'
import PolynomialVisualizer   from '@/visualizers/PolynomialVisualizer'
import BSTTraversalVisualizer from '@/visualizers/BSTTraversalVisualizer'
import SearchingVisualizer    from '@/visualizers/SearchingVisualizer'
import BSTOpsVisualizer       from '@/visualizers/BSTOpsVisualizer'
import SortingVisualizer      from '@/visualizers/SortingVisualizer'
import GraphVisualizer        from '@/visualizers/GraphVisualizer'
import type { MemEntry } from '@/visualizers/types'

let logId = 0
export function mkLog(html: string): LogLine { return { id: logId++, html } }

export default function VisualizerLayout() {
  const { selectedModule, setScreen } = useApp()
  const [showExit, setShowExit] = useState(false)
  const [logs, setLogs]         = useState<LogLine[]>([mkLog('Module loaded. Awaiting input.')])
  const [memEntries, setMemEntries] = useState<MemEntry[]>([])
  const [ticker, setTicker]     = useState('MODULE READY')

  const mod = selectedModule ? MODULE_MAP[selectedModule] : null

  const addLog = useCallback((html: string) => {
    setLogs(p => [mkLog(html), ...p].slice(0, 20))
    setTicker(html.replace(/<[^>]+>/g, '').slice(0, 60))
  }, [])

  const updateMem = useCallback((entries: MemEntry[]) => {
    setMemEntries(entries)
  }, [])

  if (!mod) return null

  const VISUALIZERS: Record<string, JSX.Element> = {
    array:         <ArrayVisualizer        addLog={addLog} updateMem={updateMem} />,
    singly_ll:     <SinglyLLVisualizer     addLog={addLog} updateMem={updateMem} />,
    static_stack:  <StaticStackVisualizer  addLog={addLog} updateMem={updateMem} />,
    linked_stack:  <LinkedStackVisualizer  addLog={addLog} updateMem={updateMem} />,
    circ_queue:    <CircQueueVisualizer    addLog={addLog} updateMem={updateMem} />,
    linear_queue:  <LinearQueueVisualizer  addLog={addLog} updateMem={updateMem} />,
    doubly_ll:     <DoublyLLVisualizer     addLog={addLog} updateMem={updateMem} />,
    polynomial:    <PolynomialVisualizer   addLog={addLog} updateMem={updateMem} />,
    bst_traversal: <BSTTraversalVisualizer addLog={addLog} updateMem={updateMem} />,
    searching:     <SearchingVisualizer    addLog={addLog} updateMem={updateMem} />,
    bst_ops:       <BSTOpsVisualizer       addLog={addLog} updateMem={updateMem} />,
    sorting:       <SortingVisualizer      addLog={addLog} updateMem={updateMem} />,
    graph:         <GraphVisualizer        addLog={addLog} updateMem={updateMem} />,
  }

  return (
    <div className="w-full h-screen flex flex-col bg-terminal-bg overflow-hidden">
      <TopBar
        showTerminate
        onTerminate={() => setShowExit(true)}
        center={
          <span className="font-mono text-[10px] text-green-dim tracking-wide">
            MODULE: <span className="text-green-neon">{mod.filename}.SYS</span>
            &nbsp;|&nbsp;
            <span className="text-amber-neon">{ticker.slice(0, 40)}</span>
          </span>
        }
      />

      {/* Sub title bar */}
      <div className="h-8 flex items-center px-3 gap-3 border-b border-terminal-border bg-terminal-bg2 flex-shrink-0">
        <span className="font-vt text-sm text-green-dim">[{mod.num}]</span>
        <span className="font-vt text-lg tracking-wider text-green-neon">{mod.filename}</span>
        <span className="font-mono text-[10px] text-green-dim ml-auto">{mod.description}</span>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: Code + memory */}
        <CodePanel memEntries={memEntries} />

        {/* RIGHT: Canvas + ops + terminal */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Canvas — dot grid */}
          <div className="flex-1 relative overflow-hidden border-b border-terminal-border">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle, #1a5c0a 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              {VISUALIZERS[mod.id]}
            </div>
          </div>

          {/* Bottom: ops + terminal */}
          <div className="flex flex-shrink-0" style={{ height: 'clamp(160px, 28vh, 220px)' }}>
            {/* Operations 60% */}
            <div className="overflow-auto p-3 border-r border-terminal-border" style={{ flex: '0 0 60%' }}>
              <div className="font-vt text-lg tracking-[3px] text-green-neon border-b border-terminal-border pb-1.5 mb-2">
                // OPERATIONS
              </div>
              {/* ops are rendered by each visualizer via portal-like prop */}
              <div id="ops-portal" />
            </div>

            {/* Terminal 40% */}
            <div className="flex-1 p-3 bg-green-dark overflow-hidden">
              <TerminalLog lines={logs} />
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="h-6 border-t border-terminal-border bg-terminal-bg2 flex items-center px-3 overflow-hidden flex-shrink-0">
        <span className="font-mono text-[10px] text-green-dim whitespace-nowrap tracking-wide">
          <span className="text-green-neon">{ticker}</span>
          {' // PROJECT MCA 2052 // DS LAB CSJMU // '}
        </span>
      </div>

      {showExit && (
        <ExitCard
          moduleName={mod.filename}
          onConfirm={() => { setShowExit(false); setScreen('modules') }}
          onCancel={() => setShowExit(false)}
        />
      )}
    </div>
  )
}
