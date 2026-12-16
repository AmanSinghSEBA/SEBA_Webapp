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
  imageKey?: string | null
  createdAt?: string
  updatedAt?: string
}

export interface CreateCatalogProductPayload {
  id: string
  title: string
  format: ApiFragranceFormat
  concentrationTag: string
  notes: string
  priceInr: number
  mrpInr: number
  categories: readonly ApiFragranceCategory[]
  inStock: boolean
  imageKey?: string | null
}

export type UpdateCatalogProductPayload = Partial<
  Omit<CreateCatalogProductPayload, 'id'>
>

export interface MediaUploadResult {
  key: string
  url: string
  contentType: string
  size: number
}

interface ApiErrorBody {
  ok?: boolean
  error?: {
    code?: string
    message?: string
  }
}

interface CatalogProductsResponse {
  ok: boolean
  items: CatalogProductDto[]
  total: number
}

interface CatalogProductItemResponse {
  ok: boolean
  item: CatalogProductDto
}

interface DeleteProductResponse {
  ok: boolean
  deletedId: string
}

interface UploadMediaResponse extends MediaUploadResult {
  ok: boolean
}

export class ApiNotConfiguredError extends Error {
  constructor() {
    super('VITE_API_BASE_URL is not configured.')
    this.name = 'ApiNotConfiguredError'
  }
}

export class ApiRequestError extends Error {
  readonly status: number
  readonly code?: string

  constructor(message: string, status: number, code?: string) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
    this.code = code
  }
}

export function getApiBaseUrl(): string {
  const raw = import.meta.env.VITE_API_BASE_URL
  return typeof raw === 'string' ? raw.trim().replace(/\/+$/, '') : ''
}

export function getMediaUrl(imageKey?: string | null): string | null {
  const baseUrl = getApiBaseUrl()
  if (!baseUrl || !imageKey) return null
  const cleanKey = imageKey.replace(/^\/+/, '')
  return cleanKey ? `${baseUrl}/api/v1/media/${cleanKey}` : null
}

async function parseErrorMessage(
  response: Response,
  fallback: string
): Promise<{ message: string; code?: string }> {
  try {
    const body = (await response.json()) as ApiErrorBody
    if (body?.error?.message) {
      return {
        message: body.error.message,
        code: body.error.code,
      }
    }
  } catch {
    // Non-JSON error response; fall back to status message
  }
  return { message: `${fallback} (${response.status}).` }
}

async function requestJson<T>(
  path: string,
  init: RequestInit,
  fallbackError: string
): Promise<T> {
  const baseUrl = getApiBaseUrl()
  if (!baseUrl) {
    throw new ApiNotConfiguredError()
  }

  const response = await fetch(`${baseUrl}${path}`, init)
  if (!response.ok) {
    const parsed = await parseErrorMessage(response, fallbackError)
    throw new ApiRequestError(parsed.message, response.status, parsed.code)
  }

  return (await response.json()) as T
}

export async function fetchCatalogProducts(
  signal?: AbortSignal
): Promise<CatalogProductDto[]> {
  const data = await requestJson<Partial<CatalogProductsResponse>>(
    '/api/v1/catalog/products',
    {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    },
    'Catalog API request failed'
  )

  if (!data.ok || !Array.isArray(data.items)) {
    throw new Error('Unexpected response format from catalog API.')
  }

  return data.items
}

export async function createCatalogProduct(
  payload: CreateCatalogProductPayload
): Promise<CatalogProductDto> {
  const data = await requestJson<Partial<CatalogProductItemResponse>>(
    '/api/v1/catalog/products',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    },
    'Failed to create product'
  )

  if (!data.ok || !data.item) {
    throw new Error('Unexpected response format when creating product.')
  }

  return data.item
}

export async function updateCatalogProduct(
  id: string,
  payload: UpdateCatalogProductPayload
): Promise<CatalogProductDto> {
  const data = await requestJson<Partial<CatalogProductItemResponse>>(
    `/api/v1/catalog/products/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    },
    'Failed to update product'
  )

  if (!data.ok || !data.item) {
    throw new Error('Unexpected response format when updating product.')
  }

  return data.item
}

export async function deleteCatalogProduct(
  id: string
): Promise<{ deletedId: string }> {
  const data = await requestJson<Partial<DeleteProductResponse>>(
    `/api/v1/catalog/products/${encodeURIComponent(id)}`,
    {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
    },
    'Failed to delete product'
  )

  if (!data.ok || !data.deletedId) {
    throw new Error('Unexpected response format when deleting product.')
  }

  return { deletedId: data.deletedId }
}

export async function uploadProductMedia(
  file: File,
  productId?: string
): Promise<MediaUploadResult> {
  const formData = new FormData()
  formData.append('file', file)
  if (productId && /^[a-z0-9-]+$/.test(productId)) {
    formData.append('productId', productId)
  }

  const data = await requestJson<Partial<UploadMediaResponse>>(
    '/api/v1/media/upload',
    {
      method: 'POST',
      body: formData,
    },
    'Failed to upload product image'
  )

  if (!data.ok || !data.key || !data.url || !data.contentType) {
    throw new Error('Unexpected response format from media upload API.')
  }

  return {
    key: data.key,
    url: data.url,
    contentType: data.contentType,
    size: data.size ?? file.size,
  }
}

export async function deleteProductMedia(key: string): Promise<void> {
  const cleanKey = key.replace(/^\/+/, '')
  if (!cleanKey) return

  await requestJson<{ ok: boolean }>(
    `/api/v1/media/${cleanKey}`,
    {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
    },
    'Failed to delete product image'
  )
}
