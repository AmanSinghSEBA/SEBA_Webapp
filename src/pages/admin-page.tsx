import { useState } from 'react'
import {
  ArrowLeft,
  Image as ImageIcon,
  Moon,
  Pencil,
  RefreshCw,
  Sun,
  Trash2,
} from 'lucide-react'
import { Link } from 'react-router'
import { ProductForm } from '@/components/admin/product-form'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Typography } from '@/components/ui/typography'
import {
  useCatalogProducts,
  useDeleteProductMutation,
  useUpdateProductMutation,
} from '@/hooks/use-catalog-products'
import { useFormatPrice } from '@/hooks/use-format-price'
import { useTheme } from '@/hooks/use-theme'
import { getApiBaseUrl, getMediaUrl, type CatalogProductDto } from '@/lib/api'

export function AdminPage() {
  const { mode, toggleMode } = useTheme()
  const formatPrice = useFormatPrice()
  const { data, error, isConfigured, isError, isPending, refetch, isFetching } =
    useCatalogProducts()

  const updateMutation = useUpdateProductMutation()
  const deleteMutation = useDeleteProductMutation()

  const [editingProduct, setEditingProduct] =
    useState<CatalogProductDto | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const apiBaseUrl = getApiBaseUrl()

  const handleToggleStock = async (product: CatalogProductDto) => {
    setActionError(null)
    try {
      const updated = await updateMutation.mutateAsync({
        id: product.id,
        payload: { inStock: !product.inStock },
      })
      setStatusMessage(
        `Marked "${updated.title}" as ${updated.inStock ? 'In Stock' : 'Out of Stock'}.`
      )
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Failed to update stock status.'
      )
    }
  }

  const handleDelete = async (product: CatalogProductDto) => {
    setActionError(null)
    try {
      await deleteMutation.mutateAsync(product.id)
      if (editingProduct?.id === product.id) {
        setEditingProduct(null)
      }
      setConfirmDeleteId(null)
      setStatusMessage(`Deleted "${product.title}" from D1 catalog.`)
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Failed to delete product.'
      )
    }
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-(--ds-container-max) items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/">
                <ArrowLeft className="mr-1.5 size-4" />
                Storefront
              </Link>
            </Button>
            <div className="h-4 w-px bg-border" />
            <div>
              <Typography variant="title-md" as="h1">
                SEBA Catalog Studio
              </Typography>
              <Typography
                variant="mono-sm"
                as="p"
                className="hidden text-muted-foreground sm:block"
              >
                {apiBaseUrl || 'VITE_API_BASE_URL not configured'}
              </Typography>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isConfigured ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void refetch()}
                disabled={isFetching}
              >
                <RefreshCw
                  className={`mr-1.5 size-3.5 ${isFetching ? 'animate-spin' : ''}`}
                />
                Refresh
              </Button>
            ) : null}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleMode}
              aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
            >
              {mode === 'light' ? <Moon /> : <Sun />}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-(--ds-container-max) space-y-6 px-4 py-8 sm:px-6">
        {!isConfigured ? (
          <Card className="bg-surface-low p-6">
            <Typography variant="title-md" as="p">
              API base URL is not configured
            </Typography>
            <Typography variant="body-sm" className="mt-1 text-muted-foreground">
              Set <code className="ds-type-mono-sm">VITE_API_BASE_URL</code> in{' '}
              <code className="ds-type-mono-sm">.env.local</code> (for example{' '}
              <code className="ds-type-mono-sm">http://localhost:8787</code>) or
              GitHub Repository Variables to manage D1 products and R2 WebP
              images.
            </Typography>
          </Card>
        ) : (
          <>
            {statusMessage ? (
              <div
                role="status"
                className="flex items-center justify-between gap-3 rounded-(--ds-radius-control) border border-border bg-surface-low px-4 py-3 text-sm text-foreground"
              >
                <span>{statusMessage}</span>
                <button
                  type="button"
                  onClick={() => setStatusMessage(null)}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Dismiss
                </button>
              </div>
            ) : null}

            {actionError ? (
              <div
                role="alert"
                className="rounded-(--ds-radius-control) border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
              >
                {actionError}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ProductForm
                  key={editingProduct?.id ?? 'new'}
                  editingProduct={editingProduct}
                  onCancelEdit={() => setEditingProduct(null)}
                  onSaved={(msg) => setStatusMessage(msg)}
                />
              </div>

              <section
                aria-label="D1 Product Inventory"
                className="space-y-4 lg:col-span-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <Typography variant="title-lg" as="h2">
                      Catalog Inventory (D1 + R2)
                    </Typography>
                    <Typography
                      variant="body-sm"
                      className="text-muted-foreground"
                    >
                      Stored products returned with converted WebP image URLs.
                    </Typography>
                  </div>
                  {data ? (
                    <Badge variant="secondary" className="ds-type-mono-sm">
                      {data.length} PRODUCTS
                    </Badge>
                  ) : null}
                </div>

                {isPending ? (
                  <div className="space-y-3">
                    {[0, 1, 2].map((slot) => (
                      <Card key={slot} className="p-4">
                        <div className="h-16 animate-pulse rounded-(--ds-radius-control) bg-muted" />
                      </Card>
                    ))}
                  </div>
                ) : isError ? (
                  <Card className="border-destructive/40 bg-surface-low p-6">
                    <Typography
                      variant="title-md"
                      as="p"
                      className="text-destructive"
                    >
                      Unable to fetch catalog
                    </Typography>
                    <Typography
                      variant="body-sm"
                      className="mt-1 text-muted-foreground"
                    >
                      {error instanceof Error
                        ? error.message
                        : 'Catalog request failed.'}
                    </Typography>
                  </Card>
                ) : data.length === 0 ? (
                  <Card className="bg-surface-low p-6">
                    <Typography variant="title-md" as="p">
                      No products in catalog
                    </Typography>
                    <Typography
                      variant="body-sm"
                      className="mt-1 text-muted-foreground"
                    >
                      Use the form on the left to add your first SEBA perfume
                      product.
                    </Typography>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {data.map((product) => {
                      const imageUrl = getMediaUrl(product.imageKey)
                      const isConfirmingDelete = confirmDeleteId === product.id

                      return (
                        <Card key={product.id} className="overflow-hidden py-0">
                          <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-start gap-3">
                              <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-(--ds-radius-control) border border-border bg-surface-low">
                                {imageUrl ? (
                                  <img
                                    src={imageUrl}
                                    alt={product.title}
                                    loading="lazy"
                                    className="size-full object-cover"
                                  />
                                ) : (
                                  <ImageIcon className="size-5 text-muted-foreground" />
                                )}
                              </div>

                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <Typography variant="title-md" as="h3">
                                    {product.title}
                                  </Typography>
                                  <Badge
                                    variant="outline"
                                    className="ds-type-mono-sm uppercase"
                                  >
                                    {product.format}
                                  </Badge>
                                  <Badge
                                    variant={
                                      product.inStock ? 'success' : 'destructive'
                                    }
                                  >
                                    {product.inStock
                                      ? 'In Stock'
                                      : 'Out of Stock'}
                                  </Badge>
                                </div>

                                <Typography
                                  variant="mono-sm"
                                  as="p"
                                  className="text-muted-foreground"
                                >
                                  {product.concentrationTag} ·{' '}
                                  {formatPrice(product.priceInr)}{' '}
                                  <span className="line-through">
                                    {formatPrice(product.mrpInr)}
                                  </span>
                                </Typography>

                                <Typography
                                  variant="body-sm"
                                  className="text-muted-foreground"
                                >
                                  {product.notes}
                                </Typography>

                                {product.imageKey ? (
                                  <Typography
                                    variant="mono-sm"
                                    as="p"
                                    className="text-muted-foreground"
                                  >
                                    R2: {product.imageKey}
                                  </Typography>
                                ) : null}
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => void handleToggleStock(product)}
                                disabled={updateMutation.isPending}
                              >
                                {product.inStock ? 'Mark Out' : 'Mark In Stock'}
                              </Button>

                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setEditingProduct(product)}
                                aria-label={`Edit ${product.title}`}
                              >
                                <Pencil className="mr-1 size-3.5" />
                                Edit
                              </Button>

                              {isConfirmingDelete ? (
                                <div className="flex items-center gap-1">
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => void handleDelete(product)}
                                    disabled={deleteMutation.isPending}
                                  >
                                    Confirm
                                  </Button>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setConfirmDeleteId(null)}
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              ) : (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setConfirmDeleteId(product.id)}
                                  aria-label={`Delete ${product.title}`}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <Trash2 className="size-3.5" />
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
