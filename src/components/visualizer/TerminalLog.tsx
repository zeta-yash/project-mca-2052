import { useEffect, useRef } from 'react'

export interface LogLine {
  id: number
  html: string
}

interface Props {
  lines: LogLine[]
}

export default function TerminalLog({ lines }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight
  }, [lines])

  return (
    <div className="flex flex-col h-full">
      <div className="font-vt text-base tracking-[3px] text-green-neon border-b border-terminal-border pb-1.5 mb-2 flex-shrink-0">
        // TERMINAL
      </div>
      <div ref={ref} className="flex-1 overflow-auto space-y-0.5">
        {lines.map(l => (
          <div
            key={l.id}
            className="font-mono text-[10px] text-green-dim leading-relaxed"
            dangerouslySetInnerHTML={{ __html: '> ' + l.html }}
          />
        ))}
        {lines.length === 0 && (
          <div className="font-mono text-[10px] text-green-dim">
            {'> '}<span className="animate-blink inline-block w-1.5 h-3 bg-green-dim" />
          </div>
        )}
      </div>
    </div>
  )
}
