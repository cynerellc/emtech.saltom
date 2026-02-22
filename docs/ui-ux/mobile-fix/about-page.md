# Mobile Fix Plan: About Page (/about)

## Components Analyzed
- `src/app/about/page.tsx`
- `src/components/sections/about/AboutHero.tsx`
- `src/components/sections/about/CompanyStory.tsx`
- `src/components/sections/about/MissionVision.tsx`
- `src/components/sections/about/Timeline.tsx`
- `src/components/sections/about/Infrastructure.tsx`
- `src/components/sections/about/Partners.tsx`
- `src/components/sections/about/Team.tsx`
- `src/components/sections/about/Certifications.tsx`
- `src/components/sections/about/AboutCTA.tsx`

---

## Issues Identified

### 1. AboutHero - Hero Stats Badges Overflow
**File:** `AboutHero.tsx:82-103`
- 4 stat badges with `flex-wrap gap-3 sm:gap-4`
- Each badge has `px-5 py-3` + icon (w-9 h-9) + text = ~160px wide per badge
- On a 375px screen with `px-4` container: 4 badges × 160px won't fit in 2 rows cleanly
- Badges wrap but may create an awkward 3+1 or 2+2 layout depending on content width
**Severity:** Medium
**Fix:** Reduce badge padding on mobile: `px-3 py-2 sm:px-5 sm:py-3`. Also reduce icon size on mobile: `w-7 h-7 sm:w-9 sm:h-9`.

### 2. AboutHero - Heading Size on Small Screens
**File:** `AboutHero.tsx:59`
- `text-4xl sm:text-5xl lg:text-[64px]` = 36px on mobile
- Each word is an `inline-block` with `mr-[0.25em]`
- "Building Healthcare Excellence Since 1998" at 36px is quite large for mobile
**Severity:** Medium
**Fix:** Reduce to `text-3xl sm:text-4xl md:text-5xl lg:text-[64px]` (30px base)

### 3. AboutHero - Description Text Size
**File:** `AboutHero.tsx:75`
- `text-lg lg:text-xl` = 18px on mobile which is fine, but the long paragraph could push the stat badges offscreen
**Severity:** Low
**Fix:** Consider `text-base sm:text-lg lg:text-xl`

### 4. CompanyStory - Floating Image Badge Clip
**File:** `CompanyStory.tsx:81-97`
- Inset image positioned `absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-8`
- On mobile with full-width container, the `-left-4` may clip outside the container
- The `w-[42%]` inset image is fine dimensionally
**Severity:** Medium
**Fix:** Ensure the parent has `overflow-hidden` or adjust mobile position to `-left-2` on smallest screens

### 5. CompanyStory - "25+ Years" Badge Position
**File:** `CompanyStory.tsx:99-115`
- `absolute -top-4 -right-2 sm:top-4 sm:right-4`
- On mobile, `-top-4 -right-2` may clip or overlap with container edge
**Severity:** Low
**Fix:** Add `overflow-visible` to parent or ensure clip is acceptable. Current behavior is likely fine.

### 6. CompanyStory - Stats Grid
**File:** `CompanyStory.tsx:120`
- `grid-cols-1 sm:grid-cols-3` - single column on mobile
- Each stat card uses `flex items-center gap-4 p-5`
- In single column these stretch full width unnecessarily
**Severity:** Low
**Fix:** No change needed - single column stat cards look fine full-width

### 7. MissionVision - Core Values Grid
**File:** `MissionVision.tsx:97`
- `grid-cols-2 lg:grid-cols-4` - 2 columns on mobile
- Each value card has `p-5 sm:p-6` with icon + title + description
- At ~163px wide (375px - 32px - 16px gap / 2), the content fits but is tight
**Severity:** Low-Medium
**Fix:** Reduce padding on smallest screens. Consider `p-4 sm:p-5 md:p-6`.

### 8. MissionVision - Mission/Vision Cards Padding
**File:** `MissionVision.tsx:48, 73`
- `p-8 sm:p-10 lg:p-12` - 32px padding on mobile is generous
- Cards are single column below md, so full-width with 32px padding is okay but leaves less content space
**Severity:** Low
**Fix:** Reduce to `p-6 sm:p-8 md:p-10 lg:p-12`

### 9. Timeline - Mobile Layout is Well-Handled
**File:** `Timeline.tsx:354-414`
- Mobile uses a vertical left-aligned timeline with `pl-14` for content offset
- Cards are properly sized with `p-5`
- Year + title in flex row with proper text sizes
- This component has excellent mobile handling already
**Severity:** None
**Fix:** No changes needed

### 10. Infrastructure - Glass Card Width
**File:** `Infrastructure.tsx:60`
- `w-full lg:w-[48%]` - on mobile it's full width
- Inner padding `p-8 sm:p-10 lg:p-12` - 32px on small screens
- The parallax background image is behind the card on mobile (card covers most of the view)
**Severity:** Low-Medium
**Fix:** Reduce padding to `p-6 sm:p-8 md:p-10 lg:p-12`. This gives more breathing room for the feature list and stats.

### 11. Infrastructure - Facility Stats Grid
**File:** `Infrastructure.tsx:112`
- `grid-cols-3 gap-3` - 3 columns always
- On mobile, 3 small stat cells with icon + value + label
- At ~100px per cell, the "Al Jurf 1" value and "Ajman, UAE" label might look cramped
**Severity:** Low
**Fix:** Reduce font sizes or adjust to responsive columns if needed. Current layout is tight but functional.

### 12. Team - Team Member Cards in 2-Col Mobile
**File:** `Team.tsx:100`
- `grid-cols-2 lg:grid-cols-4` - 2 columns on mobile
- Each card has `p-6 lg:p-8` with avatar (w-28 h-28) + name + title + LinkedIn icon
- At ~163px card width, the p-6 (24px) padding leaves only ~115px content area
- Avatar at 112px (w-28) almost fills the card width
**Severity:** High
**Fix:** Reduce padding to `p-4 sm:p-5 lg:p-8`. Reduce avatar size on mobile to `w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36`.

### 13. Certifications - Grid on Mobile
**File:** `Certifications.tsx:109`
- `grid-cols-2 sm:grid-cols-3 lg:grid-cols-5` - 2 columns on mobile
- 5 items in 2 cols = 2 rows of 2 + 1 orphan card
- Each card has `p-6` with 80x80 image + title + description
- At ~163px width, the 80px image takes up about half the card width
**Severity:** Medium
**Fix:** Reduce padding to `p-4 sm:p-5 lg:p-6`. The orphan card can be styled to span or left alone. Reduce cert image size on mobile.

### 14. Partners - Single Column Card Width
**File:** `Partners.tsx:89`
- `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` - single column on mobile
- Full-width partner cards with logo + name + country + description + certification pills
- Full-width cards are quite generous but make the section long
**Severity:** Low-Medium
**Fix:** Change to `grid-cols-2 sm:grid-cols-2 lg:grid-cols-4` for mobile 2-col layout. Or keep 1-col but reduce vertical padding.

### 15. AboutCTA - CTA Buttons
**File:** `AboutCTA.tsx:72`
- `flex-col sm:flex-row` - properly stacks on mobile
- Both buttons are `size="lg"` which is px-9 py-4
- On mobile the stacked buttons look fine since they're centered
**Severity:** Low
**Fix:** Consider making buttons full-width on mobile for better tap targets

---

## Implementation Plan (Priority Order)

### High Priority
1. **Team cards**: Reduce padding and avatar size for mobile 2-col layout
2. **AboutHero stats**: Reduce padding and icon size for mobile

### Medium Priority
3. **AboutHero heading**: Reduce font size on small screens
4. **CompanyStory floating image**: Fix potential clip on small screens
5. **Certifications grid**: Reduce padding and image size for mobile
6. **MissionVision core values**: Reduce padding for tight mobile layout
7. **Infrastructure card**: Reduce padding for mobile

### Low Priority
8. **MissionVision cards**: Tighten padding
9. **Partners grid**: Consider 2-col on mobile
10. **AboutHero description**: Slightly smaller text
11. **AboutCTA buttons**: Full-width on mobile
