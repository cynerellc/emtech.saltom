# Mobile Fix Plan: Product Detail Page (/products/[category]/[product])

## Components Analyzed
- `src/app/products/[category]/[product]/ProductDetailClient.tsx`
- `src/components/products/ProductImageGallery.tsx`
- `src/components/products/ProductSpecsTable.tsx`
- Shared: `ProductCard.tsx`, `ProductGrid.tsx`, `CatalogueCta.tsx`

---

## Issues Identified

### 1. Hero Top Padding - Excessive on Mobile
**File:** `ProductDetailClient.tsx:149`
- `pt-36 pb-10 md:pt-40 md:pb-16` — 144px top padding on mobile
- With navbar (top bar 36px + header 80px = 116px), the content starts at ~260px from top
- This pushes the product image quite far down on mobile
**Severity:** Medium
**Fix:** Reduce to `pt-28 pb-8 md:pt-40 md:pb-16`

### 2. Product Image - Aspect Square Too Tall on Mobile
**File:** `ProductDetailClient.tsx:166`
- `aspect-square` on full-width single-column = ~343px × 343px square on 375px screen
- This is a large image area but acceptable for a product detail page
**Severity:** Low
**Fix:** No change needed — product image should be prominent on detail page

### 3. Specs Table - Block Display on Mobile
**File:** `ProductSpecsTable.tsx:49-53`
- `block md:table-cell` — on mobile, key and value stack vertically
- Key has `px-5 py-3.5` and value has `px-5 pb-3.5 md:py-3.5`
- The stacked layout works but key has full top+bottom padding, making each row tall
**Severity:** Low-Medium
**Fix:** Reduce key padding on mobile to `px-4 py-2.5 md:px-5 md:py-3.5` and value to `px-4 pb-3 md:px-5 md:py-3.5`

### 4. Specs Grid - Two Columns on Mobile
**File:** `ProductDetailClient.tsx:297`
- `grid-cols-1 lg:grid-cols-2` — single column on mobile
- This means all specs are in one long table, which is fine for mobile
**Severity:** None
**Fix:** No change needed

### 5. Certifications Grid - Single Column on Mobile
**File:** `ProductDetailClient.tsx:331`
- `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- Single column certification cards at full width on mobile are generous but readable
**Severity:** Low
**Fix:** Consider `grid-cols-2 sm:grid-cols-2 lg:grid-cols-4` for a more compact layout. Each cert card has icon (44px) + name + description which fits in half-width.

### 6. Certification Card Padding
**File:** `ProductDetailClient.tsx:335`
- `p-5` with `flex gap-4` — 20px padding with a 44px icon and text
- At full width this is spacious; at half-width (if grid changed) it needs to be tighter
**Severity:** Low
**Fix:** If grid changes to 2-col: reduce to `p-4 sm:p-5` and `gap-3 sm:gap-4`

### 7. Mobile Sticky CTA Bar - Well Designed
**File:** `ProductDetailClient.tsx:410-436`
- Fixed bottom bar at `lg:hidden` with product name, price, and "Get Quote" button
- `bg-white/95 backdrop-blur-lg` with proper layout
- Uses IntersectionObserver to show/hide based on hero CTA visibility
**Severity:** None
**Fix:** No changes needed — excellent mobile pattern

### 8. CTA Glass Card - Good Mobile Design
**File:** `ProductDetailClient.tsx:214-276`
- `p-6` padding with stacked buttons using `flex flex-col gap-3`
- Trust signals at `text-[11px] sm:text-xs` — properly responsive
**Severity:** None
**Fix:** No changes needed

### 9. Related Products - Uses ProductGrid
**File:** `ProductDetailClient.tsx:380`
- Uses `ProductGrid` which will be fixed globally
**Severity:** Handled by ProductGrid fix
**Fix:** No additional changes needed

### 10. ProductImageGallery - Main Image Padding
**File:** `ProductImageGallery.tsx:69`
- Main image has `p-8` padding inside the container, plus the image has `className="object-contain p-8"`
- Double padding (container p-8 + image p-8) means the image is quite small on mobile
**Severity:** Medium
**Fix:** Reduce to `p-4 md:p-8` for the container div. The image's `p-8` class provides additional internal padding which can be reduced to `p-4 md:p-8`.

### 11. ProductImageGallery - Thumbnail Size
**File:** `ProductImageGallery.tsx:93`
- `w-16 h-16` thumbnails (64px) — reasonable on mobile
**Severity:** None
**Fix:** No change needed

### 12. Lightbox - Well Designed for Mobile
**File:** `ProductImageGallery.tsx:123-182`
- `w-[90vw] h-[80vh]` lightbox container
- Navigation buttons at `left-4 md:left-8` — proper mobile positioning
**Severity:** None
**Fix:** No changes needed

---

## Implementation Plan (Priority Order)

### Medium Priority
1. **Hero top padding**: Reduce pt-36 to pt-28 on mobile
2. **ProductImageGallery double padding**: Reduce from p-8 to p-4 on mobile
3. **Specs table row padding**: Reduce for mobile block layout

### Low Priority
4. **Certifications grid**: Consider 2-col on mobile for compact layout
5. **Certification card padding**: Tighten if grid changed

### Handled by Other Fixes
- ProductGrid 2-col fix (from products-page plan)
- ProductCard fixes (from products-page plan)
