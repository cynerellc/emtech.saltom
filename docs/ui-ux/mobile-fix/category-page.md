# Mobile Fix Plan: Category Page (/products/[category])

## Components Analyzed
- `src/app/products/[category]/CategoryPageClient.tsx`
- Shared: `ProductCard.tsx`, `ProductGrid.tsx`, `CategoryCard.tsx`, `CatalogueCta.tsx`

---

## Issues Identified

### 1. Hero Section - Min Height Too Tall
**File:** `CategoryPageClient.tsx:38`
- `h-[40vh] min-h-[420px]` — on a 667px iPhone SE screen, 420px uses 63% of viewport for a simple category header
- The hero contains: breadcrumb, icon + heading, product count, description
**Severity:** Medium
**Fix:** Reduce to `min-h-[340px] md:min-h-[420px]`

### 2. Hero Heading - Responsive Size
**File:** `CategoryPageClient.tsx:71`
- `text-3xl md:text-[48px]` = 30px on mobile
- This is reasonable and works fine
**Severity:** None
**Fix:** No change needed

### 3. About Section - Grid Layout on Mobile
**File:** `CategoryPageClient.tsx:93`
- `grid-cols-1 lg:grid-cols-[1fr_380px]` — single column on mobile
- Sidebar stats card (380px on desktop) becomes full-width stacked below the text
- This is correct behavior
**Severity:** None
**Fix:** No change needed

### 4. About Section - Sidebar Stats Card Gap
**File:** `CategoryPageClient.tsx:93`
- `gap-12 lg:gap-16` — 48px gap between about text and stats card in single-column layout
- 48px vertical gap is excessive on mobile when they're stacked
**Severity:** Low-Medium
**Fix:** Reduce to `gap-8 lg:gap-16`

### 5. All Products Section - Uses ProductGrid
**File:** `CategoryPageClient.tsx:176`
- Uses `ProductGrid` component which has the `grid-cols-1 min-[480px]:grid-cols-2` issue
- This will be fixed globally when ProductGrid is updated
**Severity:** High (fixed via ProductGrid)
**Fix:** Handled by ProductGrid fix in products-page plan

### 6. Related Categories - Grid
**File:** `CategoryPageClient.tsx:203`
- `grid-cols-2 md:grid-cols-3 lg:grid-cols-4` — 2 columns on mobile is correct
- Uses `CategoryCard` with `variant="card"` which has the padding issue noted in products-page plan
**Severity:** Low (handled by CategoryCard fix)
**Fix:** Handled by CategoryCard fix in products-page plan

### 7. Section Vertical Padding
**File:** `CategoryPageClient.tsx:91, 156, 190`
- `py-16 md:py-20` = 64px on mobile which is reasonable
**Severity:** None
**Fix:** No change needed

---

## Implementation Plan (Priority Order)

### Medium Priority
1. **Hero min-height**: Reduce to `min-h-[340px] md:min-h-[420px]`

### Low Priority
2. **About section gap**: Reduce from `gap-12` to `gap-8` on mobile

### Handled by Other Fixes
- ProductGrid 2-col fix (from products-page plan)
- CategoryCard padding fix (from products-page plan)
- ProductCard fixes (from products-page plan)
