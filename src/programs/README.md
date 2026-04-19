# Programs Folder — MCA 2052

## STRICT NAMING CONVENTIONS

Each program file MUST follow this exact naming format:

```
NN_FILENAME.c
```

Where:
- `NN`       = two-digit program number (01, 02 ... 13)
- `FILENAME` = UPPERCASE name matching the module (see table below)
- `.c`       = always C source code

## Required Files

| File                   | Program Description                            |
|------------------------|------------------------------------------------|
| `01_ARRAY.c`           | Array operations — traverse, insert, delete, search, sort |
| `02_SINGLY_LL.c`       | Singly Linked List                             |
| `03_STATIC_STACK.c`    | Static Stack (array-based)                     |
| `04_LINKED_STACK.c`    | Linked Stack (linked list-based)               |
| `05_CIRC_QUEUE.c`      | Circular Queue (array-based)                   |
| `06_LINEAR_QUEUE.c`    | Linear Queue (linked list-based)               |
| `07_DOUBLY_LL.c`       | Doubly Linked List                             |
| `08_POLYNOMIAL.c`      | Polynomial using Linked List                   |
| `09_BST_TRAVERSAL.c`   | BST Traversals (pre/in/post order)             |
| `10_SEARCHING.c`       | Linear Search & Binary Search                  |
| `11_BST_OPS.c`         | BST Operations (insert, search, delete)        |
| `12_SORTING.c`         | All Sorting Algorithms                         |
| `13_GRAPH.c`           | Graph Traversal — DFS & BFS                    |

## Rules

1. Do NOT rename files — the app reads them by exact filename
2. Do NOT change the extension — only `.c` files are loaded
3. Do NOT add extra files — only the 13 listed above are recognised
4. Write standard C code — the app auto-converts to C++ using rule-based conversion
5. Use `#include<stdio.h>`, `printf`, `scanf`, `malloc`, `free`, `NULL` — NOT C++ syntax
6. Programs can be menu-based — the visualizer runs independently of the actual execution

## To replace a program

Simply overwrite the file with your own code. The app will reload on next visit.
