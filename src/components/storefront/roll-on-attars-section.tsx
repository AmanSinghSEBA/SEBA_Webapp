import { ArrowRight } from 'lucide-react'
import { Typography } from '@/components/ui/typography'
import { ProductCard } from '@/components/storefront/product-card'
import { ROLLON_ATTARS_SECTION, type ProductItem } from '@/data/storefront'

export interface RollOnAttarsSectionProps {
  onAddToBag: (product: ProductItem) => void
}

export function RollOnAttarsSection({ onAddToBag }: RollOnAttarsSectionProps) {
  return (
    <section
      id="rollon-attars"
      className="mx-auto max-w-(--ds-container-max) px-4 py-8 sm:px-6 sm:py-12"
    >
      <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
        <div className="space-y-1">
          <Typography variant="headline-lg" as="h2" className="hidden sm:block">
            {ROLLON_ATTARS_SECTION.title}
          </Typography>
          <Typography
            variant="headline-lg-mobile"
            as="h2"
            className="sm:hidden"
          >
            {ROLLON_ATTARS_SECTION.title}
          </Typography>
          <Typography
            variant="body-md"
            className="hidden text-muted-foreground sm:block"
          >
            {ROLLON_ATTARS_SECTION.subtitle}
          </Typography>
        </div>

        <a
          href={ROLLON_ATTARS_SECTION.href}
          className="ds-type-label-md inline-flex shrink-0 items-center gap-1 text-foreground transition-colors hover:text-muted-foreground sm:ds-type-label-lg"
        >
          <span>{ROLLON_ATTARS_SECTION.ctaLabel}</span>
          <ArrowRight className="size-3.5 sm:size-4" />
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
        {ROLLON_ATTARS_SECTION.items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToBag={onAddToBag}
          />
        ))}
      </div>
    </section>
  )
}
