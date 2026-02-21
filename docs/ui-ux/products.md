# Products Page — UI/UX Specification

## Page Overview

The Products page is the **commercial heart** of the website. It serves two purposes: (1) browse all product categories at a glance, and (2) surface the top 4 featured products within each category to drive deeper engagement. The page must feel like a well-organized digital catalogue — easy to scan, visually rich, and inviting to explore.

**Goal:** Help procurement professionals and healthcare buyers quickly find relevant product categories and products, then drive them to request quotes or download the catalogue.

---

## Page Structure (Top to Bottom)

1. Page Hero Banner
2. Category Quick Navigation (sticky)
3. Category Sections (repeating) — each with top 4 featured products
4. Full Catalogue CTA
5. Footer

---

## Section 1: Page Hero Banner

**Layout:** Full-width, 50vh height

**Background:**
- Medical supplies/equipment arranged aesthetically (generated via Replicate) — clean studio-style product photography feel
- Parallax at 0.3x scroll speed
- Dark gradient overlay: bottom-heavy for text readability

**Content (bottom-left):**
- **Breadcrumb:** "Home / Products" — glass pill, 13px, muted white
- **Headline:** "Our Product Range" — 56px, white, ExtraBold
- **Subtitle:** "Over 2,500 medical products across 25 categories — from surgical disposables to hospital furniture" — 18px, muted white, max-width 600px
- **Search Bar (optional but recommended):**
  - Glass surface input field, rounded capsule shape (48px height)
  - Lucide `Search` icon left, placeholder: "Search products or categories..."
  - Positioned below subtitle
  - On focus: glass surface brightens, border shifts to primary color
  - Search filters products/categories in real-time below

**Animation:**
- Headline word reveal (GSAP stagger)
- Subtitle fade in
- Search bar slides up from bottom

---

## Section 2: Category Quick Navigation

**Layout:** Horizontal scrollable strip, sticks to top below nav on scroll

**Behavior:**
- Initially sits below the hero
- On scroll past hero, it sticks to the top (below global nav, `position: sticky`)
- GSAP-powered smooth transition: glass surface appears as it sticks

**Design:**
- Glass surface: `rgba(255,255,255,0.85)` with `backdrop-filter: blur(20px)` when sticky
- Transparent when not sticky
- Contains horizontally scrollable category pills/tabs
- Each pill: category name, compact (14px, Medium weight)
- Active pill: primary gradient fill, white text
- Inactive: transparent with hover state (glass background appears)
- Click on pill: smooth scroll to that category section below
- Left/right fade masks on scroll overflow (gradient fade to indicate more items)

**Categories Listed (all 25):**
Syringes & Needles, IV Infusion, Dental, Respiratory/Airway, Anesthesia, Gastroenterology, Urology, Gynecology, Sterilization/CSSD, Equipment & Protective Disposables, PPE & Protective, Diagnostics, Laboratory, Sterile Medical Kits, Stainless Steel Instruments, Surgery Products, Sutures, Wound Care/Dressing, Plastic Products, First Aid, Orthopaedic, Medical Equipment, Medical Furniture & Rehabilitation, Incontinence & General, Medical Beds/Cushions/Mattress

**Animation:** Pills fade in with stagger on initial render

---

## Section 3: Category Sections (Repeating Pattern)

**This section repeats for each product category.** Alternating between light and subtly tinted backgrounds for visual rhythm.

**Layout per category section:**

### Category Header Row
- **Left side:**
  - Category icon (Lucide, 32px) inside a glass circle with faint primary tint
  - Category name (32px, Bold)
  - Product count: "(24 products)" — 14px, muted
- **Right side:**
  - "View All in [Category] →" link — text link, primary color, 15px
  - On click: navigates to `/products/[category-slug]` (category details page)
  - Arrow translates right 4px on hover

### Featured Products Grid (4 cards per row)
- 4 Product Cards displayed (the top 4 featured products for this category)
- See `product-card.md` for full card specification
- Last position can be a "More Products" card variant:
  - Glass surface with dotted border (dashed, `rgba(0,0,0,0.1)`)
  - Centered content: "+" icon (Lucide `Plus`, 32px, muted) + "View All [N] Products" text
  - Hover: border becomes primary color, icon pulses
  - Click: navigates to category details page

### Visual Separator
- Between category sections: a thin line (1px, `rgba(0,0,0,0.06)`) with generous vertical padding (80px)
- No hard box borders around sections — content breathes freely

**Alternating Backgrounds:**
- Odd sections: `#FFFFFF`
- Even sections: `#F8F9FC`
- Creates subtle visual rhythm without boxes

**Animation (GSAP ScrollTrigger per section):**
- Category header fades in from left
- Product cards stagger in from bottom (0.1s stagger, translateY: 30px → 0)
- Each section triggers independently as it enters viewport

---

## Section 4: Full Catalogue CTA

**Layout:** Full-width, centered, with visual impact

**Background:**
- Primary gradient: `#C52725` → `#CC4918` (subtle diagonal)
- Subtle geometric pattern overlay (medical cross pattern, very low opacity white)

**Content (centered):**
- **Headline:** "Looking for Something Specific?" — 40px, white, Bold
- **Subtitle:** "Download our comprehensive product catalogue with detailed specifications for all 2,500+ products." — 18px, white (0.85 opacity)
- **CTA Group:**
  - "Download Full Catalogue" — white capsule button with primary text (inverted style), Lucide `FileDown` icon
  - "Request Custom Quote" — glass capsule button (white glass: `rgba(255,255,255,0.2)`), white text
- **Support Text:** "Or call us directly: +971-XX-XXXXXXX" — 14px, white (0.6 opacity)

**Animation:** Content slides up and fades in

---

## Product Card Specification (Summary — Full Spec in product-card.md)

Each product card on this page follows this structure:
- Glass surface on light background
- Product image (top, 4:3 or 1:1 aspect, object-fit contain, subtle gray background)
- Category tag (glass pill, 12px)
- Product name (16px, SemiBold)
- Brief description (14px, muted, 2-line clamp)
- Price range or "Request Quote" (14px, primary color or muted)
- "View Details →" link
- Hover: image zooms 1.05x, card lifts, shadow deepens

---

## "More Products" Card (5th card in each category row)

This is a special CTA card that replaces what would be a 5th product:
- Same dimensions as a product card
- Glass surface with dashed border (`2px dashed rgba(0,0,0,0.1)`)
- Centered vertically and horizontally:
  - Large Lucide `ArrowRight` icon (40px, muted → primary on hover)
  - "View All [N] Products" (16px, SemiBold)
  - "in [Category Name]" (14px, muted)
- Hover: background tints to `rgba(197,39,37,0.04)`, border becomes primary color, icon translates right
- Click: navigates to `/products/[category-slug]`

---

## Search Behavior (if implemented)

**Desktop:** Search bar in hero
**Mobile:** Search icon in hero that expands to full-width search bar on tap

**Search Results:**
- As user types, results appear in a dropdown glass panel below the search bar
- Results grouped: "Categories" section (matching category names) + "Products" section (matching product names)
- Each result item: icon/thumbnail + name + category
- Highlighting matched text in results
- Enter or clicking a result navigates to the relevant page
- Empty state: "No products found for '[query]'" with suggestion to download catalogue

---

## Responsive Behavior

- **Desktop (>1024px):** 4 product cards per row, sticky category nav, all animations
- **Tablet (768-1024px):** 3 product cards per row (3 featured + 1 "more" card), sticky nav maintained
- **Mobile (<768px):** 2 product cards per row (2 featured + "more" card), category nav becomes full-width horizontal scroll, hero height reduced to 40vh, search bar full width

---

## Accessibility

- Category nav pills are keyboard navigable (arrow keys for horizontal navigation)
- Search bar has proper labels and aria attributes
- Product cards are focusable with visible focus rings
- "More Products" card clearly communicates its purpose via aria-label
- Category sections have proper heading hierarchy (h2 for category names)
- All product images have descriptive alt text

---

## Sales Priority Elements

1. **Product category visibility** — All 25 categories immediately scannable via sticky nav
2. **Featured products per category** — Top 4 products surface the best items without overwhelming
3. **"More Products" CTA card** — Drives deeper engagement per category
4. **Search** — Helps users with specific needs find products instantly
5. **Catalogue download** — Catches procurement professionals who need offline specs
6. **Request Quote** — Direct conversion path for serious buyers

---

## Performance Considerations

- Product images should lazy-load as sections enter viewport
- Category sections far below fold should defer rendering (intersection observer)
- Category nav should use CSS-only sticky behavior (no JS)
- Image thumbnails served at appropriate sizes (avoid loading full-res for cards)
