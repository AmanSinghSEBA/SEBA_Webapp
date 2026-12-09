import type { ElementType, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import type { DesignSystemConfig } from '@/config/theme.config'

export type TypographyVariant = keyof DesignSystemConfig['typography']

const VARIANT_CLASSES: Record<TypographyVariant, string> = {
  'display-lg': 'ds-type-display-lg',
  'display-lg-mobile': 'ds-type-display-lg-mobile',
  'headline-lg': 'ds-type-headline-lg',
  'headline-lg-mobile': 'ds-type-headline-lg-mobile',
  'headline-md': 'ds-type-headline-md',
  'headline-sm': 'ds-type-headline-sm',
  'title-lg': 'ds-type-title-lg',
  'title-md': 'ds-type-title-md',
  'body-lg': 'ds-type-body-lg',
  'body-md': 'ds-type-body-md',
  'body-sm': 'ds-type-body-sm',
  'label-lg': 'ds-type-label-lg',
  'label-md': 'ds-type-label-md',
  'label-sm': 'ds-type-label-sm',
  'mono-sm': 'ds-type-mono-sm',
}

const DEFAULT_ELEMENT: Record<TypographyVariant, ElementType> = {
  'display-lg': 'h1',
  'display-lg-mobile': 'h1',
  'headline-lg': 'h2',
  'headline-lg-mobile': 'h2',
  'headline-md': 'h3',
  'headline-sm': 'h4',
  'title-lg': 'h3',
  'title-md': 'h4',
  'body-lg': 'p',
  'body-md': 'p',
  'body-sm': 'p',
  'label-lg': 'span',
  'label-md': 'span',
  'label-sm': 'span',
  'mono-sm': 'span',
}

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant
  as?: ElementType
}

export function Typography({
  variant = 'body-md',
  as,
  className,
  ...props
}: TypographyProps) {
  const Component = as ?? DEFAULT_ELEMENT[variant]
  return (
    <Component
      data-slot="typography"
      data-variant={variant}
      className={cn(VARIANT_CLASSES[variant], className)}
      {...props}
    />
  )
}
