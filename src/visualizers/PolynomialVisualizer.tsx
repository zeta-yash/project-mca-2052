import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useApp } from '@/context/AppContext'
import { Sound } from '@/lib/sound'
import { TBtn, TInput } from '@/components/ui/Terminal'
import type { VisualizerProps } from './types'

interface Term { coeff: number; exp: number }

function polyToString(terms: Term[]): string {
  if (!terms.length) return '0'
  return terms
    .slice()
    .sort((a, b) => b.exp - a.exp)
    .map((t, i) => {
      const sign = t.coeff < 0 ? '-' : i > 0 ? '+' : ''
      const abs  = Math.abs(t.coeff)
      if (t.exp === 0) return `${sign}${abs}`
      if (t.exp === 1) return `${sign}${abs}x`
      return `${sign}${abs}x^${t.exp}`
    })
    .join(' ')
}

function addPolys(a: Term[], b: Term[]): Term[] {
  const map: Record<number, number> = {}
  ;[...a, ...b].forEach(({ coeff, exp }) => { map[exp] = (map[exp] ?? 0) + coeff })
  return Object.entries(map)
    .filter(([, c]) => c !== 0)
    .map(([e, c]) => ({ coeff: c, exp: Number(e) }))
    .sort((a, b) => b.exp - a.exp)
}

export default function PolynomialVisualizer({ addLog, updateMem }: VisualizerProps) {
  const { soundOn } = useApp()
  const [p1, setP1]       = useState<Term[]>([{ coeff: 3, exp: 2 }, { coeff: 2, exp: 1 }, { coeff: 1, exp: 0 }])
  const [p2, setP2]       = useState<Term[]>([{ coeff: 1, exp: 3 }, { coeff: -1, exp: 1 }, { coeff: 4, exp: 0 }])
  const [result, setResult] = useState<Term[] | null>(null)
  const [coeff, setCoeff] = useState('2')
  const [exp,   setExp]   = useState('3')
  const [target, setTarget] = useState<'p1' | 'p2'>('p1')

  function addTerm() {
    const c = parseInt(coeff), e = parseInt(exp)
    if (isNaN(c) || isNaN(e)) return
    if (soundOn) Sound.insert()
    const setter = target === 'p1' ? setP1 : setP2
    setter(prev => {
      const idx = prev.findIndex(t => t.exp === e)
      if (idx >= 0) {
        const n = [...prev]; n[idx] = { coeff: n[idx].coeff + c, exp: e }; return n
      }
      return [...prev, { coeff: c, exp: e }].sort((a, b) => b.exp - a.exp)
    })
    addLog(`<b>ADD TERM</b> ${c}x^${e} to P${target === 'p1' ? '1' : '2'}`)
    updateMem([
      { addr: '0xC000', val: c },
      { addr: '0xC004', val: e },
    ])
  }

  function compute() {
    if (soundOn) Sound.success()
    const r = addPolys(p1, p2)
    setResult(r)
    addLog(`<b>P1 + P2</b> = ${polyToString(r)}`)
  }

  const ops = document.getElementById('ops-portal')

  return (
    <>
      <div className="flex flex-col items-center gap-4 w-full px-6">
        <p className="font-mono text-[9px] tracking-[4px] text-green-dim">[ POLYNOMIAL LINKED LIST ]</p>
        {[{ label: 'P1', terms: p1 }, { label: 'P2', terms: p2 }].map(({ label, terms }) => (
          <div key={label} className="w-full border border-terminal-border p-2">
            <span className="font-vt text-sm text-green-dim mr-2">{label} =</span>
            <span className="font-vt text-base text-green-neon">{polyToString(terms)}</span>
          </div>
        ))}
        {result && (
          <div className="w-full border border-green-neon p-2">
            <span className="font-vt text-sm text-green-dim mr-2">P1 + P2 =</span>
            <span className="font-vt text-base text-amber-neon">{polyToString(result)}</span>
          </div>
        )}
      </div>

      {ops && createPortal(
        <div className="flex flex-wrap gap-2 items-center">
          <select
            value={target}
            onChange={e => setTarget(e.target.value as 'p1' | 'p2')}
            className="bg-terminal-bg2 border border-terminal-border text-green-neon font-mono text-xs px-2 py-1.5 outline-none"
          >
            <option value="p1">P1</option>
            <option value="p2">P2</option>
          </select>
          <TInput type="number" value={coeff} onChange={e => setCoeff(e.target.value)} placeholder="COEFF" className="w-16" />
          <TInput type="number" value={exp}   onChange={e => setExp(e.target.value)}   placeholder="EXP"   className="w-14" />
          <TBtn variant="primary" onClick={addTerm}>Add Term</TBtn>
          <TBtn onClick={() => { addLog(`<b>P1</b> = ${polyToString(p1)}`) }}>Display P1</TBtn>
          <TBtn onClick={() => { addLog(`<b>P2</b> = ${polyToString(p2)}`) }}>Display P2</TBtn>
          <TBtn variant="primary" onClick={compute}>P1 + P2</TBtn>
          <TBtn variant="danger" onClick={() => { setP1([]); setP2([]); setResult(null); addLog('Polynomials cleared.') }}>Clear</TBtn>
        </div>,
        ops
      )}
    </>
  )
}
