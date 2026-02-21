# Product Card — Component Design Specification

## Component Overview

The Product Card is the primary visual unit for displaying individual products throughout the site. It appears on the Products page (featured products per category), Category Details page (full product listings), and the Homepage (featured products showcase). The card must be visually elegant, informative at a glance, and drive clicks to product details.

---

## Design Principles

- **Glass-first:** Card surface uses translucent glass material — never an opaque white box
- **Content hierarchy:** Image dominates, product name is immediately readable, secondary info (category, description) is discoverable
- **Fluid interactions:** Hover states feel alive with smooth GSAP transitions, not abrupt CSS jumps
- **No box feel:** Rounded corners (20px), subtle shadows, and glass borders create floating elements — never rigid containers

---

## Anatomy

```
┌──────────────────────────┐
│                          │
│      [Product Image]     │  ← 4:3 aspect ratio container
│                          │
│                          │
├──────────────────────────┤
│  [Category Pill]         │  ← Glass pill tag
│                          │
│  Product Name            │  ← Primary text
│  Short description text  │  ← Secondary text (2-line clamp)
│  that wraps to two...    │
│                          │
│  $$$ Price / Request     │  ← Price or CTA
│  View Details →          │  ← Action link
└──────────────────────────┘
```

---

## Element Specifications

### Card Container

| Property | Value |
|----------|-------|
| Background | `rgba(255, 255, 255, 0.5)` on light sections; `rgba(255, 255, 255, 0.06)` on dark sections |
| Backdrop Filter | `blur(12px)` |
| Border | `1px solid rgba(255, 255, 255, 0.18)` (light); `1px solid rgba(255, 255, 255, 0.08)` (dark) |
| Border Radius | `20px` |
| Shadow | `0 4px 24px rgba(0, 0, 0, 0.06)` |
| Padding | `0` (image is edge-to-edge at top, content area has `20px 24px 24px` padding) |
| Transition | All hover properties via GSAP (0.35s, ease: power2.out) |
| Cursor | `pointer` on entire card |
| Overflow | `hidden` (for image zoom containment) |

### Image Area

| Property | Value |
|----------|-------|
| Aspect Ratio | `4:3` (container enforced) |
| Object Fit | `contain` |
| Background | `#F4F4F8` (subtle neutral — not pure white, creates depth) |
| Border Radius | `20px 20px 0 0` (matches card top) |
| Padding | `24px` (product images float with space around them) |
| Transition | `transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)` for hover zoom |

### Category Pill

| Property | Value |
|----------|-------|
| Background | `rgba(197, 39, 37, 0.08)` |
| Text Color | `#C52725` |
| Font | 12px, Medium (500) |
| Padding | `4px 12px` |
| Border Radius | `100px` (full capsule) |
| Margin | `16px 0 8px 0` |
| Letter Spacing | `0.03em` |
| Text Transform | `uppercase` |

### Product Name

| Property | Value |
|----------|-------|
| Font | 17px, SemiBold (600) |
| Color | `#1A1A2E` (light mode) / `#FFFFFF` (dark mode) |
| Line Height | `1.3` |
| Max Lines | `2` (overflow: hidden, text-overflow: ellipsis, -webkit-line-clamp: 2) |
| Margin Bottom | `6px` |

### Description

| Property | Value |
|----------|-------|
| Font | 14px, Regular (400) |
| Color | `#4A4A6A` (light) / `rgba(255,255,255,0.6)` (dark) |
| Line Height | `1.5` |
| Max Lines | `2` (line-clamp) |
| Margin Bottom | `12px` |

### Price / Quote Indicator

| Property | Value |
|----------|-------|
| Font | 16px, SemiBold (600) |
| Color | `#1A1A2E` when price shown; `#C52725` for "Request Quote" |
| Margin Bottom | `8px` |
| Format | "AED XX.XX" or "AED XX - XX" (range) or "Request Quote" |

### Action Link ("View Details →")

| Property | Value |
|----------|-------|
| Font | 14px, Medium (500) |
| Color | `#C52725` |
| Icon | Lucide `ArrowRight` (14px) inline, 4px left margin |
| Hover | Arrow translates right 4px (GSAP), text gets underline animation |
| Padding | `4px 0` for larger touch target |

---

## Interaction States

### Default State
- Card at rest position, shadow at base level, image at 1x scale

### Hover State (GSAP timeline, 0.35s)
1. Card lifts: `translateY(-6px)`
2. Shadow deepens: `0 12px 40px rgba(0, 0, 0, 0.1)`
3. Glass surface brightens: background opacity increases by 0.05
4. Image zooms: `scale(1.06)` within its container (overflow hidden)
5. Border gains subtle primary tint: `rgba(197, 39, 37, 0.15)`
6. "View Details" arrow translates right 4px

### Focus State (Keyboard Navigation)
- Visible outline: `2px solid #C52725`, offset `2px`
- Same visual lift as hover
- Focus ring respects border-radius

### Active/Pressed State
- Card scales down slightly: `scale(0.98)`
- Shadow reduces momentarily
- Immediate feedback before navigation

### Loading State (Skeleton)
- Image area: animated gradient shimmer (left-to-right sweep)
- Text areas: rounded shimmer bars matching text dimensions
- Glass surface maintained (blurred background still visible)
- Animation: shimmer gradient sweeps every 1.5s

---

## Responsive Variants

### Desktop Card (>1024px)
- Width: determined by grid column (typically 25% - gutters in 4-col grid)
- All elements as specified above

### Tablet Card (768-1024px)
- Width: 33% of container (3-column grid)
- Image padding reduced to 16px
- Content padding: 16px 20px 20px

### Mobile Card (<768px)
- Width: 50% of container (2-column grid)
- Product name: 15px
- Description: hidden (only name + price + CTA visible to save space)
- Content padding: 12px 16px 16px
- Image padding: 16px

### Mobile Single Column (<400px)
- Width: 100% (1-column grid)
- Horizontal layout variant: image left (40%), content right (60%)
- Taller image aspect ratio (1:1)
- All text visible

---

## Animation on Scroll (GSAP ScrollTrigger)

When product cards enter the viewport (in grid layout):
- Trigger: when card top reaches 85% of viewport height
- Animation: `opacity: 0 → 1`, `translateY: 30px → 0`
- Duration: 0.5s per card
- Stagger: 0.08s between cards (left-to-right, top-to-bottom order)
- Ease: `power2.out`
- `prefers-reduced-motion`: Cards simply appear without motion

---

## Dark Mode Variant (for dark background sections)

When cards appear on dark backgrounds (e.g., homepage product categories section):
- Glass surface: `rgba(255, 255, 255, 0.06)` with `backdrop-filter: blur(12px)`
- Border: `rgba(255, 255, 255, 0.08)`
- Image background: `rgba(255, 255, 255, 0.04)`
- Text colors: white and muted white
- Category pill: `rgba(255, 255, 255, 0.1)` background, white text
- Hover glass: `rgba(255, 255, 255, 0.12)`

---

## Accessibility

- Entire card is wrapped in a semantic link (or has a clickable overlay link)
- Image has descriptive alt text: "[Product Name] - [Category]"
- Category pill is decorative (aria-hidden since category is implied by context)
- Focus state clearly visible
- Touch target minimum: 44x44px for action link area
- Price announced properly by screen readers
- Card group has proper ARIA role and labeling

---

## Usage Context

| Context | Grid Columns | Cards Shown | Notes |
|---------|-------------|-------------|-------|
| Homepage Featured | 4 | 4 per active tab | Tab switching crossfade |
| Products Page (per category) | 4 | 4 featured + 1 "more" card | Last card is CTA variant |
| Category Details Page | 4 | All products in category | Full grid, lazy loaded |
| Search Results | 4 | Matching products | Highlight matched text |
