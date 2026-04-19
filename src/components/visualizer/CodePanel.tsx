import { useState, useEffect } from 'react'
import { useApp } from '@/context/AppContext'
import { PROGRAMS } from '@/programs'
import { convert } from '@/lib/converter'
import { Sound } from '@/lib/sound'
import { PanelLabel } from '@/components/ui/Terminal'
import type { MemEntry } from '@/visualizers/types'

interface Props {
  memEntries?: MemEntry[]
}

export default function CodePanel({ memEntries = [] }: Props) {
  const { selectedModule, language, setLanguage, soundOn } = useApp()
  const [flashing, setFlashing] = useState(false)
  const [displayCode, setDisplayCode] = useState('')

  useEffect(() => {
    if (!selectedModule) return
    const raw = PROGRAMS[selectedModule] ?? '// No source loaded'
    setDisplayCode(language === 'c' ? raw : convert(raw, 'cpp'))
  }, [selectedModule, language])

  function switchLang(l: 'c' | 'cpp') {
    if (l === language) return
    if (soundOn) Sound.compile()
    setLanguage(l)
    setFlashing(true)
    setTimeout(() => setFlashing(false), 650)
  }

  return (
    <div
      className="flex flex-col border-r border-terminal-border"
      style={{ flex: '0 0 30%', minWidth: 0 }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-terminal-border flex-shrink-0">
        <span className="font-vt text-lg tracking-[3px] text-green-neon">SOURCE CODE</span>
        <div className="flex gap-1 ml-auto">
          {(['c', 'cpp'] as const).map(l => (
            <button
              key={l}
              onClick={() => switchLang(l)}
              className={`font-vt text-sm tracking-wide px-2.5 py-0.5 border cursor-pointer transition-all
                ${language === l
                  ? 'border-green-neon text-green-neon bg-green-dark'
                  : 'border-terminal-border text-green-dim hover:border-green-dim'
                }`}
            >
              [{l === 'c' ? 'C' : 'C++'}]
            </button>
          ))}
        </div>
      </div>

      {/* Code */}
      <div className="flex-1 overflow-auto px-3 py-2">
        <pre
          className={`font-code text-[10px] text-green-dim leading-relaxed whitespace-pre-wrap
            ${flashing ? 'animate-compile' : ''}`}
        >
          {displayCode}
        </pre>
      </div>

      {/* Memory map */}
      <div className="border-t border-terminal-border px-3 py-2 flex-shrink-0">
        <PanelLabel>// MEMORY MAP</PanelLabel>
        {memEntries.length === 0
          ? <p className="font-mono text-[9px] text-green-dim">NO DATA</p>
          : memEntries.slice(0, 8).map((e, i) => (
            <div key={i} className="flex justify-between font-mono text-[9px] py-[1px] border-b border-terminal-border last:border-none">
              <span className="font-code text-green-dim">{e.addr}</span>
              <span className={e.isNew ? 'text-amber-neon' : 'text-green-neon'}>{e.val}</span>
            </div>
          ))
        }
      </div>
    </div>
  )
}
