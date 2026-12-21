/**
 * Design tokens: the single source of truth for the whole UI.
 *
 * Edit the values below to retheme the site. Every token is:
 *  - consumed by the MUI theme (src/theme/theme.ts), and
 *  - exposed as a CSS custom property on :root (see `cssVariables` at the bottom),
 *    so plain CSS files use `var(--color-accent)`, `var(--layout-aside)`, etc.
 *    and never hold literal values.
 *
 * CSS variable naming: `--<group>-<key>` in kebab-case, e.g.
 *   palettes.*.accentSoft -> --color-accent-soft
 *   layout.navHeight      -> --layout-nav-height
 *
 * Themes: colours have one palette per mode (`palettes.dark` = default, `palettes.light`).
 * Both expose the same --color-* variables, scoped by <html data-theme="dark|light">.
 * In TS/TSX, use `cssColors.x` (a `var(--color-x)` string) so styles follow the theme.
 */

// ============================================================================
// 0. HELPERS
// ============================================================================
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  return {
    r: parseInt(full.substring(0, 2), 16) || 0,
    g: parseInt(full.substring(2, 4), 16) || 0,
    b: parseInt(full.substring(4, 6), 16) || 0,
  };
}

export function rgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function adjustBrightness(hex: string, percent: number): string {
  const { r, g, b } = hexToRgb(hex);
  const adjust = (c: number) => Math.min(255, Math.max(0, Math.round(c + (255 * percent) / 100)));
  const toHex = (c: number) => c.toString(16).padStart(2, '0');
  return `#${toHex(adjust(r))}${toHex(adjust(g))}${toHex(adjust(b))}`;
}

// ============================================================================
// 1. COLORS: one palette per theme (dark is the default)
// ============================================================================
export type ThemeMode = 'dark' | 'light';
export const DEFAULT_THEME: ThemeMode = 'dark';
export const THEME_STORAGE_KEY = 'theme';

const PARCHMENT = '#F7F1E5'; // warm off-white: printable CV highlight
const INK = '#1B1A17';       // warm near-black: printable CV text

interface PaletteBase {
  bg: string;            // page canvas
  surface: string;       // boxes / cards
  surfaceRaised: string; // tooltips, hovered rows
  text: string;          // all readable text
  accent: string;        // fills: buttons, status squares, markers
  accentInk: string;     // accent as text on the background
  accentHover: string;   // accent on hover
  onAccent: string;      // text on an accent fill
  error: string;
  warning: string;
}

const buildPalette = (b: PaletteBase) => ({
  bg: b.bg,
  surface: b.surface,
  surfaceRaised: b.surfaceRaised,

  text: b.text,
  textMuted: rgba(b.text, 0.68),
  textSubtle: rgba(b.text, 0.45),

  accent: b.accent,
  accentInk: b.accentInk, // accent used as text (readable on bg)
  accentLight: b.accentHover,
  accentDark: adjustBrightness(b.accent, -12),
  accentSoft: rgba(b.accent, 0.12),
  onAccent: b.onAccent,

  line: rgba(b.text, 0.14),
  lineStrong: rgba(b.text, 0.3),

  error: b.error,
  warning: b.warning,
});

export type Palette = ReturnType<typeof buildPalette>;

// Mono + safety orange (lab round 1, palette B)
export const palettes: Record<ThemeMode, Palette> = {
  dark: buildPalette({
    bg: '#0A0A0A',
    surface: '#141414',
    surfaceRaised: '#1C1C1C',
    text: '#EDEDEA',
    accent: '#FF5F00',      // safety orange
    accentInk: '#FF7A2E',
    accentHover: '#FF7A2E',
    onAccent: '#0A0A0A',
    error: '#FF5C5C',
    warning: '#FFC24B',
  }),
  light: buildPalette({
    bg: '#F1F1EE',
    surface: '#FAFAF8',
    surfaceRaised: '#FFFFFF',
    text: '#0F0F0F',
    accent: '#FF5F00',
    accentInk: '#B83F00',   // darker orange: AA contrast as text on the light background
    accentHover: '#E25400',
    onAccent: '#0A0A0A',
    error: '#C62828',
    warning: '#9A5B00',
  }),
};

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/**
 * Palette keys as CSS variables (`cssColors.accent` -> `var(--color-accent)`).
 * Use these in `sx` props, inline styles and SVG: they follow the active theme.
 */
export const cssColors = Object.fromEntries(
  Object.keys(palettes.dark).map((key) => [key, `var(--color-${kebab(key)})`])
) as Record<keyof Palette, string>;

// ============================================================================
// 2. TYPOGRAPHY
// ============================================================================
export const fonts = {
  // Name, titles, nav, labels. Typed lowercase it renders clean capitals; see src/theme/glyphs.ts
  display: "'Major Mono Display', ui-monospace, monospace",
  // Body and UI text
  body: "'JetBrains Mono', ui-monospace, 'Courier New', monospace",
  // Numbers, code
  mono: "'JetBrains Mono', ui-monospace, 'Courier New', monospace",
  // Printable CV only (sober, readable on paper)
  sans: "'IBM Plex Sans', 'Segoe UI', Arial, sans-serif",
  cvMono: "'IBM Plex Mono', ui-monospace, 'Courier New', monospace",
} as const;

export const fontWeights = {
  light: 300,
  regular: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
} as const;

export const fontSizes = {
  xxs: '0.6875rem', // 11px
  xs: '0.75rem',    // 12px
  sm: '0.875rem',   // 14px
  md: '1rem',       // 16px
  lg: '1.125rem',   // 18px
  xl: '1.375rem',   // 22px
  h3: '1.75rem',    // 28px
  h2: 'clamp(1.75rem, 1.2rem + 2vw, 2.5rem)',
  h1: 'clamp(2.25rem, 1.4rem + 3.2vw, 3.5rem)',
  display: 'clamp(2.75rem, 1.2rem + 6vw, 5.5rem)',
} as const;

export const lineHeights = {
  tight: 1.1,
  snug: 1.3,
  normal: 1.6,
  relaxed: 1.75,
} as const;

export const letterSpacing = {
  tight: '-0.03em',
  normal: '0',
  wide: '0.04em',
  label: '0.14em',
} as const;

// ============================================================================
// 3. SPACING & LAYOUT
// ============================================================================
export const SPACING_BASE = 8; // MUI spacing unit: sx={{ p: 2 }} === 16px

export const spacing = {
  xxs: `${SPACING_BASE * 0.5}px`, // 4
  xs: `${SPACING_BASE}px`,        // 8
  sm: `${SPACING_BASE * 1.5}px`,  // 12
  md: `${SPACING_BASE * 2}px`,    // 16
  lg: `${SPACING_BASE * 3}px`,    // 24
  xl: `${SPACING_BASE * 5}px`,    // 40
  xxl: `${SPACING_BASE * 8}px`,   // 64
  section: 'clamp(64px, 8vw, 112px)',
} as const;

export const layout = {
  maxWidth: '1200px',
  gutter: 'clamp(16px, 4vw, 48px)',
  navHeight: '64px',      // mobile top strip
  railWidth: '240px',     // fixed side rail (desktop)
  aside: '34%',           // left column of every section; the column guide sits on its edge
  columnGap: 'clamp(24px, 4vw, 48px)',
} as const;

// ============================================================================
// 4. SHAPE: square hairline boxes, folder tabs, inverted number blocks
// ============================================================================
export const shape = {
  borderWidth: '1px',
  tabHeight: '24px',    // folder-tab label (home only)
  radius: 0,
} as const;

// ============================================================================
// 5. PRINTABLE CV (light "paper" version of the palette)
// ============================================================================
export const cv = {
  paper: '#FFFFFF',
  ink: INK,
  inkMuted: '#5E5A52',
  accent: '#C2560F',        // darker amber: readable on white and in print
  rule: '#E3DCCD',
  tint: PARCHMENT,          // the site's parchment, as a light highlight
  pageWidth: '210mm',
  pageHeight: '297mm',
  pageMargin: '12mm',
} as const;

// ============================================================================
// 6. MOTION
// ============================================================================
// No animation on the site: state changes are instant, only hover/focus give feedback.
export const motion = {
  fast: 0,
  base: 0,
  easing: 'linear',
} as const;

// ============================================================================
// 7. CSS VARIABLES (generated, do not hand-edit)
// ============================================================================
const toCssValue = (group: string, value: unknown): string | null => {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') {
    // motion numbers are seconds, everything else stays unitless
    if (group === 'motion') return `${value}s`;
    return String(value);
  }
  return null;
};

const toVariables = (groups: Record<string, Record<string, unknown>>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(groups).flatMap(([group, values]) =>
      Object.entries(values)
        .map(([key, value]): [string, string | null] => [`--${group}-${kebab(key)}`, toCssValue(group, value)])
        .filter((entry): entry is [string, string] => entry[1] !== null)
    )
  );

/** Tokens shared by both themes */
export const cssVariables = toVariables({
  font: fonts,
  weight: fontWeights,
  size: fontSizes,
  leading: lineHeights,
  tracking: letterSpacing,
  space: spacing,
  layout,
  shape,
  motion,
  cv,
});

/** Colour tokens per theme (same variable names, different values) */
export const themeVariables: Record<ThemeMode, Record<string, string>> = {
  dark: toVariables({ color: palettes.dark }),
  light: toVariables({ color: palettes.light }),
};

const declarations = (vars: Record<string, string>) =>
  Object.entries(vars).map(([name, value]) => `  ${name}: ${value};`).join('\n');

/** Stylesheet: shared tokens on :root, colours scoped by <html data-theme>. */
export const themeStylesheet = (): string =>
  [
    `:root {\n${declarations(cssVariables)}\n}`,
    ...(Object.keys(themeVariables) as ThemeMode[]).map(
      (mode) => `:root[data-theme="${mode}"] {\n${declarations(themeVariables[mode])}\n  color-scheme: ${mode};\n}`
    ),
  ].join('\n\n');

/** Writes every token to a <style id="theme-tokens"> in <head>. */
export const injectThemeVariables = (): void => {
  if (typeof document === 'undefined') return;
  let style = document.getElementById('theme-tokens');
  if (!style) {
    style = document.createElement('style');
    style.id = 'theme-tokens';
    document.head.prepend(style);
  }
  style.textContent = themeStylesheet();
  if (!document.documentElement.dataset.theme) document.documentElement.dataset.theme = DEFAULT_THEME;
};

if (typeof document !== 'undefined') {
  injectThemeVariables();
}

export const THEME_CONFIG = {
  palettes,
  fonts,
  fontWeights,
  fontSizes,
  lineHeights,
  letterSpacing,
  spacing,
  layout,
  shape,
  motion,
} as const;

export default THEME_CONFIG;
