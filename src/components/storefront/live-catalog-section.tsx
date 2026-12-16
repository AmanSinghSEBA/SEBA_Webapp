import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Typography } from '@/components/ui/typography'
import { useCatalogProducts } from '@/hooks/use-catalog-products'
import { useFormatPrice } from '@/hooks/use-format-price'
import { getMediaUrl } from '@/lib/api'

export function LiveCatalogSection() {
  const formatPrice = useFormatPrice()
  const { data, error, isConfigured, isError, isPending } =
    useCatalogProducts()

  return (
    <section
      id="live-catalog"
      aria-label="Live API catalog"
      className="mx-auto max-w-(--ds-container-max) px-4 py-8 sm:px-6 sm:py-12"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="ds-type-mono-sm">
              GET /api/v1/catalog/products
            </Badge>
            {data ? (
              <Badge variant="secondary" className="ds-type-mono-sm">
                {data.length} ITEMS
              </Badge>
            ) : null}
          </div>

          <Typography variant="headline-lg" as="h2" className="hidden sm:block">
            Live Catalog
          </Typography>
          <Typography
            variant="headline-lg-mobile"
            as="h2"
            className="sm:hidden"
          >
            Live Catalog
          </Typography>
          <Typography variant="body-md" className="text-muted-foreground">
            Read-only product catalog fetched dynamically from the SEBA backend
            API.
          </Typography>
        </div>
      </div>

      {!isConfigured ? (
        <Card className="bg-surface-low p-6">
          <Typography variant="title-md" as="p">
            API base URL is not configured
          </Typography>
          <Typography variant="body-sm" className="mt-1 text-muted-foreground">
            Set <code className="ds-type-mono-sm">VITE_API_BASE_URL</code> in
            GitHub Repository Variables (or{' '}
            <code className="ds-type-mono-sm">.env.local</code> locally) to load
            live catalog data.
          </Typography>
        </Card>
      ) : isPending ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((slot) => (
            <Card key={slot} className="gap-3 p-5">
              <div className="h-4 w-24 animate-pulse rounded-(--ds-radius-control) bg-muted" />
              <div className="h-5 w-2/3 animate-pulse rounded-(--ds-radius-control) bg-muted" />
              <div className="h-4 w-full animate-pulse rounded-(--ds-radius-control) bg-muted" />
              <div className="h-5 w-28 animate-pulse rounded-(--ds-radius-control) bg-muted" />
            </Card>
          ))}
        </div>
      ) : isError ? (
        <Card className="border-destructive/40 bg-surface-low p-6">
          <Typography variant="title-md" as="p" className="text-destructive">
            Failed to load live catalog
          </Typography>
          <Typography variant="body-sm" className="mt-1 text-muted-foreground">
            {error instanceof Error
              ? error.message
              : 'Unable to load catalog products.'}
          </Typography>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((item) => {
            const imageUrl = getMediaUrl(item.imageKey)

            return (
              <Card
                key={item.id}
                className="justify-between gap-3 overflow-hidden pt-0 pb-4"
              >
                {imageUrl ? (
                  <div className="aspect-4/3 w-full overflow-hidden border-b border-border bg-surface-low">
                    <img
                      src={imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </div>
                ) : null}

                <CardHeader className="space-y-2 pt-4 pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="outline" className="ds-type-mono-sm uppercase">
                    {item.format}
                  </Badge>
                  <Badge variant={item.inStock ? 'success' : 'destructive'}>
                    {item.inStock ? 'In Stock' : 'Out of Stock'}
                  </Badge>
                </div>

                <Typography
                  variant="mono-sm"
                  as="p"
                  className="text-muted-foreground"
                >
                  {item.concentrationTag}
                </Typography>

                <CardTitle className="ds-type-title-lg">{item.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 pt-0">
                <Typography variant="body-sm" className="text-muted-foreground">
                  {item.notes}
                </Typography>

                <div className="flex flex-wrap gap-1.5">
                  {item.categories.map((category) => (
                    <Badge
                      key={category}
                      variant="secondary"
                      className="uppercase"
                    >
                      {category}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-baseline gap-2 border-t border-border pt-3 tabular-nums">
                  <Typography variant="title-lg" as="span">
                    {formatPrice(item.priceInr)}
                  </Typography>
                  <Typography
                    variant="body-sm"
                    as="span"
                    className="text-muted-foreground line-through"
                  >
                    {formatPrice(item.mrpInr)}
                  </Typography>
                </div>
              </CardContent>
            </Card>
            )
          })}
        </div>
      )}
    </section>
  )
}
