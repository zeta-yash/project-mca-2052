export type Screen = 'splash' | 'boot' | 'modules' | 'visualizer'

export type ModuleId =
  | 'array' | 'singly_ll' | 'static_stack' | 'linked_stack'
  | 'circ_queue' | 'linear_queue' | 'doubly_ll' | 'polynomial'
  | 'bst_traversal' | 'searching' | 'bst_ops' | 'sorting' | 'graph'

export type ModuleType = 'DS' | 'ALGO'

export interface Module {
  id: ModuleId
  num: string           // '01' .. '13'
  filename: string      // 'STATIC_STACK'  (no extension)
  short: string         // display name
  description: string
  operations: string[]
  type: ModuleType
  size: string
  symbol: SymbolType
}

export type SymbolType =
  | 'arr' | 'sll' | 'stk' | 'que' | 'dll'
  | 'bst' | 'sort' | 'srch' | 'grph' | 'poly'

export interface AppState {
  screen: Screen
  selectedModule: ModuleId | null
  userName: string
  rollNo: string
  soundOn: boolean
  language: 'c' | 'cpp'
}

export interface LogEntry {
  id: number
  html: string
  ts: number
}

export interface StackNode { value: number }
export interface BSTNode {
  value: number
  left?: BSTNode
  right?: BSTNode
}
export interface LLNode {
  value: number
  id: number
}
export interface QueueState {
  items: number[]
  front: number
  rear: number
  size: number
  capacity: number
}
export interface GraphNode { id: string; x: number; y: number }
export interface GraphEdge { from: string; to: string }
export interface PolyTerm { coeff: number; exp: number }
