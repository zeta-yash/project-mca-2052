import { useState, useEffect } from 'react'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput, PanelLabel } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'
import { memAddr } from './types'

const MAX = 8
const BASE = 0xA0

export default function StaticStackVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [stack, setStack] = useState<number[]>([10, 20, 30, 40, 50])
  const [val, setVal]     = useState('60')
  const [flashTop, setFlashTop]   = useState(false)
  const [flashErr, setFlashErr]   = useState(false)

  useEffect(() => {
    updateMem(stack.slice(-6).map((v, i) => ({
      addr: memAddr(BASE, i),
      val: v,
      isNew: i === stack.length - 1,
    })))
  }, [stack])

  function push() {
    const n = parseInt(val)
    if (isNaN(n)) return
    if (stack.length >= MAX) {
      if (soundOn) Sound.error()
      setFlashErr(true); setTimeout(() => setFlashErr(false), 400)
      addLog(`<span style="color:var(--red)">OVERFLOW — stack full (max ${MAX})</span>`)
      return
    }
    if (soundOn) Sound.blip()
    setStack(p => [...p, n])
    setFlashTop(true); setTimeout(() => setFlashTop(false), 300)
    addLog(`<b>PUSH ${n}</b> → top=${n} | size=${stack.length + 1} | addr=${memAddr(BASE, stack.length)}`)
  }

  function pop() {
    if (!stack.length) {
      if (soundOn) Sound.error()
      addLog(`<span style="color:var(--red)">UNDERFLOW — stack is empty</span>`)
      return
    }
    if (soundOn) Sound.pop()
    const v = stack[stack.length - 1]
    setStack(p => p.slice(0, -1))
    addLog(`<b>POP</b> → freed <b>${v}</b> | new top=${stack[stack.length - 2] ?? 'NULL'} | size=${stack.length - 1}`)
  }

  function peek() {
    if (!stack.length) { addLog(`<span style="color:var(--red)">Stack empty — nothing to peek</span>`); return }
    if (soundOn) Sound.click()
    addLog(`<b>PEEK</b> → top = <b>${stack[stack.length - 1]}</b> | no modification`)
  }

  function clear() {
    if (soundOn) Sound.powerDown()
    setStack([])
    addLog('Stack cleared.')
  }

  const top = stack.length - 1

  return (
    <>
      {/* Canvas visualization */}
      <div className="flex flex-col items-center gap-1">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim mb-2">[ STACK MEMORY ]</p>
        {stack.length === 0
          ? <div className="border border-green-dim w-36 h-9 flex items-center justify-center font-mono text-[10px] text-green-dim">EMPTY</div>
          : [...stack].reverse().map((v, i) => {
              const isTop = i === 0
              const isNew = isTop && flashTop
              const isErr = isTop && flashErr
              return (
                <div
                  key={i}
                  className={`w-36 h-9 flex items-center justify-center font-vt text-lg relative
                    border transition-all duration-200
                    ${isErr ? 'animate-errflash border-red-neon text-red-neon bg-red-950'
                    : isNew ? 'animate-flash  border-green-neon text-green-neon bg-green-dark'
                    : isTop ? 'border-green-neon text-green-neon bg-green-dark'
                    : 'border-green-dim text-green-dim'}`}
                >
                  {isTop && (
                    <span className="absolute -left-10 font-mono text-[9px] text-green-neon tracking-wide">TOP &gt;</span>
                  )}
                  {v}
                </div>
              )
            })
        }
        <div className="w-36 h-0.5 bg-green-dim mt-1" />
        <p className="font-mono text-[9px] text-green-dim mt-1">
          SIZE: {stack.length}/{MAX}
        </p>
      </div>

      {/* Operations — rendered into the ops portal */}
      <OpsPortal>
        <div className="flex flex-wrap items-center gap-2">
          <TInput
            type="number"
            value={val}
            onChange={e => setVal(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && push()}
            placeholder="VALUE"
            className="w-20"
          />
          <TBtn variant="primary" onClick={push}>Push</TBtn>
          <TBtn onClick={pop}>Pop</TBtn>
          <TBtn onClick={peek}>Peek</TBtn>
          <TBtn onClick={() => addLog(`isEmpty → ${stack.length === 0 ? 'YES' : 'NO'}`)}>isEmpty</TBtn>
          <TBtn onClick={() => addLog(`isFull → ${stack.length >= MAX ? 'YES' : 'NO'}`)}>isFull</TBtn>
          <TBtn variant="danger" onClick={clear}>Clear Stack</TBtn>
        </div>
      </OpsPortal>
    </>
  )
}

// Portal helper — renders ops into #ops-portal div
import { createPortal } from 'react-dom'
function OpsPortal({ children }: { children: React.ReactNode }) {
  const el = document.getElementById('ops-portal')
  if (!el) return <>{children}</>
  return createPortal(children, el)
}
