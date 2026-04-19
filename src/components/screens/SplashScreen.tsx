import { useEffect, useRef, useState } from 'react'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'

export default function SplashScreen() {
  const { setScreen, setUser, soundOn } = useApp()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [name, setName] = useState('')
  const [roll, setRoll] = useState('')

  /* Matrix rain */
  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    const ctx = c.getContext('2d')!
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789><[]{}|#$%&*01'
    let drops: number[] = []
    const init = () => { drops = Array(Math.floor(c.width / 14)).fill(1) }
    init()
    window.addEventListener('resize', init)
    const id = setInterval(() => {
      ctx.fillStyle = 'rgba(1,8,1,0.07)'
      ctx.fillRect(0, 0, c.width, c.height)
      ctx.fillStyle = '#1a5c0a'
      ctx.font = '12px Share Tech Mono'
      drops.forEach((y, i) => {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 14, y * 14)
        if (y * 14 > c.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      })
    }, 55)
    return () => { clearInterval(id); window.removeEventListener('resize', resize); window.removeEventListener('resize', init) }
  }, [])

  function boot() {
    if (soundOn) Sound.boot()
    setUser(name.toUpperCase() || 'OPERATOR', roll.toUpperCase() || '----')
    setScreen('boot')
  }

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-terminal-bg">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <p className="font-mono text-[10px] tracking-[4px] text-green-dim mb-8 leading-loose">
          CHHATRAPATI SHAHU JI MAHARAJ UNIVERSITY &nbsp;|&nbsp; KANPUR (UP)<br/>
          DEPT. OF COMPUTER APPLICATION &nbsp;|&nbsp; MCA II SEM &nbsp;|&nbsp; 2026
        </p>
        <h1 className="font-vt text-[clamp(52px,10vw,90px)] text-green-neon tracking-[8px] leading-none mb-1"
            style={{ textShadow: '0 0 30px rgba(57,255,20,0.35)' }}>
          MCA 2052
        </h1>
        <p className="font-vt text-[clamp(16px,3vw,22px)] text-green-dim tracking-[12px] mb-2">
          DATA STRUCTURES LAB
        </p>
        <p className="font-mono text-[10px] tracking-[3px] text-green-dim mb-10">
          SUBMITTED TO: PROF. RABINS PORWAL &nbsp;|&nbsp; MR. OMKAR AGRAHARI
        </p>

        {/* Name/Roll fields */}
        <div className="flex gap-3 mb-5 flex-wrap justify-center">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && boot()}
            placeholder="YOUR NAME"
            maxLength={24}
            className="bg-transparent border-b border-green-dim text-green-neon font-mono text-xs
              px-1 py-1.5 w-44 outline-none tracking-widest placeholder-green-dim
              focus:border-green-neon"
          />
          <input
            value={roll}
            onChange={e => setRoll(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && boot()}
            placeholder="ROLL NO."
            maxLength={12}
            className="bg-transparent border-b border-green-dim text-green-neon font-mono text-xs
              px-1 py-1.5 w-28 outline-none tracking-widest placeholder-green-dim
              focus:border-green-neon"
          />
        </div>

        <button
          onClick={boot}
          className="font-vt text-xl tracking-[4px] text-green-neon border border-green-dim
            px-8 py-2.5 bg-transparent cursor-pointer transition-all duration-150
            hover:bg-green-neon hover:text-terminal-bg hover:border-green-neon"
        >
          [ BOOT SYSTEM ]
        </button>
      </div>

      <p className="absolute bottom-3 font-mono text-[10px] tracking-[3px] text-green-dim z-10 text-center w-full">
        VER 2052.2 // CRT PHOSPHOR ACTIVE // PRESS ENTER OR CLICK TO BOOT
      </p>
    </div>
  )
}
