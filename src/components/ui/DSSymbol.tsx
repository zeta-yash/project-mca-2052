import type { SymbolType } from '@/types'

interface Props {
  type: SymbolType
  size?: 'sm' | 'md'
}

const stroke = '#1a5c0a'
const w1 = 1

export default function DSSymbol({ type, size = 'md' }: Props) {
  const scale = size === 'sm' ? 0.75 : 1

  switch (type) {
    case 'arr':
      return (
        <svg width={52 * scale} height={18 * scale} viewBox="0 0 52 18">
          {[0,13,26,39].map(x => <rect key={x} x={x+1} y={1} width={10} height={16} fill="none" stroke={stroke} strokeWidth={w1}/>)}
        </svg>
      )
    case 'sll':
      return (
        <svg width={68 * scale} height={18 * scale} viewBox="0 0 68 18">
          <circle cx={8}  cy={9} r={7} fill="none" stroke={stroke} strokeWidth={w1}/>
          <line x1={15} y1={9} x2={22} y2={9} stroke={stroke} strokeWidth={w1}/>
          <polygon points="22,6 28,9 22,12" fill={stroke}/>
          <circle cx={35} cy={9} r={7} fill="none" stroke={stroke} strokeWidth={w1}/>
          <line x1={42} y1={9} x2={49} y2={9} stroke={stroke} strokeWidth={w1}/>
          <polygon points="49,6 55,9 49,12" fill={stroke}/>
          <circle cx={62} cy={9} r={7} fill="none" stroke={stroke} strokeWidth={w1}/>
        </svg>
      )
    case 'stk':
      return (
        <svg width={24 * scale} height={18 * scale} viewBox="0 0 24 18">
          {[1,7,13].map(y => <rect key={y} x={2} y={y} width={20} height={4} fill="none" stroke={stroke} strokeWidth={w1}/>)}
        </svg>
      )
    case 'que':
      return (
        <svg width={52 * scale} height={14 * scale} viewBox="0 0 52 14">
          {[1,14,27,40].map(x => <rect key={x} x={x} y={1} width={11} height={12} fill="none" stroke={stroke} strokeWidth={w1}/>)}
        </svg>
      )
    case 'dll':
      return (
        <svg width={68 * scale} height={18 * scale} viewBox="0 0 68 18">
          {[8, 34, 60].map(cx => <circle key={cx} cx={cx} cy={9} r={7} fill="none" stroke={stroke} strokeWidth={w1}/>)}
          {[15, 41].map(x => (
            <g key={x}>
              <line x1={x} y1={7} x2={x+6} y2={7} stroke={stroke} strokeWidth={w1}/>
              <polygon points={`${x+6},4 ${x+12},7 ${x+6},10`} fill={stroke}/>
              <line x1={x+6} y1={11} x2={x} y2={11} stroke={stroke} strokeWidth={w1}/>
              <polygon points={`${x},8 ${x-6},11 ${x},14`} fill={stroke}/>
            </g>
          ))}
        </svg>
      )
    case 'bst':
      return (
        <svg width={44 * scale} height={28 * scale} viewBox="0 0 44 28">
          <circle cx={22} cy={5}  r={4} fill="none" stroke={stroke} strokeWidth={w1}/>
          <line x1={18} y1={8}  x2={10} y2={18} stroke={stroke} strokeWidth={w1}/>
          <line x1={26} y1={8}  x2={34} y2={18} stroke={stroke} strokeWidth={w1}/>
          <circle cx={10} cy={22} r={4} fill="none" stroke={stroke} strokeWidth={w1}/>
          <circle cx={34} cy={22} r={4} fill="none" stroke={stroke} strokeWidth={w1}/>
        </svg>
      )
    case 'sort':
      return (
        <svg width={36 * scale} height={18 * scale} viewBox="0 0 36 18">
          <rect x={1}  y={10} width={6} height={8} fill="none" stroke={stroke} strokeWidth={w1}/>
          <rect x={9}  y={6}  width={6} height={12} fill="none" stroke={stroke} strokeWidth={w1}/>
          <rect x={17} y={2}  width={6} height={16} fill="none" stroke={stroke} strokeWidth={w1}/>
          <rect x={25} y={4}  width={6} height={14} fill="none" stroke={stroke} strokeWidth={w1}/>
        </svg>
      )
    case 'srch':
      return (
        <svg width={22 * scale} height={22 * scale} viewBox="0 0 22 22">
          <circle cx={9} cy={9} r={7} fill="none" stroke={stroke} strokeWidth={w1}/>
          <line x1={14} y1={14} x2={21} y2={21} stroke={stroke} strokeWidth={1.5}/>
        </svg>
      )
    case 'grph':
      return (
        <svg width={44 * scale} height={28 * scale} viewBox="0 0 44 28">
          <circle cx={8}  cy={20} r={4} fill="none" stroke={stroke} strokeWidth={w1}/>
          <circle cx={22} cy={6}  r={4} fill="none" stroke={stroke} strokeWidth={w1}/>
          <circle cx={36} cy={20} r={4} fill="none" stroke={stroke} strokeWidth={w1}/>
          <line x1={11} y1={17} x2={19} y2={9}  stroke={stroke} strokeWidth={w1}/>
          <line x1={25} y1={9}  x2={33} y2={17} stroke={stroke} strokeWidth={w1}/>
          <line x1={12} y1={20} x2={32} y2={20} stroke={stroke} strokeWidth={w1}/>
        </svg>
      )
    case 'poly':
      return (
        <svg width={36 * scale} height={18 * scale} viewBox="0 0 36 18">
          <text x={0} y={14} fontSize={13} fill={stroke} fontFamily="Courier Prime, monospace">x^n</text>
        </svg>
      )
    default:
      return null
  }
}
