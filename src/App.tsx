import { useEffect } from 'react'
import { AppProvider, useApp } from '@/context/AppContext'
import SplashScreen      from '@/components/screens/SplashScreen'
import BootScreen        from '@/components/screens/BootScreen'
import ModuleSelector    from '@/components/screens/ModuleSelector'
import VisualizerLayout  from '@/components/visualizer/VisualizerLayout'

function Router() {
  const { screen } = useApp()

  /* Request fullscreen after boot for immersive experience */
  useEffect(() => {
    if (screen === 'modules') {
      const el = document.documentElement
      if (el.requestFullscreen && !document.fullscreenElement) {
        el.requestFullscreen().catch(() => {/* user may deny, that's fine */})
      }
    }
  }, [screen])

  switch (screen) {
    case 'splash':     return <SplashScreen />
    case 'boot':       return <BootScreen />
    case 'modules':    return <ModuleSelector />
    case 'visualizer': return <VisualizerLayout />
    default:           return <SplashScreen />
  }
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  )
}
