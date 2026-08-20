// ============================================================================
// Alliance Field Forms - Design Tokens & Theme Primitives
// Calm, clinical, trustworthy palette with accessible contrast
// ============================================================================

export const colors = {
  // Foundation
  background: 'hsl(40, 20%, 98%)', // Warm neutral white
  foreground: 'hsl(220, 15%, 15%)', // Deep charcoal
  card: 'hsl(0, 0%, 100%)',
  cardForeground: 'hsl(220, 15%, 15%)',
  popover: 'hsl(0, 0%, 100%)',
  popoverForeground: 'hsl(220, 15%, 15%)',

  // Clinical Brand Actions
  primary: 'hsl(210, 80%, 45%)', // Clinical royal blue
  primaryHover: 'hsl(210, 80%, 38%)',
  primaryForeground: 'hsl(0, 0%, 100%)',

  // Neutral / Secondary
  secondary: 'hsl(215, 20%, 93%)',
  secondaryForeground: 'hsl(220, 15%, 20%)',
  muted: 'hsl(215, 16%, 90%)',
  mutedForeground: 'hsl(215, 12%, 40%)',
  accent: 'hsl(210, 30%, 94%)',
  accentForeground: 'hsl(210, 80%, 40%)',

  // Semantic Feedback (Clear & Calm)
  destructive: 'hsl(0, 72%, 48%)', // Alert red
  destructiveForeground: 'hsl(0, 0%, 100%)',
  warning: 'hsl(38, 92%, 45%)', // Attention amber
  warningForeground: 'hsl(0, 0%, 100%)',
  success: 'hsl(145, 65%, 38%)', // Confirmed green
  successForeground: 'hsl(0, 0%, 100%)',

  // Structure & Elevation
  border: 'hsl(215, 18%, 82%)',
  borderFocus: 'hsl(210, 80%, 45%)',
  input: 'hsl(215, 18%, 85%)',
  ring: 'hsl(210, 80%, 45%)',
} as const;

export const typography = {
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontSize: {
    xs: '0.75rem', // 12px
    sm: '0.875rem', // 14px
    base: '1rem', // 16px - Base readable size
    lg: '1.125rem', // 18px
    xl: '1.25rem', // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '1.875rem', // 30px
  },
  lineHeight: {
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
  },
} as const;

export const touchTarget = {
  minHeight: '44px',
  minWidth: '44px',
} as const;
