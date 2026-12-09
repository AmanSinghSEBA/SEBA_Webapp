import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Typography } from '@/components/ui/typography'
import { FORMAT_SECTION } from '@/data/storefront'

export function FormatShowcase() {
  return (
    <section
      aria-label="Shop by format"
      className="mx-auto max-w-(--ds-container-max) px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="mb-5 space-y-1 sm:mb-6">
        <Typography variant="headline-lg" as="h2" className="hidden sm:block">
          {FORMAT_SECTION.title}
        </Typography>
        <Typography
          variant="headline-lg-mobile"
          as="h2"
          className="sm:hidden"
        >
          {FORMAT_SECTION.title}
        </Typography>
        <Typography
          variant="body-md"
          className="hidden text-muted-foreground sm:block"
        >
          {FORMAT_SECTION.subtitle}
        </Typography>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        {FORMAT_SECTION.items.map((item) => (
          <a key={item.id} href={item.href} className="group block">
            <Card className="h-full gap-0 py-0 transition-colors duration-(--ds-motion-state-duration) ease-(--ds-motion-state-easing) group-hover:border-primary">
              <div className="grid h-full grid-cols-1 md:grid-cols-5">
                <div className="aspect-[4/3] overflow-hidden border-b border-border bg-surface-low md:col-span-2 md:aspect-auto md:border-r md:border-b-0">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-(--ds-motion-enter-duration) ease-(--ds-motion-enter-easing) group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 p-3.5 sm:p-5 md:col-span-3 md:p-6">
                  <div className="space-y-1.5">
                    <Typography
                      variant="mono-sm"
                      as="p"
                      className="hidden text-muted-foreground md:block"
                    >
                      {item.eyebrow}
                    </Typography>

                    <Typography
                      variant="headline-sm"
                      as="h3"
                      className="hidden sm:block"
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="title-md"
                      as="h3"
                      className="sm:hidden"
                    >
                      {item.mobileTitle}
                    </Typography>

                    <Typography
                      variant="body-md"
                      className="hidden text-muted-foreground sm:block"
                    >
                      {item.description}
                    </Typography>
                    <Typography
                      variant="body-sm"
                      className="text-muted-foreground sm:hidden"
                    >
                      {item.mobileDescription}
                    </Typography>
                  </div>

                  <span className="ds-type-label-md inline-flex items-center gap-1.5 text-foreground sm:ds-type-label-lg">
                    <span className="hidden sm:inline">{item.ctaLabel}</span>
                    <span className="sm:hidden">{item.mobileCtaLabel}</span>
                    <ArrowRight className="size-3.5 transition-transform duration-(--ds-motion-state-duration) group-hover:translate-x-0.5 sm:size-4" />
                  </span>
                </div>
              </div>
            </Card>
          </a>
        ))}
      </div>
    </section>
  )
}
