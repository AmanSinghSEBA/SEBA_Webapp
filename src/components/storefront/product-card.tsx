import { Check, Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Typography } from '@/components/ui/typography'
import type { ProductItem } from '@/data/storefront'
import { useFormatPrice } from '@/hooks/use-format-price'
import { useTimedFlag } from '@/hooks/use-timed-flag'
import { useCartStore } from '@/stores/cart-store'

export interface ProductCardProps {
  product: ProductItem
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const formatPrice = useFormatPrice()
  const [justAdded, triggerAdded] = useTimedFlag()

  const handleAdd = () => {
    addItem(product)
    triggerAdded()
  }

  return (
    <Card className={`h-full justify-between gap-0 py-0 ${className ?? ''}`}>
      <div>
        <div className="relative aspect-[3/4] overflow-hidden border-b border-border bg-surface-low">
          <img
            src={product.image}
            alt={product.imageAlt}
            className="h-full w-full object-cover transition-transform duration-(--ds-motion-enter-duration) ease-(--ds-motion-enter-easing) hover:scale-105"
          />
          {product.badge ? (
            <Badge
              variant={product.badge.variant}
              className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3"
            >
              {product.badge.label}
            </Badge>
          ) : null}
        </div>

        <CardContent className="space-y-1.5 p-3.5 sm:p-4">
          {product.mobileConcentrationTag ? (
            <>
              <Typography
                variant="mono-sm"
                as="p"
                className="hidden text-muted-foreground sm:block"
              >
                {product.concentrationTag}
              </Typography>
              <Typography
                variant="mono-sm"
                as="p"
                className="text-[11px] text-muted-foreground sm:hidden"
              >
                {product.mobileConcentrationTag}
              </Typography>
            </>
          ) : (
            <Typography
              variant="mono-sm"
              as="p"
              className="text-[11px] text-muted-foreground sm:text-xs"
            >
              {product.concentrationTag}
            </Typography>
          )}

          <Typography variant="title-md" as="h3" className="leading-snug">
            {product.title}
          </Typography>

          {product.mobileNotes ? (
            <>
              <Typography
                variant="body-sm"
                className="hidden text-muted-foreground sm:block"
              >
                {product.notes}
              </Typography>
              <Typography
                variant="body-sm"
                className="text-muted-foreground sm:hidden"
              >
                {product.mobileNotes}
              </Typography>
            </>
          ) : (
            <Typography variant="body-sm" className="text-muted-foreground">
              {product.notes}
            </Typography>
          )}

          {product.rating ? (
            <div className="flex items-center gap-1 pt-0.5 text-foreground">
              <Star className="size-3.5 fill-current" aria-hidden="true" />
              <Typography variant="body-sm" as="span" className="tabular-nums">
                {product.rating.score} ({product.rating.count}
                <span className="hidden sm:inline"> reviews</span>)
              </Typography>
            </div>
          ) : null}

          <div className="flex items-baseline gap-2 pt-1 tabular-nums">
            <Typography variant="title-md" as="span">
              {formatPrice(product.price)}
            </Typography>
            <Typography
              variant="body-sm"
              as="span"
              className="text-muted-foreground line-through"
            >
              {formatPrice(product.originalPrice)}
            </Typography>
          </div>
        </CardContent>
      </div>

      <CardFooter className="border-t-0 bg-transparent px-3.5 pt-0 pb-3.5 sm:px-4 sm:pb-4">
        <Button className="w-full" onClick={handleAdd}>
          {justAdded ? (
            <>
              <Check data-icon="inline-start" />
              <span>Added</span>
            </>
          ) : (
            <span>Add to Bag</span>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
