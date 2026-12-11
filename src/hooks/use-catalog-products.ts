import { useQuery } from '@tanstack/react-query'
import { fetchCatalogProducts, getApiBaseUrl } from '@/lib/api'

export const CATALOG_PRODUCTS_QUERY_KEY = ['catalog', 'products'] as const

export function useCatalogProducts() {
  const isConfigured = Boolean(getApiBaseUrl())

  const query = useQuery({
    queryKey: CATALOG_PRODUCTS_QUERY_KEY,
    queryFn: ({ signal }) => fetchCatalogProducts(signal),
    enabled: isConfigured,
  })

  return {
    ...query,
    isConfigured,
  }
}
