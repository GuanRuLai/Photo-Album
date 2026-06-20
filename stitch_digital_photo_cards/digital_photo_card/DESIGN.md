---
name: Digital Photo Card
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e3e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1b'
  on-tertiary-container: '#838482'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e3e2e0'
  tertiary-fixed-dim: '#c7c6c5'
  on-tertiary-fixed: '#1a1c1b'
  on-tertiary-fixed-variant: '#464746'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e3e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  card-title:
    fontFamily: Playfair Display
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is centered on the concept of a "Digital Atelier"—a curated, high-end environment where the interface recedes to prioritize visual storytelling. The brand personality is premium, personal, and immersive, catering to users who view their photography as a form of art rather than mere data.

The aesthetic blends **Minimalism** with **Glassmorphism**. It utilizes expansive white space and a strict layout hierarchy to prevent visual clutter. Glassmorphic overlays are employed for navigational elements and contextual menus, creating a sense of physical depth and "materiality" without obstructing the underlying imagery. The emotional response should be one of calm, focused inspiration, reminiscent of a physical gallery or a high-fashion editorial.

## Colors

The color strategy is "Canvas-First." The palette uses soft, warm neutrals to create a gallery-like atmosphere that doesn't compete with the diverse colors found in user-uploaded photographs.

- **Primary (Deep Charcoal):** Used for primary text, iconography, and high-emphasis interface boundaries.
- **Secondary (Muted Gold):** Reserved for delicate accents, such as verification badges, curated collection icons, or active states that require a "premium" touch.
- **Background (Warm White):** A soft, off-white (`#F9F8F6`) base that reduces eye strain compared to pure white and adds a paper-like quality.
- **Neutral (Slate Gray):** Used for secondary meta-data and decorative dividers.

Functional colors (Success, Error) should be used sparingly and desaturated to maintain the sophisticated tonal balance.

## Typography

This design system utilizes a high-contrast typographic pairing to balance modern utility with editorial elegance. 

**Playfair Display** is the "voice" of the gallery, used for card titles, album headers, and large display quotes. It provides a classic, sophisticated feel. **Inter** handles the functional "engine" of the app—navigation, descriptions, and system labels—ensuring maximum legibility at small sizes.

Scale headlines down significantly for mobile devices to maintain the "white space" ratio. Use the `label-caps` style for meta-data (e.g., ISO settings, dates) to provide a structured, technical contrast to the flowing serif titles.

## Layout & Spacing

The layout utilizes a **Fluid Grid** with fixed outer margins to create a spacious, breathable frame. 

- **Desktop:** A 12-column grid with wide 64px margins. Content should often be centered or staggered to mimic a physical art installation.
- **Mobile:** A 2-column masonry or single-column layout with 20px margins.
- **Rhythm:** Spacing follows an 8px base unit. Use `stack-lg` (32px) between unrelated content blocks to emphasize the minimalist intent. 

Avoid tight grouping. Elements should feel like they have "room to breathe," which is essential for the premium positioning of this design system.

## Elevation & Depth

Depth is conveyed through a combination of **Ambient Shadows** and **Glassmorphism**.

1.  **Cards:** Use a very soft, multi-layered shadow (0px 10px 30px rgba(0,0,0,0.04)) to lift photo cards off the background without creating hard edges.
2.  **Overlays:** Navigation bars and image captions that sit atop photos must use a backdrop-blur (12px to 20px) with a semi-transparent white tint (e.g., `rgba(255, 255, 255, 0.7)`). This maintains legibility while keeping the user visually connected to the photo content beneath.
3.  **Active States:** When an item is pressed or focused, increase the shadow spread slightly rather than changing the background color.

## Shapes

The shape language is defined by significant roundedness to evoke a friendly yet premium "card" feel. 

- **Primary Cards:** Use `rounded-xl` (1.5rem / 24px) to define the main photo containers.
- **Buttons & Inputs:** Use `rounded-lg` (1rem / 16px) for a cohesive but slightly more structured look.
- **Contextual Chips:** Use pill-shapes (full radius) for tags and category filters.

All images must inherit the corner radius of their parent container to ensure a consistent, soft silhouette across the entire gallery.

## Components

### Buttons
Primary buttons should be Deep Charcoal with white Inter text (Medium weight). Secondary buttons should be ghost-style with a thin 1px border in a light neutral tone. Use no sharp corners.

### Photo Cards
The core component. A card consists of a `rounded-xl` image container, a subtle ambient shadow, and a `card-title` (Playfair Display) positioned below the image with 12px of spacing. Avoid borders on cards; let the shadow define the edge.

### Chips & Tags
Used for "Moods" or "Locations." These are small, pill-shaped elements with a Warm White background and a 1px border. On hover, they should transition to the Muted Gold accent.

### Input Fields
Inputs should have a minimal footprint. Use a light gray background (`#F2F0ED`) with `rounded-lg` corners. Place labels in `label-caps` above the field.

### Glass Overlays
For "View Count" or "Camera Info" displayed over an image, use a glassmorphic pill with a blur effect and white text. This ensures the information is readable regardless of the image's complexity.

### Lists
Lists (like in the "Settings" or "Collection Move" menus) should have generous vertical padding (16px) and thin, 0.5px dividers to maintain the light, airy feel of the design system.