import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '@/App'
import { ThemeProvider } from '@/components/theme-provider'
import * as api from '@/lib/api'
import * as imageConvert from '@/lib/image-convert'

function renderAdminApp() {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={['/admin']}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('AdminPage (/admin CRUD + WebP media)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it('shows configuration notice when VITE_API_BASE_URL is missing', () => {
    vi.stubEnv('VITE_API_BASE_URL', '')
    renderAdminApp()

    expect(
      screen.getByText('API base URL is not configured')
    ).toBeInTheDocument()
  })

  it('renders inventory, converts uploaded image to WebP, and creates a product', async () => {
    vi.stubEnv('VITE_API_BASE_URL', 'http://localhost:8787')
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
        imageKey: 'products/sovereign-oud/hero.webp',
      },
    ])

    const webpFile = new File([new Uint8Array([1, 2, 3])], 'vetiver.webp', {
      type: 'image/webp',
    })
    vi.spyOn(imageConvert, 'convertImageToWebp').mockResolvedValue({
      file: webpFile,
      width: 900,
      height: 1200,
      originalSize: 204800,
      convertedSize: 45120,
      format: 'image/webp',
    })

    const uploadSpy = vi
      .spyOn(api, 'uploadProductMedia')
      .mockResolvedValue({
        key: 'products/midnight-vetiver/abc.webp',
        url: '/api/v1/media/products/midnight-vetiver/abc.webp',
        contentType: 'image/webp',
        size: 45120,
      })

    const createSpy = vi
      .spyOn(api, 'createCatalogProduct')
      .mockResolvedValue({
        id: 'midnight-vetiver',
        title: 'Midnight Vetiver',
        format: 'extrait',
        concentrationTag: '30% EXTRAIT · 100ML',
        notes: 'Haitian Vetiver · Black Pepper',
        priceInr: 849,
        mrpInr: 1499,
        categories: ['him'],
        inStock: true,
        imageKey: 'products/midnight-vetiver/abc.webp',
      })

    renderAdminApp()

    expect(await screen.findByText('Sovereign Oud')).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Sovereign Oud' })
    ).toHaveAttribute(
      'src',
      'http://localhost:8787/api/v1/media/products/sovereign-oud/hero.webp'
    )

    fireEvent.change(screen.getByPlaceholderText('Midnight Vetiver'), {
      target: { value: 'Midnight Vetiver' },
    })
    fireEvent.change(
      screen.getByPlaceholderText('Haitian Vetiver · Black Pepper · Atlas Cedar'),
      { target: { value: 'Haitian Vetiver · Black Pepper' } }
    )

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement
    const pngFile = new File([new Uint8Array([9, 8, 7])], 'vetiver.png', {
      type: 'image/png',
    })
    fireEvent.change(fileInput, { target: { files: [pngFile] } })

    expect(await screen.findByText('READY AS WEBP')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Create Product' }))

    await waitFor(() => {
      expect(uploadSpy).toHaveBeenCalledWith(webpFile, 'midnight-vetiver')
      expect(createSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'midnight-vetiver',
          title: 'Midnight Vetiver',
          imageKey: 'products/midnight-vetiver/abc.webp',
        })
      )
    })

    expect(
      await screen.findByText(/Created "Midnight Vetiver"/)
    ).toBeInTheDocument()
  })

  it('toggles stock status and deletes a product', async () => {
    vi.stubEnv('VITE_API_BASE_URL', 'http://localhost:8787')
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
        imageKey: null,
      },
    ])

    const updateSpy = vi
      .spyOn(api, 'updateCatalogProduct')
      .mockResolvedValue({
        id: 'sovereign-oud',
        title: 'Sovereign Oud',
        format: 'extrait',
        concentrationTag: '30% EXTRAIT · 100ML',
        notes: 'Saffron · Agarwood · Amber',
        priceInr: 899,
        mrpInr: 1599,
        categories: ['him'],
        inStock: false,
        imageKey: null,
      })

    const deleteSpy = vi
      .spyOn(api, 'deleteCatalogProduct')
      .mockResolvedValue({ deletedId: 'sovereign-oud' })

    renderAdminApp()

    const toggleButton = await screen.findByRole('button', { name: 'Mark Out' })
    fireEvent.click(toggleButton)

    await waitFor(() => {
      expect(updateSpy).toHaveBeenCalledWith('sovereign-oud', { inStock: false })
    })

    fireEvent.click(
      screen.getByRole('button', { name: 'Delete Sovereign Oud' })
    )
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))

    await waitFor(() => {
      expect(deleteSpy).toHaveBeenCalledWith('sovereign-oud')
    })
  })
})
