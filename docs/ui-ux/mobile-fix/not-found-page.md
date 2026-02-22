# Mobile Fix Plan: 404 Not Found Page

## Components Analyzed
- `src/app/not-found.tsx`

---

## Issues Identified

### 1. 404 Number - Extremely Large on Mobile
**File:** `not-found.tsx:21`
- `text-[120px] md:text-[160px]` — 120px on mobile
- Inside a glass card with `p-8` padding on mobile, the 120px "404" dominates
- On a 375px screen with px-6 outer + p-8 card padding = ~215px content width, the 120px tall "404" is proportional but very attention-grabbing
**Severity:** Low
**Fix:** Could reduce to `text-[100px] sm:text-[120px] md:text-[160px]` but current size is acceptable as a design choice

### 2. Glass Card Padding
**File:** `not-found.tsx:19`
- `p-8 md:p-10` — 32px padding on mobile
- Content: 404 number, heading, description, 2 buttons, divider, quick links
- 32px is generous but the card doesn't have width constraints (parent is `max-w-lg`)
**Severity:** Low
**Fix:** Could reduce to `p-6 sm:p-8 md:p-10` for tighter mobile fit

### 3. CTA Buttons - Stacking
**File:** `not-found.tsx:41`
- `flex-col sm:flex-row` properly stacks on mobile
- Both buttons are `size="lg"` which is generous for stacked layout
- Stacked lg buttons look fine when centered
**Severity:** None
**Fix:** No change needed

### 4. Quick Links - Wrap Fine
**File:** `not-found.tsx:66`
- `flex-wrap items-center justify-center gap-4`
- 4 links wrap nicely in centered layout
**Severity:** None
**Fix:** No changes needed

### 5. Bottom Spacing
**File:** `not-found.tsx:41`
- `mb-10` between buttons and quick links section = 40px
- This is generous but provides clear separation
**Severity:** Low
**Fix:** Could reduce to `mb-8` but not critical

---

## Implementation Plan (Priority Order)

### Low Priority
1. **Glass card padding**: Reduce from p-8 to p-6 on mobile
2. **404 number size**: Slightly reduce on small screens (optional)

### No Changes Needed
- CTA buttons stack properly
- Quick links wrap properly
- Overall layout is well-designed for mobile
