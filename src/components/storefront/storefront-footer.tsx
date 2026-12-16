import { Link } from 'react-router'
import { Typography } from '@/components/ui/typography'
import { FOOTER_CONTENT } from '@/data/storefront'
import { useTheme } from '@/hooks/use-theme'

export function StorefrontFooter() {
  const { config } = useTheme()

  return (
    <footer className="border-t border-border bg-inverse-surface py-12 text-inverse-on-surface">
      <div className="mx-auto max-w-(--ds-container-max) px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 space-y-3">
            <Typography variant="headline-md" as="p">
              {config.brand.name}
            </Typography>
            <Typography
              variant="body-md"
              className="max-w-md opacity-75"
            >
              {FOOTER_CONTENT.bio}
            </Typography>
          </div>

          <div className="space-y-3">
            <Typography
              variant="label-md"
              as="h3"
              className="uppercase tracking-wider opacity-70"
            >
              {FOOTER_CONTENT.collectionsTitle}
            </Typography>
            <ul className="space-y-2">
              {FOOTER_CONTENT.collectionsLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="ds-type-body-md opacity-85 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <Typography
              variant="label-md"
              as="h3"
              className="uppercase tracking-wider opacity-70"
            >
              {FOOTER_CONTENT.supportTitle}
            </Typography>
            <ul className="space-y-2">
              {FOOTER_CONTENT.supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="ds-type-body-md opacity-85 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-current/15 pt-6">
          <Typography variant="body-sm" className="opacity-70">
            {FOOTER_CONTENT.copyright}
          </Typography>
          <Link
            to="/admin"
            className="ds-type-mono-sm opacity-65 transition-opacity hover:opacity-100"
          >
            Catalog Studio
          </Link>
        </div>
      </div>
    </footer>
  )
}
