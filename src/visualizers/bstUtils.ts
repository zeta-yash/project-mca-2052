// Shared BST utilities
export interface BSTNode {
  val: number
  left?: BSTNode
  right?: BSTNode
}

export function bstInsert(root: BSTNode | undefined, val: number): BSTNode {
  if (!root) return { val }
  if (val < root.val) return { ...root, left: bstInsert(root.left, val) }
  if (val > root.val) return { ...root, right: bstInsert(root.right, val) }
  return root
}

export function bstSearch(root: BSTNode | undefined, val: number): boolean {
  if (!root) return false
  if (root.val === val) return true
  return val < root.val ? bstSearch(root.left, val) : bstSearch(root.right, val)
}

function minNode(node: BSTNode): BSTNode {
  return node.left ? minNode(node.left) : node
}

export function bstDelete(root: BSTNode | undefined, val: number): BSTNode | undefined {
  if (!root) return undefined
  if (val < root.val) return { ...root, left: bstDelete(root.left, val) }
  if (val > root.val) return { ...root, right: bstDelete(root.right, val) }
  if (!root.left) return root.right
  if (!root.right) return root.left
  const s = minNode(root.right)
  return { val: s.val, left: root.left, right: bstDelete(root.right, s.val) }
}

interface NodePos { val: number; x: number; y: number }
interface EdgePos  { x1: number; y1: number; x2: number; y2: number }

export function getBSTLayout(root?: BSTNode): { nodes: NodePos[]; edges: EdgePos[] } {
  const nodes: NodePos[] = []
  const edges: EdgePos[] = []
  function visit(n: BSTNode | undefined, x: number, y: number, spread: number) {
    if (!n) return
    nodes.push({ val: n.val, x, y })
    if (n.left)  { edges.push({ x1: x, y1: y, x2: x - spread, y2: y + 54 }); visit(n.left,  x - spread, y + 54, spread * 0.52) }
    if (n.right) { edges.push({ x1: x, y1: y, x2: x + spread, y2: y + 54 }); visit(n.right, x + spread, y + 54, spread * 0.52) }
  }
  visit(root, 200, 28, 88)
  return { nodes, edges }
}

export function inorder(root?: BSTNode): number[] {
  if (!root) return []
  return [...inorder(root.left), root.val, ...inorder(root.right)]
}
export function preorder(root?: BSTNode): number[] {
  if (!root) return []
  return [root.val, ...preorder(root.left), ...preorder(root.right)]
}
export function postorder(root?: BSTNode): number[] {
  if (!root) return []
  return [...postorder(root.left), ...postorder(root.right), root.val]
}
