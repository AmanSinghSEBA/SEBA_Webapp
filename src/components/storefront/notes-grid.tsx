import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Typography } from '@/components/ui/typography'
import { NOTES_SECTION } from '@/data/storefront'

export function NotesGrid() {
  return (
    <section
      id="notes"
      className="mx-auto max-w-(--ds-container-max) px-4 py-8 sm:px-6 sm:py-12"
    >
      <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
        <div className="space-y-1">
          <Typography variant="headline-lg" as="h2" className="hidden sm:block">
            {NOTES_SECTION.title}
          </Typography>
          <Typography
            variant="headline-lg-mobile"
            as="h2"
            className="sm:hidden"
          >
            {NOTES_SECTION.title}
          </Typography>
          <Typography
            variant="body-md"
            className="hidden text-muted-foreground sm:block"
          >
            {NOTES_SECTION.subtitle}
          </Typography>
        </div>

        <a
          href={NOTES_SECTION.href}
          className="ds-type-label-md inline-flex shrink-0 items-center gap-1 text-foreground transition-colors hover:text-muted-foreground sm:ds-type-label-lg"
        >
          <span className="hidden sm:inline">{NOTES_SECTION.ctaDesktop}</span>
          <span className="sm:hidden">{NOTES_SECTION.ctaMobile}</span>
          <ArrowRight className="size-3.5 sm:size-4" />
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
        {NOTES_SECTION.items.map((note) => (
          <a key={note.id} href={note.href} className="group block">
            <Card className="h-full gap-0 py-0 transition-colors duration-(--ds-motion-state-duration) ease-(--ds-motion-state-easing) group-hover:border-primary">
              <div className="aspect-square overflow-hidden border-b border-border bg-surface-low">
                <img
                  src={note.image}
                  alt={note.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-(--ds-motion-enter-duration) ease-(--ds-motion-enter-easing) group-hover:scale-105"
                />
              </div>

              <div className="space-y-0.5 p-3.5 sm:p-4">
                <Typography variant="title-md" as="h3" className="sm:ds-type-title-lg">
                  {note.title}
                </Typography>
                <Typography
                  variant="body-sm"
                  className="text-muted-foreground"
                >
                  {note.countLabel}
                </Typography>
              </div>
            </Card>
          </a>
        ))}
      </div>
    </section>
  )
}
