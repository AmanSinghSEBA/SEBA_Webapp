import { Navigate, Route, Routes, useNavigate } from 'react-router'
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
import { StorefrontHeader } from '@/components/storefront/storefront-header'
import { TrustMetricsStrip } from '@/components/storefront/trust-metrics-strip'
import { useCartStore } from '@/stores/cart-store'

function StorefrontPage() {
  const navigate = useNavigate()
  const bagItems = useCartStore((state) => state.items)
  const addItem = useCartStore((state) => state.addItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <div className="min-h-svh bg-background text-foreground">
      <AnnouncementBar />
      <StorefrontHeader
        bagItems={bagItems}
        onAddToBag={addItem}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onOpenDesignSystem={() => navigate('/design-system')}
      />
      <main>
        <CollectionStoryStrip />
        <HeroBanner />
        <FormatShowcase />
        <NotesGrid />
        <BestSellersSection onAddToBag={addItem} />
        <RollOnAttarsSection onAddToBag={addItem} />
        <LiveCatalogSection />
        <TrustMetricsStrip />
        <GiftBoxSpotlight onAddToBag={addItem} />
        <CustomerReviewsSection />
      </main>
      <StorefrontFooter />
    </div>
  )
}

function DesignSystemPage() {
  const navigate = useNavigate()
  return <DesignSystemPreview onBackToStorefront={() => navigate('/')} />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<StorefrontPage />} />
      <Route path="/design-system" element={<DesignSystemPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
