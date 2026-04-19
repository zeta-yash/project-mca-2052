/// <reference types="vite/client" />

// Teach TypeScript about Vite's ?raw query — used to import .c files as strings
declare module '*.c?raw' {
  const content: string
  export default content
}

declare module '*.txt?raw' {
  const content: string
  export default content
}
