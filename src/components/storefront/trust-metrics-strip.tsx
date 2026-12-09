import { Typography } from '@/components/ui/typography'
import { TRUST_METRICS_SECTION } from '@/data/storefront'
import { cn } from '@/lib/utils'

export function TrustMetricsStrip() {
  return (
    <section
      aria-label="Why choose SEBA"
      className="border-y border-border bg-surface-low py-10 sm:py-14"
    >
      <div className="mx-auto max-w-(--ds-container-max) px-4 sm:px-6">
        <Typography
          variant="headline-lg"
          as="h2"
          className="mb-8 hidden text-center sm:block"
        >
          {TRUST_METRICS_SECTION.title}
        </Typography>
        <Typography
          variant="headline-lg-mobile"
          as="h2"
          className="mb-6 text-center sm:hidden"
        >
          {TRUST_METRICS_SECTION.title}
        </Typography>

        <div className="grid grid-cols-3">
          {TRUST_METRICS_SECTION.items.map((metric, index) => (
            <div
              key={metric.id}
              className={cn(
                'flex flex-col items-center px-2 text-center sm:px-6',
                index === 1 && 'border-x border-border'
              )}
            >
              <Typography
                variant="display-lg"
                as="p"
                className="hidden tabular-nums sm:block"
              >
                {metric.value}
              </Typography>
              <Typography
                variant="headline-lg-mobile"
                as="p"
                className="tabular-nums sm:hidden"
              >
                {metric.value}
              </Typography>

              {metric.mobileTitle ? (
                <>
                  <Typography
                    variant="title-md"
                    as="h3"
                    className="mt-1 hidden sm:block"
                  >
                    {metric.title}
                  </Typography>
                  <Typography
                    variant="label-sm"
                    as="h3"
                    className="mt-1 sm:hidden"
                  >
                    {metric.mobileTitle}
                  </Typography>
                </>
              ) : (
                <Typography
                  variant="label-sm"
                  as="h3"
                  className="mt-1 sm:ds-type-title-md"
                >
                  {metric.title}
                </Typography>
              )}

              <Typography
                variant="body-sm"
                className="mt-1 hidden max-w-xs text-muted-foreground sm:block"
              >
                {metric.description}
              </Typography>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
