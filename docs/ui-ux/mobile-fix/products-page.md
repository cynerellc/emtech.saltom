# Mobile Fix Plan: Products Page (/products)

## Components Analyzed
- `src/app/products/ProductsPageClient.tsx`
- `src/components/sections/products/CategoryNav.tsx`
- `src/components/sections/products/CategorySection.tsx`
- `src/components/sections/products/CatalogueCta.tsx`
- `src/components/products/ProductCard.tsx`
- `src/components/products/ProductGrid.tsx`
- `src/components/products/MoreProductsCard.tsx`
- `src/components/products/CategoryCard.tsx`

---

## Issues Identified

### 1. Hero Heading - Large on Mobile
**File:** `ProductsPageClient.tsx:54`
- `text-4xl md:text-[56px]` = 36px on mobile
- "Our Product Range" fits but is large for 375px with px-4 padding
**Severity:** Medium
**Fix:** Reduce to `text-3xl sm:text-4xl md:text-[56px]` (30px base)

### 2. ProductGrid - Single Column Below 480px
**File:** `ProductGrid.tsx:17`
- `grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`
- Below 480px (many phones), each product card is full-width with aspect-[4/3] image
- One card per row = very long scroll through category sections
**Severity:** High
**Fix:** Change breakpoint to `grid-cols-2 md:grid-cols-3 lg:grid-cols-4`. Remove the `grid-cols-1 min-[480px]:` prefix and just start at 2 columns. Cards work well at ~170px width.

### 3. ProductCard - Image Padding Mismatch
**File:** `ProductCard.tsx:77`
- Image container has `p-6 md:p-4` — 24px on mobile, 16px on desktop
- This is inverted: mobile gets MORE padding than desktop, shrinking the already smaller image
**Severity:** Medium
**Fix:** Change to `p-4 md:p-4` or `p-3 md:p-4` for consistent/better mobile sizing

### 4. ProductCard - Text Size Inversion
**File:** `ProductCard.tsx:102`
- `text-[17px] md:text-[15px]` — mobile text (17px) is LARGER than desktop (15px)
- In a 2-col grid on mobile, 17px product names in tight cards is too large
**Severity:** Medium
**Fix:** Change to `text-[15px] md:text-[15px]` or `text-sm sm:text-[15px]`

### 5. ProductCard - Content Padding Inversion
**File:** `ProductCard.tsx:90`
- `p-5 pb-6 md:p-4 md:pb-5` — mobile gets 20px/24px, desktop gets 16px/20px
- This gives mobile cards more padding which is counterproductive on small screens
**Severity:** Medium
**Fix:** Change to `p-4 pb-5 md:p-4 md:pb-5` for consistent padding

### 6. MoreProductsCard - Product Count Font Size
**File:** `MoreProductsCard.tsx:54`
- `text-[42px]` product count with no responsive breakpoint
- In a 2-col grid at ~170px wide, 42px bold number is oversized
**Severity:** Medium
**Fix:** Reduce to `text-[32px] sm:text-[42px]`

### 7. MoreProductsCard - Min Height
**File:** `MoreProductsCard.tsx:24`
- `min-h-[280px]` — in a 2-col grid, this card towers over product cards
**Severity:** Low
**Fix:** Reduce to `min-h-[220px] sm:min-h-[280px]`

### 8. CategorySection - Icon Container Size
**File:** `CategorySection.tsx:42`
- `w-14 h-14` icon container is fine for mobile
**Severity:** None
**Fix:** No change needed

### 9. CategorySection - Section Heading Size
**File:** `CategorySection.tsx:48`
- `text-[28px] md:text-[32px]` — 28px on mobile is fine
**Severity:** None
**Fix:** No change needed

### 10. CategoryNav - Works Well
**File:** `CategoryNav.tsx:151-171`
- Horizontal scrollable pills with arrow buttons and fade edges
- `sticky top-[64px]` positioning is correct for mobile header
- Pills use `whitespace-nowrap` and horizontal scroll — excellent for mobile
**Severity:** None
**Fix:** No changes needed

### 11. CatalogueCta - Heading Size
**File:** `CatalogueCta.tsx:52`
- `text-3xl md:text-[40px]` = 30px on mobile, which is fine
**Severity:** None
**Fix:** No changes needed

### 12. CatalogueCta - Buttons
**File:** `CatalogueCta.tsx:72`
- `flex-col sm:flex-row` properly stacks on mobile
- Both `size="lg"` buttons stack vertically — fine
**Severity:** None
**Fix:** No changes needed

### 13. CategoryCard (card variant) - Padding on Mobile
**File:** `CategoryCard.tsx:106`
- `min-h-[180px] p-10 px-6` — pt/pb is 40px on mobile which is generous
- Used in related categories grid at `grid-cols-2`
- At ~170px card width, the content (icon + name + count) doesn't need 40px vertical padding
**Severity:** Low-Medium
**Fix:** Reduce to `min-h-[140px] sm:min-h-[180px] p-6 sm:p-10 px-5 sm:px-6`

### 14. CategoryCard (card variant) - Icon Size
**File:** `CategoryCard.tsx:113`
- `w-16 h-16` icon circle with 28px icon
- In a 2-col mobile grid, 64px circle is proportional but could be slightly smaller
**Severity:** Low
**Fix:** Consider `w-12 h-12 sm:w-16 sm:h-16` and icon size `size={22}` on mobile

---

## Implementation Plan (Priority Order)

### High Priority
1. **ProductGrid**: Change to `grid-cols-2` base (remove single-column below 480px)

### Medium Priority
2. **ProductCard image padding**: Fix inverted padding (p-6 on mobile > p-4 on desktop)
3. **ProductCard text size**: Fix inverted text size (17px mobile > 15px desktop)
4. **ProductCard content padding**: Fix inverted content padding
5. **MoreProductsCard count font**: Add responsive sizing
6. **Hero heading**: Slightly smaller on mobile

### Low Priority
7. **MoreProductsCard min-height**: Reduce on mobile
8. **CategoryCard card variant**: Reduce padding and icon size for mobile
