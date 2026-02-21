# Activity Flow Document — Saltom Medical Website

## Overview

This document maps out all user journeys, interaction flows, and data flows within the Saltom Medical website. It covers primary user personas, their goals, and how the site architecture supports those goals.

---

## User Personas

### Persona 1: Procurement Manager (Primary)
- **Role:** Hospital/clinic procurement officer
- **Goal:** Find specific medical products, compare specifications, request bulk quotes
- **Behavior:** Direct, task-oriented, searches by category or product name, needs specs and pricing
- **Key Pages:** Products → Category → Product Details → Contact (Request Quote)

### Persona 2: Hospital Administrator (Secondary)
- **Role:** Decision-maker at healthcare facility
- **Goal:** Evaluate Saltom as a potential supplier, assess credibility and product range
- **Behavior:** Browses broadly, reads about the company, checks certifications, downloads catalogue
- **Key Pages:** Home → About → Products (overview) → Contact

### Persona 3: Pharmacist / Small Clinic Owner (Tertiary)
- **Role:** Independent healthcare practitioner
- **Goal:** Find specific disposables or equipment for their practice
- **Behavior:** Category browsing, price-sensitive, wants quick delivery info
- **Key Pages:** Home → Products → Category → Product Details → Contact

---

## Primary User Flows

### Flow 1: Product Discovery → Quote Request

```
[Landing on Homepage]
        │
        ▼
[View Hero] ──→ Click "Explore Products"
        │
        ▼
[Products Page]
        │
        ├──→ [Browse Category Quick Nav] ──→ [Scroll to Category Section]
        │                                           │
        │                                           ▼
        │                                    [View Featured Products]
        │                                           │
        │                                           ├──→ Click "More Products" card
        │                                           │           │
        │                                           │           ▼
        │                                           │    [Category Details Page]
        │                                           │           │
        │                                           │           ▼
        │                                           │    [View All Products in Grid]
        │                                           │           │
        │                                           ▼           ▼
        │                                    [Click Product Card]
        │                                           │
        │                                           ▼
        │                                    [Product Details Page]
        │                                           │
        │                                           ├──→ Review specs & price
        │                                           ├──→ View certifications
        │                                           │
        │                                           ▼
        │                                    [Click "Request Quote"]
        │                                           │
        │                                           ▼
        └──────────────────────────────────→ [Contact Page / Quote Form]
                                                    │
                                                    ▼
                                            [Fill & Submit Form]
                                                    │
                                                    ▼
                                            [Success Confirmation]
```

### Flow 2: Company Evaluation → Partnership Inquiry

```
[Landing on Homepage]
        │
        ▼
[View Hero + Trust Indicators]
        │
        ▼
[Scroll to About Preview] ──→ Click "Learn More About Us"
        │
        ▼
[About Page]
        │
        ├──→ Read Company Story
        ├──→ Review Mission & Vision
        ├──→ Browse Timeline
        ├──→ View Infrastructure
        ├──→ Check Principal Manufacturers
        ├──→ Review Certifications
        │
        ▼
[Click "Contact Our Team" CTA]
        │
        ▼
[Contact Page]
        │
        ▼
[Select "Partnership Opportunity" as Inquiry Type]
        │
        ▼
[Fill & Submit Form]
        │
        ▼
[Success Confirmation]
```

### Flow 3: Catalogue Download

```
[Any Page]
        │
        ├──→ [Homepage CTA "Download Catalogue"]
        ├──→ [Products Page bottom CTA]
        ├──→ [Product Details "Download Catalogue" button]
        ├──→ [About Page CTA]
        ├──→ [Footer "Download Catalogue" link]
        │
        ▼
[PDF Download Initiated]
        │
        ▼
[Browser downloads catalogue PDF]
```

### Flow 4: Direct Contact

```
[Any Page]
        │
        ├──→ [Click phone number in Navbar/Footer/Contact Cards]
        │       └──→ [Phone app opens with pre-filled number]
        │
        ├──→ [Click email in Footer/Contact Cards]
        │       └──→ [Email client opens with pre-filled address]
        │
        └──→ [Navigate to Contact page via Nav]
                └──→ [Fill Contact Form]
```

### Flow 5: Category Browsing (Exploratory)

```
[Homepage]
        │
        ▼
[Product Categories Section]
        │
        ▼
[Click Category Card] (e.g., "Syringes & Needles")
        │
        ▼
[Products Page ──→ Scrolls to that category section]
   OR
[Category Details Page directly]
        │
        ▼
[Browse Products in Grid]
        │
        ├──→ [Click Product] ──→ [Product Details]
        │
        ├──→ [Click Related Category] ──→ [Different Category Page]
        │
        └──→ [Click "Request Quote"] ──→ [Contact Page]
```

---

## Navigation Flow Map

```
                    ┌──────────┐
                    │   HOME   │
                    └────┬─────┘
                         │
         ┌───────────────┼───────────────┐
         │               │               │
    ┌────▼────┐    ┌─────▼─────┐   ┌─────▼─────┐
    │  ABOUT  │    │ PRODUCTS  │   │  CONTACT  │
    └─────────┘    └─────┬─────┘   └───────────┘
                         │
                 ┌───────┴───────┐
                 │               │
           ┌─────▼─────┐  ┌─────▼─────┐
           │ CATEGORY 1 │  │ CATEGORY N │  ... (25 categories)
           └─────┬─────┘  └─────┬─────┘
                 │               │
           ┌─────▼─────┐  ┌─────▼─────┐
           │ PRODUCT 1  │  │ PRODUCT N  │  ... (up to 5 per category)
           └───────────┘  └───────────┘
```

**Cross-page navigation available from any page:**
- Global navbar: Home, About, Products, Contact
- Footer: Quick links to all pages + top categories
- Breadcrumbs: On all subpages for hierarchical navigation
- CTAs: Various CTA buttons link across pages contextually

---

## Scroll-Based Interaction Flows (Per Page)

### Homepage Scroll Flow

```
Viewport Position    Content Revealed              Animation Triggered
─────────────────    ─────────────────             ───────────────────
0vh                  Hero (full viewport)           Hero reveal timeline
100vh                Trust Indicators Bar           Counter animations
~150vh               About Preview                  Slide-in from sides
~250vh               Product Categories (dark)      Cards stagger in
~380vh               Featured Products              Tab filter + grid
~500vh               Brand Partners                 Marquee auto-scroll
~600vh               Why Choose Us                  Feature cards rise
~720vh               Clientele & Reach              Map + pills animate
~830vh               CTA Banner                     Content fade up
~900vh               Footer                         Links visible
```

### Products Page Scroll Flow

```
Viewport Position    Content Revealed              Interaction Available
─────────────────    ─────────────────             ─────────────────────
0vh                  Page Hero + Search             Search bar active
50vh                 Category Quick Nav             Pill clicks scroll down
                     (becomes sticky at top)        Active pill updates on scroll
~80vh                Category 1: Header + Cards     Cards stagger in
~180vh               Category 2: Header + Cards     Cards stagger in
...                  (repeats for each category)
~bottom              Catalogue Download CTA         Buttons active
```

---

## Form Submission Flow

### Contact Form Flow

```
[User arrives at Contact Page]
        │
        ▼
[Form fields visible, Submit disabled]
        │
        ▼
[User fills required fields]
        │ (real-time validation on blur)
        │
        ├──→ [Validation Error] ──→ [Error message below field, red border]
        │                               │
        │                               ▼
        │                          [User corrects field] ──→ [Error clears]
        │
        ▼
[All required fields valid]
        │
        ▼
[Submit button becomes active (full opacity)]
        │
        ▼
[User clicks "Send Inquiry"]
        │
        ▼
[Button state: loading (spinner, "Sending...")]
        │
        ├──→ [API Success]
        │       │
        │       ▼
        │   [Button turns green, "Sent Successfully!"]
        │       │
        │       ▼
        │   [Form clears after 3s]
        │       │
        │       ▼
        │   [Optional: success toast/notification]
        │
        └──→ [API Error]
                │
                ▼
            [Button returns to default]
                │
                ▼
            [Error message above form: "Something went wrong. Please try again or call us directly."]
                │
                ▼
            [Phone number displayed as fallback]
```

---

## Data Flow

### Static Data Flow (Build Time)

```
[products.json]
        │
        ▼
[Next.js Build Process]
        │
        ├──→ [generateStaticParams()] ──→ Creates /products/[category] pages
        ├──→ [generateStaticParams()] ──→ Creates /products/[category]/[product] pages
        │
        ▼
[Static HTML + JSON data chunks]
        │
        ▼
[Deployed to CDN]
        │
        ▼
[User requests page] ──→ [CDN serves static HTML] ──→ [Hydration + GSAP init]
```

### Image Generation Flow (Development Time)

```
[Developer runs generate-images.ts]
        │
        ▼
[Script reads image prompts/config]
        │
        ▼
[Replicate API calls]
        │
        ├──→ google/nano-banana (up to 20 images)
        ├──→ google/nano-banana-pro (up to 10 images)
        │
        ▼
[Images downloaded to /public/images/]
        │
        ▼
[Committed to repository]
        │
        ▼
[Available at build time for next/image optimization]
```

### Contact Form Data Flow

```
[User submits form]
        │
        ▼
[Client-side validation]
        │
        ▼
[POST /api/contact]
        │
        ▼
[Server-side validation]
        │
        ▼
[Email service API (SendGrid/Resend)]
        │
        ▼
[Email sent to Saltom team]
        │
        ▼
[Response returned to client]
```

---

## Animation Flow — GSAP ScrollTrigger Lifecycle

```
[Page Load]
        │
        ▼
[GSAP registered globally (gsap.ts)]
        │
        ▼
[Component mounts]
        │
        ▼
[useGsapScrollTrigger hook initializes]
        │
        ├──→ [Check prefers-reduced-motion]
        │       ├──→ [Motion OK] ──→ [Create ScrollTrigger instances]
        │       └──→ [Reduced Motion] ──→ [Set final animation states immediately]
        │
        ▼
[ScrollTrigger watches scroll position]
        │
        ▼
[Element enters viewport trigger point]
        │
        ▼
[Animation plays (once or scrub-based)]
        │
        ▼
[Component unmounts]
        │
        ▼
[ScrollTrigger instances killed (cleanup)]
```

---

## Page Transition Flow

```
[User clicks navigation link]
        │
        ▼
[Next.js client-side navigation begins]
        │
        ▼
[Current page content fades out slightly (optional, subtle)]
        │
        ▼
[New page content loads]
        │
        ▼
[Scroll position resets to top]
        │
        ▼
[New page hero animation plays]
        │
        ▼
[ScrollTrigger instances initialized for new page]
```

---

## Error States & Fallbacks

| Scenario | Behavior |
|----------|----------|
| Image fails to load | Placeholder shown (neutral gray with Lucide `ImageOff` icon) |
| Contact form API error | Error message displayed with phone number fallback |
| JavaScript disabled | Static HTML content visible, no animations, glass effects degrade gracefully |
| Slow connection | Skeleton loaders for above-fold content, lazy loading for rest |
| 404 Page | Custom glass-styled 404 page with navigation options |
| PDF download fails | Fallback link to contact page |

---

## Analytics Events (Recommended)

| Event | Trigger | Data |
|-------|---------|------|
| `page_view` | Page load | Page path, referrer |
| `cta_click` | Any CTA button | Button label, page, section |
| `catalogue_download` | Download button click | Source page |
| `category_view` | Category section enters viewport | Category name |
| `product_view` | Product detail page load | Product name, category |
| `contact_form_submit` | Form submission | Inquiry type |
| `contact_form_error` | Form submission fails | Error type |
| `phone_click` | Phone number clicked | Source location |
| `email_click` | Email clicked | Source location |
