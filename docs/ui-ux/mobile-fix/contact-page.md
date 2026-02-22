# Mobile Fix Plan: Contact Page (/contact)

## Components Analyzed
- `src/app/contact/page.tsx`
- `src/components/sections/contact/ContactCards.tsx`
- `src/components/sections/contact/ContactForm.tsx`
- `src/components/sections/contact/MapSection.tsx`
- `src/components/sections/contact/WorkingHours.tsx`
- `src/components/sections/contact/Faq.tsx`

---

## Issues Identified

### 1. Hero Heading - Too Large on Mobile
**File:** `contact/page.tsx:78`
- `text-[40px] md:text-[56px]` = 40px on mobile which is very large
- On a 375px screen with px-6 padding, the heading "Get in Touch" wraps unnecessarily
**Severity:** High
**Fix:** Reduce to `text-[30px] sm:text-[40px] md:text-[56px]`

### 2. Contact Cards - Single Column on Mobile with -mt-[60px]
**File:** `ContactCards.tsx:33-35`
- `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` with `-mt-[60px]`
- On mobile, 3 full-width cards stack vertically, each with `p-8` and 72px icon
- Each card is quite tall when full-width, making the section very long
- The `-mt-[60px]` overlap is good but cards are oversized on mobile
**Severity:** Medium
**Fix:** Reduce card padding on mobile: `p-5 sm:p-6 md:p-8`. Reduce icon size: `w-[56px] h-[56px] sm:w-[72px] sm:h-[72px]`. Consider `grid-cols-1 sm:grid-cols-3` or keep stacked but with less padding.

### 3. Contact Cards - Icon Size
**File:** `ContactCards.tsx:46`
- `w-[72px] h-[72px]` icon container with 36px icon
- On mobile single column, 72px icon circle is disproportionately large
**Severity:** Medium
**Fix:** Reduce to `w-14 h-14 sm:w-[72px] sm:h-[72px]` and icon to `size={24}` on mobile

### 4. Contact Form - Heading Size
**File:** `ContactForm.tsx:169`
- `text-[36px]` heading with no responsive breakpoints
- 36px is too large for mobile screens
**Severity:** High
**Fix:** Change to `text-[26px] sm:text-[30px] md:text-[36px]`

### 5. Contact Form - Glass Card Padding
**File:** `ContactForm.tsx:167`
- `p-6 md:p-8` - 24px on mobile is reasonable
**Severity:** Low
**Fix:** No change needed

### 6. Form + Map Grid Layout
**File:** `contact/page.tsx:97`
- `grid-cols-1 lg:grid-cols-[55%_45%]` - single column on mobile
- On mobile, form appears first (full width), then map below
- This is correct behavior for mobile
**Severity:** None
**Fix:** No change needed

### 7. Map Section - Min Height
**File:** `MapSection.tsx:22-23`
- `min-h-[480px]` for the map container
- On mobile (after form), 480px is very tall for a placeholder map
- Users have to scroll past a large decorative map area
**Severity:** Medium
**Fix:** Reduce mobile min-height: `min-h-[320px] md:min-h-[480px]`

### 8. Map Section - Map Heading Size
**File:** `MapSection.tsx:15`
- `text-[28px]` with no responsive breakpoints
- 28px is acceptable on mobile but could be reduced
**Severity:** Low
**Fix:** Change to `text-[22px] sm:text-[28px]`

### 9. Office Details Section - Padding
**File:** `contact/page.tsx:107`
- Glass panel with `p-8 md:p-10`
- The inner grid `grid-cols-1 sm:grid-cols-2` handles 6 office details
- 32px padding on mobile with a 2-col detail grid below sm is fine
**Severity:** Low
**Fix:** Consider `p-5 sm:p-6 md:p-10` for slightly tighter mobile padding

### 10. Working Hours - Day List Padding
**File:** `WorkingHours.tsx:89`
- Each row has `px-6 py-3.5` - 24px horizontal padding
- On mobile within the glass-panel-dark card, the day name + hours fit fine
**Severity:** Low
**Fix:** No change needed, works well

### 11. Bottom CTA Bar
**File:** `contact/page.tsx:159-177`
- `flex-col sm:flex-row` properly stacks on mobile
- `text-lg` text and button side by side above sm, stacked below
**Severity:** None
**Fix:** No changes needed

### 12. Hero Description Text
**File:** `contact/page.tsx:85`
- `text-lg` (18px) which is fine
- `max-w-[580px]` limits width properly
**Severity:** None
**Fix:** No changes needed

---

## Implementation Plan (Priority Order)

### High Priority
1. **Hero heading**: Reduce from 40px to 30px on mobile
2. **Contact Form heading**: Add responsive breakpoints (26px mobile)

### Medium Priority
3. **Contact cards**: Reduce padding and icon size for mobile
4. **Map section**: Reduce min-height on mobile

### Low Priority
5. **Office details**: Tighten padding slightly
6. **Map heading**: Slightly smaller on mobile
