import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  themeConfig,
  type DesignSystemConfig,
  type ThemeMode,
} from '@/config/theme.config'
import { ThemeContext, type ThemeContextValue } from '@/hooks/use-theme'
import { applyDesignSystemConfig, applyThemeMode } from '@/lib/theme'

const MODE_STORAGE_KEY = 'seba-theme-mode'

function readInitialMode(defaultMode: ThemeMode): ThemeMode {
  if (typeof window === 'undefined') return defaultMode
  const stored = window.localStorage.getItem(MODE_STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') {
    return stored
  }
  return defaultMode
}

export function ThemeProvider({
  children,
  config = themeConfig,
}: {
  children: ReactNode
  config?: DesignSystemConfig
}) {
  const [mode, setMode] = useState<ThemeMode>(() =>
    readInitialMode(config.defaultMode)
  )

  useEffect(() => {
    applyDesignSystemConfig(config)
  }, [config])

  useEffect(() => {
    applyThemeMode(mode)
    window.localStorage.setItem(MODE_STORAGE_KEY, mode)
  }, [mode])

  const value = useMemo<ThemeContextValue>(
    () => ({
      config,
      mode,
      setMode,
      toggleMode: () => setMode((prev) => (prev === 'light' ? 'dark' : 'light')),
    }),
    [config, mode]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
