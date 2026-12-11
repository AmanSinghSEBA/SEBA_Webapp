import { QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { ThemeProvider } from '@/components/theme-provider'
import { themeConfig } from '@/config/theme.config'
import { queryClient } from '@/lib/query-client'
import { applyDesignSystemConfig, applyThemeMode } from '@/lib/theme'
import './index.css'
import App from './App.tsx'

// Apply design system CSS variables and fonts synchronously before initial render
applyDesignSystemConfig(themeConfig)
applyThemeMode(themeConfig.defaultMode)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ThemeProvider config={themeConfig}>
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
)
