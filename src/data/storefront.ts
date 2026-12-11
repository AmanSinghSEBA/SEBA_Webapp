export interface NavLinkItem {
  label: string
  href: string
  collectionTab?: CollectionCategory
}

export interface StoryCollectionItem {
  id: string
  label: string
  mobileLabel?: string
  href: string
  image: string
  imageAlt: string
  isFeatured?: boolean
  isSecondaryRing?: boolean
  collectionTab?: CollectionCategory
}

export interface FormatCardItem {
  id: string
  eyebrow: string
  title: string
  mobileTitle: string
  description: string
  mobileDescription: string
  ctaLabel: string
  mobileCtaLabel: string
  href: string
  image: string
  imageAlt: string
}

export interface NoteCategoryItem {
  id: string
  title: string
  countLabel: string
  href: string
  image: string
  imageAlt: string
}

export type CollectionCategory = 'all' | 'him' | 'her' | 'attar'

export interface ProductItem {
  id: string
  title: string
  concentrationTag: string
  mobileConcentrationTag?: string
  notes: string
  mobileNotes?: string
  price: number
  originalPrice: number
  image: string
  imageAlt: string
  badge?: {
    label: string
    variant: 'status' | 'success'
  }
  rating?: {
    score: string
    count: number
  }
  categories: readonly Exclude<CollectionCategory, 'all'>[]
}

export const ANNOUNCEMENT_BAR = {
  desktop:
    'Buy 2 Get 1 Free (Live) · IFRA Certified Perfume Oils · Free Shipping Above ₹999',
  mobile: 'Buy 2 Get 1 Free · IFRA Certified Oils · Free Shipping ₹999+',
} as const

export const HEADER_NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Best Sellers', href: '#bestsellers', collectionTab: 'all' },
  { label: 'For Him', href: '#bestsellers', collectionTab: 'him' },
  { label: 'For Her', href: '#bestsellers', collectionTab: 'her' },
  { label: 'Pure Attars', href: '#rollon-attars', collectionTab: 'attar' },
  { label: 'By Notes', href: '#notes' },
  { label: 'Gift Boxes', href: '#gift-boxes' },
]

export const STORY_COLLECTIONS: readonly StoryCollectionItem[] = [
  {
    id: 'best-sellers',
    label: 'Best Sellers',
    href: '#bestsellers',
    image: '/images/fragrance-oud.jpg',
    imageAlt: 'SEBA Best Seller Extrait de Parfum bottle',
    isFeatured: true,
    collectionTab: 'all',
  },
  {
    id: 'for-him',
    label: 'For Him',
    href: '#bestsellers',
    image: '/images/fragrance-neroli.jpg',
    imageAlt: 'SEBA Men fragrance bottle',
    collectionTab: 'him',
  },
  {
    id: 'for-her',
    label: 'For Her',
    href: '#bestsellers',
    image: '/images/fragrance-rose.jpg',
    imageAlt: 'SEBA Women floral perfume flacon',
    collectionTab: 'her',
  },
  {
    id: 'pure-attars',
    label: 'Pure Attars',
    mobileLabel: 'Attars',
    href: '#rollon-attars',
    image: '/images/fragrance-attar.jpg',
    imageAlt: 'SEBA concentrated roll-on attar oil vial',
    isSecondaryRing: true,
    collectionTab: 'attar',
  },
  {
    id: 'gift-sets',
    label: 'Gift Sets',
    href: '#gift-boxes',
    image: '/images/fragrance-amber.jpg',
    imageAlt: 'SEBA Signature Gift Set collection',
  },
  {
    id: 'oud-edit',
    label: 'Oud Edit',
    href: '#notes',
    image: '/images/fragrance-oud.jpg',
    imageAlt: 'SEBA Oud & Woods fragrance family',
  },
]

export const HERO_CONTENT = {
  badgeDesktop: 'SIGNATURE EXTRAIT COLLECTION',
  badgeMobile: 'Signature Extrait',
  headline: 'Smell Expensive, Every Day',
  subtitleDesktop:
    'Small-batch Eau de Parfums and alcohol-free heritage attars blended with imported oils for 10+ hour skin longevity.',
  subtitleMobile:
    'High-oil Eau de Parfums and alcohol-free heritage attars crafted to linger from morning to midnight.',
  primaryCta: {
    label: 'Shop Best Sellers',
    href: '#bestsellers',
  },
  secondaryCta: {
    labelDesktop: 'Explore Gift Boxes',
    labelMobile: 'Gift Boxes',
    href: '#gift-boxes',
  },
  image: '/images/hero-sovereign-oud.jpg',
  imageAlt:
    'SEBA Sovereign Oud luxury glass perfume flacon on warm alabaster stone',
} as const

export const FORMAT_SECTION = {
  title: 'Two Ways to Wear SEBA',
  subtitle:
    'Explore our fine spray Eau de Parfums and alcohol-free concentrated Roll-On Attars.',
  items: [
    {
      id: 'edp',
      eyebrow: '50ML · 100ML SPRAY BOTTLES',
      title: 'Luxury Perfumes (EDP)',
      mobileTitle: 'Perfumes (EDP)',
      description:
        '25–30% imported perfume oil concentration for wide room-filling projection. Starting ₹749.',
      mobileDescription: '30% oil concentration. From ₹749.',
      ctaLabel: 'Shop Perfumes',
      mobileCtaLabel: 'Shop Perfumes',
      href: '#bestsellers',
      image: '/images/fragrance-oud.jpg',
      imageAlt: 'SEBA Luxury Eau de Parfum glass spray bottle',
    },
    {
      id: 'attars',
      eyebrow: '6ML · 12ML ROLL-ON OILS',
      title: 'Roll-On (Attars)',
      mobileTitle: 'Roll-On (Attars)',
      description:
        '100% pure alcohol-free concentrated oils for intimate, pulse-point longevity. Starting ₹349.',
      mobileDescription: '100% alcohol-free oil. From ₹349.',
      ctaLabel: 'Shop Roll-On Attars',
      mobileCtaLabel: 'Shop Roll-Ons',
      href: '#rollon-attars',
      image: '/images/fragrance-attar.jpg',
      imageAlt: 'SEBA Roll-On concentrated attar oil vial',
    },
  ] satisfies readonly FormatCardItem[],
} as const

export const NOTES_SECTION = {
  title: 'Shop by Notes',
  subtitle:
    'Explore full bottles and attars by their signature olfactory heart.',
  ctaDesktop: 'View all notes',
  ctaMobile: 'View all',
  href: '#bestsellers',
  items: [
    {
      id: 'oud-woods',
      title: 'Oud & Woods',
      countLabel: '14 Bottles & Attars',
      href: '#bestsellers',
      image: '/images/fragrance-oud.jpg',
      imageAlt: 'Oud and smoked agarwood fragrance bottle',
    },
    {
      id: 'vanilla-amber',
      title: 'Vanilla & Amber',
      countLabel: '11 Warm Blends',
      href: '#bestsellers',
      image: '/images/fragrance-amber.jpg',
      imageAlt: 'Warm vanilla and golden amber fragrance bottle',
    },
    {
      id: 'damask-rose',
      title: 'Damask Rose',
      countLabel: '9 Floral Extraits',
      href: '#bestsellers',
      image: '/images/fragrance-rose.jpg',
      imageAlt: 'Damask rose perfume bottle with rose petal',
    },
    {
      id: 'spiced-saffron',
      title: 'Spiced Saffron',
      countLabel: '8 Signature Attars',
      href: '#rollon-attars',
      image: '/images/fragrance-attar.jpg',
      imageAlt: 'Kashmiri saffron concentrated attar vial',
    },
  ] satisfies readonly NoteCategoryItem[],
} as const

export const BEST_SELLER_TABS: readonly {
  value: CollectionCategory
  label: string
  mobileLabel?: string
}[] = [
  { value: 'all', label: 'All' },
  { value: 'him', label: 'For Him' },
  { value: 'her', label: 'For Her' },
  { value: 'attar', label: 'Pure Attars', mobileLabel: 'Attars' },
]

export const BEST_SELLER_PRODUCTS: readonly ProductItem[] = [
  {
    id: 'sovereign-oud',
    title: 'Sovereign Oud',
    concentrationTag: '30% EXTRAIT · 100ML',
    notes: 'Saffron · Agarwood · Amber',
    price: 899,
    originalPrice: 1599,
    image: '/images/fragrance-oud.jpg',
    imageAlt: 'Sovereign Oud 100ml Extrait de Parfum bottle',
    badge: { label: 'BEST SELLER', variant: 'status' },
    rating: { score: '4.9', count: 412 },
    categories: ['him'],
  },
  {
    id: 'velvet-rose-noir',
    title: 'Velvet Rose Noir',
    concentrationTag: '25% EDP · 100ML',
    notes: 'Black Plum · Damask Rose · Musk',
    mobileNotes: 'Plum · Damask Rose · Musk',
    price: 799,
    originalPrice: 1499,
    image: '/images/fragrance-rose.jpg',
    imageAlt: 'Velvet Rose Noir 100ml Eau de Parfum bottle',
    badge: { label: 'NEW LAUNCH', variant: 'success' },
    rating: { score: '4.8', count: 289 },
    categories: ['her'],
  },
  {
    id: 'coastal-neroli',
    title: 'Coastal Neroli',
    concentrationTag: '25% EDP · 100ML',
    notes: 'Bergamot · Sea Salt · Cedar',
    price: 749,
    originalPrice: 1399,
    image: '/images/fragrance-neroli.jpg',
    imageAlt: 'Coastal Neroli 100ml Eau de Parfum bottle',
    rating: { score: '4.7', count: 194 },
    categories: ['him'],
  },
  {
    id: 'royal-saffron-attar-ed',
    title: 'Royal Saffron Attar',
    concentrationTag: '100% OIL · 12ML',
    notes: 'Kashmiri Saffron · Sandalwood',
    price: 599,
    originalPrice: 999,
    image: '/images/fragrance-attar.jpg',
    imageAlt: 'Royal Saffron Attar 12ml crystal vial',
    badge: { label: 'PURE ATTAR', variant: 'status' },
    rating: { score: '4.9', count: 530 },
    categories: ['attar', 'her'],
  },
]

export const ROLLON_ATTARS_SECTION = {
  title: 'Roll-On (Attars)',
  subtitle:
    '100% pure, alcohol-free concentrated perfume oils in 6ml & 12ml travel roll-ons.',
  ctaLabel: 'View all roll-ons',
  href: '#bestsellers',
  items: [
    {
      id: 'rollon-royal-saffron',
      title: 'Royal Saffron Attar',
      concentrationTag: '6ML / 12ML · PURE OIL',
      mobileConcentrationTag: '6ML / 12ML · OIL',
      notes: 'Kashmiri Saffron · Sandalwood',
      price: 399,
      originalPrice: 699,
      image: '/images/fragrance-attar.jpg',
      imageAlt: 'Royal Saffron Roll-On Attar oil vial',
      badge: { label: 'ROLL-ON', variant: 'status' },
      categories: ['attar'],
    },
    {
      id: 'rollon-smoked-oud',
      title: 'Kannauj Smoked Oud',
      concentrationTag: '6ML / 12ML · PURE OIL',
      mobileConcentrationTag: '6ML / 12ML · OIL',
      notes: 'Aged Agarwood · Vetiver',
      price: 449,
      originalPrice: 799,
      image: '/images/fragrance-oud.jpg',
      imageAlt: 'Kannauj Smoked Oud concentrated attar',
      badge: { label: 'ALCOHOL-FREE', variant: 'success' },
      categories: ['attar'],
    },
    {
      id: 'rollon-gulab-damask',
      title: 'Gulab Damask Oil',
      concentrationTag: '6ML / 12ML · PURE OIL',
      mobileConcentrationTag: '6ML / 12ML · OIL',
      notes: 'Damask Rose · White Musk',
      price: 349,
      originalPrice: 599,
      image: '/images/fragrance-rose.jpg',
      imageAlt: 'Gulab Damask Roll-On oil',
      categories: ['attar'],
    },
    {
      id: 'rollon-amber-resin',
      title: 'Amber Resin Attar',
      concentrationTag: '6ML / 12ML · PURE OIL',
      mobileConcentrationTag: '6ML / 12ML · OIL',
      notes: 'Warm Amber · Vanilla Bean',
      price: 379,
      originalPrice: 649,
      image: '/images/fragrance-amber.jpg',
      imageAlt: 'Amber Resin Roll-On oil',
      categories: ['attar'],
    },
  ] satisfies readonly ProductItem[],
} as const

export interface TrustMetricItem {
  id: string
  value: string
  title: string
  mobileTitle?: string
  description: string
}

export interface ReviewItem {
  id: string
  author: string
  badge: string
  quote: string
}

export const TRUST_METRICS_SECTION = {
  title: 'Why SEBA?',
  items: [
    {
      id: 'customers',
      value: '4L+',
      title: 'Happy Customers',
      description: 'Trusted across India for daily signature scents.',
    },
    {
      id: 'concentration',
      value: '30%',
      title: 'Imported Oil Concentration',
      mobileTitle: 'Imported Oil',
      description: 'IFRA-certified oils blended for 10+ hour longevity.',
    },
    {
      id: 'dispatch',
      value: '24h',
      title: 'Express Dispatch',
      mobileTitle: 'Fast Dispatch',
      description:
        'Shipped safely in cushioned rigid boxes within 24 hours.',
    },
  ] satisfies readonly TrustMetricItem[],
} as const

export const GIFT_BOX_SPOTLIGHT = {
  badge: 'SAVE ₹500 · GIFT BOXED',
  title: 'The Signature Duo Box',
  description:
    'Two full-size 100ml Eau de Parfums nestled in our keepsake burgundy linen box. Hand-packed and ready for celebrations.',
  ctaLabel: 'Shop Gift Box',
  product: {
    id: 'signature-duo-box',
    title: 'The Signature Duo Box',
    concentrationTag: '2 × 100ML · GIFT BOXED',
    notes: 'Sovereign Oud + Velvet Rose Noir',
    price: 1399,
    originalPrice: 1899,
    image: '/images/gift-box-duo.jpg',
    imageAlt: 'SEBA Signature Duo Gift Box in keepsake burgundy linen packaging',
    badge: { label: 'GIFT SET', variant: 'success' as const },
    categories: ['him', 'her'] as const,
  } satisfies ProductItem,
} as const

export const REVIEWS_SECTION = {
  title: 'Let Customers Speak for Us',
  summary: '4.8 out of 5 based on 2,480 verified reviews',
  items: [
    {
      id: 'review-rohan',
      author: 'Rohan Verma',
      badge: 'VERIFIED BUYER',
      quote:
        'Sovereign Oud projects for a solid 8 hours in humid Mumbai weather. Easily rivals niche bottles five times the price.',
    },
    {
      id: 'review-meera',
      author: 'Meera Kapoor',
      badge: 'VERIFIED BUYER',
      quote:
        'Ordered the Signature Duo Box for an anniversary gift—the packaging feels genuinely bespoke and Velvet Rose is intoxicating.',
    },
    {
      id: 'review-zaid',
      author: 'Zaid Siddiqui',
      badge: 'VERIFIED BUYER',
      quote:
        'Royal Saffron Attar is pure magic. Just two dabs on the pulse points stay rich and warm all evening.',
    },
  ] satisfies readonly ReviewItem[],
} as const

export const FOOTER_CONTENT = {
  bio: 'Smell Expensive By Aman. Small-batch Eau de Parfums and pure Kannauj-inspired attars crafted in India with IFRA-certified oils.',
  collectionsTitle: 'COLLECTIONS',
  collectionsLinks: [
    { label: 'Best Sellers', href: '#bestsellers' },
    { label: 'For Him & Her', href: '#bestsellers' },
    { label: 'Pure Attars', href: '#rollon-attars' },
    { label: 'Gift Boxes', href: '#gift-boxes' },
  ] satisfies readonly NavLinkItem[],
  supportTitle: 'SUPPORT',
  supportLinks: [
    { label: 'Track Order', href: '#bestsellers' },
    { label: 'Shipping & Returns', href: '#gift-boxes' },
    { label: 'IFRA Certification', href: '#notes' },
    { label: 'Contact Us', href: '#bestsellers' },
  ] satisfies readonly NavLinkItem[],
  copyright: '© 2026 SEBA (Smell Expensive By Aman). All rights reserved.',
} as const

export const ALL_CATALOG_PRODUCTS: readonly ProductItem[] = [
  ...BEST_SELLER_PRODUCTS,
  ...ROLLON_ATTARS_SECTION.items,
  GIFT_BOX_SPOTLIGHT.product,
]

