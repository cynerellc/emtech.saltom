# Category List — Component Design Specification

## Component Overview

The Category List component displays product categories in a grid format. It's used on the Products page (sticky quick-nav pills) and the Homepage (category cards section). There are two variants: **Category Card** (visual grid item) and **Category Pill** (compact navigation item).

---

## Variant 1: Category Card

Used in the Homepage "Product Categories" section and as visual category browsers.

### Anatomy

```
┌─────────────────────────┐
│                         │
│     ┌───────────┐       │
│     │  [Icon]   │       │  ← Glass circle with Lucide icon
│     └───────────┘       │
│                         │
│    Category Name        │  ← Primary text
│    24 Products          │  ← Count label
│                         │
└─────────────────────────┘
```

### Container Specifications

| Property | Value (Dark BG) | Value (Light BG) |
|----------|-----------------|------------------|
| Background | `rgba(255, 255, 255, 0.06)` | `rgba(255, 255, 255, 0.7)` |
| Backdrop Filter | `blur(12px)` | `blur(12px)` |
| Border | `1px solid rgba(255, 255, 255, 0.1)` | `1px solid rgba(0, 0, 0, 0.05)` |
| Border Radius | `20px` | `20px` |
| Shadow | none | `0 2px 16px rgba(0, 0, 0, 0.04)` |
| Padding | `40px 24px` | `40px 24px` |
| Text Align | `center` | `center` |
| Min Height | `180px` | `180px` |
| Cursor | `pointer` | `pointer` |

### Icon Circle

| Property | Value |
|----------|-------|
| Size | `64px` diameter |
| Background | `rgba(197, 39, 37, 0.1)` (faint primary tint) |
| Border | `1px solid rgba(197, 39, 37, 0.08)` |
| Border Radius | `50%` |
| Icon Size | `28px` |
| Icon Color | `#C52725` (primary) |
| Margin Bottom | `16px` |

### Category Name

| Property | Value (Dark) | Value (Light) |
|----------|-------------|---------------|
| Font | 18px, SemiBold (600) | 18px, SemiBold (600) |
| Color | `#FFFFFF` | `#1A1A2E` |
| Margin Bottom | `4px` | `4px` |

### Product Count

| Property | Value (Dark) | Value (Light) |
|----------|-------------|---------------|
| Font | 13px, Regular (400) | 13px, Regular (400) |
| Color | `rgba(255,255,255,0.5)` | `#8A8AA0` |
| Text | "[N] Products" | "[N] Products" |

### Hover State (GSAP, 0.35s)

1. Card lifts: `translateY(-8px)`
2. Shadow expands: `0 16px 48px rgba(0, 0, 0, 0.12)`
3. Glass surface brightens (opacity +0.06)
4. Border shifts to primary tint: `rgba(197, 39, 37, 0.2)`
5. Icon scales up: `1.1x` with subtle bounce (GSAP elastic ease)
6. Faint primary glow radiates from icon circle

### Focus State
- `2px solid #C52725` outline, `2px` offset
- Same lift as hover

### Category-to-Icon Mapping (Lucide Icons)

| Category | Lucide Icon |
|----------|-------------|
| Syringes & Needles | `Syringe` |
| IV Infusion Products | `Droplets` |
| Dental Items | `SmilePlus` |
| Respiratory / Airway | `Wind` |
| Anesthesia Products | `Activity` |
| Gastroenterology | `Scan` |
| Urology Products | `Beaker` |
| Gynecology Products | `Heart` |
| Sterilization / CSSD | `ShieldCheck` |
| PPE & Protective | `HardHat` |
| Diagnostics | `Stethoscope` |
| Laboratory Items | `FlaskConical` |
| Sterile Medical Kits | `Package` |
| Stainless Steel Instruments | `Wrench` |
| Surgery Products | `Scissors` |
| Sutures | `GitBranch` |
| Wound Care / Dressing | `Bandage` (or `Cross`) |
| Plastic Products | `Box` |
| First Aid | `Cross` |
| Orthopaedic Products | `Bone` |
| Medical Equipment | `Monitor` |
| Medical Furniture | `Armchair` |
| Incontinence & General | `Layers` |
| Medical Beds/Cushions | `BedDouble` |
| Equipment Disposables | `Trash2` |

### Grid Layout

| Breakpoint | Columns | Gap |
|------------|---------|-----|
| >1024px | 4 | 24px |
| 768-1024px | 3 | 20px |
| 480-768px | 2 | 16px |
| <480px | 2 | 12px |

### Scroll Animation (GSAP ScrollTrigger)

- Cards stagger in: `opacity 0 → 1`, `translateY: 40px → 0`, `scale: 0.95 → 1.0`
- Stagger: 0.1s per card, grid order (left-to-right, top-to-bottom)
- Duration: 0.5s
- Ease: `power2.out`
- Trigger: 85% viewport intersection

---

## Variant 2: Category Pill (Sticky Navigation)

Used as the horizontal scrollable category quick-nav on the Products page.

### Anatomy

```
[ Icon  Category Name ]  ← Single-line pill
```

### Pill Specifications

| Property | Value (Inactive) | Value (Active) |
|----------|-----------------|----------------|
| Background | `transparent` | `linear-gradient(135deg, #C52725, #CC4918)` |
| Border | `1px solid rgba(0, 0, 0, 0.08)` | `none` |
| Border Radius | `100px` (full capsule) | `100px` |
| Padding | `8px 20px` | `10px 22px` |
| Font | 14px, Medium (500) | 14px, SemiBold (600) |
| Text Color | `#4A4A6A` | `#FFFFFF` |
| Icon Size | `16px` (optional, can omit for space) | `16px` |
| Icon Color | `#8A8AA0` | `#FFFFFF` |
| Cursor | `pointer` | `default` |
| White Space | `nowrap` | `nowrap` |

### Hover State (Inactive Pill)
- Background: `rgba(0, 0, 0, 0.04)`
- Text color: `#1A1A2E`
- Transition: 0.2s ease

### Sticky Container

| Property | Value (Non-sticky) | Value (Sticky) |
|----------|-------------------|----------------|
| Background | `transparent` | `rgba(255, 255, 255, 0.85)` |
| Backdrop Filter | `none` | `blur(20px)` |
| Border Bottom | `none` | `1px solid rgba(0, 0, 0, 0.06)` |
| Shadow | `none` | `0 2px 16px rgba(0, 0, 0, 0.04)` |
| Padding | `16px 0` | `12px 0` |
| Position | `relative` | `sticky`, `top: 64px` (below nav) |
| z-index | `auto` | `40` |
| Transition | All properties 0.3s ease |

### Scroll Overflow

- Container: `overflow-x: auto`, `scroll-behavior: smooth`
- Hide scrollbar: `-webkit-scrollbar: none`, `scrollbar-width: none`
- Fade masks: Left and right gradient overlays (`20px` wide) indicating more items
  - Left mask: appears when scrolled right
  - Right mask: appears when not fully scrolled right
- Gap between pills: `8px`

### Click Behavior

- Clicking a pill smooth-scrolls to the corresponding category section on the page
- Active pill updates as user scrolls through category sections (intersection observer)
- Active pill auto-scrolls into view within the pill container

---

## Variant 3: Category Card with Image (Alternative)

For a more visual category browsing experience (optional enhancement).

### Anatomy

```
┌─────────────────────────┐
│                         │
│    [Category Image]     │  ← Representative product image
│                         │
│ ┌─────────────────────┐ │
│ │ Glass Overlay        │ │  ← Glass surface at bottom
│ │ Category Name        │ │
│ │ 24 Products    →     │ │
│ └─────────────────────┘ │
└─────────────────────────┘
```

- Image fills the entire card background
- Glass overlay at the bottom (30% of card height)
- Category name and count sit on the glass surface
- Hover: image zooms 1.08x, glass overlay slides up slightly to reveal more
- Arrow icon appears on hover

---

## Accessibility

- Category cards are keyboard focusable (tabindex="0" or wrapped in link)
- Focus ring visible and follows border-radius
- Pills in sticky nav use `role="tablist"` and `role="tab"` semantics
- Active pill: `aria-selected="true"`
- Screen readers announce: "[Category Name], [N] products"
- Scroll container has `aria-label="Product categories navigation"`
- Keyboard: arrow keys navigate between pills

---

## Data Structure (Expected Props)

```
CategoryItem {
  slug: string           // URL-friendly identifier
  name: string           // Display name
  icon: string           // Lucide icon name
  productCount: number   // Number of products
  image?: string         // Optional category image path
  description?: string   // Optional short description
}
```
