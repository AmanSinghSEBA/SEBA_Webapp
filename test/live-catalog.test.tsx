import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LiveCatalogSection } from '@/components/storefront/live-catalog-section'
import { ThemeProvider } from '@/components/theme-provider'
import * as api from '@/lib/api'

function renderWithProviders() {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

  return render(
    <QueryClientProvider client={client}>
      <ThemeProvider>
        <LiveCatalogSection />
      </ThemeProvider>
    </QueryClientProvider>
  )
}

describe('LiveCatalogSection', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows unconfigured notice when VITE_API_BASE_URL is empty', () => {
    vi.spyOn(api, 'getApiBaseUrl').mockReturnValue('')
    renderWithProviders()

    expect(
      screen.getByText('API base URL is not configured')
    ).toBeInTheDocument()
  })

  it('renders fetched catalog products from API', async () => {
    vi.spyOn(api, 'getApiBaseUrl').mockReturnValue('https://api.example.com')
    vi.spyOn(api, 'fetchCatalogProducts').mockResolvedValue([
      {
        id: 'sovereign-oud',
        title: 'Sovereign Oud',
        format: 'extrait',
        concentrationTag: '30% EXTRAIT · 100ML',
        notes: 'Saffron · Agarwood · Amber',
        priceInr: 899,
        mrpInr: 1599,
        categories: ['him'],
        inStock: true,
      },
    ])

    renderWithProviders()

    expect(await screen.findByText('Sovereign Oud')).toBeInTheDocument()
    expect(screen.getByText('In Stock')).toBeInTheDocument()
    expect(screen.getByText('₹899')).toBeInTheDocument()
  })
})
