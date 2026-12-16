import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createCatalogProduct,
  deleteCatalogProduct,
  fetchCatalogProducts,
  getApiBaseUrl,
  updateCatalogProduct,
  uploadProductMedia,
  type CreateCatalogProductPayload,
  type UpdateCatalogProductPayload,
} from '@/lib/api'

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

export function useCreateProductMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateCatalogProductPayload) =>
      createCatalogProduct(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CATALOG_PRODUCTS_QUERY_KEY })
    },
  })
}

export function useUpdateProductMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: UpdateCatalogProductPayload
    }) => updateCatalogProduct(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CATALOG_PRODUCTS_QUERY_KEY })
    },
  })
}

export function useDeleteProductMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteCatalogProduct(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CATALOG_PRODUCTS_QUERY_KEY })
    },
  })
}

export function useUploadMediaMutation() {
  return useMutation({
    mutationFn: ({ file, productId }: { file: File; productId?: string }) =>
      uploadProductMedia(file, productId),
  })
}
