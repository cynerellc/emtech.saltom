# Mobile Fix Plan: Shared Layout (Navbar, Footer, MobileMenu)

## Components Analyzed
- `src/components/layout/Navbar.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/layout/MobileMenu.tsx`
- `src/components/layout/ScrollProgress.tsx`
- `src/app/layout.tsx`

---

## Issues Identified

### 1. Navbar - Top Info Bar Overflow on Small Screens
**File:** `Navbar.tsx:72-106`
- The top info bar (`h-9`) contains phone, email, working hours, and catalogue link
- On very small screens (<360px), even with `hidden sm:flex` on the email, the phone number + catalogue link can still feel cramped
- The `px-6` side padding in the inner container is fine but the gap-5 between items may be too tight
**Severity:** Low
**Fix:** Reduce gap from `gap-5` to `gap-3` on mobile. Already has good `hidden sm:` breakpoints.

### 2. Navbar - Header Height Inconsistency with Top Bar
**File:** `Navbar.tsx:109-117`
- When not scrolled: `top-9 h-20` = 36px offset + 80px height = 116px total header space
- On mobile this pushes the first content down significantly
- The hero section starts at the very top, so this is mostly cosmetic, but any padding-top on page content needs to account for this
**Severity:** Low
**Fix:** No change needed; the hero uses `h-[95vh]` and `items-end` so content is at the bottom

### 3. Footer - "Est." Stats Row May Overflow
**File:** `Footer.tsx:104-116`
- Three inline items ("Est. 1998", "2,500+ Products", "70+ Countries") separated by dividers
- Each has `text-[11px] uppercase tracking-[0.12em]` which creates wide text
- On screens < 360px, this row might overflow or look cramped
**Severity:** Medium
**Fix:** Wrap in a responsive flex container. Use `flex-wrap` to allow wrapping on tiny screens.

### 4. Footer - CTA Section Button Layout
**File:** `Footer.tsx:43-62`
- CTA buttons use `flex-col sm:flex-row` which stacks them on mobile, good
- The "Download Catalogue" link has `px-9 py-4` which is generous
- Overall this section looks fine on mobile
**Severity:** Low
**Fix:** No major changes needed

### 5. Footer - Certification Badges Row
**File:** `Footer.tsx:68-87`
- Uses `flex-wrap gap-6 md:gap-12` with `justify-center`
- The circle badges (`w-10 h-10`) with sublabels hidden below `sm:` is handled well
- On mobile, the 4 badges will wrap to 2 rows - this is fine
**Severity:** Low
**Fix:** No changes needed

### 6. Footer - Main Grid Bottom Bar
**File:** `Footer.tsx:238-268`
- `flex-col sm:flex-row` handles mobile stacking
- The links row (`Privacy Policy`, `Terms of Service`, separator, `Crafted by Emtech`) might feel cramped at small widths
**Severity:** Low-Medium
**Fix:** On very small screens, the `gap-5` between bottom links might need reducing. Consider wrapping them in flex-wrap.

### 7. MobileMenu - Overall Assessment
**File:** `MobileMenu.tsx:79-175`
- Width: `w-[85%] max-w-[380px]` is perfect
- Content is properly scrollable with `flex-1 overflow-y-auto`
- Buttons, links, categories, contact info all properly sized and spaced
- The "Request Quote" button uses `w-full` which is correct
**Severity:** None - this component is well-designed for mobile

---

## Implementation Plan

### Fix 1: Footer Stats Row - Add flex-wrap (Priority: Medium)
```
File: Footer.tsx:104-116
Change: Add `flex-wrap` and adjust gap for the "Est. / Products / Countries" stat row
```

### Fix 2: Footer Bottom Bar - Add flex-wrap (Priority: Low)
```
File: Footer.tsx:243-268
Change: Ensure the links row wraps properly on small screens with `flex-wrap`
```

### Fix 3: Navbar Top Bar Gap (Priority: Low)
```
File: Navbar.tsx:73
Change: Reduce gap from gap-5 to gap-3 on smallest screens (or use responsive gap)
```

---

## No Changes Needed
- ScrollProgress - works fine at all sizes
- MobileMenu - well designed for mobile
- RootLayout - no mobile issues
- Navbar main header - properly responsive with lg breakpoints
