/**
 * Programs Loader
 *
 * Each program is imported as a raw string via Vite's ?raw query.
 * To replace a program: overwrite the corresponding .c file in src/programs/
 * Strict naming: NN_FILENAME.c  (see README.md in this folder)
 */

import p01 from './01_ARRAY.c?raw'
import p02 from './02_SINGLY_LL.c?raw'
import p03 from './03_STATIC_STACK.c?raw'
import p04 from './04_LINKED_STACK.c?raw'
import p05 from './05_CIRC_QUEUE.c?raw'
import p06 from './06_LINEAR_QUEUE.c?raw'
import p07 from './07_DOUBLY_LL.c?raw'
import p08 from './08_POLYNOMIAL.c?raw'
import p09 from './09_BST_TRAVERSAL.c?raw'
import p10 from './10_SEARCHING.c?raw'
import p11 from './11_BST_OPS.c?raw'
import p12 from './12_SORTING.c?raw'
import p13 from './13_GRAPH.c?raw'

import type { ModuleId } from '@/types'

export const PROGRAMS: Record<ModuleId, string> = {
  array:        p01,
  singly_ll:    p02,
  static_stack: p03,
  linked_stack: p04,
  circ_queue:   p05,
  linear_queue: p06,
  doubly_ll:    p07,
  polynomial:   p08,
  bst_traversal:p09,
  searching:    p10,
  bst_ops:      p11,
  sorting:      p12,
  graph:        p13,
}
