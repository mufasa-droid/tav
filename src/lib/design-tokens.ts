/**
 * TAV Language Hub — Official Design Tokens
 * 
 * Brand Positioning:
 * PREMIUM EDITORIAL + SUBTLE YORÙBÁ CULTURAL IDENTITY
 */

export const tokens = {
  colors: {
    // Official Central Brand Palette
    cream: '#F6F0E7',         // Main page background
    cocoa: '#35251F',         // Main text / Primary dark surface
    terracotta: '#B96549',    // Primary CTA / Brand Accent
    terracottaHover: '#A3543A', // Interactive hover state
    sand: '#DCC6AE',          // Secondary surfaces / Soft warm accent
    warmBeige: '#E8D9C9',     // Borders / Dividing lines
    mutedEarth: '#82745F',    // Secondary text / Meta labels
    mutedEarthDark: '#5C4E3D',// Accessible high-contrast secondary text
    white: '#FFFFFF',         // Card & contrast surface
  },
  typography: {
    display: 'var(--font-lora), Georgia, Cambria, serif',
    body: 'var(--font-dm-sans), system-ui, -apple-system, sans-serif',
  },
  layout: {
    maxContentWidth: '1200px', // Standard container
    wideEditorialWidth: '1360px', // Wide editorial container
    padding: {
      desktop: '64px',  // 4rem / px-16
      tablet: '32px',   // 2rem / px-8
      mobile: '20px',   // 1.25rem / px-5
    },
    sectionSpacing: {
      desktop: '112px', // ~96px-128px / py-28
      mobile: '72px',   // ~64px-80px / py-18
    },
  },
  transitions: {
    default: '150ms ease-out',
    smooth: '200ms cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;
