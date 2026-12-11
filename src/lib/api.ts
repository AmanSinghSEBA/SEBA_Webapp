export type ApiFragranceFormat = 'edp' | 'extrait' | 'attar' | 'gift-box'
export type ApiFragranceCategory = 'him' | 'her' | 'attar'

export interface CatalogProductDto {
  id: string
  title: string
  format: ApiFragranceFormat
  concentrationTag: string
  notes: string
  priceInr: number
  mrpInr: number
  categories: readonly ApiFragranceCategory[]
  inStock: boolean
}

interface CatalogProductsResponse {
  ok: boolean
  items: CatalogProductDto[]
  total: number
}

export class ApiNotConfiguredError extends Error {
  constructor() {
    super('VITE_API_BASE_URL is not configured.')
    this.name = 'ApiNotConfiguredError'
  }
}

export function getApiBaseUrl(): string {
  const raw = import.meta.env.VITE_API_BASE_URL
  return typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : ''
}

export async function fetchCatalogProducts(
  signal?: AbortSignal
): Promise<CatalogProductDto[]> {
  const baseUrl = getApiBaseUrl()
  if (!baseUrl) {
    throw new ApiNotConfiguredError()
  }

  const response = await fetch(`${baseUrl}/api/v1/catalog/products`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Catalog API request failed (${response.status}).`)
  }

  const data = (await response.json()) as Partial<CatalogProductsResponse>
  if (!data.ok || !Array.isArray(data.items)) {
    throw new Error('Unexpected response format from catalog API.')
  }

  return data.items
}
