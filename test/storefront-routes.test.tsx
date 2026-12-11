import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '@/App'
import { ThemeProvider } from '@/components/theme-provider'
import { BEST_SELLER_PRODUCTS } from '@/data/storefront'
import * as api from '@/lib/api'
import { useCartStore } from '@/stores/cart-store'
import { useStorefrontUiStore } from '@/stores/ui-store'

function renderApp(initialEntries: string[] = ['/']) {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={initialEntries}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('Storefront routes & Zustand integration', () => {
  beforeEach(() => {
    vi.spyOn(api, 'getApiBaseUrl').mockReturnValue('')
    useCartStore.setState({
      items: [{ product: BEST_SELLER_PRODUCTS[0], quantity: 1 }],
    })
    useStorefrontUiStore.setState({
      activeCollectionTab: 'all',
      mobileMenuOpen: false,
      searchOpen: false,
      bagOpen: false,
    })
  })

  it('updates header bag count when adding a product via Zustand', () => {
    renderApp(['/'])

    const bagCount = document.getElementById('bag-count')
    expect(bagCount?.textContent).toBe('1')

    const addButtons = screen.getAllByRole('button', { name: 'Add to Bag' })
    fireEvent.click(addButtons[0])

    expect(bagCount?.textContent).toBe('2')
  })

  it('renders /design-system route directly', () => {
    renderApp(['/design-system'])

    expect(
      screen.getByRole('heading', { name: 'SEBA Atelier' })
    ).toBeInTheDocument()
  })
})
