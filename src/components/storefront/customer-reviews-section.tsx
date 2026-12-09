import { Star } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Typography } from '@/components/ui/typography'
import { REVIEWS_SECTION } from '@/data/storefront'

export function CustomerReviewsSection() {
  return (
    <section
      aria-label="Verified customer reviews"
      className="mx-auto max-w-(--ds-container-max) px-4 pt-4 pb-12 sm:px-6 sm:pb-16"
    >
      <div className="mb-6 space-y-2 sm:mb-8">
        <Typography variant="headline-lg" as="h2" className="hidden sm:block">
          {REVIEWS_SECTION.title}
        </Typography>
        <Typography
          variant="headline-lg-mobile"
          as="h2"
          className="sm:hidden"
        >
          {REVIEWS_SECTION.title}
        </Typography>

        <div className="flex items-center gap-2 text-foreground">
          <Star className="size-4 fill-current" aria-hidden="true" />
          <Typography variant="body-md" className="text-muted-foreground">
            {REVIEWS_SECTION.summary}
          </Typography>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {REVIEWS_SECTION.items.map((review) => (
          <Card key={review.id} className="justify-between gap-0 py-0">
            <CardContent className="p-5 sm:p-6">
              <Typography variant="body-md" className="text-foreground">
                &ldquo;{review.quote}&rdquo;
              </Typography>
            </CardContent>

            <CardFooter className="justify-between border-t border-border bg-transparent px-5 py-3.5 sm:px-6">
              <Typography variant="title-md" as="span">
                {review.author}
              </Typography>
              <Typography
                variant="label-sm"
                as="span"
                className="uppercase tracking-wider text-muted-foreground"
              >
                {review.badge}
              </Typography>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}
