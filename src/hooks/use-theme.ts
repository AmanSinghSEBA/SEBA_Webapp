import { createContext, useContext } from 'react'
import type { DesignSystemConfig, ThemeMode } from '@/config/theme.config'

export interface ThemeContextValue {
  config: DesignSystemConfig
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
  toggleMode: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}
