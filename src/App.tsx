import { useState } from 'react'
import { DesignSystemPreview } from '@/components/design-system-preview'
import { AnnouncementBar } from '@/components/storefront/announcement-bar'
import { BestSellersSection } from '@/components/storefront/best-sellers-section'
import { CollectionStoryStrip } from '@/components/storefront/collection-story-strip'
import { CustomerReviewsSection } from '@/components/storefront/customer-reviews-section'
import { FormatShowcase } from '@/components/storefront/format-showcase'
import { GiftBoxSpotlight } from '@/components/storefront/gift-box-spotlight'
import { HeroBanner } from '@/components/storefront/hero-banner'
import { LiveCatalogSection } from '@/components/storefront/live-catalog-section'
import { NotesGrid } from '@/components/storefront/notes-grid'
import { RollOnAttarsSection } from '@/components/storefront/roll-on-attars-section'
import { StorefrontFooter } from '@/components/storefront/storefront-footer'
import {
  StorefrontHeader,
  type BagLineItem,
} from '@/components/storefront/storefront-header'
import { TrustMetricsStrip } from '@/components/storefront/trust-metrics-strip'
import { BEST_SELLER_PRODUCTS, type ProductItem } from '@/data/storefront'

type ActiveView = 'storefront' | 'design-system'

const INITIAL_BAG: BagLineItem[] = [
  { product: BEST_SELLER_PRODUCTS[0], quantity: 1 },
  { product: BEST_SELLER_PRODUCTS[3], quantity: 1 },
]

function App() {
  const [view, setView] = useState<ActiveView>('storefront')
  const [bagItems, setBagItems] = useState<BagLineItem[]>(INITIAL_BAG)

  const handleAddToBag = (product: ProductItem) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const handleRemoveItem = (productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== productId))
  }

  if (view === 'design-system') {
    return (
      <DesignSystemPreview onBackToStorefront={() => setView('storefront')} />
    )
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <AnnouncementBar />
      <StorefrontHeader
        bagItems={bagItems}
        onAddToBag={handleAddToBag}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenDesignSystem={() => setView('design-system')}
      />
      <main>
        <CollectionStoryStrip />
        <HeroBanner />
        <FormatShowcase />
        <NotesGrid />
        <BestSellersSection onAddToBag={handleAddToBag} />
        <RollOnAttarsSection onAddToBag={handleAddToBag} />
        <LiveCatalogSection />
        <TrustMetricsStrip />
        <GiftBoxSpotlight onAddToBag={handleAddToBag} />
        <CustomerReviewsSection />
      </main>
      <StorefrontFooter />
    </div>
  )
}

export default App
