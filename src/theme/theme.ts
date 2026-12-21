import { createTheme } from '@mui/material/styles';
import type { TypographyStyleOptions } from '@mui/material/styles/createTypography';
import {
  cssColors,
  palettes,
  type ThemeMode,
  fonts,
  fontWeights,
  fontSizes,
  lineHeights,
  letterSpacing,
  SPACING_BASE,
  shape,
} from './theme.const';

// Headings use the display font (one weight). Pass their text through `mm()` (src/theme/glyphs.ts).
const heading = (fontSize: string): TypographyStyleOptions => ({
  fontFamily: fonts.display,
  fontSize,
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.tight,
  letterSpacing: letterSpacing.normal,
  color: cssColors.text,
});

// Small display-font text (buttons, chips): also gets the hairline stroke in light theme (see App.css)
const label = {
  fontFamily: fonts.display,
  fontWeight: fontWeights.regular,
  letterSpacing: letterSpacing.normal,
  textTransform: 'none' as const,
};

/**
 * MUI theme for one mode. The palette holds real colour values (MUI derives
 * shades from them); every style override uses CSS variables (`cssColors`),
 * so the overrides follow <html data-theme> without rebuilding anything.
 */
export const createAppTheme = (mode: ThemeMode) => {
  const p = palettes[mode];
  return createTheme({
    spacing: SPACING_BASE,
    palette: {
      mode,
      primary: {
        main: p.accent,
        light: p.accentLight,
        dark: p.accentDark,
        contrastText: p.onAccent,
      },
      secondary: {
        main: p.text,
        contrastText: p.bg,
      },
      error: { main: p.error },
      warning: { main: p.warning },
      background: {
        default: p.bg,
        paper: p.surface,
      },
      text: {
        primary: p.text,
        secondary: p.textMuted,
        disabled: p.textSubtle,
      },
      divider: p.line,
    },
    shape: { borderRadius: shape.radius },
    typography: {
      fontFamily: fonts.body,
      h1: heading(fontSizes.h1),
      h2: heading(fontSizes.h2),
      h3: heading(fontSizes.h3),
      h4: heading(fontSizes.xl),
      h5: heading(fontSizes.lg),
      h6: { ...heading(fontSizes.md), letterSpacing: letterSpacing.normal },
      subtitle1: { fontSize: fontSizes.lg, lineHeight: lineHeights.normal, color: cssColors.textMuted },
      subtitle2: { fontSize: fontSizes.sm, fontWeight: fontWeights.medium, color: cssColors.textMuted },
      body1: { fontSize: fontSizes.md, lineHeight: lineHeights.relaxed },
      body2: { fontSize: fontSizes.sm, lineHeight: lineHeights.normal },
      caption: { fontSize: fontSizes.xs, color: cssColors.textMuted },
      overline: {
        ...label,
        fontSize: fontSizes.xs,
        lineHeight: lineHeights.normal,
        color: cssColors.textMuted,
      },
      button: { ...label, fontSize: fontSizes.sm },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: { body: { backgroundColor: cssColors.bg } },
      },
      // a: outline, inverts on hover / contained: accent fill, inverts to the text colour on hover
      MuiButton: {
        defaultProps: { disableElevation: true, disableRipple: true },
        styleOverrides: {
          root: {
            padding: '10px 20px',
            borderRadius: 0,
            color: cssColors.text,
            border: `1px solid ${cssColors.text}`,
            boxShadow: 'none',
            transition: 'none',
            '&:hover': { backgroundColor: cssColors.text, color: cssColors.bg, boxShadow: 'none' },
            '&:focus-visible': { outline: `1px solid ${cssColors.accent}`, outlineOffset: '3px' },
            '&.Mui-disabled': { color: cssColors.textSubtle, borderColor: cssColors.line },
          },
          contained: {
            backgroundColor: cssColors.accent,
            borderColor: cssColors.accent,
            color: cssColors.onAccent,
            '&:hover': { backgroundColor: cssColors.text, borderColor: cssColors.text, color: cssColors.bg },
          },
          outlined: {
            borderColor: cssColors.text,
            '&:hover': { borderColor: cssColors.text },
          },
          text: {
            border: 'none',
            padding: '10px 0',
            '&:hover': { backgroundColor: 'transparent', color: cssColors.accentInk },
          },
        },
      },
      // square hairline box
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: 0,
            backgroundColor: cssColors.bg,
            border: `1px solid ${cssColors.lineStrong}`,
            overflow: 'visible',
          },
        },
      },
      MuiCardHeader: {
        styleOverrides: {
          root: { padding: '20px 24px 0' },
          title: { ...heading(fontSizes.lg), letterSpacing: letterSpacing.normal },
          subheader: { fontSize: fontSizes.xs, color: cssColors.textMuted, marginTop: 4 },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: { padding: 24, '&:last-child': { paddingBottom: 24 } },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: { backgroundImage: 'none', borderRadius: 0 },
        },
      },
      // tags: square hairline; filledPrimary = status, led by a solid accent square
      MuiChip: {
        styleOverrides: {
          root: {
            ...label,
            borderRadius: 0,
            fontSize: fontSizes.xs,
            height: 26,
          },
          outlined: {
            borderColor: cssColors.lineStrong,
            color: cssColors.text,
          },
          filledPrimary: {
            backgroundColor: 'transparent',
            color: cssColors.text,
            border: `1px solid ${cssColors.lineStrong}`,
            paddingLeft: 12,
            position: 'relative',
            '&::before': { content: '""', position: 'absolute', left: -1, top: -1, bottom: -1, width: 12, backgroundColor: cssColors.accent },
            '& .MuiChip-label': { paddingLeft: 10 },
          },
        },
      },
      MuiDivider: {
        styleOverrides: { root: { borderColor: cssColors.line } },
      },
      // c: underline only
      MuiLink: {
        defaultProps: { underline: 'always' },
        styleOverrides: {
          root: {
            color: cssColors.text,
            textDecorationColor: 'currentColor',
            textDecorationThickness: '1px',
            textUnderlineOffset: '4px',
            '&:hover': { color: cssColors.accentInk },
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            borderRadius: 0,
            backgroundColor: cssColors.surfaceRaised,
            border: `1px solid ${cssColors.line}`,
            fontSize: fontSizes.xs,
          },
        },
      },
    },
  });
};

export const themes = {
  dark: createAppTheme('dark'),
  light: createAppTheme('light'),
} as const;

export default themes.dark;
