# Product Category Page — Component & Page Design Specification

## Page Overview

The Product Category page (route: `/products/[category-slug]`) is a dedicated page for a single product category. It shows all products within that category (up to 5 featured from the catalogue, with the rest accessible). This page bridges browsing and inquiry — visitors arriving here are actively evaluating products.

**Goal:** Display category products comprehensively, enable quick product comparison, and drive quote requests.

---

## Page Structure

1. Category Hero Banner
2. Category Description & Stats
3. Product Grid (All products in category)
4. Related Categories
5. CTA Section

---

## Section 1: Category Hero Banner

**Layout:** Full-width, 40vh height (shorter, utilitarian)

**Background:**
- Category-representative image (generated via Replicate — e.g., surgical instruments for Surgery category)
- Parallax at 0.2x
- Dark gradient overlay: heavier at bottom for text

**Content (bottom-left):**
- **Breadcrumb:** "Home / Products / [Category Name]" — glass pill, muted white
  - Each breadcrumb segment is clickable; "Products" links to `/products`
- **Category Icon:** Lucide icon (40px) in a glass circle, primary tint
- **Headline:** "[Category Name]" — 48px, white, ExtraBold
- **Product Count:** "[N] Products Available" — 16px, muted white
- **Subtitle:** Brief category description — 17px, muted white, max-width 560px

**Animation:**
- Icon bounces in
- Headline words reveal (GSAP stagger)
- Count and subtitle fade in

---

## Section 2: Category Description & Stats

**Layout:** Two columns (65% description / 35% stats) on desktop

**Background:** `#F8F9FC`

**Left Column — Description:**
- **Headline:** "About [Category Name]" — 32px, Bold
- **Body:** 2-3 paragraphs describing the category, key products, applications, certifications relevant to this category — 16px, body text, line-height 1.7
- **Key Applications List:** Horizontal glass pills showing where products are used
  - E.g., for Syringes: "Hospitals", "Clinics", "Laboratories", "Home Care"
  - Each pill: glass surface, icon + text, 13px

**Right Column — Quick Stats:**
- Glass surface card, rounded 20px, vertical stack of stats:

| Icon (Lucide) | Stat | Label |
|---------------|------|-------|
| `Package` | [N] | Products in Category |
| `Building2` | [N]+ | Active Clients |
| `ShieldCheck` | ISO | Certified Quality |
| `Truck` | 24h | Delivery Available |

- Each stat: large number (32px, ExtraBold) + label (13px, muted)
- Stats separated by thin lines (`rgba(0,0,0,0.06)`)

**Animation:** Left slides from left, right slides from right (GSAP)

---

## Section 3: Product Grid

**Layout:** Full product grid with optional filter/sort controls

**Background:** White

### Filter/Sort Bar (sticky below category nav if present)

**Layout:** Horizontal bar between header and grid

**Elements:**
- **Sort Dropdown:** "Sort by: Featured | Name A-Z | Name Z-A | Price Low-High | Price High-Low"
  - Glass-styled select, capsule shape
  - Lucide `ArrowUpDown` icon
- **View Toggle:** Grid view (default) / List view
  - Lucide `Grid3X3` and `List` icons
  - Active icon has primary color
- **Result Count:** "Showing [N] products" — 14px, muted, right-aligned

### Product Grid

- Uses the **Product Card** component (see `product-card.md`)
- Displays all products in the category (up to 5 from catalogue, additional products if available)
- Grid: 4 columns (desktop), 3 (tablet), 2 (mobile)
- Gap: 24px

### List View (Alternative)

When list view is toggled:
- Each product is a horizontal glass strip (rounded 16px)
- Layout: Image (20%) | Name + Description (50%) | Price (15%) | CTA (15%)
- Height: ~100px per item
- Hover: entire strip lifts slightly, glass brightens
- Better for comparison shopping

### Empty State

If a category has no products loaded yet:
- Centered glass card with:
  - Lucide `PackageSearch` icon (48px, muted)
  - "Products coming soon" — 20px, SemiBold
  - "Contact us for availability and pricing" — 14px, muted
  - "Request Information" — primary capsule button

### Pagination / Load More

If more than 12 products:
- "Load More Products" glass capsule button centered below grid
- Alternatively: infinite scroll with loading spinner
- Products load with stagger animation (same as initial render)

**Animation:**
- Product cards stagger in on page load (0.08s stagger)
- Sort/filter changes trigger a brief fade-out/fade-in transition (GSAP, 0.3s)

---

## Section 4: Related Categories

**Layout:** Horizontal scrollable row of category cards

**Background:** `#F8F9FC`

**Header:**
- **Headline:** "Related Categories" — 28px, Bold

**Cards:**
- 4-6 related category cards (using **Category Card** variant from `category-list.md`)
- Horizontally scrollable on mobile, full row on desktop
- Selection logic: categories that are commonly browsed together or are adjacent in the product range

**Animation:** Cards stagger in from right

---

## Section 5: CTA Section

**Layout:** Full-width, centered, primary gradient background

**Content:**
- **Headline:** "Need These Products for Your Facility?" — 36px, white, Bold
- **Subtitle:** "Request a custom quote or download our detailed catalogue for specifications." — 16px, muted white
- **CTA Buttons:**
  - "Request Quote for [Category]" — white capsule, primary text
  - "Download Catalogue" — glass capsule, white text

---

## URL Structure

- Route: `/products/[category-slug]`
- Example: `/products/syringes-and-needles`
- Slug derived from category name (lowercase, hyphenated)

---

## SEO Considerations

- Page title: "[Category Name] | Saltom Medical Equipment"
- Meta description: Dynamic, includes category name and key product types
- Structured data: Product category schema
- H1: Category name
- Breadcrumb structured data

---

## Responsive Behavior

- **Desktop:** Full layouts, 4-column product grid, side-by-side description + stats
- **Tablet:** 3-column grid, stacked description + stats
- **Mobile:** 2-column grid (list view recommended on mobile), full-width description, stats card below, related categories horizontal scroll

---

## Accessibility

- Breadcrumb navigation properly structured with `nav` and `aria-label="Breadcrumb"`
- Sort dropdown has accessible label
- View toggle buttons have `aria-pressed` state
- Product grid uses appropriate landmark or labeling
- Load more button clearly announces loading state

---

## Sales Priority Elements

1. **Product grid immediately visible** — No wasted space; products are the star
2. **Quick stats sidebar** — Reinforces trust (ISO, delivery speed) while browsing
3. **Sort and filter** — Empowers procurement professionals to find what they need
4. **Quote request CTA per category** — Contextual conversion (they know what category they want)
5. **Related categories** — Cross-selling opportunity
