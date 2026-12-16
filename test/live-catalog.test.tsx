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
    vi.unstubAllEnvs()
  })

  it('shows unconfigured notice when VITE_API_BASE_URL is empty', () => {
    vi.stubEnv('VITE_API_BASE_URL', '')
    renderWithProviders()

    expect(
      screen.getByText('API base URL is not configured')
    ).toBeInTheDocument()
  })

  it('renders fetched catalog products from API', async () => {
    vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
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
        imageKey: 'products/sovereign-oud/sample.webp',
      },
    ])

    renderWithProviders()

    expect(await screen.findByText('Sovereign Oud')).toBeInTheDocument()
    expect(screen.getByText('In Stock')).toBeInTheDocument()
    expect(screen.getByText('₹899')).toBeInTheDocument()
    const img = screen.getByRole('img', { name: 'Sovereign Oud' })
    expect(img).toHaveAttribute(
      'src',
      'https://api.example.com/api/v1/media/products/sovereign-oud/sample.webp'
    )
  })
})
