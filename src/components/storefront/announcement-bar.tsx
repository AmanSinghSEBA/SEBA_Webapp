import { Typography } from '@/components/ui/typography'
import { ANNOUNCEMENT_BAR } from '@/data/storefront'

export function AnnouncementBar() {
  return (
    <div className="w-full bg-primary px-4 py-2 text-center text-primary-foreground">
      <Typography variant="label-md" as="p" className="hidden sm:block">
        {ANNOUNCEMENT_BAR.desktop}
      </Typography>
      <Typography variant="label-sm" as="p" className="sm:hidden">
        {ANNOUNCEMENT_BAR.mobile}
      </Typography>
    </div>
  )
}
