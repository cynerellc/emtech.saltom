# Mobile Fix Plan: Home Page (/)

## Components Analyzed
- `src/app/page.tsx`
- `src/components/sections/home/HeroSection.tsx`
- `src/components/sections/home/TrustIndicators.tsx`
- `src/components/sections/home/AboutPreview.tsx`
- `src/components/sections/home/ProductCategories.tsx`
- `src/components/sections/home/FeaturedProducts.tsx`
- `src/components/sections/home/BrandPartners.tsx`
- `src/components/sections/home/WhyChooseUs.tsx`
- `src/components/sections/home/ClienteleReach.tsx`
- `src/components/sections/home/CtaBanner.tsx`
- `src/components/ui/PageFaq.tsx`

---

## Issues Identified

### 1. HeroSection - Min Height Too Tall for Mobile
**File:** `HeroSection.tsx:133`
- `min-h-[700px]` forces the hero to be at least 700px tall
- On short mobile screens (e.g. iPhone SE at 667px viewport), this means the CTA buttons are offscreen at load
- The hero uses `items-end` with `pb-28` which places content near the bottom
**Severity:** High
**Fix:** Reduce min-height on mobile: `min-h-[600px] md:min-h-[700px]`

### 2. HeroSection - CTA Buttons May Stack Awkwardly
**File:** `HeroSection.tsx:240-258`
- Two `size="lg"` buttons (`px-9 py-4 text-base`) side by side with `flex-wrap gap-4`
- "Explore Products" + "Download Catalogue" - the second button with icon and text is ~220px wide
- On small screens (<375px) they'll wrap but both buttons are full-width-ish with `px-9` being very generous
**Severity:** Medium
**Fix:** Use smaller button size on mobile. Add responsive classes or use `sm:size-lg` pattern. Alternatively, make both buttons full-width on mobile with `w-full sm:w-auto`.

### 3. HeroSection - Slide Indicators Overlap with Content
**File:** `HeroSection.tsx:264-320`
- Indicators positioned `bottom-28 md:bottom-32 right-6 md:right-12`
- Main content has `pb-28 md:pb-36`
- On mobile: content ends at ~112px from bottom, indicators start at 112px from bottom = they overlap
- The floating number circle above indicators (`-top-8`) adds to the collision risk
**Severity:** Medium
**Fix:** Adjust indicator position on mobile. Use `bottom-8 md:bottom-32` to move indicators below the CTA area, or use a different layout approach for mobile.

### 4. TrustIndicators - SVG Icons Oversized in 2-Col Grid
**File:** `TrustIndicators.tsx:155-166`
- Icons are 72x72 SVGs in a `grid-cols-2` layout on mobile
- Each cell has centered content with the icon, counter, and label stacked
- The 72px icons take significant space in each cell
**Severity:** Medium
**Fix:** Scale down icons on mobile. Add a wrapper with `w-12 h-12 md:w-auto md:h-auto` or use CSS to scale the SVG.

### 5. TrustIndicators - Counter Font Size
**File:** `TrustIndicators.tsx:172`
- `text-[36px] md:text-[52px]` - 36px counters in a 2-col grid with icons above
- The stat cells get quite tall on mobile making the section very long
**Severity:** Low-Medium
**Fix:** Reduce mobile font to `text-[28px] sm:text-[36px] md:text-[52px]`

### 6. TrustIndicators - translateY(-10vh) Overlap
**File:** `TrustIndicators.tsx:115`
- `transform: translateY(-10vh)` pulls the section up to overlap the hero
- `marginBottom: -10vh` compensates
- On mobile, 10vh could be ~66px which might cause the glass card to overlap too aggressively with other content or clip the hero's bottom padding
**Severity:** Low
**Fix:** Consider using a smaller negative offset on mobile: `-5vh` instead of `-10vh`

### 7. AboutPreview - Key Points Cards Stacking
**File:** `AboutPreview.tsx:171-210`
- Three key-point cards with `-mt-16` overlay on image bottom
- `flex-col sm:flex-row` means they stack vertically on mobile
- Stacked vertically with `-mt-16` means they extend far below the image
- Each card has dark background, which looks good
**Severity:** Medium
**Fix:** Reduce `-mt-16` on mobile to `-mt-8` or `-mt-10`. The stacked cards don't need as much overlap when vertical. Consider making the text slightly more compact.

### 8. AboutPreview - "Est. 1998" Badge Position
**File:** `AboutPreview.tsx:154`
- `absolute -top-5 right-5` places badge above image frame
- On mobile the image is full-width, so the badge is at top-right - this is fine
**Severity:** Low
**Fix:** No change needed

### 9. AboutPreview - Heading Size
**File:** `AboutPreview.tsx:220`
- `text-[32px] md:text-[48px]` - 32px on mobile
- On mobile, the right column content appears below the image+cards stack
- 32px is reasonable but with the long text "Your Trusted Partner in Healthcare Excellence" it creates many lines
**Severity:** Low
**Fix:** Consider `text-[26px] sm:text-[32px] md:text-[48px]` for tighter mobile headings

### 10. ProductCategories - Single Column Cards Too Wide
**File:** `ProductCategories.tsx:77`
- `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- On mobile, each card is full-width with a 136px image centered, content below
- The cards have a good internal structure but each card at full-width is very tall
**Severity:** Medium
**Fix:** Change to `grid-cols-2` on mobile (from 0-sm breakpoint). The cards have enough content to work at half-width. Adjust image container size for 2-col mobile layout.

### 11. ProductCategories - Section Vertical Padding
**File:** `ProductCategories.tsx:55`
- `py-24 lg:py-32` = 96px padding on mobile, which is excessive
**Severity:** Low
**Fix:** Use `py-16 md:py-24 lg:py-32`

### 12. FeaturedProducts - Tab Buttons Wrapping
**File:** `FeaturedProducts.tsx:134-148`
- 4 category tabs with `flex-wrap gap-3`
- Tabs have `px-5 py-2 text-sm` and category names like "Syringes & Needles", "IV & Infusion"
- On mobile the tabs may wrap to 2+ rows which is fine, but the inactive tabs with `glass-panel` background add visual weight
**Severity:** Low
**Fix:** Consider making tabs horizontally scrollable on mobile instead of wrapping. Or reduce padding to `px-3 sm:px-5`.

### 13. FeaturedProducts - Product Cards Single Column
**File:** `FeaturedProducts.tsx:152-153`
- `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- Single column means each product card has a full-width aspect-square image
- On a 375px phone, that's a ~343px square image per card - 4 cards = very long scroll
**Severity:** High
**Fix:** Use `grid-cols-2` on mobile for a more compact layout. The product images work well at half-width.

### 14. BrandPartners - Cards Cramped in 2-Col Mobile
**File:** `BrandPartners.tsx:158`
- `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4`
- On mobile at 375px: each card is ~(375 - 32 - 16) / 2 = ~163px wide
- Cards have `p-6` padding + logo container + name + description + country + certifications
- 163px is quite tight for all that content
**Severity:** High
**Fix:** Reduce card padding to `p-4` on mobile. Consider `p-4 md:p-6`. Also reduce logo container height and adjust text sizes for mobile. Alternatively, use `grid-cols-1 sm:grid-cols-2` to give more room.

### 15. BrandPartners - Certification Badges
**File:** `BrandPartners.tsx:78-88`
- Tags at `text-[10px]` with `px-2 py-0.5` in flex-wrap
- In a 163px wide card, these will wrap but may look cluttered
**Severity:** Low
**Fix:** Will improve naturally if card padding is adjusted

### 16. WhyChooseUs - Single Column Card Width
**File:** `WhyChooseUs.tsx:76`
- `grid-cols-1 md:grid-cols-3` - full-width cards on mobile
- Card has `px-8 pt-6 pb-10` text area and 200px image area
- Full-width cards with generous padding look spacious but make the section very long
**Severity:** Low
**Fix:** Reduce padding to `px-5 pt-5 pb-8 md:px-8 md:pt-6 md:pb-10 lg:px-10 lg:pb-12`

### 17. ClienteleReach - Clientele Pills Layout
**File:** `ClienteleReach.tsx:304-319`
- `flex-wrap gap-3 md:gap-4` with pills at `px-5 py-2.5`
- Each pill has icon + text, wrapping fine
- On mobile, pills might look better with slightly smaller padding
**Severity:** Low
**Fix:** Reduce pill padding on mobile: `px-3 py-2 md:px-5 md:py-2.5`

### 18. ClienteleReach - Map Section Padding
**File:** `ClienteleReach.tsx:323`
- Map container with `pb-20 lg:pb-28` - fine on mobile
- The medical person cutout is `hidden md:block` - properly hidden
**Severity:** Low
**Fix:** No change needed

### 19. CtaBanner - Glass Card Padding
**File:** `CtaBanner.tsx:33`
- `px-8 py-12 md:px-14 md:py-16`
- On a 375px screen: 375 - 32 (container px) - 64 (card px-8) = 279px content width
- The heading "Ready to Equip Your Facility?" at 32px is fine
- CTA buttons wrap via `flex-wrap gap-4`
**Severity:** Low-Medium
**Fix:** Reduce to `px-5 py-10 md:px-14 md:py-16` for tighter mobile padding

### 20. PageFaq - Title Size
**File:** `PageFaq.tsx:99`
- `text-3xl sm:text-[40px]` = 30px on mobile, fine
- FAQ items with `p-5` accordion styling works well
**Severity:** None
**Fix:** No changes needed

---

## Implementation Plan (Priority Order)

### High Priority
1. **HeroSection min-height**: Reduce to `min-h-[600px] md:min-h-[700px]`
2. **HeroSection slide indicators**: Reposition for mobile to avoid content overlap
3. **FeaturedProducts grid**: Change to `grid-cols-2` on mobile
4. **BrandPartners cards**: Reduce padding, adjust for 2-col mobile layout
5. **ProductCategories grid**: Change to `grid-cols-2` on mobile

### Medium Priority
6. **HeroSection CTA buttons**: Make full-width on mobile or reduce padding
7. **TrustIndicators icons**: Scale down for mobile
8. **TrustIndicators counters**: Reduce font size on mobile
9. **AboutPreview key points**: Reduce negative margin on mobile
10. **CtaBanner card padding**: Tighten for mobile

### Low Priority
11. **ProductCategories section padding**: Reduce vertical padding on mobile
12. **FeaturedProducts tabs**: Reduce padding or make scrollable
13. **WhyChooseUs card padding**: Reduce for mobile
14. **ClienteleReach pills**: Reduce padding on mobile
15. **AboutPreview heading**: Slightly smaller on mobile
