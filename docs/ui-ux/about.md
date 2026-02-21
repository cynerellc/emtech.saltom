# About Page — UI/UX Specification

## Page Overview

The About page tells Saltom Medical's story — from its 1998 founding to becoming one of the Middle East's most dynamic medical distributors. The page must build **deep trust** through heritage, infrastructure, partnerships, and team credibility. It should feel like a premium corporate profile that communicates stability and forward momentum.

**Goal:** Reinforce trust, showcase company scale and expertise, encourage catalogue download or direct contact.

---

## Page Structure (Top to Bottom)

1. Page Hero Banner
2. Company Story Section
3. Mission & Vision
4. Key Milestones Timeline
5. Infrastructure & Warehouse
6. Our Principals & Manufacturing Partners
7. Executive Team
8. Certifications & Quality Assurance
9. CTA Banner

---

## Section 1: Page Hero Banner

**Layout:** Full-width, 60vh height (not full viewport — shorter than homepage hero)

**Background:**
- High-quality image: Saltom corporate office exterior or team group photo (generated via Replicate)
- Parallax: background moves at 0.3x scroll speed
- Dark gradient overlay: `linear-gradient(to top, rgba(15,15,26,0.9) 0%, rgba(15,15,26,0.4) 60%, rgba(15,15,26,0.2) 100%)`

**Content (bottom-left aligned):**
- **Breadcrumb:** "Home / About" — 13px, muted white, glass pill background, Lucide `ChevronRight` separator
- **Headline:** "Building Healthcare Excellence Since 1998" — 56px, white, ExtraBold
- **Subtitle:** "From a vision to serve society with quality medical products to becoming a trusted partner for hundreds of healthcare institutions across the Middle East." — 18px, muted white, max-width 640px

**Animation (GSAP):**
- Image scale 1.05 → 1.0 (2s)
- Breadcrumb fades in (0.3s)
- Headline words reveal bottom-up (stagger 0.03s)
- Subtitle fades in (0.5s, 0.4s delay)

---

## Section 2: Company Story

**Layout:** Two-column asymmetric (50/50 with offset), light background

**Background:** `#F8F9FC`

**Left Column (Text):**
- **Section Label:** "OUR STORY" — 13px, uppercase, primary color `#C52725`, with 40px accent line left
- **Headline:** "A Legacy of Quality Healthcare Distribution" — 40px, Bold
- **Body Paragraphs (2-3):**
  - Paragraph 1: Founding story — established 1998, objective to serve society with high-quality medical products at economic prices
  - Paragraph 2: Growth — rapid expansion, well-known in UAE and Middle East as major importer/stockist/exporter; 2018 milestone with new corporate office and warehouse in Al Jurf 1 Industrial Area, Ajman
  - Paragraph 3: Strength — wide customer base, close end-user relationships in private and government sectors, 24-hour order fulfillment policy, dynamic multi-faceted medical distributor for BROMED/MEDISOFT
- Text styling: 16px, line-height 1.7, secondary text color, max-width 520px

**Right Column (Image Composition):**
- Primary image: Saltom warehouse or office interior (generated via Replicate)
- Image sits inside a glass-framed container with 20px border-radius
- A smaller secondary image overlaps the primary at bottom-left corner (offset by -40px), showing medical products or team — also glass-framed
- A floating glass stat badge on the primary image's top-right: "25+ Years" with Lucide `TrendingUp`

**Animation (GSAP ScrollTrigger):**
- Text slides in from left (translateX: -40px → 0)
- Primary image slides in from right (translateX: 40px → 0)
- Secondary image pops in with scale (0.9 → 1.0) and slight delay
- Stat badge fades in last with bounce (GSAP elastic ease)

---

## Section 3: Mission & Vision

**Layout:** Full-width, centered, with subtle background treatment

**Background:**
- White base
- Very subtle radial gradient: faint primary color (`rgba(197,39,37,0.03)`) emanating from center
- No heavy visual — clean and corporate

**Content:**
- Two glass cards side by side (desktop), stacked (mobile)
- Card dimensions: equal width, generous padding (48px)
- Glass material: `rgba(255,255,255,0.6)` with `backdrop-filter: blur(16px)`, shadow, border

**Mission Card:**
- Top: Lucide `Target` icon (36px) in primary gradient circle
- Label: "OUR MISSION" — 13px, uppercase, primary color
- Text: "To serve the healthcare community with high-quality, affordable medical products backed by world-class supply chain infrastructure and unwavering customer commitment." — 16px, body text
- Bottom accent: thin gradient line (primary gradient, 60px width)

**Vision Card:**
- Top: Lucide `Eye` icon (36px) in primary gradient circle
- Label: "OUR VISION" — 13px, uppercase, primary color
- Text: "To be the most trusted and dynamic medical equipment distributor in the Middle East, partnering with global manufacturers to deliver accessible healthcare solutions that improve lives." — 16px
- Bottom accent: thin gradient line

**Animation:**
- Cards slide in from bottom (translateY: 40px → 0, stagger 0.2s)
- Icons rotate in gently (rotate: -10deg → 0deg)

---

## Section 4: Key Milestones Timeline

**Layout:** Horizontal scrollable timeline on desktop, vertical on mobile

**Background:**
- Dark section: `#0F0F1A`
- Parallax: subtle abstract pattern of medical crosses at very low opacity
- Animated gradient orb (primary color, large blur) slowly drifting

**Header:**
- **Section Label:** "OUR JOURNEY"
- **Headline:** "Milestones That Define Us" — white

**Timeline Design:**
- Horizontal line running through the center (2px, `rgba(255,255,255,0.15)`)
- Milestone nodes as glowing glass circles on the line
- Cards alternate above and below the line
- Each card: glass surface (dark variant), rounded 16px, contains:
  - Year (28px, ExtraBold, primary color)
  - Title (18px, SemiBold, white)
  - Description (14px, muted white, 2-3 lines)

**Milestones:**
1. **1998** — "Company Founded" — Saltom Medical Equipment Trading LLC established in UAE
2. **2005** — "Regional Expansion" — Extended distribution network across GCC region
3. **2010** — "2,500+ Products" — Product catalogue expanded to over 2,500 medical items
4. **2015** — "Government Partnerships" — Secured major government sector contracts
5. **2018** — "New Corporate HQ" — Inaugurated state-of-the-art office and MOH-registered warehouse in Al Jurf 1, Ajman
6. **2024** — "Digital Transformation" — Launched digital catalogue and online presence

**Animation:**
- Timeline line draws from left to right (GSAP drawSVG equivalent using scaleX)
- Nodes light up sequentially as the line reaches them
- Cards fade in and slide up from the node point
- Scroll-linked: timeline progresses as user scrolls through the section

---

## Section 5: Infrastructure & Warehouse

**Layout:** Full-width image section with overlaid glass content panel

**Background:**
- Full-width image: Saltom's warehouse interior — temperature-controlled, shelved, modern (generated via Replicate)
- Parallax at 0.3x
- Dark gradient overlay on left half for text readability

**Content (glass panel on left side, ~45% width):**
- Glass surface: `rgba(15,15,26,0.7)` with `backdrop-filter: blur(20px)`
- Rounded corners: 24px
- Positioned with negative margin overlapping the image
- **Label:** "OUR FACILITY"
- **Headline:** "State-of-the-Art Infrastructure" — white
- **Body:** Description of the Al Jurf 1, Ajman facility — temperature-controlled, MOH-registered, integrated warehouse, efficient logistics
- **Feature List (3 items with icons):**
  - Lucide `Thermometer` — "Temperature Controlled Storage"
  - Lucide `ShieldCheck` — "MOH Registered Facility"
  - Lucide `Truck` — "24-Hour Order Fulfillment"

**Animation:**
- Image parallax continuously moves
- Glass panel slides in from left
- Feature list items stagger in (0.15s)

---

## Section 6: Our Principals & Manufacturing Partners

**Layout:** Light background, centered header + partner cards grid

**Background:** `#F8F9FC`

**Header:**
- **Section Label:** "PRINCIPAL MANUFACTURERS"
- **Headline:** "Global Manufacturing Partners"
- **Subtitle:** "Sole agency partnerships with FDA-registered manufacturers spanning 6 countries"

**Partner Cards (grid, 4 columns desktop, 2 tablet, 1 mobile):**
Each partner card:
- Glass surface, rounded 20px, generous padding
- Partner logo (top, centered, grayscale → color on hover)
- Company name (18px, SemiBold)
- Country flag emoji + country name (14px, muted)
- Brief description (14px, 2-line clamp)
- Certification badges as small pills (e.g., "FDA", "ISO", "EU")
- Hover: glass brightens, logo becomes full color, slight lift

**Partners:**
1. Brosco International Inc. — USA — FDA Registered, 2500+ products, BROMED/MEDISOFT brand
2. HMD Healthcare — UK/India — Syringes and needles
3. SMI Sutures — Belgium — Surgical sutures
4. Dynamic Technomedical — India — Medical devices
5. Aspel — Poland — Diagnostic equipment
6. Sturdy Apex Group — Taiwan — Autoclaves and sterilization
7. Ican CLAVE — China — Sterilization products
8. Nanoomtech Co. Ltd — Korea — Heartplus and monitoring

**Animation:** Cards stagger in (0.1s each, bottom-up)

---

## Section 7: Executive Team

**Layout:** Centered header + team cards row

**Background:** White

**Header:**
- **Section Label:** "LEADERSHIP"
- **Headline:** "Meet Our Team"
- **Subtitle:** "Experienced professionals dedicated to healthcare excellence"

**Team Cards (4 members, in a row):**
Each card:
- Portrait photo (generated via Replicate): circular crop, 160px diameter
- Glass circle frame with subtle specular highlight on top edge
- Name below (20px, SemiBold)
- Title/Position (14px, muted)
- Subtle glass background behind the card
- Hover: photo scales 1.05x in frame, glass frame brightens

**Note:** Actual team names and positions to be provided by client. Placeholder structure prepared for 4 team members.

**Animation:**
- Photos fade in with stagger (0.15s)
- A subtle float animation on each card (translateY oscillates ±4px, 4s loop, offset per card for wave effect)

---

## Section 8: Certifications & Quality Assurance

**Layout:** Full-width dark section, centered content

**Background:**
- `#0F0F1A`
- Subtle grid pattern at very low opacity

**Header:**
- **Headline:** "Uncompromising Quality Standards" — white
- **Subtitle:** "Every product meets international compliance standards" — muted white

**Certification Cards (horizontal row, glass surfaces):**
Each card:
- Glass surface (dark variant)
- Certification icon/logo at top
- Certification name (18px, SemiBold, white)
- Description (14px, muted white)
- Cards:
  1. ISO 9001:2008 — Quality Management System
  2. ISO 13485:2003 — Medical Device Quality Management
  3. FDA Registered — US Food and Drug Administration
  4. EU Compliant — European Union Medical Device Directive
  5. MOH UAE — Ministry of Health, UAE Approval

**Animation:** Cards slide in from bottom, staggered

---

## Section 9: CTA Banner

**Layout:** Full-width, parallax background, centered content

**Background:**
- Medical environment image, parallax 0.3x
- Dark overlay with gradient

**Content (centered):**
- **Headline:** "Partner With Us for Your Healthcare Needs" — 42px, white
- **Subtitle:** "Whether you're a hospital, clinic, or pharmacy — we have the products and expertise to serve you." — 18px, muted white
- **CTA Row:**
  - "Contact Our Team" — primary gradient capsule button
  - "Download Catalogue" — glass capsule button
- **Contact Info Row:** Phone | Email — in glass pills below CTAs

**Animation:** Content fades and slides up on scroll enter

---

## Responsive Behavior

- **Desktop (>1024px):** All layouts as described, horizontal timeline
- **Tablet (768-1024px):** 2-column grids, timeline becomes scrollable horizontal
- **Mobile (<768px):** Single column, timeline switches to vertical left-aligned, team cards in 2-column grid, all parallax disabled

---

## Accessibility

- All images have descriptive alt text
- Timeline is keyboard navigable with clear focus indicators
- Glass surfaces maintain WCAG AA contrast
- `prefers-reduced-motion` disables parallax and timeline scroll animations

---

## Sales Priority Elements

1. **Company heritage (1998)** — Immediately establishes longevity and trust
2. **Infrastructure section** — Shows physical capability (warehouse, MOH-registered)
3. **Principal manufacturers** — Association with global brands builds product trust
4. **Certifications** — ISO, FDA, EU compliance are key decision factors for procurement
5. **CTA proximity** — Download catalogue and contact always accessible
