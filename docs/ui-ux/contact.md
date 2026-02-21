# Contact Page — UI/UX Specification

## Page Overview

The Contact page is a critical conversion endpoint. It must feel **approachable yet professional** — making it effortless for healthcare procurement managers, hospital administrators, and pharmacists to reach Saltom Medical. The page combines a visually engaging layout with practical contact methods and a clean inquiry form.

**Goal:** Maximize contact form submissions and direct calls/emails from potential clients.

---

## Page Structure (Top to Bottom)

1. Page Hero Banner
2. Contact Methods Cards
3. Contact Form + Map Section
4. Office Location Details
5. Working Hours & Quick FAQ
6. CTA Strip

---

## Section 1: Page Hero Banner

**Layout:** Full-width, 45vh height

**Background:**
- Professional office/customer service themed image (generated via Replicate)
- Parallax at 0.3x
- Dark gradient overlay: bottom-heavy

**Content (bottom-left):**
- **Breadcrumb:** "Home / Contact" — glass pill
- **Headline:** "Get in Touch" — 56px, white, ExtraBold
- **Subtitle:** "Whether you need a product quote, partnership inquiry, or technical support — our team is ready to help." — 18px, muted white, max-width 580px

**Animation:**
- Headline word reveal (GSAP stagger 0.03s)
- Subtitle fade in (0.4s delay)

---

## Section 2: Contact Methods Cards

**Layout:** 3 cards in a horizontal row, centered, overlapping the hero bottom by -60px (negative margin creates visual connection)

**Each card: Glass surface, rounded 20px, generous padding (40px)**
- Glass material: `rgba(255,255,255,0.85)` with `backdrop-filter: blur(20px)`, shadow
- On hover: lifts `translateY(-4px)`, shadow deepens

**Card 1 — Call Us:**
- Icon: Lucide `Phone` (36px) in glass circle with primary gradient tint
- Title: "Call Us" — 20px, SemiBold
- Info: "+971-XX-XXXXXXX" — 16px, primary color (clickable, `tel:` link)
- Secondary: "Mon-Fri, 9AM-6PM GST" — 13px, muted
- Hover on phone number: underline animation

**Card 2 — Email Us:**
- Icon: Lucide `Mail` (36px) in glass circle
- Title: "Email Us" — 20px, SemiBold
- Info: "info@saltommedical.com" — 16px, primary color (clickable, `mailto:`)
- Secondary: "We respond within 24 hours" — 13px, muted

**Card 3 — Visit Us:**
- Icon: Lucide `MapPin` (36px) in glass circle
- Title: "Visit Our Office" — 20px, SemiBold
- Info: "Al Jurf 1 Industrial Area, Ajman, UAE" — 16px
- Secondary: "P.O. Box: 5998" — 13px, muted

**Animation (GSAP):**
- Cards slide up from below hero (translateY: 60px → 0)
- Stagger: 0.12s per card
- Overlap transition from hero creates seamless flow

---

## Section 3: Contact Form + Map

**Layout:** Two-column (55% form / 45% map) on desktop, stacked on mobile

**Background:** `#F8F9FC`

### Left Column — Contact Form

**Form Header:**
- **Headline:** "Send Us an Inquiry" — 36px, Bold
- **Subtitle:** "Fill out the form below and our team will get back to you within one business day." — 15px, muted

**Form Fields:**
All inputs use glass-styled design: transparent background with subtle glass border, rounded capsule shape (12px radius), 48px height

| Field | Type | Placeholder | Required |
|-------|------|-------------|----------|
| Full Name | text | "Your full name" | Yes |
| Email Address | email | "your@email.com" | Yes |
| Phone Number | tel | "+971 XX XXX XXXX" | No |
| Organization | text | "Hospital / Clinic / Company name" | No |
| Inquiry Type | select | "Select inquiry type" | Yes |
| Message | textarea | "Tell us about your requirements..." | Yes |

**Inquiry Type Options:**
- Product Inquiry
- Request a Quote
- Partnership Opportunity
- Technical Support
- General Question

**Input Styling:**
- **Default:** `border: 1px solid rgba(0,0,0,0.1)`, `background: rgba(255,255,255,0.6)`, `backdrop-filter: blur(8px)`
- **Focus:** border transitions to primary color (`#C52725`), subtle primary glow shadow (`0 0 0 3px rgba(197,39,37,0.1)`)
- **Error:** border turns red, error message appears below in 13px red text with Lucide `AlertCircle` icon
- **Labels:** positioned above inputs, 14px, SemiBold, dark text
- **Textarea:** 120px min-height, resizable vertically

**Submit Button:**
- Full-width capsule button
- Primary gradient fill (`#C52725` → `#CC4918`)
- White text: "Send Inquiry" with Lucide `Send` icon right
- 52px height
- Hover: gradient brightens, scale 1.01
- Loading state: text changes to "Sending...", spinner replaces icon
- Success state: button turns green, text changes to "Sent Successfully!" with Lucide `Check` icon, then resets after 3s

**Form Validation:**
- Real-time validation on blur
- Submit button disabled until required fields are valid (reduced opacity: 0.5)
- Accessible error announcements via aria-live region

### Right Column — Interactive Map

- Embedded map showing Saltom Medical's location in Ajman
- Map sits inside a glass-framed container (rounded 20px, glass border)
- Map styling: grayscale or muted color scheme to match site aesthetic
- Custom map marker: Primary red pin with Saltom logo mark
- Below map: compact address text and "Get Directions" link (opens Google Maps in new tab)
- Map fills the full height of the form column

**Animation:**
- Form fields stagger in from left (0.08s each)
- Map fades in from right

---

## Section 4: Office Location Details

**Layout:** Full-width dark section

**Background:**
- `#0F0F1A`
- Subtle topographic/map line pattern at very low opacity

**Content:** Single location card (centered) — glass surface (dark variant)

**Card contains:**
- **Office Name:** "Saltom Medical Equipment Trading LLC — Head Office" — 22px, SemiBold, white
- **Details Grid (2 columns inside card):**

| Detail | Info |
|--------|------|
| Lucide `MapPin` Address | Al Jurf 1 Industrial Area, Ajman, UAE |
| Lucide `Mail` P.O. Box | P.O. Box: 5998, U.A.E. |
| Lucide `Phone` Phone | +971-XX-XXXXXXX |
| Lucide `Mail` Email | info@saltommedical.com |
| Lucide `Building2` Facility | MOH Registered, Temperature Controlled Warehouse |
| Lucide `Globe` Coverage | UAE, GCC, Middle East, International |

- Each detail row: icon (20px, muted white) + label (13px, muted) + value (15px, white)

**Animation:** Card slides up and fades in

---

## Section 5: Working Hours & Quick FAQ

**Layout:** Two columns (50/50) on desktop

**Background:** `#F8F9FC`

### Left Column — Working Hours

- **Headline:** "Working Hours" — 28px, Bold
- Glass surface card with schedule:

| Day | Hours |
|-----|-------|
| Sunday - Thursday | 9:00 AM - 6:00 PM |
| Friday | Closed |
| Saturday | Closed |

- Current day highlighted with primary color dot
- "GST (Gulf Standard Time)" note below
- Lucide `Clock` icon decorating the header

### Right Column — Quick FAQ

- **Headline:** "Common Questions" — 28px, Bold
- 3-4 expandable FAQ items (accordion style):

**FAQ Items:**
1. "What is the minimum order quantity?" — "We accommodate orders of all sizes. Contact us for specific product MOQ details."
2. "Do you deliver across the UAE?" — "Yes, we deliver across all Emirates with our fleet and logistics partners. Standard delivery within 24 hours."
3. "Can I request product samples?" — "Yes, we offer samples for evaluation. Please submit an inquiry through our contact form."
4. "Do you offer after-sales support?" — "Our dedicated biomedical engineering team provides comprehensive after-sales service and equipment maintenance."

**Accordion Design:**
- Each item: glass surface strip, rounded 12px
- Closed: question text + Lucide `ChevronDown` icon (right)
- Open: icon rotates 180°, answer text slides down (GSAP, 0.3s), background tints slightly
- Only one item open at a time
- Smooth height animation (no layout shift)

---

## Section 6: CTA Strip

**Layout:** Full-width horizontal strip, primary gradient background

**Content (centered, single line on desktop):**
- Left: "Need urgent assistance? Call us now" — 18px, white, SemiBold
- Right: Phone number in large glass pill button — clickable `tel:` link
- Entire strip has subtle pulse animation on the phone icon (draws attention)

---

## Responsive Behavior

- **Desktop (>1024px):** Full layouts as described
- **Tablet (768-1024px):** Contact cards stack to 2+1 layout, form/map become 50/50
- **Mobile (<768px):** All single column; contact cards stack vertically; map moves below form; FAQ items full width; CTA strip stacks vertically

---

## Accessibility

- Form fields have proper labels (not just placeholders)
- Error messages linked to fields via `aria-describedby`
- Submit button has loading state announced via `aria-live`
- Map has aria-label describing the location
- FAQ accordion uses proper `aria-expanded` and `aria-controls`
- Phone and email links have clear accessible labels
- Tab order follows visual layout

---

## Sales Priority Elements

1. **Contact method cards above the fold** — Immediate access to call, email, or visit
2. **Inquiry type in form** — Qualifies leads before submission
3. **"Organization" field** — Identifies B2B clients for prioritization
4. **24-hour response promise** — Sets expectations and reduces anxiety
5. **Quick FAQ** — Addresses common objections without leaving the page
6. **Urgent CTA strip** — Catches high-intent visitors who prefer calling
