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

export function StorefrontPage() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AnnouncementBar />
      <StorefrontHeader />
      <main>
        <CollectionStoryStrip />
        <HeroBanner />
        <FormatShowcase />
        <NotesGrid />
        <BestSellersSection />
        <RollOnAttarsSection />
        <LiveCatalogSection />
        <TrustMetricsStrip />
        <GiftBoxSpotlight />
        <CustomerReviewsSection />
      </main>
      <StorefrontFooter />
    </div>
  )
}
