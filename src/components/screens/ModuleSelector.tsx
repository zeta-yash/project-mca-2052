import { useEffect, useCallback } from 'react'
import { useApp } from '@/context/AppContext'
import { MODULES } from '@/constants/modules'
import { Sound } from '@/lib/sound'
import TopBar from '@/components/layout/TopBar'
import DSSymbol from '@/components/ui/DSSymbol'
import { useState, useRef } from 'react'
import type { ModuleId } from '@/types'

export default function ModuleSelector() {
  const { setScreen, setModule, soundOn } = useApp()
  const [sel, setSel] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const vpRef    = useRef<HTMLDivElement>(null)

  const selected = MODULES[sel]

  const move = useCallback((dir: number) => {
    if (soundOn) Sound.click()
    setSel(p => Math.max(0, Math.min(MODULES.length - 1, p + dir)))
  }, [soundOn])

  function execute() {
    if (soundOn) Sound.blip()
    setModule(selected.id as ModuleId)
    setScreen('visualizer')
  }

  /* Keyboard nav */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp')   { e.preventDefault(); move(-1) }
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1)  }
      if (e.key === 'Enter')     execute()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [move, sel])

  /* Scroll track to keep selected item centred */
  useEffect(() => {
    const ih  = 50
    const vp  = vpRef.current?.offsetHeight ?? 420
    const max = Math.max(0, MODULES.length * ih - vp)
    const off = Math.min(max, Math.max(0, sel * ih - vp / 2 + ih / 2))
    if (trackRef.current) trackRef.current.style.transform = `translateY(-${off}px)`
  }, [sel])

  function disconnect() {
    if (soundOn) Sound.powerDown()
    setScreen('splash')
  }

  return (
    <div className="w-full h-screen flex flex-col bg-terminal-bg overflow-hidden">
      <TopBar
        center={
          <span>
            OPERATOR: <span className="text-green-neon">{useApp().userName}</span>
            &nbsp;|&nbsp; ROLL: <span className="text-green-neon">{useApp().rollNo}</span>
          </span>
        }
      />

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT 70% */}
        <div className="flex flex-col border-r border-terminal-border" style={{ flex: '0 0 70%' }}>

          {/* Preview strip */}
          <div className="border-b border-terminal-border px-5 py-3 bg-terminal-bg2 flex-shrink-0">
            <p className="font-mono text-[10px] tracking-[3px] text-green-dim mb-1">// SELECTED MODULE PREVIEW</p>
            <div className="flex items-center gap-3">
              <span className="font-vt text-sm text-green-dim">[{selected.num}]</span>
              <span className="font-vt text-2xl text-green-neon tracking-wider">{selected.filename}.SYS</span>
              <DSSymbol type={selected.symbol} size="md" />
            </div>
            <p className="font-mono text-[10px] text-green-dim tracking-wide mt-1">{selected.description}</p>
          </div>

          {/* Directory header */}
          <div className="px-5 py-2 border-b border-terminal-border flex items-baseline gap-3 flex-shrink-0">
            <span className="font-vt text-lg tracking-[3px] text-green-neon">// DIRECTORY LISTING</span>
            <span className="font-mono text-[10px] text-green-dim tracking-[2px]">13 MODULES MOUNTED</span>
          </div>

          {/* List */}
          <div ref={vpRef} className="flex-1 overflow-hidden relative">
            <div
              ref={trackRef}
              className="absolute w-full transition-transform duration-200 ease-out"
            >
              {MODULES.map((m, i) => (
                <div
                  key={m.id}
                  onClick={() => { if (soundOn) Sound.click(); setSel(i) }}
                  onDoubleClick={execute}
                  className={`flex items-center gap-3 px-5 border-b border-terminal-border cursor-pointer
                    transition-colors h-[50px]
                    ${i === sel ? 'bg-terminal-bg2 border-l-2 border-l-green-neon' : 'hover:bg-green-dark'}`}
                >
                  <span className={`font-vt text-base min-w-[32px] ${i === sel ? 'text-green-neon' : 'text-green-dim'}`}>
                    [{m.num}]
                  </span>
                  <span className="w-10 flex items-center justify-center flex-shrink-0">
                    <DSSymbol type={m.symbol} size="sm" />
                  </span>
                  <span className={`font-vt text-base tracking-wide flex-1 ${i === sel ? 'text-green-neon' : 'text-green-dim'}`}>
                    {m.filename}.SYS
                  </span>
                  <span className={`font-mono text-[9px] text-right leading-relaxed flex-shrink-0 ${i === sel ? 'text-green-mid' : 'text-green-dim'}`}>
                    {m.type} | {m.size}<br/>
                    {new Date().toISOString().slice(0, 10)}
                  </span>
                  <span className={`font-mono text-xs flex-shrink-0 ${i === sel ? 'text-green-neon' : 'text-green-dim'}`}>&gt;</span>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="px-5 py-2 border-t border-terminal-border bg-terminal-bg2 flex items-center gap-3 flex-shrink-0">
            <button onClick={() => move(-1)} className="font-vt text-sm border border-terminal-border px-3 py-1 text-green-dim hover:text-green-neon hover:border-green-dim bg-transparent cursor-pointer transition-all select-none">[ UP ]</button>
            <button onClick={() => move(1)}  className="font-vt text-sm border border-terminal-border px-3 py-1 text-green-dim hover:text-green-neon hover:border-green-dim bg-transparent cursor-pointer transition-all select-none">[ DN ]</button>
            <span className="font-mono text-[10px] text-green-dim tracking-wide">↑↓ ARROWS WORK</span>
            <button
              onClick={execute}
              className="font-vt text-base tracking-[3px] border border-green-neon px-4 py-1.5 text-green-neon
                hover:bg-green-neon hover:text-terminal-bg bg-transparent cursor-pointer transition-all ml-auto"
            >
              EXECUTE &gt;
            </button>
          </div>
        </div>

        {/* RIGHT 30% */}
        <div className="flex flex-col flex-1">
          {/* Module info box */}
          <div className="flex-1 p-3 border-b border-terminal-border">
            <div className="border border-terminal-border p-3 h-full">
              <p className="font-vt text-base tracking-[3px] text-green-neon border-b border-terminal-border pb-1.5 mb-3">// MODULE INFO.</p>
              <p className="font-vt text-xl text-green-neon tracking-wide mb-1">{selected.filename}.SYS</p>
              <p className="font-mono text-[9px] text-amber-neon tracking-[2px] mb-2">
                TYPE: {selected.type} &nbsp;|&nbsp; SIZE: {selected.size} &nbsp;|&nbsp; LANG: C/C++
              </p>
              <p className="font-mono text-[10px] text-green-dim leading-relaxed mb-3">{selected.description}</p>
              <div className="space-y-0.5">
                {selected.operations.map(op => (
                  <div key={op} className="font-mono text-[10px] text-green-mid leading-loose tracking-wide">
                    <span className="text-green-dim">&gt; </span>{op}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sys readout */}
          <div className="p-3">
            <div className="border border-terminal-border p-3">
              <p className="font-vt text-base tracking-[3px] text-green-neon border-b border-terminal-border pb-1.5 mb-3">// SYS READOUT</p>
              {[
                ['SELECTED', `${selected.num} — ${selected.filename}`],
                ['TYPE', selected.type],
                ['SIZE', selected.size],
                ['LANG', 'C / C++'],
                ['INST', 'CSJMU-MCA'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between font-mono text-[10px] py-0.5">
                  <span className="text-green-dim">{k}</span>
                  <span className="text-green-neon">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Disconnect */}
          <div className="p-3 pt-0">
            <button
              onClick={disconnect}
              className="w-full font-vt text-base tracking-[2px] border border-red-900 text-red-neon
                hover:bg-red-neon hover:text-terminal-bg bg-transparent cursor-pointer py-2 transition-all"
            >
              DISCONNECT
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
