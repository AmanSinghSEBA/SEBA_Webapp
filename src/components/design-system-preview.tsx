import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Droplets,
  Moon,
  ShoppingBag,
  Sparkles,
  Sun,
} from 'lucide-react'
import { useTheme } from '@/hooks/use-theme'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Typography, type TypographyVariant } from '@/components/ui/typography'

const TYPOGRAPHY_SAMPLES: ReadonlyArray<{
  variant: TypographyVariant
  label: string
  sample: string
}> = [
  {
    variant: 'display-lg',
    label: 'display-lg',
    sample: 'Smell Expensive, Every Day',
  },
  {
    variant: 'headline-lg',
    label: 'headline-lg',
    sample: 'Signature Extrait & Heritage Attars',
  },
  {
    variant: 'headline-md',
    label: 'headline-md',
    sample: 'Sovereign Oud Reserve',
  },
  {
    variant: 'title-lg',
    label: 'title-lg',
    sample: 'Noir Velvet Eau de Parfum — 100ml',
  },
  {
    variant: 'body-lg',
    label: 'body-lg',
    sample:
      'Small-batch Eau de Parfums and concentrated heritage attars blended with imported French and Middle Eastern oils.',
  },
  {
    variant: 'body-md',
    label: 'body-md',
    sample: 'Saffron · Smoked Agarwood · Warm Ambergris · Madagascar Vanilla',
  },
  {
    variant: 'label-md',
    label: 'label-md',
    sample: 'SMOKED OUD & SAFFRON',
  },
  {
    variant: 'mono-sm',
    label: 'mono-sm',
    sample: '30% OIL · BATCH 042 · ₹1,499',
  },
]

const COLLECTION_PREVIEW: Record<
  string,
  { title: string; subtitle: string; notes: string; price: string; mrp: string }
> = {
  all: {
    title: 'Sovereign Oud 100ml',
    subtitle: 'Extrait de Parfum · Best Seller',
    notes: 'Saffron · Smoked Agarwood · Ambergris',
    price: '₹1,499',
    mrp: '₹2,199',
  },
  him: {
    title: 'Noir Leather 100ml',
    subtitle: 'Eau de Parfum · For Him',
    notes: 'Cardamom · Tuscan Leather · Vetiver',
    price: '₹1,199',
    mrp: '₹1,799',
  },
  her: {
    title: 'Damascus Velvet 100ml',
    subtitle: 'Eau de Parfum · For Her',
    notes: 'Black Plum · Damascus Rose · White Musk',
    price: '₹1,099',
    mrp: '₹1,699',
  },
  attars: {
    title: 'Royal Mysore Attar 12ml',
    subtitle: 'Concentrated Oil · Alcohol-Free',
    notes: 'Aged Sandalwood · Kashmiri Saffron · Oud',
    price: '₹899',
    mrp: '₹1,399',
  },
}

export function DesignSystemPreview({
  onBackToStorefront,
}: {
  onBackToStorefront?: () => void
}) {
  const { config, mode, toggleMode } = useTheme()
  const [bagCount, setBagCount] = useState(2)
  const palette = config.colors[mode]

  const colorSwatches = [
    { name: 'Primary', token: 'primary', hex: palette.primary, fg: palette.onPrimary },
    { name: 'Secondary', token: 'secondary', hex: palette.secondary, fg: palette.onSecondary },
    { name: 'Tertiary', token: 'tertiary', hex: palette.tertiary, fg: palette.onTertiary },
    { name: 'Background', token: 'background', hex: palette.background, fg: palette.onBackground },
    {
      name: 'Surface Low',
      token: 'surfaceContainerLow',
      hex: palette.surfaceContainerLow,
      fg: palette.onSurface,
    },
    {
      name: 'Surface Container',
      token: 'surfaceContainer',
      hex: palette.surfaceContainer,
      fg: palette.onSurface,
    },
    {
      name: 'Surface High',
      token: 'surfaceContainerHigh',
      hex: palette.surfaceContainerHigh,
      fg: palette.onSurface,
    },
    {
      name: 'Outline Variant',
      token: 'outlineVariant',
      hex: palette.outlineVariant,
      fg: palette.onSurface,
    },
    { name: 'Error', token: 'error', hex: palette.error, fg: palette.onError },
  ]

  const radiusTokens = [
    { label: 'control', value: config.radius.control },
    { label: 'card', value: config.radius.card },
    { label: 'md', value: config.radius.md },
    { label: 'lg', value: config.radius.lg },
    { label: 'pill', value: config.radius.pill },
  ]

  const spacingTokens = [
    { label: 'gutter-xs', value: config.spacing.gutterXs },
    { label: 'gutter-sm', value: config.spacing.gutterSm },
    { label: 'gutter-md', value: config.spacing.gutterMd },
    { label: 'gutter-lg', value: config.spacing.gutterLg },
    { label: 'gutter-xl', value: config.spacing.gutterXl },
    { label: 'section', value: config.spacing.section },
  ]

  return (
    <div className="min-h-svh bg-background text-foreground">
      {/* Sticky Minimal Architectural Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-(--ds-container-max) items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Typography variant="headline-sm" as="span" className="tracking-tight">
              {config.brand.name}
            </Typography>
            <Badge variant="outline" className="hidden sm:inline-flex">
              {config.brand.fullName} · Design System
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            {onBackToStorefront ? (
              <Button variant="ghost" size="sm" onClick={onBackToStorefront}>
                <ArrowLeft />
                <span>Storefront</span>
              </Button>
            ) : null}
            <Badge variant="secondary" className="ds-type-mono-sm">
              {mode.toUpperCase()}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleMode}
              aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
            >
              {mode === 'light' ? <Moon /> : <Sun />}
              <span>{mode === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-(--ds-container-max) space-y-12 px-4 py-10 sm:px-6">
        {/* Editorial Intro */}
        <section className="space-y-4 border-b border-border pb-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="status">Step 1 · Design System</Badge>
            <Badge variant="outline" className="ds-type-mono-sm">
              src/config/theme.config.ts
            </Badge>
          </div>
          <Typography variant="display-lg" className="max-w-3xl text-balance">
            {config.brand.fullName}
          </Typography>
          <Typography
            variant="body-lg"
            className="max-w-2xl text-muted-foreground"
          >
            {config.brand.tagline} — dynamic monochrome design tokens,{' '}
            {config.fonts.display.family} + {config.fonts.sans.family} +{' '}
            {config.fonts.mono.family} typography, and aligned shadcn/ui
            primitives. Updating <code className="ds-type-mono-sm">theme.config.ts</code>{' '}
            propagates across every surface and component.
          </Typography>
        </section>

        {/* Color Palette */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <Typography variant="label-sm" className="uppercase text-muted-foreground">
                01 · Color System
              </Typography>
              <Typography variant="headline-md">
                Obsidian &amp; Pure White Tonal Palette ({mode})
              </Typography>
            </div>
            <Typography variant="mono-sm" className="text-muted-foreground">
              9 core semantic tokens
            </Typography>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {colorSwatches.map((swatch) => (
              <Card key={swatch.token} size="sm" className="gap-0 py-0">
                <div
                  className="flex h-20 items-end border-b border-border p-3"
                  style={{ backgroundColor: swatch.hex, color: swatch.fg }}
                >
                  <span className="ds-type-mono-sm">{swatch.hex}</span>
                </div>
                <div className="p-3">
                  <Typography variant="label-md" as="p">
                    {swatch.name}
                  </Typography>
                  <Typography
                    variant="body-sm"
                    className="text-muted-foreground"
                  >
                    colors.{mode}.{swatch.token}
                  </Typography>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Typography Scale */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <Typography variant="label-sm" className="uppercase text-muted-foreground">
                02 · Typography Scale
              </Typography>
              <Typography variant="headline-md">
                {config.fonts.display.family} · {config.fonts.sans.family} ·{' '}
                {config.fonts.mono.family}
              </Typography>
            </div>
            <Typography variant="mono-sm" className="text-muted-foreground">
              Loaded dynamically via Google Fonts
            </Typography>
          </div>

          <Card className="divide-y divide-border gap-0 py-0">
            {TYPOGRAPHY_SAMPLES.map((item) => {
              const token = config.typography[item.variant]
              const fontFamily = config.fonts[token.role].family
              return (
                <div
                  key={item.variant}
                  className="grid gap-3 px-5 py-4 md:grid-cols-[220px_1fr] md:items-baseline"
                >
                  <div className="space-y-0.5">
                    <Typography variant="label-md" as="p">
                      {item.label}
                    </Typography>
                    <Typography
                      variant="mono-sm"
                      as="p"
                      className="text-muted-foreground"
                    >
                      {fontFamily} · {token.fontSize} / {token.lineHeight}
                    </Typography>
                  </div>
                  <Typography
                    variant={item.variant}
                    className={
                      item.variant === 'label-md' ? 'uppercase' : undefined
                    }
                  >
                    {item.sample}
                  </Typography>
                </div>
              )
            })}
          </Card>
        </section>

        {/* Radii, Spacing & Motion */}
        <section className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <Typography variant="label-sm" className="uppercase text-muted-foreground">
                03 · Shapes &amp; Radii
              </Typography>
              <CardTitle>Architectural Chamfered Minimal</CardTitle>
              <CardDescription>
                Tailored {config.radius.control} controls &amp; cards paired with{' '}
                {config.radius.pill} pill chips.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {radiusTokens.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-start gap-2 border border-border bg-surface-low p-3"
                  style={{ borderRadius: item.value }}
                >
                  <div
                    className="h-8 w-full border border-foreground/30 bg-background"
                    style={{ borderRadius: item.value }}
                  />
                  <div>
                    <Typography variant="label-md" as="p">
                      {item.label}
                    </Typography>
                    <Typography variant="mono-sm" className="text-muted-foreground">
                      {item.value}
                    </Typography>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Typography variant="label-sm" className="uppercase text-muted-foreground">
                04 · Spacing &amp; Motion
              </Typography>
              <CardTitle>8px Rhythm &amp; Tactile Transitions</CardTitle>
              <CardDescription>
                State changes settle in {config.motion.stateChange.duration} (
                {config.motion.stateChange.timingFunction}); surfaces enter in{' '}
                {config.motion.surfaceEnter.duration}.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {spacingTokens.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <Typography
                    variant="mono-sm"
                    className="w-24 shrink-0 text-muted-foreground"
                  >
                    {item.label}
                  </Typography>
                  <div
                    className="h-3 bg-primary"
                    style={{ width: item.value }}
                  />
                  <Typography variant="mono-sm">{item.value}</Typography>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* shadcn/ui Component Parity */}
        <section className="space-y-5">
          <div>
            <Typography variant="label-sm" className="uppercase text-muted-foreground">
              05 · Core Components
            </Typography>
            <Typography variant="headline-md">
              SEBA shadcn/ui Primitives
            </Typography>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Buttons & Badges */}
            <Card>
              <CardHeader>
                <CardTitle>Buttons &amp; Badges</CardTitle>
                <CardDescription>
                  Primary, outline, icon actions, and pill status badges.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Button onClick={() => setBagCount((c) => c + 1)}>
                    <ShoppingBag data-icon="inline-start" />
                    Add to Bag
                  </Button>
                  <Button variant="outline">Explore Notes</Button>
                  <Button disabled>Sold Out</Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open shopping bag"
                  >
                    <ShoppingBag />
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                  <Badge>{bagCount}</Badge>
                  <Badge variant="status">Best Seller</Badge>
                  <Badge variant="success">Save {config.brand.currencySymbol}500</Badge>
                  <Badge variant="outline" className="ds-type-mono-sm">
                    30% OIL
                  </Badge>
                  <span
                    role="status"
                    aria-label="Live offer"
                    className="inline-block size-2 rounded-full bg-primary"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Pill Tabs */}
            <Card>
              <CardHeader>
                <CardTitle>Collection Tabs</CardTitle>
                <CardDescription>
                  Pill filter chips built on shadcn/ui Tabs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all">
                  <TabsList variant="pill">
                    <TabsTrigger value="all">
                      <Sparkles />
                      Best Sellers
                    </TabsTrigger>
                    <TabsTrigger value="him">For Him</TabsTrigger>
                    <TabsTrigger value="her">For Her</TabsTrigger>
                    <TabsTrigger value="attars">
                      <Droplets />
                      Attars
                    </TabsTrigger>
                  </TabsList>

                  {Object.entries(COLLECTION_PREVIEW).map(([key, item]) => (
                    <TabsContent key={key} value={key} className="mt-4">
                      <div className="flex flex-col justify-between gap-3 border border-border bg-surface-low p-4 sm:flex-row sm:items-center">
                        <div className="space-y-1">
                          <Typography variant="label-sm" className="uppercase text-muted-foreground">
                            {item.subtitle}
                          </Typography>
                          <Typography variant="title-md" as="p">
                            {item.title}
                          </Typography>
                          <Typography variant="body-sm" className="text-muted-foreground">
                            {item.notes}
                          </Typography>
                        </div>
                        <div className="flex items-baseline gap-2 tabular-nums">
                          <Typography variant="title-md">{item.price}</Typography>
                          <Typography
                            variant="body-sm"
                            className="text-muted-foreground line-through"
                          >
                            {item.mrp}
                          </Typography>
                        </div>
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Card Variants */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Sovereign Oud 100ml</CardTitle>
                <CardDescription>
                  Saffron · Smoked Agarwood · Amber
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-3 h-32 w-full border border-border bg-surface-low" />
                <Typography variant="body-md" className="text-muted-foreground">
                  Lasts easily 10+ hours on skin and projects like a niche luxury
                  bottle.
                </Typography>
              </CardContent>
            </Card>

            <Card className="justify-between">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="status">Best Seller</Badge>
                  <Typography variant="mono-sm" className="text-muted-foreground">
                    30% OIL
                  </Typography>
                </div>
                <CardTitle className="mt-2">Noir Velvet Eau de Parfum</CardTitle>
                <CardDescription>
                  Black Plum · Damascus Rose · Musk
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2 tabular-nums">
                  <Typography variant="title-lg">
                    {config.brand.currencySymbol}899
                  </Typography>
                  <Typography
                    variant="body-sm"
                    className="text-muted-foreground line-through"
                  >
                    {config.brand.currencySymbol}1,599
                  </Typography>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  onClick={() => setBagCount((c) => c + 1)}
                >
                  Add to Bag
                </Button>
              </CardFooter>
            </Card>

            <Card className="justify-between bg-surface-low transition-colors duration-(--ds-motion-state-duration) hover:border-primary">
              <CardHeader>
                <CardTitle>Oud &amp; Woods</CardTitle>
                <CardDescription>18 Extrait &amp; Attar Blends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-32 w-full border border-border bg-background" />
              </CardContent>
              <CardFooter className="justify-between bg-transparent">
                <Typography variant="label-lg">Explore Note</Typography>
                <ArrowRight className="size-4" />
              </CardFooter>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
