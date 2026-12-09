import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Typography } from '@/components/ui/typography'
import { GIFT_BOX_SPOTLIGHT, type ProductItem } from '@/data/storefront'
import { useTheme } from '@/hooks/use-theme'

export interface GiftBoxSpotlightProps {
  onAddToBag: (product: ProductItem) => void
}

export function GiftBoxSpotlight({ onAddToBag }: GiftBoxSpotlightProps) {
  const { config } = useTheme()
  const [justAdded, setJustAdded] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const formatPrice = (amount: number) =>
    `${config.brand.currencySymbol}${amount.toLocaleString(config.brand.locale)}`

  const handleShop = () => {
    onAddToBag(GIFT_BOX_SPOTLIGHT.product)
    setJustAdded(true)
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      setJustAdded(false)
      timerRef.current = null
    }, 1200)
  }

  return (
    <section
      id="gift-boxes"
      className="mx-auto max-w-(--ds-container-max) px-4 py-10 sm:px-6 sm:py-14"
    >
      <Card className="gap-0 py-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden border-b border-border bg-surface-low md:border-r md:border-b-0">
            <img
              src={GIFT_BOX_SPOTLIGHT.product.image}
              alt={GIFT_BOX_SPOTLIGHT.product.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
            <div>
              <Badge variant="success">{GIFT_BOX_SPOTLIGHT.badge}</Badge>
            </div>

            <Typography variant="headline-lg" as="h2" className="hidden sm:block">
              {GIFT_BOX_SPOTLIGHT.title}
            </Typography>
            <Typography
              variant="headline-lg-mobile"
              as="h2"
              className="sm:hidden"
            >
              {GIFT_BOX_SPOTLIGHT.title}
            </Typography>

            <Typography
              variant="body-md"
              className="max-w-md text-muted-foreground sm:ds-type-body-lg"
            >
              {GIFT_BOX_SPOTLIGHT.description}
            </Typography>

            <div className="flex items-baseline gap-2.5 pt-1 tabular-nums">
              <Typography variant="headline-sm" as="span">
                {formatPrice(GIFT_BOX_SPOTLIGHT.product.price)}
              </Typography>
              <Typography
                variant="body-md"
                as="span"
                className="text-muted-foreground line-through"
              >
                {formatPrice(GIFT_BOX_SPOTLIGHT.product.originalPrice)}
              </Typography>
            </div>

            <div className="pt-2">
              <Button
                size="lg"
                className="w-full md:w-auto"
                onClick={handleShop}
              >
                {justAdded ? (
                  <>
                    <Check data-icon="inline-start" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>{GIFT_BOX_SPOTLIGHT.ctaLabel}</span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </section>
  )
}
