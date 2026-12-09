import { useMemo, useState } from 'react'
import {
  Menu,
  Minus,
  Moon,
  Palette,
  Plus,
  Search,
  ShoppingBag,
  Sun,
  Trash2,
  User,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Typography } from '@/components/ui/typography'
import {
  ALL_CATALOG_PRODUCTS,
  HEADER_NAV_LINKS,
  type ProductItem,
} from '@/data/storefront'
import { useTheme } from '@/hooks/use-theme'

export interface BagLineItem {
  product: ProductItem
  quantity: number
}

export interface StorefrontHeaderProps {
  bagItems: readonly BagLineItem[]
  onAddToBag: (product: ProductItem) => void
  onUpdateQuantity: (productId: string, delta: number) => void
  onRemoveItem: (productId: string) => void
  onOpenDesignSystem?: () => void
}

export function StorefrontHeader({
  bagItems,
  onAddToBag,
  onUpdateQuantity,
  onRemoveItem,
  onOpenDesignSystem,
}: StorefrontHeaderProps) {
  const { config, mode, toggleMode } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [bagOpen, setBagOpen] = useState(false)

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = bagItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return ALL_CATALOG_PRODUCTS.slice(0, 4)
    return ALL_CATALOG_PRODUCTS.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.notes.toLowerCase().includes(query) ||
        item.concentrationTag.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const formatPrice = (amount: number) =>
    `${config.brand.currencySymbol}${amount.toLocaleString(config.brand.locale)}`

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-(--ds-container-max) items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Left: Mobile Menu + Brand Wordmark */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <SheetHeader className="border-b border-border pb-4 text-left">
                <SheetTitle className="font-heading text-xl tracking-tight">
                  {config.brand.name}
                </SheetTitle>
                <SheetDescription className="ds-type-label-sm uppercase tracking-wider">
                  {config.brand.tagline}
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1 px-4"
              >
                {HEADER_NAV_LINKS.map((item) => (
                  <SheetClose asChild key={item.label}>
                    <a
                      href={item.href}
                      className="ds-type-label-lg flex items-center justify-between border-b border-border/60 py-3 text-foreground transition-colors hover:text-muted-foreground"
                    >
                      <span>{item.label}</span>
                    </a>
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-2 border-t border-border p-4">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={toggleMode}
                >
                  {mode === 'light' ? <Moon /> : <Sun />}
                  <span>
                    {mode === 'light'
                      ? 'Switch to Dark Mode'
                      : 'Switch to Light Mode'}
                  </span>
                </Button>
                {onOpenDesignSystem ? (
                  <SheetClose asChild>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={onOpenDesignSystem}
                    >
                      <Palette />
                      <span>View Design System</span>
                    </Button>
                  </SheetClose>
                ) : null}
              </div>
            </SheetContent>
          </Sheet>

          <a
            href="#"
            className="flex flex-col leading-none md:flex-row md:items-baseline md:gap-2.5"
          >
            <Typography
              variant="headline-md"
              as="span"
              className="tracking-tight text-foreground"
            >
              {config.brand.name}
            </Typography>
            <Typography
              variant="label-sm"
              as="span"
              className="text-[10px] uppercase tracking-wider text-muted-foreground sm:text-[11px]"
            >
              {config.brand.tagline}
            </Typography>
          </a>
        </div>

        {/* Center: Desktop Main Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {HEADER_NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="ds-type-label-lg text-muted-foreground transition-colors duration-(--ds-motion-state-duration) ease-(--ds-motion-state-easing) hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Utility Icon Actions */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {onOpenDesignSystem ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={onOpenDesignSystem}
              aria-label="View design system tokens"
              title="Design System Tokens"
              className="hidden lg:inline-flex"
            >
              <Palette />
            </Button>
          ) : null}

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMode}
            aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
            title={mode === 'light' ? 'Dark Mode' : 'Light Mode'}
            className="hidden sm:inline-flex"
          >
            {mode === 'light' ? <Moon /> : <Sun />}
          </Button>

          {/* Search Sheet */}
          <Sheet open={searchOpen} onOpenChange={setSearchOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Search fragrances"
              >
                <Search />
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="mx-auto max-w-3xl">
              <SheetHeader className="border-b border-border pb-4 text-left">
                <SheetTitle className="font-heading text-xl">
                  Search SEBA Fragrances
                </SheetTitle>
                <SheetDescription>
                  Search by fragrance name, concentration, or olfactory notes
                  (e.g. Oud, Saffron, Rose).
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-4 px-4 pb-6">
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search Oud, Saffron, Rose, Extrait..."
                    className="ds-type-body-md h-10 w-full rounded-(--ds-radius-control) border border-input bg-background pr-3 pl-9 text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  />
                </div>

                {searchResults.length === 0 ? (
                  <Typography
                    variant="body-md"
                    className="py-6 text-center text-muted-foreground"
                  >
                    No fragrances matched &ldquo;{searchQuery}&rdquo;.
                  </Typography>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {searchResults.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-3 rounded-(--ds-radius-card) border border-border bg-card p-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.imageAlt}
                            className="size-14 shrink-0 rounded-(--ds-radius-card) border border-border bg-surface-low object-cover"
                          />
                          <div>
                            <Typography variant="title-md" as="p">
                              {product.title}
                            </Typography>
                            <Typography
                              variant="body-sm"
                              className="text-muted-foreground"
                            >
                              {product.notes}
                            </Typography>
                            <Typography
                              variant="mono-sm"
                              className="mt-0.5 tabular-nums"
                            >
                              {formatPrice(product.price)}
                            </Typography>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => {
                            onAddToBag(product)
                            setSearchOpen(false)
                            setBagOpen(true)
                          }}
                        >
                          Add
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Account"
            className="hidden md:inline-flex"
          >
            <User />
          </Button>

          {/* Bag Drawer */}
          <Sheet open={bagOpen} onOpenChange={setBagOpen}>
            <SheetTrigger asChild>
              <Button
                id="bag-button"
                variant="ghost"
                size="icon"
                className="relative"
                aria-label={`Open shopping bag, ${bagCount} items`}
              >
                <ShoppingBag />
                <Badge
                  id="bag-count"
                  className="pointer-events-none absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1.5"
                >
                  {bagCount}
                </Badge>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col">
              <SheetHeader className="border-b border-border pb-4 text-left">
                <SheetTitle className="font-heading text-xl">
                  Your Bag ({bagCount})
                </SheetTitle>
                <SheetDescription>
                  {subtotal >= 999
                    ? 'Unlocked Free Express Shipping across India.'
                    : `Add ${formatPrice(999 - subtotal)} more for Free Shipping.`}
                </SheetDescription>
              </SheetHeader>

              {bagItems.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                  <ShoppingBag className="size-8 text-muted-foreground" />
                  <Typography variant="title-md">Your bag is empty</Typography>
                  <Typography
                    variant="body-sm"
                    className="text-muted-foreground"
                  >
                    Add an Eau de Parfum or Concentrated Attar to begin.
                  </Typography>
                </div>
              ) : (
                <>
                  <div className="flex-1 divide-y divide-border overflow-y-auto px-4">
                    {bagItems.map(({ product, quantity }) => (
                      <div key={product.id} className="flex gap-3 py-4">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-20 w-16 shrink-0 rounded-(--ds-radius-card) border border-border bg-surface-low object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between gap-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Typography variant="title-md" as="p">
                                {product.title}
                              </Typography>
                              <Typography
                                variant="mono-sm"
                                className="text-muted-foreground"
                              >
                                {product.concentrationTag}
                              </Typography>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Remove ${product.title}`}
                              onClick={() => onRemoveItem(product.id)}
                            >
                              <Trash2 />
                            </Button>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="inline-flex items-center gap-1 rounded-(--ds-radius-control) border border-border">
                              <Button
                                variant="ghost"
                                size="icon-xs"
                                aria-label={`Decrease quantity of ${product.title}`}
                                onClick={() => onUpdateQuantity(product.id, -1)}
                              >
                                <Minus />
                              </Button>
                              <span className="ds-type-mono-sm px-2 tabular-nums">
                                {quantity}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon-xs"
                                aria-label={`Increase quantity of ${product.title}`}
                                onClick={() => onUpdateQuantity(product.id, 1)}
                              >
                                <Plus />
                              </Button>
                            </div>

                            <Typography
                              variant="title-md"
                              className="tabular-nums"
                            >
                              {formatPrice(product.price * quantity)}
                            </Typography>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <SheetFooter className="border-t border-border">
                    <div className="flex items-center justify-between pb-2">
                      <Typography variant="label-lg">Subtotal</Typography>
                      <Typography variant="title-lg" className="tabular-nums">
                        {formatPrice(subtotal)}
                      </Typography>
                    </div>
                    <Button size="lg" className="w-full">
                      Proceed to Checkout
                    </Button>
                  </SheetFooter>
                </>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
