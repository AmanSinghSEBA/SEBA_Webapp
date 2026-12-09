/**
 * SEBA Atelier — Centralized Dynamic Design System Configuration
 *
 * Edit values in this file to update colors, typography, Google Fonts,
 * radii, spacing, and motion tokens across Tailwind CSS v4, shadcn/ui
 * primitives, and all application components.
 */

export type ThemeMode = 'light' | 'dark'

export interface ColorPalette {
  /** Page canvas background */
  background: string
  /** Primary text color on background */
  onBackground: string
  /** Default surface background */
  surface: string
  surfaceDim: string
  surfaceBright: string
  surfaceContainerLowest: string
  surfaceContainerLow: string
  surfaceContainer: string
  surfaceContainerHigh: string
  surfaceContainerHighest: string
  onSurface: string
  surfaceVariant: string
  onSurfaceVariant: string
  /** Primary brand authority (CTAs, active states, focus) */
  primary: string
  onPrimary: string
  primaryContainer: string
  onPrimaryContainer: string
  /** Secondary badges, subtle highlights */
  secondary: string
  onSecondary: string
  secondaryContainer: string
  onSecondaryContainer: string
  /** Trust & verified confirmations */
  tertiary: string
  onTertiary: string
  tertiaryContainer: string
  onTertiaryContainer: string
  /** Borders & dividers */
  outline: string
  outlineVariant: string
  /** Destructive / validation errors */
  error: string
  onError: string
  errorContainer: string
  onErrorContainer: string
  /** Inverse surfaces (tooltips, toast banners) */
  inverseSurface: string
  inverseOnSurface: string
  inversePrimary: string
  /** Status accents */
  accent: string
  success: string
  warning: string
}

export interface FontDefinition {
  /** Exact Google Font family name (e.g. 'Fraunces', 'DM Sans', 'DM Mono') */
  family: string
  /** Font weights to request from Google Fonts */
  weights: readonly number[]
  /** Fallback CSS font stack */
  fallback: string
  /** Optional Google Fonts axis specification (e.g. 'opsz,wght@9..144,500;9..144,600') */
  googleAxis?: string
}

export interface TypographyScaleToken {
  role: 'display' | 'sans' | 'mono'
  fontSize: string
  fontWeight: number
  lineHeight: string
  letterSpacing: string
}

export interface MotionToken {
  duration: string
  delay: string
  timingFunction: string
}

export interface DesignSystemConfig {
  brand: {
    name: string
    fullName: string
    tagline: string
    currencySymbol: string
    locale: string
  }
  defaultMode: ThemeMode
  colors: Record<ThemeMode, ColorPalette>
  fonts: {
    display: FontDefinition
    sans: FontDefinition
    mono: FontDefinition
  }
  typography: Record<
    | 'display-lg'
    | 'display-lg-mobile'
    | 'headline-lg'
    | 'headline-lg-mobile'
    | 'headline-md'
    | 'headline-sm'
    | 'title-lg'
    | 'title-md'
    | 'body-lg'
    | 'body-md'
    | 'body-sm'
    | 'label-lg'
    | 'label-md'
    | 'label-sm'
    | 'mono-sm',
    TypographyScaleToken
  >
  spacing: {
    gutterXs: string
    gutterSm: string
    gutterMd: string
    gutterLg: string
    gutterXl: string
    section: string
    pageMargin: string
    containerMax: string
  }
  radius: {
    none: string
    sm: string
    base: string
    md: string
    lg: string
    xl: string
    full: string
    /** Radius applied to interactive controls (buttons, inputs, tabs) */
    control: string
    /** Radius applied to surface containers and product cards */
    card: string
    /** Radius applied to filter chips and status badges */
    pill: string
  }
  motion: {
    stateChange: MotionToken
    surfaceEnter: MotionToken
    surfaceExit: MotionToken
  }
}

export const themeConfig: DesignSystemConfig = {
  brand: {
    name: 'SEBA',
    fullName: 'SEBA Atelier',
    tagline: 'Smell Expensive By Aman',
    currencySymbol: '₹',
    locale: 'en-IN',
  },
  defaultMode: 'light',
  colors: {
    light: {
      background: '#FFFFFF',
      onBackground: '#111111',
      surface: '#FFFFFF',
      surfaceDim: '#EAEAEA',
      surfaceBright: '#FFFFFF',
      surfaceContainerLowest: '#FFFFFF',
      surfaceContainerLow: '#F7F7F7',
      surfaceContainer: '#F2F2F2',
      surfaceContainerHigh: '#EAEAEA',
      surfaceContainerHighest: '#E2E2E2',
      onSurface: '#111111',
      surfaceVariant: '#F4F4F5',
      onSurfaceVariant: '#52525B',
      primary: '#111111',
      onPrimary: '#FFFFFF',
      primaryContainer: '#27272A',
      onPrimaryContainer: '#FAFAFA',
      secondary: '#3F3F46',
      onSecondary: '#FFFFFF',
      secondaryContainer: '#E4E4E7',
      onSecondaryContainer: '#18181B',
      tertiary: '#18181B',
      onTertiary: '#FFFFFF',
      tertiaryContainer: '#27272A',
      onTertiaryContainer: '#F4F4F5',
      outline: '#71717A',
      outlineVariant: '#E4E4E7',
      error: '#BA1A1A',
      onError: '#FFFFFF',
      errorContainer: '#FFDAD6',
      onErrorContainer: '#93000A',
      inverseSurface: '#111111',
      inverseOnSurface: '#FFFFFF',
      inversePrimary: '#FFFFFF',
      accent: '#111111',
      success: '#18181B',
      warning: '#3F3F46',
    },
    dark: {
      background: '#111111',
      onBackground: '#F4F4F5',
      surface: '#111111',
      surfaceDim: '#111111',
      surfaceBright: '#27272A',
      surfaceContainerLowest: '#0A0A0A',
      surfaceContainerLow: '#18181B',
      surfaceContainer: '#1F1F23',
      surfaceContainerHigh: '#27272A',
      surfaceContainerHighest: '#323236',
      onSurface: '#F4F4F5',
      surfaceVariant: '#27272A',
      onSurfaceVariant: '#A1A1AA',
      primary: '#FFFFFF',
      onPrimary: '#111111',
      primaryContainer: '#27272A',
      onPrimaryContainer: '#FAFAFA',
      secondary: '#D4D4D8',
      onSecondary: '#18181B',
      secondaryContainer: '#3F3F46',
      onSecondaryContainer: '#F4F4F5',
      tertiary: '#E4E4E7',
      onTertiary: '#111111',
      tertiaryContainer: '#27272A',
      onTertiaryContainer: '#F4F4F5',
      outline: '#71717A',
      outlineVariant: '#27272A',
      error: '#FFB4AB',
      onError: '#690005',
      errorContainer: '#93000A',
      onErrorContainer: '#FFDAD6',
      inverseSurface: '#FFFFFF',
      inverseOnSurface: '#111111',
      inversePrimary: '#111111',
      accent: '#FFFFFF',
      success: '#E4E4E7',
      warning: '#D4D4D8',
    },
  },
  fonts: {
    display: {
      family: 'Fraunces',
      weights: [500, 600, 700],
      fallback: 'Georgia, serif',
      googleAxis: 'opsz,wght@9..144,500;9..144,600;9..144,700',
    },
    sans: {
      family: 'DM Sans',
      weights: [400, 500, 600, 700],
      fallback: 'system-ui, -apple-system, sans-serif',
    },
    mono: {
      family: 'DM Mono',
      weights: [400, 500],
      fallback: 'ui-monospace, SFMono-Regular, monospace',
    },
  },
  typography: {
    'display-lg': {
      role: 'display',
      fontSize: '48px',
      fontWeight: 600,
      lineHeight: '54px',
      letterSpacing: '-0.5px',
    },
    'display-lg-mobile': {
      role: 'display',
      fontSize: '32px',
      fontWeight: 600,
      lineHeight: '38px',
      letterSpacing: '-0.25px',
    },
    'headline-lg': {
      role: 'display',
      fontSize: '36px',
      fontWeight: 600,
      lineHeight: '42px',
      letterSpacing: '-0.25px',
    },
    'headline-lg-mobile': {
      role: 'display',
      fontSize: '26px',
      fontWeight: 600,
      lineHeight: '32px',
      letterSpacing: '0px',
    },
    'headline-md': {
      role: 'display',
      fontSize: '24px',
      fontWeight: 500,
      lineHeight: '30px',
      letterSpacing: '0px',
    },
    'headline-sm': {
      role: 'display',
      fontSize: '20px',
      fontWeight: 500,
      lineHeight: '26px',
      letterSpacing: '0px',
    },
    'title-lg': {
      role: 'sans',
      fontSize: '18px',
      fontWeight: 600,
      lineHeight: '24px',
      letterSpacing: '0px',
    },
    'title-md': {
      role: 'sans',
      fontSize: '16px',
      fontWeight: 600,
      lineHeight: '22px',
      letterSpacing: '0px',
    },
    'body-lg': {
      role: 'sans',
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: '24px',
      letterSpacing: '0px',
    },
    'body-md': {
      role: 'sans',
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: '20px',
      letterSpacing: '0px',
    },
    'body-sm': {
      role: 'sans',
      fontSize: '12px',
      fontWeight: 400,
      lineHeight: '16px',
      letterSpacing: '0.1px',
    },
    'label-lg': {
      role: 'sans',
      fontSize: '14px',
      fontWeight: 600,
      lineHeight: '20px',
      letterSpacing: '0.2px',
    },
    'label-md': {
      role: 'sans',
      fontSize: '12px',
      fontWeight: 600,
      lineHeight: '16px',
      letterSpacing: '0.3px',
    },
    'label-sm': {
      role: 'sans',
      fontSize: '11px',
      fontWeight: 600,
      lineHeight: '14px',
      letterSpacing: '0.4px',
    },
    'mono-sm': {
      role: 'mono',
      fontSize: '12px',
      fontWeight: 500,
      lineHeight: '16px',
      letterSpacing: '0.2px',
    },
  },
  spacing: {
    gutterXs: '4px',
    gutterSm: '8px',
    gutterMd: '16px',
    gutterLg: '24px',
    gutterXl: '32px',
    section: '48px',
    pageMargin: '16px',
    containerMax: '1280px',
  },
  radius: {
    none: '0px',
    sm: '2px',
    base: '2px',
    md: '4px',
    lg: '8px',
    xl: '12px',
    full: '9999px',
    control: '2px',
    card: '2px',
    pill: '9999px',
  },
  motion: {
    stateChange: {
      duration: '150ms',
      delay: '0ms',
      timingFunction: 'ease-out',
    },
    surfaceEnter: {
      duration: '280ms',
      delay: '0ms',
      timingFunction: 'cubic-bezier(0.2, 0, 0, 1)',
    },
    surfaceExit: {
      duration: '180ms',
      delay: '0ms',
      timingFunction: 'cubic-bezier(0.3, 0, 1, 1)',
    },
  },
}
