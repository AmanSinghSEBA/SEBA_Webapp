import type {
  ColorPalette,
  DesignSystemConfig,
  FontDefinition,
  ThemeMode,
} from '@/config/theme.config'

const THEME_STYLE_ELEMENT_ID = 'seba-theme-tokens'
const GOOGLE_FONTS_LINK_ID = 'seba-google-fonts'

function formatFontFamilyCss(font: FontDefinition): string {
  const quoted = font.family.includes(' ') ? `"${font.family}"` : font.family
  return `${quoted}, ${font.fallback}`
}

function formatGoogleFontParam(font: FontDefinition): string {
  const encodedFamily = font.family.trim().replace(/\s+/g, '+')
  if (font.googleAxis) {
    return `family=${encodedFamily}:${font.googleAxis}`
  }
  const weights = [...font.weights].sort((a, b) => a - b).join(';')
  return `family=${encodedFamily}:wght@${weights}`
}

/**
 * Builds a Google Fonts CSS2 URL directly from the fonts configured in theme.config.ts.
 */
export function buildGoogleFontsUrl(fonts: DesignSystemConfig['fonts']): string {
  const seen = new Set<string>()
  const params: string[] = []

  for (const font of [fonts.display, fonts.sans, fonts.mono]) {
    const param = formatGoogleFontParam(font)
    if (!seen.has(param)) {
      seen.add(param)
      params.push(param)
    }
  }

  return `https://fonts.googleapis.com/css2?${params.join('&')}&display=swap`
}

function paletteToCssVars(palette: ColorPalette): Record<string, string> {
  return {
    // shadcn/ui semantic tokens
    '--background': palette.background,
    '--foreground': palette.onBackground,
    '--card': palette.surfaceContainerLowest,
    '--card-foreground': palette.onSurface,
    '--popover': palette.surfaceContainerLowest,
    '--popover-foreground': palette.onSurface,
    '--primary': palette.primary,
    '--primary-foreground': palette.onPrimary,
    '--secondary': palette.surfaceVariant,
    '--secondary-foreground': palette.onSurface,
    '--muted': palette.surfaceContainerLow,
    '--muted-foreground': palette.onSurfaceVariant,
    '--accent': palette.surfaceContainer,
    '--accent-foreground': palette.onSurface,
    '--destructive': palette.error,
    '--destructive-foreground': palette.onError,
    '--border': palette.outlineVariant,
    '--input': palette.outlineVariant,
    '--ring': palette.outline,

    // Stitch / SEBA Atelier tonal & semantic tokens
    '--ds-primary': palette.primary,
    '--ds-on-primary': palette.onPrimary,
    '--ds-primary-container': palette.primaryContainer,
    '--ds-on-primary-container': palette.onPrimaryContainer,
    '--ds-secondary': palette.secondary,
    '--ds-on-secondary': palette.onSecondary,
    '--ds-secondary-container': palette.secondaryContainer,
    '--ds-on-secondary-container': palette.onSecondaryContainer,
    '--ds-tertiary': palette.tertiary,
    '--ds-on-tertiary': palette.onTertiary,
    '--ds-tertiary-container': palette.tertiaryContainer,
    '--ds-on-tertiary-container': palette.onTertiaryContainer,
    '--ds-surface': palette.surface,
    '--ds-surface-dim': palette.surfaceDim,
    '--ds-surface-bright': palette.surfaceBright,
    '--ds-surface-container-lowest': palette.surfaceContainerLowest,
    '--ds-surface-container-low': palette.surfaceContainerLow,
    '--ds-surface-container': palette.surfaceContainer,
    '--ds-surface-container-high': palette.surfaceContainerHigh,
    '--ds-surface-container-highest': palette.surfaceContainerHighest,
    '--ds-on-surface': palette.onSurface,
    '--ds-surface-variant': palette.surfaceVariant,
    '--ds-on-surface-variant': palette.onSurfaceVariant,
    '--ds-outline': palette.outline,
    '--ds-outline-variant': palette.outlineVariant,
    '--ds-error': palette.error,
    '--ds-on-error': palette.onError,
    '--ds-error-container': palette.errorContainer,
    '--ds-on-error-container': palette.onErrorContainer,
    '--ds-inverse-surface': palette.inverseSurface,
    '--ds-inverse-on-surface': palette.inverseOnSurface,
    '--ds-inverse-primary': palette.inversePrimary,
  }
}

function sharedTokensToCssVars(
  config: DesignSystemConfig
): Record<string, string> {
  const vars: Record<string, string> = {
    // Font families
    '--ds-font-display': formatFontFamilyCss(config.fonts.display),
    '--ds-font-sans': formatFontFamilyCss(config.fonts.sans),
    '--ds-font-mono': formatFontFamilyCss(config.fonts.mono),

    // Radii
    '--radius': config.radius.base,
    '--ds-radius-none': config.radius.none,
    '--ds-radius-sm': config.radius.sm,
    '--ds-radius-md': config.radius.md,
    '--ds-radius-lg': config.radius.lg,
    '--ds-radius-xl': config.radius.xl,
    '--ds-radius-full': config.radius.full,
    '--ds-radius-control': config.radius.control,
    '--ds-radius-card': config.radius.card,
    '--ds-radius-pill': config.radius.pill,

    // Spacing & layout
    '--ds-gutter-xs': config.spacing.gutterXs,
    '--ds-gutter-sm': config.spacing.gutterSm,
    '--ds-gutter-md': config.spacing.gutterMd,
    '--ds-gutter-lg': config.spacing.gutterLg,
    '--ds-gutter-xl': config.spacing.gutterXl,
    '--ds-section-gap': config.spacing.section,
    '--ds-page-margin': config.spacing.pageMargin,
    '--ds-container-max': config.spacing.containerMax,

    // Motion
    '--ds-motion-state-duration': config.motion.stateChange.duration,
    '--ds-motion-state-easing': config.motion.stateChange.timingFunction,
    '--ds-motion-enter-duration': config.motion.surfaceEnter.duration,
    '--ds-motion-enter-easing': config.motion.surfaceEnter.timingFunction,
    '--ds-motion-exit-duration': config.motion.surfaceExit.duration,
    '--ds-motion-exit-easing': config.motion.surfaceExit.timingFunction,
  }

  for (const [tokenName, token] of Object.entries(config.typography)) {
    vars[`--ds-type-${tokenName}-size`] = token.fontSize
    vars[`--ds-type-${tokenName}-weight`] = String(token.fontWeight)
    vars[`--ds-type-${tokenName}-leading`] = token.lineHeight
    vars[`--ds-type-${tokenName}-tracking`] = token.letterSpacing
  }

  return vars
}

function serializeVars(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n')
}

/**
 * Generates the complete :root and .dark CSS variable stylesheet from a DesignSystemConfig.
 */
export function buildThemeCss(config: DesignSystemConfig): string {
  const rootVars = {
    ...sharedTokensToCssVars(config),
    ...paletteToCssVars(config.colors.light),
  }
  const darkVars = paletteToCssVars(config.colors.dark)

  return `:root {\n${serializeVars(rootVars)}\n}\n\n.dark {\n${serializeVars(darkVars)}\n}`
}

/**
 * Syncs Google Fonts <link> and CSS custom properties <style> into document.head.
 */
export function applyDesignSystemConfig(config: DesignSystemConfig): void {
  if (typeof document === 'undefined') return

  const googleFontsUrl = buildGoogleFontsUrl(config.fonts)
  let fontLink = document.getElementById(
    GOOGLE_FONTS_LINK_ID
  ) as HTMLLinkElement | null

  if (!fontLink) {
    fontLink = document.createElement('link')
    fontLink.id = GOOGLE_FONTS_LINK_ID
    fontLink.rel = 'stylesheet'
    document.head.appendChild(fontLink)
  }
  if (fontLink.href !== googleFontsUrl) {
    fontLink.href = googleFontsUrl
  }

  let styleEl = document.getElementById(
    THEME_STYLE_ELEMENT_ID
  ) as HTMLStyleElement | null

  if (!styleEl) {
    styleEl = document.createElement('style')
    styleEl.id = THEME_STYLE_ELEMENT_ID
    document.head.appendChild(styleEl)
  }
  styleEl.textContent = buildThemeCss(config)
}

/**
 * Applies the active theme mode ('light' | 'dark') to <html>.
 */
export function applyThemeMode(mode: ThemeMode): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.toggle('dark', mode === 'dark')
  root.style.colorScheme = mode
}
