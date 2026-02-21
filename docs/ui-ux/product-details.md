# Product Details — Component & Page Design Specification

## Component Overview

The Product Details view presents comprehensive information about a single product. It can function as a **dedicated page** (route: `/products/[category-slug]/[product-slug]`) or as a **modal/slide-over panel** triggered from a product card click (depending on architectural decision). This specification covers both approaches.

**Goal:** Provide all product information needed for a procurement decision and drive quote requests or catalogue downloads.

---

## Page Structure (Full Page View)

1. Breadcrumb Navigation
2. Product Hero (Image Gallery + Key Info)
3. Product Description & Specifications
4. Related Products
5. CTA Strip

---

## Section 1: Breadcrumb Navigation

**Layout:** Full-width strip below global nav

**Content:**
- "Home / Products / [Category Name] / [Product Name]"
- Each segment clickable (except current product — muted text)
- Glass pill background, 13px, separator: Lucide `ChevronRight`
- Padding: 16px from top of content area

---

## Section 2: Product Hero

**Layout:** Two-column (50/50) on desktop, stacked on mobile

**Background:** White or `#F8F9FC`

### Left Column — Image Gallery

**Primary Image:**
- Large product image, centered in a glass-framed container
- Container: glass border (1px, subtle), rounded 24px, aspect ratio 1:1
- Image: `object-fit: contain`, padding 32px inside container
- Background: `#F4F4F8` (subtle neutral)

**Thumbnail Strip (if multiple images):**
- Horizontal row below primary image, 4 thumbnails max
- Each thumbnail: 64x64px, glass border, rounded 12px
- Active thumbnail: primary color border (`2px solid #C52725`)
- Click on thumbnail: primary image crossfades to selected image (GSAP, 0.3s)
- Hover on thumbnail: subtle lift and glass brighten

**Image Zoom:**
- On hover over primary image: cursor becomes magnify icon
- Subtle zoom area follows cursor (CSS `transform-origin` tracks mouse position)
- Or: click opens full-screen lightbox with glass-blurred background overlay

### Right Column — Key Product Information

**Product Category:**
- Glass pill tag: "[Category Name]" — 13px, uppercase, primary color background tint
- Margin bottom: 12px

**Product Name:**
- 36px, ExtraBold, `#1A1A2E`
- Line height: 1.15
- Max 3 lines

**Brand:**
- "By [Brand Name]" — 15px, Medium, `#4A4A6A`
- Brand name could be a link to filter by brand
- Margin bottom: 16px

**Short Description:**
- 2-3 sentences about the product — 16px, Regular, line-height 1.6, `#4A4A6A`
- Margin bottom: 24px

**Key Specifications (Quick Glance):**
- Vertical list of 3-5 key specs in a glass surface card (rounded 16px, padding 20px)
- Each spec row: icon (Lucide, 18px, muted) + label (14px, muted) + value (14px, SemiBold)
- Specs separated by thin lines
- Example specs for a syringe product:
  - `Ruler` Size: "5ml"
  - `Layers` Material: "Medical Grade Polypropylene"
  - `ShieldCheck` Certification: "ISO 13485"
  - `Package` Packaging: "Box of 100"
  - `Factory` Origin: "EU/India"

**Price Section:**
- If price available: "AED XX.XX" — 28px, ExtraBold, `#1A1A2E`
- If range: "AED XX — XX"
- If no price: "Price on Request" — 20px, SemiBold, primary color
- Below price: "MOQ: [quantity]" or "Bulk pricing available" — 13px, muted

**CTA Buttons (vertical stack, full width of column):**
- Primary: "Request Quote" — capsule, primary gradient, white text, Lucide `MessageSquare` icon, 52px height
- Secondary: "Download Catalogue" — capsule, glass surface, dark text, Lucide `FileDown` icon
- Tertiary: "Contact Sales Team" — text link, primary color, Lucide `Phone` icon
- Buttons have 12px gap between them

**Share/Utility Row:**
- Small icon buttons in a row: Lucide `Share2` (share), `Printer` (print page), `Heart` (save/wishlist — optional)
- Each icon in a small glass circle (36px)
- Hover: icon color becomes primary

**Animation:**
- Image fades in from left
- Product info slides in from right (stagger: category pill → name → brand → description → specs → price → CTAs)

---

## Section 3: Product Description & Specifications

**Layout:** Full-width below the hero, tabbed interface

**Tab Bar:**
- Glass-styled tabs, horizontally aligned
- Tabs: "Description" | "Specifications" | "Certifications"
- Active tab: text is primary color, with underline bar (2px, primary gradient) animated below
- Tab switch: content crossfades (GSAP, 0.25s)

### Tab 1: Description
- Full product description — 16px, Regular, line-height 1.7, max-width 780px
- Can include bullet points for features
- Formatted with proper heading hierarchy if content is long

### Tab 2: Specifications
- Table-style layout (glass surface card)
- Two columns: Property | Value
- Alternating row backgrounds (very subtle: `rgba(0,0,0,0.02)` on odd rows)
- Properties: Material, Dimensions, Weight, Shelf Life, Storage Conditions, Sterilization Method, Packaging, MOQ, Certifications
- Clean, scannable format

### Tab 3: Certifications
- List of applicable certifications with icons
- Each certification: glass card with cert logo/icon + name + description
- Certifications: ISO 9001, ISO 13485, FDA, EU CE Mark, MOH UAE

---

## Section 4: Related Products

**Layout:** Horizontal row of 4 product cards

**Background:** `#F8F9FC`

**Header:**
- "Related Products" — 28px, Bold
- "from [Category Name]" — 16px, muted

**Products:**
- 4 Product Cards (from the same category, excluding current product)
- Uses standard **Product Card** component
- Horizontally scrollable on mobile

**Animation:** Cards stagger in from bottom

---

## Section 5: CTA Strip

**Layout:** Full-width, primary gradient background, compact (80px height)

**Content (horizontal, centered):**
- Left: "Need help choosing the right product?" — 18px, white
- Right: "Talk to Our Experts" — glass capsule button, white text + Lucide `ArrowRight`

---

## Modal/Slide-Over Variant (Quick View)

An alternative to navigating to a full page — a slide-over panel for quick product preview.

### Trigger
- Clicking a product card opens the slide-over from the right

### Panel Design
- Width: 520px on desktop, full-width on mobile
- Glass-blurred overlay behind: `rgba(15,15,26,0.4)` with `backdrop-filter: blur(8px)`
- Panel background: white with glass header strip
- Close button: top-right, Lucide `X` in glass circle
- Scroll within panel for overflow content

### Panel Content (simplified)
- Product image (full width, 1:1 aspect)
- Category pill
- Product name (28px)
- Short description
- Key specs (3 items max)
- Price / Request Quote
- "Request Quote" CTA button (full width)
- "View Full Details →" link to the full product page

### Animation
- Panel slides in from right (GSAP, 0.4s, ease: power3.out)
- Overlay fades in (0.3s)
- Content elements stagger in (0.08s)
- Close: reverse animation

---

## URL Structure

- Route: `/products/[category-slug]/[product-slug]`
- Example: `/products/syringes-and-needles/bromed-5ml-luer-lock-syringe`

---

## SEO Considerations

- Page title: "[Product Name] | [Category] | Saltom Medical"
- Meta description: Dynamic with product name, key spec, and brand
- Product structured data (schema.org Product)
- Open Graph tags with product image
- Canonical URL

---

## Responsive Behavior

- **Desktop:** Two-column hero, tabbed specs, 4 related products
- **Tablet:** Two-column hero (55/45), tabbed specs, 3 related products
- **Mobile:** Single column (stacked), image full-width, specs as vertical cards instead of tabs, 2 related products (scrollable), slide-over becomes full-screen modal

---

## Accessibility

- Image gallery keyboard navigable (arrow keys for thumbnails)
- Lightbox traps focus and is dismissible with Escape
- Tabs use proper `role="tablist"`, `role="tab"`, `role="tabpanel"` semantics
- Specification table uses proper `<table>` semantics with headers
- Share buttons have clear labels
- Slide-over panel traps focus and is dismissible with Escape
- CTA buttons have clear, descriptive text

---

## Sales Priority Elements

1. **Quote request CTA** — Primary conversion, prominently placed in hero and CTA strip
2. **Key specs at a glance** — Procurement needs quick technical evaluation
3. **Price transparency** — Show price where available, "request quote" otherwise
4. **Certifications tab** — Quality assurance drives healthcare purchasing decisions
5. **Related products** — Cross-sell and keep users browsing
6. **Contact sales** — Direct human connection for complex inquiries
