import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Typography } from '@/components/ui/typography'
import { HERO_CONTENT } from '@/data/storefront'

export function HeroBanner() {
  return (
    <section
      aria-label="Featured collection"
      className="mx-auto max-w-(--ds-container-max) px-4 pt-5 pb-6 sm:px-6 sm:pt-6 sm:pb-10"
    >
      <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-(--ds-radius-card) border border-border bg-[#111111] sm:min-h-[440px] md:min-h-[480px] md:justify-center">
        <img
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Responsive scrim: bottom-up on mobile, left-to-right on desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111111]/92 via-[#111111]/60 to-[#111111]/15 md:bg-gradient-to-r md:from-[#111111]/92 md:via-[#111111]/60 md:to-transparent"
        />

        <div className="relative z-10 max-w-xl space-y-4 p-6 text-white sm:p-10 md:p-12">
          <Badge variant="status" className="hidden sm:inline-flex">
            {HERO_CONTENT.badgeDesktop}
          </Badge>
          <Badge variant="status" className="sm:hidden">
            {HERO_CONTENT.badgeMobile}
          </Badge>

          <Typography
            variant="display-lg"
            as="h1"
            className="hidden text-balance text-white sm:block"
          >
            {HERO_CONTENT.headline}
          </Typography>
          <Typography
            variant="display-lg-mobile"
            as="h1"
            className="text-balance text-white sm:hidden"
          >
            {HERO_CONTENT.headline}
          </Typography>

          <Typography
            variant="body-lg"
            className="hidden text-pretty text-white/85 sm:block"
          >
            {HERO_CONTENT.subtitleDesktop}
          </Typography>
          <Typography
            variant="body-md"
            className="text-pretty text-white/85 sm:hidden"
          >
            {HERO_CONTENT.subtitleMobile}
          </Typography>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              asChild
              size="lg"
              className="border border-white/25 bg-[#111111] text-white hover:bg-[#27272A] dark:border-white/25 dark:bg-[#111111] dark:text-white dark:hover:bg-[#27272A]"
            >
              <a href={HERO_CONTENT.primaryCta.href}>
                {HERO_CONTENT.primaryCta.label}
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white bg-white text-[#111111] hover:bg-white/90 hover:text-[#111111] dark:border-white dark:bg-white dark:text-[#111111] dark:hover:bg-white/90 dark:hover:text-[#111111]"
            >
              <a href={HERO_CONTENT.secondaryCta.href}>
                <span className="hidden sm:inline">
                  {HERO_CONTENT.secondaryCta.labelDesktop}
                </span>
                <span className="sm:hidden">
                  {HERO_CONTENT.secondaryCta.labelMobile}
                </span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
