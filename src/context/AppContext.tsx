import React, { createContext, useContext, useState, useCallback } from 'react'
import type { Screen, ModuleId, AppState } from '@/types'

interface AppCtx extends AppState {
  setScreen: (s: Screen) => void
  setModule: (id: ModuleId) => void
  setUser: (name: string, roll: string) => void
  toggleSound: () => void
  setLanguage: (l: 'c' | 'cpp') => void
}

const Ctx = createContext<AppCtx | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    screen: 'splash',
    selectedModule: null,
    userName: '',
    rollNo: '',
    soundOn: true,
    language: 'c',
  })

  const setScreen    = useCallback((s: Screen)            => setState(p => ({ ...p, screen: s })), [])
  const setModule    = useCallback((id: ModuleId)         => setState(p => ({ ...p, selectedModule: id })), [])
  const setUser      = useCallback((name: string, roll: string) => setState(p => ({ ...p, userName: name, rollNo: roll })), [])
  const toggleSound  = useCallback(()                     => setState(p => ({ ...p, soundOn: !p.soundOn })), [])
  const setLanguage  = useCallback((l: 'c' | 'cpp')       => setState(p => ({ ...p, language: l })), [])

  return (
    <Ctx.Provider value={{ ...state, setScreen, setModule, setUser, toggleSound, setLanguage }}>
      {children}
    </Ctx.Provider>
  )
}

export function useApp(): AppCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be inside AppProvider')
  return ctx
}
