import { Typography } from '@/components/ui/typography'
import { STORY_COLLECTIONS } from '@/data/storefront'
import { cn } from '@/lib/utils'
import { useStorefrontUiStore } from '@/stores/ui-store'

export function CollectionStoryStrip() {
  const setActiveCollectionTab = useStorefrontUiStore(
    (state) => state.setActiveCollectionTab
  )

  return (
    <section
      aria-label="Quick collections"
      className="border-b border-border bg-background"
    >
      <div className="no-scrollbar mx-auto flex max-w-(--ds-container-max) items-center gap-5 overflow-x-auto px-4 py-4 sm:px-6 md:justify-center md:gap-8">
        {STORY_COLLECTIONS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={() => {
              if (item.collectionTab) {
                setActiveCollectionTab(item.collectionTab)
              }
            }}
            className="group flex shrink-0 flex-col items-center gap-2 text-center"
          >
            <div
              className={cn(
                'size-14 overflow-hidden rounded-(--ds-radius-pill) border bg-surface-low p-0.5 transition-colors duration-(--ds-motion-state-duration) ease-(--ds-motion-state-easing) sm:size-16',
                item.isFeatured
                  ? 'border-primary'
                  : item.isSecondaryRing
                    ? 'border-secondary-solid group-hover:border-primary'
                    : 'border-border group-hover:border-primary'
              )}
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                className="h-full w-full rounded-(--ds-radius-pill) object-cover transition-transform duration-(--ds-motion-enter-duration) ease-(--ds-motion-enter-easing) group-hover:scale-105"
              />
            </div>

            {item.mobileLabel ? (
              <>
                <Typography
                  variant="label-md"
                  as="span"
                  className="hidden text-foreground sm:inline"
                >
                  {item.label}
                </Typography>
                <Typography
                  variant="label-sm"
                  as="span"
                  className="text-foreground sm:hidden"
                >
                  {item.mobileLabel}
                </Typography>
              </>
            ) : (
              <Typography
                variant="label-sm"
                as="span"
                className="text-foreground sm:text-xs"
              >
                {item.label}
              </Typography>
            )}
          </a>
        ))}
      </div>
    </section>
  )
}
