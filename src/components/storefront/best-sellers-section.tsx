import { ProductCard } from '@/components/storefront/product-card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Typography } from '@/components/ui/typography'
import {
  BEST_SELLER_PRODUCTS,
  BEST_SELLER_TABS,
  type CollectionCategory,
  type ProductItem,
} from '@/data/storefront'
import { useStorefrontUiStore } from '@/stores/ui-store'

function filterProducts(category: CollectionCategory): readonly ProductItem[] {
  if (category === 'all') return BEST_SELLER_PRODUCTS
  return BEST_SELLER_PRODUCTS.filter((item) =>
    item.categories.includes(category)
  )
}

export function BestSellersSection() {
  const activeTab = useStorefrontUiStore((state) => state.activeCollectionTab)
  const setActiveTab = useStorefrontUiStore(
    (state) => state.setActiveCollectionTab
  )

  return (
    <section
      id="bestsellers"
      className="mx-auto max-w-(--ds-container-max) px-4 py-8 sm:px-6 sm:py-12"
    >
      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as CollectionCategory)}
        className="gap-6"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <Typography
              variant="headline-lg"
              as="h2"
              className="hidden sm:block"
            >
              Best Sellers
            </Typography>
            <Typography
              variant="headline-lg-mobile"
              as="h2"
              className="sm:hidden"
            >
              Best Sellers
            </Typography>
            <Typography variant="body-md" className="text-muted-foreground">
              Crafted with 25–30% imported perfume oils for all-day projection.
            </Typography>
          </div>

          <TabsList
            variant="pill"
            aria-label="Fragrance collections"
            className="no-scrollbar flex-nowrap overflow-x-auto"
          >
            {BEST_SELLER_TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.mobileLabel ? (
                  <>
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.mobileLabel}</span>
                  </>
                ) : (
                  tab.label
                )}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {BEST_SELLER_TABS.map((tab) => {
          const items = filterProducts(tab.value)
          return (
            <TabsContent key={tab.value} value={tab.value}>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
                {items.map((product) => (
                  <ProductCard
                    key={`${tab.value}-${product.id}`}
                    product={product}
                  />
                ))}
              </div>
            </TabsContent>
          )
        })}
      </Tabs>
    </section>
  )
}
