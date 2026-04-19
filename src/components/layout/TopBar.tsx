import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { formatUptime } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface Props {
  center?: React.ReactNode
  onTerminate?: () => void
  showTerminate?: boolean
}

export default function TopBar({ center, onTerminate, showTerminate = false }: Props) {
  const { userName, rollNo, soundOn, toggleSound } = useApp()
  const [uptime, setUptime] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setUptime(p => p + 1), 1000)
    return () => clearInterval(id)
  }, [])

  function handleSound() {
    toggleSound()
    if (!soundOn) Sound.blip()
  }

  return (
    <div className="h-8 flex items-center justify-between px-3 border-b border-terminal-border bg-terminal-bg2 flex-shrink-0 z-10">
      <span className="font-vt text-base tracking-[3px] text-green-neon">PROJECT MCA 2052</span>

      <div className="font-mono text-[10px] text-green-dim tracking-wide">
        {center ?? (
          <>
            OPERATOR: <span className="text-green-neon">{userName}</span>
            &nbsp;|&nbsp;
            ROLL: <span className="text-green-neon">{rollNo}</span>
            &nbsp;|&nbsp;
            UPTIME: <span className="text-green-neon">{formatUptime(uptime)}</span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] text-green-dim">
          SND: <span className="text-green-neon">{soundOn ? 'ON' : 'OFF'}</span>
        </span>
        <button
          onClick={handleSound}
          className="font-vt text-xs tracking-wide px-2 py-0.5 border border-terminal-border
            text-green-dim hover:border-green-dim hover:text-green-neon bg-transparent cursor-pointer transition-all"
        >
          {soundOn ? '[MUTE]' : '[UNMUTE]'}
        </button>
        {showTerminate && onTerminate && (
          <button
            onClick={onTerminate}
            className="font-vt text-xs tracking-wide px-2 py-0.5 border border-red-900
              text-red-neon hover:bg-red-neon hover:text-terminal-bg bg-transparent cursor-pointer transition-all"
          >
            TERMINATE
          </button>
        )}
      </div>
    </div>
  )
}
