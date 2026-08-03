---
name: Feline Whisper
colors:
  surface: '#f4fafd'
  surface-dim: '#d4dbdd'
  surface-bright: '#f4fafd'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef5f7'
  surface-container: '#e8eff1'
  surface-container-high: '#e2e9ec'
  surface-container-highest: '#dde4e6'
  on-surface: '#161d1f'
  on-surface-variant: '#544437'
  inverse-surface: '#2b3234'
  inverse-on-surface: '#ebf2f4'
  outline: '#877365'
  outline-variant: '#dac2b1'
  surface-tint: '#8f4e00'
  primary: '#8f4e00'
  on-primary: '#ffffff'
  primary-container: '#ff9f43'
  on-primary-container: '#6d3a00'
  inverse-primary: '#ffb77a'
  secondary: '#815527'
  on-secondary: '#ffffff'
  secondary-container: '#ffc38b'
  on-secondary-container: '#7a4e21'
  tertiary: '#5952af'
  on-tertiary: '#ffffff'
  tertiary-container: '#b3adff'
  on-tertiary-container: '#423996'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc2'
  primary-fixed-dim: '#ffb77a'
  on-primary-fixed: '#2e1500'
  on-primary-fixed-variant: '#6d3a00'
  secondary-fixed: '#ffdcbf'
  secondary-fixed-dim: '#f6bb83'
  on-secondary-fixed: '#2d1600'
  on-secondary-fixed-variant: '#663e11'
  tertiary-fixed: '#e3dfff'
  tertiary-fixed-dim: '#c5c0ff'
  on-tertiary-fixed: '#140067'
  on-tertiary-fixed-variant: '#413996'
  background: '#f4fafd'
  on-background: '#161d1f'
  surface-variant: '#dde4e6'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  gutter: 16px
  margin-mobile: 20px
---

## Brand & Style

The design system is centered on a warm, approachable, and whimsical personality designed to bridge the gap between humans and their feline companions. The target audience includes pet owners and cat enthusiasts who value emotional connection and playful interactions.

The visual style is a blend of **Soft Minimalism** and **Tactile Playfulness**. It utilizes generous white space (represented by cream tones) to reduce cognitive load, paired with oversized, "squishy" UI elements that invite interaction. The emotional response should be one of comfort, joy, and curiosity. Key brand signifiers include organic, hand-drawn paw motifs and cat-silhouette iconography that serve as both decorative elements and functional anchors.

## Colors

The palette is inspired by the "Ginger Cat" aesthetic, prioritizing warmth and soft contrast.

- **Primary (#FF9F43):** Used for main action buttons, active states, and primary branding. It radiates energy and friendliness.
- **Secondary (#FFC38B):** A softer tint of the primary, used for secondary buttons and decorative accents.
- **Tertiary (#A29BFE):** A soft lavender used sparingly to represent "translation" or "mystery" elements, providing a cool-toned balance to the warm palette.
- **Background (#FFF5E1):** A cream base that is easier on the eyes than pure white, reinforcing the cozy, domestic feel of the application.
- **Text (#2D3436):** A deep charcoal rather than pure black to maintain a soft, premium look while ensuring high legibility.

## Typography

This design system employs a dual-font strategy to maximize friendliness. **Plus Jakarta Sans** is used for headlines; its soft curves and modern geometry mirror the rounded UI components. **Be Vietnam Pro** is used for body text and labels to maintain a contemporary, highly legible feel at smaller sizes.

All type should be set with generous line heights to preserve the "airy" and relaxed mood. Headlines should use tighter letter spacing to feel cohesive and punchy, while labels can benefit from slight tracking to ensure clarity against soft-colored backgrounds.

## Layout & Spacing

The layout follows a **Fluid Content Model** optimized for the WeChat Mini Program environment. Content is contained within a safe margin of 20px on mobile devices.

A strict 8px-based grid governs the spacing rhythm, but "internal" component spacing (like the padding inside a card) should lean towards larger values (24px+) to prevent the UI from feeling cramped. The layout should prioritize vertical stacking, as is standard in mobile-first utility apps, with clear separation between the "Input Zone" (recording the cat) and the "Result Zone" (the translation).

## Elevation & Depth

To maintain the "cute" and "soft" aesthetic, this design system avoids harsh shadows. Instead, it uses:

- **Tonal Layering:** Different shades of cream and light orange define depth. Higher-level elements (like cards) use a pure white background to pop against the `#FFF5E1` page background.
- **Ambient Glows:** In place of traditional drop shadows, use very soft, low-opacity colored glows (Primary color at 10% opacity) for active buttons.
- **Inner Depths:** Form inputs and recording areas should use a slight inner shadow or a subtle 2px inset stroke to feel "sunken" and tactile, inviting the user to tap.

## Shapes

The shape language is the core of the "cute" aesthetic. Sharp corners are strictly prohibited. 

- **Containers & Cards:** Use a minimum radius of 24px.
- **Buttons:** Use a fully pill-shaped (capsule) geometry.
- **Icon Enclosures:** Small icons should be housed in circular or "squircle" containers.
- **Visual Flourishes:** Incorporate organic, blob-like shapes in the background to break up the rigidity of the grid.

## Components

- **Translation Button:** The primary interaction point. It should be a large, circular button in the bottom-center, featuring a paw-print icon. Use a slight "bounce" animation on press.
- **Message Bubbles:** Translation results appear in rounded bubbles (24px radius) with a small "tail" that resembles a cat's ear.
- **Cards:** White backgrounds with 24px corner radii and a subtle 1px border in `#FFC38B`.
- **Input Fields:** Soft-filled containers with `#FFF` background and rounded-xl corners. The placeholder text should be playful (e.g., "What is your kitty saying?").
- **Progress Bars:** Thick, rounded bars. The progress indicator should be the primary orange color, potentially with a small cat-head icon trailing the progress line.
- **Chips:** Small, pill-shaped tags used for cat moods (e.g., "Hungry," "Happy"). These should use the Tertiary lavender color to distinguish them from primary actions.
- **Illustrations:** Use "spot" illustrations of cats in various poses to fill empty states, ensuring the stroke weight of the illustrations matches the weight of the iconography.