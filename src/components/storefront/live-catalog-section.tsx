import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Typography } from '@/components/ui/typography'
import { useTheme } from '@/hooks/use-theme'
import {
  ApiNotConfiguredError,
  fetchCatalogProducts,
  type CatalogProductDto,
} from '@/lib/api'

type LoadState =
  | { status: 'loading' }
  | { status: 'unconfigured' }
  | { status: 'error'; message: string }
  | { status: 'success'; items: CatalogProductDto[] }

export function LiveCatalogSection() {
  const { config } = useTheme()
  const [state, setState] = useState<LoadState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    fetchCatalogProducts(controller.signal)
      .then((items) => {
        setState({ status: 'success', items })
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        if (err instanceof ApiNotConfiguredError) {
          setState({ status: 'unconfigured' })
          return
        }
        setState({
          status: 'error',
          message:
            err instanceof Error
              ? err.message
              : 'Unable to load catalog products.',
        })
      })

    return () => controller.abort()
  }, [])

  const formatPrice = (amount: number) =>
    `${config.brand.currencySymbol}${amount.toLocaleString(config.brand.locale)}`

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
            {state.status === 'success' ? (
              <Badge variant="secondary" className="ds-type-mono-sm">
                {state.items.length} ITEMS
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

      {state.status === 'loading' ? (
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
      ) : null}

      {state.status === 'unconfigured' ? (
        <Card className="bg-surface-low p-6">
          <Typography variant="title-md" as="p">
            API base URL is not configured
          </Typography>
          <Typography variant="body-sm" className="mt-1 text-muted-foreground">
            Set <code className="ds-type-mono-sm">VITE_API_BASE_URL</code> in
            GitHub Repository Variables (or <code className="ds-type-mono-sm">.env.local</code>{' '}
            locally) to load live catalog data.
          </Typography>
        </Card>
      ) : null}

      {state.status === 'error' ? (
        <Card className="border-destructive/40 bg-surface-low p-6">
          <Typography variant="title-md" as="p" className="text-destructive">
            Failed to load live catalog
          </Typography>
          <Typography variant="body-sm" className="mt-1 text-muted-foreground">
            {state.message}
          </Typography>
        </Card>
      ) : null}

      {state.status === 'success' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {state.items.map((item) => (
            <Card key={item.id} className="justify-between gap-3 py-4">
              <CardHeader className="space-y-2 pb-0">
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
          ))}
        </div>
      ) : null}
    </section>
  )
}
