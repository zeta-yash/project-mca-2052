import { useEffect, useRef } from 'react'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'

const lines = (name: string) => [
  { t: 180,  text: 'PROJECT MCA 2052 — BOOT SEQUENCE INITIATED',    cls: 'text-green-neon' },
  { t: 360,  text: 'CSJMU PHOSPHOR TERMINAL v2052.2',               cls: 'text-green-dim'  },
  { t: 560,  text: 'MEMORY CHECK ............... 128KB  [OK]',      cls: 'text-green-neon' },
  { t: 740,  text: 'DSA VISUALIZATION ENGINE ... [LOADED]',         cls: 'text-green-neon' },
  { t: 900,  text: 'CRT SCANLINE FILTER ........ [ACTIVE]',         cls: 'text-green-neon' },
  { t: 1060, text: 'SOUND ENGINE ............... [ACTIVE]',         cls: 'text-green-neon' },
  { t: 1220, text: 'RULE-BASED C/C++ CONVERTER . [READY]',          cls: 'text-green-neon' },
  { t: 1380, text: 'MOUNTING MODULE DIRECTORY .. [OK]',             cls: 'text-green-neon' },
  { t: 1520, text: 'SCANNING 13 PROGRAM FILES ..',                  cls: 'text-amber-neon' },
  { t: 1660, text: '  [01] ARRAY.SYS .......... LOADED',            cls: 'text-green-neon' },
  { t: 1780, text: '  [02] SINGLY_LL.SYS ...... LOADED',            cls: 'text-green-neon' },
  { t: 1880, text: '  [03] STATIC_STACK.SYS ... LOADED',            cls: 'text-green-neon' },
  { t: 1980, text: '  [04] LINKED_STACK.SYS ... LOADED',            cls: 'text-green-neon' },
  { t: 2060, text: '  [05..13] ................ ALL LOADED',        cls: 'text-green-neon' },
  { t: 2220, text: 'ALL SYSTEMS NOMINAL. WELCOME ' + name,          cls: 'text-green-neon' },
  { t: 2420, text: 'ENTERING DIRECTORY ...',                         cls: 'text-amber-neon' },
]

export default function BootScreen() {
  const { setScreen, userName, soundOn } = useApp()
  const containerRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const ls = lines(userName)
    ls.forEach((ln, i) => {
      const tid = window.setTimeout(() => {
        if (soundOn) Sound.click()
        const d = document.createElement('div')
        d.className = `font-mono text-xs tracking-wide leading-loose ${ln.cls}`
        d.textContent = ln.text
        containerRef.current?.appendChild(d)
        containerRef.current?.scrollTo(0, 999999)
        if (i === ls.length - 1) {
          window.setTimeout(() => setScreen('modules'), 500)
        }
      }, ln.t)
      timers.current.push(tid)
    })
    return () => timers.current.forEach(clearTimeout)
  }, [])

  return (
    <div className="w-full h-screen bg-terminal-bg p-8 overflow-hidden flex flex-col">
      <div ref={containerRef} className="flex-1 overflow-auto" />
      <span className="inline-block w-2 h-3.5 bg-green-neon animate-blink mt-1" />
    </div>
  )
}
