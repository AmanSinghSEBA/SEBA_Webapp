import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { ImagePlus, Loader2, Sparkles, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Typography } from '@/components/ui/typography'
import {
  useCreateProductMutation,
  useUpdateProductMutation,
  useUploadMediaMutation,
} from '@/hooks/use-catalog-products'
import {
  getMediaUrl,
  type ApiFragranceCategory,
  type ApiFragranceFormat,
  type CatalogProductDto,
} from '@/lib/api'
import {
  convertImageToWebp,
  type ConvertedWebpResult,
} from '@/lib/image-convert'

const FORMAT_OPTIONS: ReadonlyArray<{
  value: ApiFragranceFormat
  label: string
}> = [
  { value: 'extrait', label: 'Extrait de Parfum' },
  { value: 'edp', label: 'Eau de Parfum (EDP)' },
  { value: 'attar', label: 'Pure Attar Oil' },
  { value: 'gift-box', label: 'Gift Box' },
]

const CATEGORY_OPTIONS: ReadonlyArray<{
  value: ApiFragranceCategory
  label: string
}> = [
  { value: 'him', label: 'For Him' },
  { value: 'her', label: 'For Her' },
  { value: 'attar', label: 'Attar' },
]

interface ProductFormProps {
  editingProduct: CatalogProductDto | null
  onCancelEdit: () => void
  onSaved: (message: string) => void
}

function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function ProductForm({
  editingProduct,
  onCancelEdit,
  onSaved,
}: ProductFormProps) {
  const isEditing = Boolean(editingProduct)

  const [id, setId] = useState(editingProduct?.id ?? '')
  const [idTouched, setIdTouched] = useState(Boolean(editingProduct))
  const [title, setTitle] = useState(editingProduct?.title ?? '')
  const [format, setFormat] = useState<ApiFragranceFormat>(
    editingProduct?.format ?? 'extrait'
  )
  const [concentrationTag, setConcentrationTag] = useState(
    editingProduct?.concentrationTag ?? '30% EXTRAIT · 100ML'
  )
  const [notes, setNotes] = useState(editingProduct?.notes ?? '')
  const [priceInr, setPriceInr] = useState(
    editingProduct ? String(editingProduct.priceInr) : '899'
  )
  const [mrpInr, setMrpInr] = useState(
    editingProduct ? String(editingProduct.mrpInr) : '1599'
  )
  const [categories, setCategories] = useState<ApiFragranceCategory[]>(
    editingProduct && editingProduct.categories.length > 0
      ? [...editingProduct.categories]
      : ['him']
  )
  const [inStock, setInStock] = useState(editingProduct?.inStock ?? true)

  const [existingImageKey, setExistingImageKey] = useState<string | null>(
    editingProduct?.imageKey ?? null
  )
  const [removeExistingImage, setRemoveExistingImage] = useState(false)
  const [convertedImage, setConvertedImage] =
    useState<ConvertedWebpResult | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isConvertingImage, setIsConvertingImage] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const createMutation = useCreateProductMutation()
  const updateMutation = useUpdateProductMutation()
  const uploadMediaMutation = useUploadMediaMutation()

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  const handleTitleChange = (nextTitle: string) => {
    setTitle(nextTitle)
    if (!isEditing && !idTouched) {
      setId(slugifyTitle(nextTitle))
    }
  }

  const toggleCategory = (cat: ApiFragranceCategory) => {
    setCategories((prev) => {
      if (prev.includes(cat)) {
        return prev.length > 1 ? prev.filter((c) => c !== cat) : prev
      }
      return [...prev, cat]
    })
  }

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0]
    event.target.value = ''
    if (!selected) return

    setFormError(null)
    setIsConvertingImage(true)
    try {
      const converted = await convertImageToWebp(selected)
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
      setConvertedImage(converted)
      setPreviewUrl(URL.createObjectURL(converted.file))
      setRemoveExistingImage(false)
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : 'Unable to convert image to WebP.'
      )
    } finally {
      setIsConvertingImage(false)
    }
  }

  const clearSelectedImage = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    setConvertedImage(null)
    setPreviewUrl(null)
    if (existingImageKey) {
      setRemoveExistingImage(true)
    }
  }

  const isBusy =
    isConvertingImage ||
    uploadMediaMutation.isPending ||
    createMutation.isPending ||
    updateMutation.isPending

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError(null)

    const cleanId = id.trim().toLowerCase()
    const cleanTitle = title.trim()
    const cleanTag = concentrationTag.trim()
    const cleanNotes = notes.trim()
    const parsedPrice = Number.parseInt(priceInr, 10)
    const parsedMrp = Number.parseInt(mrpInr, 10)

    if (!/^[a-z0-9-]{2,64}$/.test(cleanId)) {
      setFormError(
        'Product ID must be 2-64 characters using lowercase letters, numbers, and hyphens.'
      )
      return
    }
    if (cleanTitle.length < 2) {
      setFormError('Product title must be at least 2 characters.')
      return
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 1) {
      setFormError('Selling price must be a positive whole number.')
      return
    }
    if (!Number.isFinite(parsedMrp) || parsedMrp < 1) {
      setFormError('MRP must be a positive whole number.')
      return
    }

    try {
      let nextImageKey: string | null | undefined = removeExistingImage
        ? null
        : existingImageKey

      if (convertedImage) {
        const uploaded = await uploadMediaMutation.mutateAsync({
          file: convertedImage.file,
          productId: cleanId,
        })
        nextImageKey = uploaded.key
      }

      if (isEditing && editingProduct) {
        const updated = await updateMutation.mutateAsync({
          id: editingProduct.id,
          payload: {
            title: cleanTitle,
            format,
            concentrationTag: cleanTag,
            notes: cleanNotes,
            priceInr: parsedPrice,
            mrpInr: parsedMrp,
            categories,
            inStock,
            imageKey: nextImageKey ?? null,
          },
        })
        onSaved(
          `Updated "${updated.title}"${updated.imageKey ? ` (WebP image: ${updated.imageKey})` : ''}.`
        )
        onCancelEdit()
        return
      }

      const created = await createMutation.mutateAsync({
        id: cleanId,
        title: cleanTitle,
        format,
        concentrationTag: cleanTag,
        notes: cleanNotes,
        priceInr: parsedPrice,
        mrpInr: parsedMrp,
        categories,
        inStock,
        imageKey: nextImageKey ?? null,
      })

      onSaved(
        `Created "${created.title}"${created.imageKey ? ` with WebP image (${created.imageKey})` : ''}.`
      )

      setId('')
      setIdTouched(false)
      setTitle('')
      setNotes('')
      setExistingImageKey(null)
      setRemoveExistingImage(false)
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
      setConvertedImage(null)
      setPreviewUrl(null)
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'Failed to save product.'
      )
    }
  }

  const activeImageSrc =
    previewUrl ?? (!removeExistingImage ? getMediaUrl(existingImageKey) : null)

  return (
    <Card className="border-border bg-card">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <Badge variant="outline" className="ds-type-mono-sm">
              {isEditing
                ? `PATCH /api/v1/catalog/products/${editingProduct?.id}`
                : 'POST /api/v1/catalog/products'}
            </Badge>
            <CardTitle className="ds-type-title-lg">
              {isEditing
                ? `Edit Product: ${editingProduct?.title}`
                : 'Create Perfume Product'}
            </CardTitle>
          </div>
          {isEditing ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onCancelEdit}
              disabled={isBusy}
            >
              Cancel Edit
            </Button>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="space-y-1.5">
              <span className="ds-type-label-md block text-foreground">
                Perfume Title
              </span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Midnight Vetiver"
                className="h-9 w-full rounded-(--ds-radius-control) border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring"
              />
            </label>

            <label className="space-y-1.5">
              <span className="ds-type-label-md block text-foreground">
                Product ID (slug)
              </span>
              <input
                type="text"
                required
                disabled={isEditing}
                value={id}
                onChange={(e) => {
                  setIdTouched(true)
                  setId(e.target.value.toLowerCase())
                }}
                placeholder="midnight-vetiver"
                className="ds-type-mono-sm h-9 w-full rounded-(--ds-radius-control) border border-input bg-background px-3 text-foreground outline-none focus-visible:border-ring disabled:opacity-60"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="space-y-1.5">
              <span className="ds-type-label-md block text-foreground">
                Format
              </span>
              <select
                value={format}
                onChange={(e) =>
                  setFormat(e.target.value as ApiFragranceFormat)
                }
                className="h-9 w-full rounded-(--ds-radius-control) border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring"
              >
                {FORMAT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5">
              <span className="ds-type-label-md block text-foreground">
                Concentration & Size
              </span>
              <input
                type="text"
                required
                value={concentrationTag}
                onChange={(e) => setConcentrationTag(e.target.value)}
                placeholder="30% EXTRAIT · 100ML"
                className="ds-type-mono-sm h-9 w-full rounded-(--ds-radius-control) border border-input bg-background px-3 text-foreground outline-none focus-visible:border-ring"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="ds-type-label-md block text-foreground">
              Olfactory Notes
            </span>
            <input
              type="text"
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Haitian Vetiver · Black Pepper · Atlas Cedar"
              className="h-9 w-full rounded-(--ds-radius-control) border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring"
            />
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="space-y-1.5">
              <span className="ds-type-label-md block text-foreground">
                Selling Price (₹)
              </span>
              <input
                type="number"
                required
                min={1}
                value={priceInr}
                onChange={(e) => setPriceInr(e.target.value)}
                className="h-9 w-full rounded-(--ds-radius-control) border border-input bg-background px-3 text-sm text-foreground tabular-nums outline-none focus-visible:border-ring"
              />
            </label>

            <label className="space-y-1.5">
              <span className="ds-type-label-md block text-foreground">
                MRP (₹)
              </span>
              <input
                type="number"
                required
                min={1}
                value={mrpInr}
                onChange={(e) => setMrpInr(e.target.value)}
                className="h-9 w-full rounded-(--ds-radius-control) border border-input bg-background px-3 text-sm text-foreground tabular-nums outline-none focus-visible:border-ring"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="ds-type-label-md block text-foreground">
                Collections
              </span>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_OPTIONS.map((option) => {
                  const selected = categories.includes(option.value)
                  return (
                    <Button
                      key={option.value}
                      type="button"
                      size="sm"
                      variant={selected ? 'default' : 'outline'}
                      onClick={() => toggleCategory(option.value)}
                    >
                      {option.label}
                    </Button>
                  )
                })}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 pt-4 text-sm text-foreground">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="size-4 accent-primary"
              />
              <span>In Stock</span>
            </label>
          </div>

          {/* Image Upload + Browser WebP Conversion */}
          <div className="space-y-3 rounded-(--ds-radius-card) border border-border bg-surface-low p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Typography variant="label-md" as="p">
                  Product Image (Auto-converted to WebP)
                </Typography>
                <Typography
                  variant="body-sm"
                  className="text-muted-foreground"
                >
                  Selected JPEG/PNG/WebP/AVIF is resized (max 1200px) and
                  encoded to WebP before storing in R2.
                </Typography>
              </div>
              {activeImageSrc ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearSelectedImage}
                  disabled={isBusy}
                >
                  <Trash2 className="mr-1 size-3.5" />
                  Remove
                </Button>
              ) : null}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-(--ds-radius-control) border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted">
                {isConvertingImage ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <ImagePlus className="size-4" />
                )}
                <span>
                  {isConvertingImage
                    ? 'Converting to WebP...'
                    : activeImageSrc
                      ? 'Replace Image'
                      : 'Upload Image'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={isBusy}
                  className="sr-only"
                />
              </label>

              {convertedImage ? (
                <div className="space-y-0.5">
                  <Badge variant="success" className="ds-type-mono-sm">
                    <Sparkles className="mr-1 size-3" />
                    READY AS WEBP
                  </Badge>
                  <Typography
                    variant="mono-sm"
                    as="p"
                    className="text-muted-foreground"
                  >
                    {formatBytes(convertedImage.originalSize)} →{' '}
                    {formatBytes(convertedImage.convertedSize)} ·{' '}
                    {convertedImage.width}×{convertedImage.height}px
                  </Typography>
                </div>
              ) : existingImageKey && !removeExistingImage ? (
                <Typography
                  variant="mono-sm"
                  as="p"
                  className="break-all text-muted-foreground"
                >
                  R2 Key: {existingImageKey}
                </Typography>
              ) : null}
            </div>

            {activeImageSrc ? (
              <div className="overflow-hidden rounded-(--ds-radius-control) border border-border bg-background">
                <img
                  src={activeImageSrc}
                  alt={title || 'Converted product preview'}
                  className="h-44 w-full object-cover"
                />
              </div>
            ) : null}
          </div>

          {formError ? (
            <div
              role="alert"
              className="rounded-(--ds-radius-control) border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {formError}
            </div>
          ) : null}

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button type="submit" disabled={isBusy} className="w-full sm:w-auto">
              {isBusy ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  {uploadMediaMutation.isPending
                    ? 'Uploading WebP to R2...'
                    : 'Saving to D1...'}
                </>
              ) : isEditing ? (
                'Save Product Changes'
              ) : (
                'Create Product'
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
