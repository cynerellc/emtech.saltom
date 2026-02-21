# Home Page — UI/UX Specification

## Page Overview

The homepage is the primary landing experience for Saltom Medical Equipment Trading LLC. It must immediately communicate **trust, professionalism, and medical expertise** while feeling modern and cutting-edge. The page uses Apple's Liquid Glass design language — translucent layered surfaces, real-time blur effects, and fluid morphing interactions — combined with parallax depth and GSAP-powered animations.

**Goal:** Convert visitors into product inquiries and establish Saltom as a premium medical equipment distributor in the Middle East.

---

## Design Philosophy

- **Liquid Glass Aesthetic:** All overlaying UI surfaces (nav, cards, CTAs, stat counters) use translucent glass materials with `backdrop-filter: blur()`, subtle white borders, and specular highlight gradients — never opaque boxes
- **No Box Designs:** Elements float above content with soft shadows and glass layers; avoid hard rectangular containers with solid backgrounds
- **Serious but Modern:** Medical red (#C52725) used sparingly for emphasis; predominantly neutral palette (whites, cool grays, deep charcoals) with glass overlays
- **Content-First Hierarchy:** Following Apple's Liquid Glass principle — controls and surfaces elevate content, never compete with it
- **Parallax Depth:** Multi-layer parallax creates physical depth; foreground glass elements float above parallax backgrounds

---

## Color Application

| Role | Color | Usage |
|------|-------|-------|
| Primary | `#C52725` | CTAs, active states, key highlights, accent lines |
| Secondary | `#CC4918` | Gradient endpoints, hover states, warm accents |
| Primary Gradient | `#C52725 → #CC4918` | Button fills, section accent borders, progress indicators |
| Glass Surface Light | `rgba(255, 255, 255, 0.12)` | Card backgrounds, nav bar, overlays |
| Glass Surface Dark | `rgba(0, 0, 0, 0.06)` | Subtle depth layers, footer glass |
| Glass Border | `rgba(255, 255, 255, 0.18)` | 1px borders on all glass surfaces |
| Text Primary | `#1A1A2E` | Headings, body text |
| Text Secondary | `#4A4A6A` | Subheadings, descriptions |
| Text Muted | `#8A8AA0` | Captions, metadata |
| Background | `#F8F9FC` | Page base background |
| Dark Section BG | `#0F0F1A` | Dark parallax sections |

---

## Typography

| Element | Font | Weight | Size (Desktop/Mobile) | Line Height | Letter Spacing |
|---------|------|--------|-----------------------|-------------|----------------|
| Hero Headline | Inter | 800 (ExtraBold) | 72px / 40px | 1.05 | -0.03em |
| Section Title | Inter | 700 (Bold) | 48px / 32px | 1.15 | -0.02em |
| Section Subtitle | Inter | 400 (Regular) | 20px / 16px | 1.6 | 0 |
| Card Title | Inter | 600 (SemiBold) | 22px / 18px | 1.3 | -0.01em |
| Card Description | Inter | 400 (Regular) | 15px / 14px | 1.6 | 0 |
| Nav Links | Inter | 500 (Medium) | 15px / 14px | 1 | 0.02em |
| Button Text | Inter | 600 (SemiBold) | 15px / 14px | 1 | 0.03em |
| Counter Number | Inter | 800 (ExtraBold) | 56px / 36px | 1 | -0.02em |
| Counter Label | Inter | 400 (Regular) | 14px / 12px | 1.4 | 0.05em |
| Caption/Small | Inter | 400 (Regular) | 13px / 12px | 1.5 | 0.01em |

**Typography Principles:**
- Headings are always **left-aligned** (following Apple's Liquid Glass typographic refinements for clarity)
- Use tighter letter-spacing on large headings for visual density
- Body text stays at comfortable reading width (max 680px)
- All headings use `text-wrap: balance` for even line distribution

---

## Layout Grid

- **Max container width:** 1440px
- **Padding:** 80px horizontal on desktop, 24px on mobile
- **Section vertical spacing:** 120px desktop, 80px mobile
- **Column system:** CSS Grid with 12 columns, 32px gutter
- **Breakpoints:** 1440px (xl), 1024px (lg), 768px (md), 480px (sm)

---

## Navigation Bar (Global)

**Behavior:** Fixed to top, glass material, transforms on scroll

**Default State (at top):**
- Fully transparent background, no blur
- Logo on left (Saltom logo PNG, height 36px)
- Nav links centered: Home, About, Products, Contact
- CTA button on right: "Request Quote" with primary gradient fill, capsule shape
- Nav links in white when over hero, dark when scrolled

**Scrolled State (after 80px scroll):**
- GSAP-animated transition (0.3s ease)
- Background becomes glass: `rgba(255, 255, 255, 0.72)` with `backdrop-filter: blur(20px)`
- Subtle bottom border: `rgba(255, 255, 255, 0.18)` (1px)
- Slight shadow: `0 1px 24px rgba(0,0,0,0.06)`
- Logo switches to dark variant
- Nav links turn dark (`#1A1A2E`)
- Height shrinks slightly (80px → 64px) with smooth interpolation
- CTA button remains primary gradient

**Active Link Indicator:**
- No underline; instead, a small capsule-shaped glass pill behind the active link with `rgba(197, 39, 37, 0.12)` background
- Smooth slide animation when switching pages (GSAP morphing)

**Mobile:**
- Hamburger icon (Lucide `Menu` icon) triggers full-screen glass overlay menu
- Menu items animate in staggered from bottom (GSAP stagger: 0.08s)
- Background blurs the entire page behind

---

## Section 1: Hero

**Layout:** Full viewport height (100vh), edge-to-edge

**Background:**
- High-quality medical/healthcare hero image (generated via Replicate) — clean, modern hospital environment or medical equipment arrangement
- Parallax effect: background image moves at 0.3x scroll speed
- Dark gradient overlay from bottom: `linear-gradient(to top, rgba(15,15,26,0.85) 0%, rgba(15,15,26,0.3) 50%, transparent 100%)`
- Subtle animated particle/dot grid pattern floating above the image (very subtle, medical-themed)

**Content (positioned bottom-left, within safe area):**
- **Eyebrow text:** "ESTABLISHED 1998 · AJMAN, UAE" — uppercase, 13px, letter-spacing 0.15em, text-muted color, fade-in with 0.5s delay
- **Main Headline:** "Precision Healthcare Solutions for the Middle East" — 72px, white, ExtraBold, line-by-line reveal animation (GSAP SplitText, words slide up from below with stagger 0.04s)
- **Subheadline:** "Leading distributor of premium medical disposables, surgical instruments, and hospital equipment across the GCC region." — 20px, rgba(255,255,255,0.75), max-width 560px, fade-in at 0.8s delay
- **CTA Group (horizontal):**
  - Primary: "Explore Products" — capsule button, primary gradient fill, white text, hover scales 1.03 with brighter gradient
  - Secondary: "Download Catalogue" — capsule button, glass material (`rgba(255,255,255,0.15)`, `backdrop-filter: blur(8px)`), white text, Lucide `Download` icon left, hover glass brightens

**Scroll Indicator:**
- Bottom-center, a small animated chevron (Lucide `ChevronDown`) pulsing gently with opacity animation
- Text "Scroll to explore" in 12px, muted white

**Animation Timeline (GSAP):**
1. Background image scales from 1.1 to 1.0 (3s, ease-out)
2. Overlay gradient fades in (0.5s)
3. Eyebrow text fades in (0.3s)
4. Headline words reveal line-by-line (stagger 0.04s per word)
5. Subheadline fades in (0.5s)
6. CTA buttons slide up and fade in (stagger 0.15s)
7. Scroll indicator appears after 2s delay

---

## Section 2: Trust Indicators Bar

**Layout:** Horizontal strip, glass surface, sits just below the hero fold

**Background:**
- Glass material: `rgba(255, 255, 255, 0.06)` with `backdrop-filter: blur(16px)`
- Top and bottom borders: `rgba(255, 255, 255, 0.08)`

**Content:** 4 stats in a row, evenly spaced

| Stat | Icon (Lucide) | Number | Label |
|------|---------------|--------|-------|
| Years | `Calendar` | 25+ | Years of Excellence |
| Products | `Package` | 2,500+ | Medical Products |
| Countries | `Globe` | 70+ | Countries Served |
| Clients | `Building2` | 500+ | Healthcare Partners |

**Animation:**
- Numbers count up from 0 using GSAP `ScrollTrigger` (triggers when section enters viewport)
- Each counter staggers by 0.2s
- Numbers use tabular-nums font variant for stable width during counting
- Icon gently bounces in before counter starts

---

## Section 3: About Preview

**Layout:** Asymmetric two-column (55% image / 45% text) on desktop, stacked on mobile

**Left Column (Image):**
- Large image of Saltom's warehouse/corporate office or medical team (generated via Replicate)
- Image has a subtle glass-framed border effect — a translucent glass "frame" with rounded corners (20px radius) and specular highlight on top-left edge
- Parallax: image shifts at 0.15x scroll speed within its container (masked overflow)
- A floating glass badge overlapping the image bottom-right corner: "Est. 1998" with a small Lucide `Award` icon

**Right Column (Text):**
- **Section Label:** "ABOUT SALTOM" — 13px, uppercase, primary color (#C52725), letter-spacing 0.15em, with a short horizontal line (40px, 2px height, primary color) to the left
- **Headline:** "Your Trusted Partner in Healthcare Excellence" — 48px, Bold
- **Body Text:** 2 paragraphs about Saltom's mission, warehouse in Ajman, sole agency partnerships, 24-hour delivery policy — 16px, secondary text color, max-width 480px
- **Key Points (vertical list, 3 items):**
  - Each item: Lucide icon (in a small glass circle) + title + one-line description
  - Items: "FDA Registered Partners" / "24-Hour Delivery" / "2,500+ Product Range"
  - Subtle left border accent line (2px, primary gradient) on each item
- **CTA:** "Learn More About Us →" — text link with underline animation on hover (line draws from left to right)

**Animation (GSAP ScrollTrigger):**
- Image slides in from left (translateX: -60px → 0, opacity 0 → 1)
- Text content fades in from right (translateX: 40px → 0) with 0.2s delay
- Key points stagger in (0.15s each)

---

## Section 4: Product Categories

**Layout:** Full-width section with dark background

**Background:**
- Dark base: `#0F0F1A`
- Subtle gradient mesh pattern (very low opacity geometric shapes)
- Parallax: a faint medical-themed pattern (cross/plus shapes) scrolls at 0.2x

**Header:**
- **Section Label:** "OUR PRODUCTS" — 13px, uppercase, primary color, letter-spacing 0.15em
- **Headline:** "Comprehensive Medical Solutions" — 48px, white, Bold
- **Subtitle:** "From surgical sutures to hospital furniture — everything your facility needs" — 18px, rgba(255,255,255,0.6), max-width 560px

**Categories Grid:**
- Layout: 4 columns on desktop, 2 on tablet, 1 on mobile
- Display: Show 8 categories (top 8 from the full list)
- Each category is a **Glass Category Card** (see `category-list.md` component spec)

**Category Card (preview):**
- Glass surface: `rgba(255, 255, 255, 0.06)` with `backdrop-filter: blur(12px)`, border `rgba(255,255,255,0.1)`
- Rounded corners: 20px
- Category icon (Lucide) inside a glass circle at top
- Category name below (18px, SemiBold, white)
- Product count ("24 Products" — 13px, muted)
- **Hover State:** Glass brightens (`rgba(255,255,255,0.12)`), card lifts with `translateY(-8px)`, subtle shadow expands, a faint primary color glow appears on the border, icon scales up 1.1x
- **Click:** Navigates to `/products?category=slug`

**Bottom CTA:**
- "View All Product Categories →" — glass capsule button, centered below grid
- On hover, arrow icon translates right 4px

**Animation (GSAP ScrollTrigger):**
- Section header fades in
- Cards appear in staggered grid pattern (left-to-right, top-to-bottom, 0.1s stagger)
- Each card has a subtle scale animation (0.95 → 1.0)

---

## Section 5: Featured Products Showcase

**Layout:** Full-width, light background (`#F8F9FC`)

**Header:**
- **Section Label:** "FEATURED" — primary color
- **Headline:** "Top Products Our Clients Trust" — 48px
- **Tab Filter Row:** Horizontal scrollable pill buttons for top categories (e.g., "Syringes & Needles", "IV Infusion", "Surgical", "Wound Care")
  - Active pill: primary gradient fill, white text
  - Inactive: glass pill, gray text
  - Smooth crossfade animation when switching tabs (GSAP)

**Product Grid:**
- 4 products per row on desktop (matching the selected category's top 4)
- Each product uses the **Product Card** component (see `product-card.md`)
- Cards transition in/out when category tabs switch (GSAP opacity + translateY, stagger 0.08s)

**Product Card (preview):**
- Glass surface on white background (very subtle: `rgba(0,0,0,0.02)`)
- Product image (top, 1:1 aspect ratio, object-fit contain, light gray background)
- Product name (16px, SemiBold)
- Category tag (12px, glass pill)
- Brief description (14px, muted, 2-line clamp)
- "View Details →" link (primary color, 14px)
- **Hover:** Card glass surface intensifies, image scales 1.05x inside container (overflow hidden), shadow deepens

**Animation:**
- Tab switching triggers a crossfade: current cards fade down + out, new cards fade up + in (GSAP timeline, 0.4s total)

---

## Section 6: Principal Manufacturers / Brand Partners

**Layout:** Full-width, subtle parallax background

**Background:**
- Light gradient: `#F0F0F6` → `#F8F9FC`
- Parallax: subtle abstract medical imagery at very low opacity (0.04) scrolling at 0.1x

**Header:**
- **Section Label:** "OUR PARTNERS"
- **Headline:** "Partnered with Global Leaders in Healthcare"
- **Subtitle:** "Sole agency partnerships with FDA-registered manufacturers across 6 countries"

**Brand Logos:**
- Horizontal auto-scrolling marquee (infinite loop, smooth, CSS animation)
- Two rows scrolling in opposite directions for dynamic effect
- Each logo on a glass pill/card (rounded rectangle, glass material)
- Brands: Brosco International (USA), HMD Healthcare (UK/India), SMI Sutures (Belgium), Dynamic Technomedical (India), Aspel (Poland), Sturdy Apex Group (Taiwan), Ican CLAVE (China), Nanoomtech (Korea)
- Logos are grayscale by default, full color on hover
- Marquee pauses on hover

**Trust Badge Row (below marquee):**
- 3 horizontal badges in glass pills:
  - "FDA Registered" with Lucide `ShieldCheck`
  - "ISO 9001:2008 Certified" with Lucide `BadgeCheck`
  - "EU Compliant" with Lucide `Globe`
- Each badge fades in with stagger

---

## Section 7: Why Choose Saltom

**Layout:** Centered heading + 3-column feature grid below

**Background:**
- Clean white (`#FFFFFF`)

**Header:**
- **Headline:** "Why Healthcare Professionals Choose Us"
- **Subtitle:** "Decades of expertise, unmatched product range, and unwavering commitment to quality"

**Feature Cards (3 items):**
- Each card is a tall glass surface with generous padding (48px)
- Rounded corners: 24px
- Top: Large Lucide icon (48px) in a glass circle with primary gradient tint
- Title (22px, SemiBold)
- Description (15px, regular, muted)
- Features:
  1. **Quality Assured** (`ShieldCheck`) — "Every product meets international standards including ISO 9001:2008 and ISO 13485:2003 certifications."
  2. **Rapid Delivery** (`Truck`) — "Our Ajman warehouse ensures 24-hour order fulfillment across the UAE and GCC region."
  3. **Expert Support** (`HeadsetIcon`) — "Dedicated sales and biomedical engineering team providing end-to-end customer support."

**Hover:** Cards lift subtly, glass surface shimmers (specular highlight gradient shifts position via CSS), icon pulses once

**Animation:** Cards stagger in from bottom (GSAP, 0.15s stagger)

---

## Section 8: Clientele & Reach

**Layout:** Dark section with parallax background

**Background:**
- Dark: `#0F0F1A`
- Parallax: abstract network/connection lines pattern at low opacity
- Subtle animated gradient orb (primary color, very soft, large blur) slowly drifting in background

**Header:**
- **Headline:** "Serving the Entire Healthcare Ecosystem" (white)

**Clientele Icons (horizontal flow, wrapped):**
- 2 rows of glass pills, each containing an icon + label:
  - Hospitals, Clinics, Laboratories, Veterinary, Educational Institutions, Pharmacies, Home Care, Old Age Homes, International Agents, Government Institutions
- Each pill: glass surface, white text, Lucide icon
- Staggered fade-in animation

**Map/Coverage Visual:**
- Stylized Middle East map outline (SVG) with glowing dots at key cities
- Dots pulse gently with primary color glow
- Cities labeled: Ajman (HQ), Dubai, Abu Dhabi, Sharjah, plus GCC indicators
- The map sits inside a large glass panel

---

## Section 9: CTA / Catalogue Download

**Layout:** Centered content over a full-width parallax hero image

**Background:**
- Medical equipment/warehouse image
- Parallax at 0.4x scroll speed
- Dark overlay gradient: `rgba(15,15,26,0.8)`

**Content (centered):**
- **Headline:** "Ready to Equip Your Facility?" — 48px, white, Bold
- **Subtitle:** "Download our complete product catalogue or get in touch with our team for a custom quote." — 18px, muted white
- **CTA Group:**
  - Primary: "Download Full Catalogue" — large capsule button, primary gradient, Lucide `FileDown` icon, white text
  - Secondary: "Contact Our Team" — glass capsule button, white text
  - Buttons sit side by side with 16px gap

**Animation:** Content fades in and slides up on scroll enter

---

## Section 10: Footer

**Layout:** Full-width, dark background

**Background:**
- `#0A0A14`
- Subtle noise texture overlay (opacity 0.02)
- Top border: thin gradient line (`#C52725` → `#CC4918`, 2px height, full width)

**Content Grid (4 columns on desktop):**

**Column 1 — Brand:**
- Saltom logo (light variant)
- Short tagline: "Quality medical products at economic prices since 1998."
- Social icons row (if applicable)

**Column 2 — Quick Links:**
- Home, About, Products, Contact
- Each link has hover underline animation (draws left to right)

**Column 3 — Product Categories:**
- Top 6 category links
- "View All →" link at bottom

**Column 4 — Contact:**
- Address: Al Jurf 1 Industrial Area, Ajman, UAE
- Phone number
- Email
- Working hours

**Bottom Bar:**
- Separator line: `rgba(255,255,255,0.08)`
- Left: "© 2026 Saltom Medical Equipment Trading LLC. All rights reserved."
- Right: "Designed by Emtech"

---

## Global Interactive Elements

**Smooth Scroll:**
- All page scroll uses `lenis` smooth scrolling library for buttery 60fps scrolling
- Parallax layers computed via GSAP ScrollTrigger

**Page Load Sequence:**
1. Brief loader (Saltom logo mark animates in, glass material fades in around it)
2. Loader slides up to reveal page
3. Hero animations begin

**Cursor:**
- Default system cursor (no custom cursor for medical/professional feel)

**Scroll Progress:**
- Thin 2px line at the very top of the viewport (above nav) showing scroll progress
- Color: primary gradient (`#C52725` → `#CC4918`)
- Built with GSAP ScrollTrigger

---

## Responsive Behavior

**Desktop (>1024px):** Full grid layouts, all parallax effects active, full animations
**Tablet (768-1024px):** 2-column grids, reduced parallax intensity, maintained glass effects
**Mobile (<768px):** Single column, parallax disabled (performance), glass effects maintained but with reduced blur values, stacked CTAs, full-screen mobile nav

---

## Accessibility Considerations

- All glass surfaces maintain WCAG AA contrast ratios for text
- Focus states use visible primary-colored outline (2px, offset 2px)
- Parallax respects `prefers-reduced-motion` — static backgrounds when enabled
- All icons have aria-labels
- Skip-to-content link at page top
- Counter animations respect `prefers-reduced-motion` — show final values immediately

---

## Key Sales Priorities (from Sales POV)

1. **Hero CTA "Explore Products"** — Primary conversion point, must be immediately visible
2. **Trust Indicators** — 25+ years, 2500+ products — builds instant credibility
3. **Product Categories** — Quick access to browse; reduces bounce rate
4. **Catalogue Download** — Secondary conversion for procurement professionals
5. **Contact accessibility** — Phone/email always visible in nav and footer
6. **Partner logos** — Social proof through brand association (FDA, ISO)
