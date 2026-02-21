# Architecture Document — Saltom Medical Website

## Project Overview

A modern, high-performance website for Saltom Medical Equipment Trading LLC built with Next.js 14+ (App Router), TypeScript, Tailwind CSS, GSAP for animations, and Lucide Icons. The site features Apple's Liquid Glass design language with glassmorphism effects, parallax scrolling, and interactive components.

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 14+ (App Router) | SSG/SSR, file-based routing, image optimization |
| Language | TypeScript | Type safety, developer experience |
| Styling | Tailwind CSS 3.4+ | Utility-first CSS, custom design tokens |
| Animation | GSAP 3 + ScrollTrigger | Scroll animations, parallax, page transitions |
| Icons | Lucide React | Consistent, lightweight icon system |
| Image Generation | Replicate API | AI-generated images (nano-banana, nano-banana-pro) |
| Data | Static JSON | Product/category data served from local JSON files |
| Deployment | Vercel (recommended) | Edge CDN, automatic SSL, preview deployments |

---

## Directory Structure

```
medicalSite/
├── docs/                          # Documentation (current)
│   ├── ui-ux/                     # Page & component specs
│   ├── architecture.md
│   ├── activity-flow.md
│   └── execution-plan.md
├── public/
│   ├── images/
│   │   ├── logo/                  # Saltom logo variants
│   │   ├── hero/                  # Hero background images
│   │   ├── products/              # Product images (organized by category slug)
│   │   │   ├── syringes-and-needles/
│   │   │   ├── iv-infusion/
│   │   │   └── ...
│   │   ├── categories/            # Category representative images
│   │   ├── about/                 # About page images
│   │   ├── partners/              # Brand/partner logos
│   │   └── backgrounds/           # Parallax and section backgrounds
│   └── catalogues/                # PDF catalogues for download
├── src/
│   ├── app/                       # Next.js App Router
│   │   ├── layout.tsx             # Root layout (nav + footer + providers)
│   │   ├── page.tsx               # Homepage
│   │   ├── about/
│   │   │   └── page.tsx           # About page
│   │   ├── products/
│   │   │   ├── page.tsx           # Products listing (all categories)
│   │   │   └── [category]/
│   │   │       ├── page.tsx       # Category details page
│   │   │       └── [product]/
│   │   │           └── page.tsx   # Product details page
│   │   └── contact/
│   │       └── page.tsx           # Contact page
│   ├── components/
│   │   ├── layout/                # Global layout components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   └── ScrollProgress.tsx
│   │   ├── ui/                    # Reusable UI primitives
│   │   │   ├── GlassCard.tsx
│   │   │   ├── GlassButton.tsx
│   │   │   ├── GlassPill.tsx
│   │   │   ├── GlassInput.tsx
│   │   │   ├── SectionLabel.tsx
│   │   │   ├── ParallaxBackground.tsx
│   │   │   ├── AnimatedCounter.tsx
│   │   │   └── Breadcrumb.tsx
│   │   ├── sections/              # Page-specific sections
│   │   │   ├── home/
│   │   │   │   ├── HeroSection.tsx
│   │   │   │   ├── TrustIndicators.tsx
│   │   │   │   ├── AboutPreview.tsx
│   │   │   │   ├── ProductCategories.tsx
│   │   │   │   ├── FeaturedProducts.tsx
│   │   │   │   ├── BrandPartners.tsx
│   │   │   │   ├── WhyChooseUs.tsx
│   │   │   │   ├── ClienteleReach.tsx
│   │   │   │   └── CtaBanner.tsx
│   │   │   ├── about/
│   │   │   │   ├── CompanyStory.tsx
│   │   │   │   ├── MissionVision.tsx
│   │   │   │   ├── Timeline.tsx
│   │   │   │   ├── Infrastructure.tsx
│   │   │   │   ├── Partners.tsx
│   │   │   │   ├── Team.tsx
│   │   │   │   └── Certifications.tsx
│   │   │   ├── products/
│   │   │   │   ├── CategoryNav.tsx
│   │   │   │   ├── CategorySection.tsx
│   │   │   │   └── CatalogueCta.tsx
│   │   │   └── contact/
│   │   │       ├── ContactCards.tsx
│   │   │       ├── ContactForm.tsx
│   │   │       ├── MapSection.tsx
│   │   │       ├── WorkingHours.tsx
│   │   │       └── Faq.tsx
│   │   └── products/              # Product-specific components
│   │       ├── ProductCard.tsx
│   │       ├── ProductGrid.tsx
│   │       ├── CategoryCard.tsx
│   │       ├── MoreProductsCard.tsx
│   │       ├── ProductQuickView.tsx
│   │       ├── ProductImageGallery.tsx
│   │       └── ProductSpecsTable.tsx
│   ├── data/
│   │   └── products.json          # All categories and products data
│   ├── hooks/                     # Custom React hooks
│   │   ├── useGsapScrollTrigger.ts
│   │   ├── useParallax.ts
│   │   ├── useIntersectionObserver.ts
│   │   └── useMediaQuery.ts
│   ├── lib/                       # Utility functions
│   │   ├── gsap.ts                # GSAP registration and config
│   │   ├── animations.ts          # Reusable animation presets
│   │   ├── utils.ts               # General utilities
│   │   └── constants.ts           # Design tokens, config values
│   ├── styles/
│   │   └── globals.css            # Tailwind imports, CSS custom properties, glass utilities
│   └── types/
│       ├── product.ts             # Product and Category type definitions
│       └── common.ts              # Shared type definitions
├── scripts/
│   └── generate-images.ts         # Replicate API image generation script
├── tailwind.config.ts             # Tailwind configuration with custom tokens
├── tsconfig.json
├── next.config.js
├── package.json
└── .env.local                     # Environment variables (Replicate API key)
```

---

## Routing Architecture

| Route | Page | Data Source | Rendering |
|-------|------|------------|-----------|
| `/` | Homepage | `products.json` (featured items) | SSG |
| `/about` | About page | Static content | SSG |
| `/products` | Products listing | `products.json` (all categories) | SSG |
| `/products/[category]` | Category details | `products.json` (filtered) | SSG with `generateStaticParams` |
| `/products/[category]/[product]` | Product details | `products.json` (single item) | SSG with `generateStaticParams` |
| `/contact` | Contact page | Static content + form handler | SSG (form is client-side) |

**All pages are statically generated at build time.** No server-side runtime required for the content. Contact form submission can use a serverless API route or external form service.

---

## Data Architecture

### Products JSON Structure

The `products.json` file is the single source of truth for all product and category data. It lives in `src/data/` and is imported at build time.

**Schema Overview:**
- Top level: array of Category objects
- Each Category contains an array of Product objects (max 5 per category)
- Products include image paths, names, descriptions, specs, and pricing

**Data Flow:**
1. `products.json` is authored/generated during development
2. At build time, Next.js reads the JSON and generates static pages
3. `generateStaticParams()` creates all category and product slugs
4. Each page component receives its data as props from the static generation

---

## Component Architecture

### Design System Layers

**Layer 1 — Primitives (src/components/ui/):**
- Low-level, highly reusable components with no business logic
- Examples: GlassCard, GlassButton, GlassPill, ParallaxBackground
- Accept style variants via props (light/dark, size, intensity)
- All glass effects centralized here for consistency

**Layer 2 — Compositions (src/components/products/, sections/):**
- Combine primitives with business logic and data
- Examples: ProductCard (uses GlassCard + data), CategorySection (uses CategoryCard + ProductCard)
- Page-section scoped: each major page section is its own component

**Layer 3 — Pages (src/app/):**
- Assemble compositions into full pages
- Handle data fetching (static generation)
- Minimal logic — primarily composition and layout

### Glass Design System

All glass effects are centralized in reusable utilities:

**Tailwind Plugin / Custom Classes:**
- `.glass-light` — Light mode glass surface
- `.glass-dark` — Dark mode glass surface
- `.glass-button` — Interactive glass button
- `.glass-pill` — Compact glass tag/pill
- `.glass-input` — Form input glass style
- `.glass-border` — Standard glass border treatment

**CSS Custom Properties (in globals.css):**
- `--glass-bg-light`: `rgba(255, 255, 255, 0.12)`
- `--glass-bg-dark`: `rgba(0, 0, 0, 0.06)`
- `--glass-blur`: `12px`
- `--glass-border`: `rgba(255, 255, 255, 0.18)`
- `--glass-shadow`: `0 4px 24px rgba(0, 0, 0, 0.06)`

---

## Animation Architecture

### GSAP Setup

- GSAP and ScrollTrigger registered once in `src/lib/gsap.ts`
- Custom hook `useGsapScrollTrigger` handles cleanup and registration per component
- All scroll-triggered animations use ScrollTrigger with appropriate triggers/scrub settings
- `prefers-reduced-motion` media query disables all motion animations globally

### Animation Presets (src/lib/animations.ts)

Reusable animation configurations:
- `fadeInUp` — Standard scroll reveal (opacity + translateY)
- `fadeInLeft` / `fadeInRight` — Directional reveals
- `staggerChildren` — Grid item stagger animation
- `parallaxBackground` — Parallax scroll configuration
- `counterAnimation` — Number counting animation
- `heroReveal` — Complex hero text reveal timeline

### Parallax Implementation

- `ParallaxBackground` component wraps background images
- Uses GSAP ScrollTrigger with `scrub: true` for smooth parallax
- Speed configurable via prop (default: 0.3x)
- Disabled on mobile via `useMediaQuery` hook
- Respects `prefers-reduced-motion`

---

## Image Strategy

### Source Images
- Logo: Downloaded from existing website (PNG, stored in `/public/images/logo/`)
- Product images: Extracted from PDF catalogue or sourced from web (stored per category)
- Hero/background images: Generated via Replicate API
- Partner logos: Sourced from partner websites or created

### Replicate Image Generation
- Script: `scripts/generate-images.ts`
- Models: `google/nano-banana` (max 20 images), `google/nano-banana-pro` (max 10 images)
- API key: from `.env.local` (`REPLICATE_API_TOKEN`)
- Output: saved to appropriate `/public/images/` subdirectories
- Image categories to generate:
  - Hero backgrounds (3-4 images)
  - About page images (3-4 images)
  - Category representative images (8-10 images)
  - Team placeholder portraits (4 images)
  - General medical/warehouse images (5-6 images)

### Next.js Image Optimization
- All images use `next/image` component for automatic optimization
- Responsive sizes configured per usage context
- Priority loading for above-fold images (hero, nav logo)
- Lazy loading for below-fold content

---

## Performance Architecture

### Core Web Vitals Strategy

| Metric | Target | Strategy |
|--------|--------|----------|
| LCP | < 2.5s | Priority image loading, font preloading, SSG |
| FID | < 100ms | Minimal JS on initial load, deferred GSAP init |
| CLS | < 0.1 | Fixed image aspect ratios, font-display: swap |
| FCP | < 1.8s | Static generation, CDN delivery |

### Optimization Techniques
- Static Site Generation (SSG) for all pages
- Automatic image optimization via `next/image`
- Font subsetting and `font-display: swap` for Inter
- GSAP loaded dynamically only when needed (tree-shaking)
- CSS `backdrop-filter` used sparingly — limited to visible glass elements
- Intersection Observer for lazy component initialization
- Minimal client-side JavaScript — most content is static HTML

### Bundle Strategy
- GSAP and ScrollTrigger: loaded as client-side modules, tree-shaken
- Lucide icons: individual imports (not the full icon set)
- No heavy UI libraries (no Framer Motion, no heavy component libraries)
- CSS: Tailwind with purge configured (only used classes shipped)

---

## SEO Architecture

### Per-Page SEO
- Dynamic `<title>` and `<meta description>` per page
- Open Graph tags with page-specific images
- Twitter Card tags
- Canonical URLs
- JSON-LD structured data (Organization, Product, BreadcrumbList)

### Technical SEO
- Static sitemap generation (`next-sitemap`)
- robots.txt
- Proper heading hierarchy (single H1 per page)
- Semantic HTML throughout
- Alt text on all images

---

## Form Handling (Contact Page)

### Approach Options (to be decided)
1. **Next.js API Route:** `/api/contact` handles form submissions, sends email via service (Resend, SendGrid)
2. **External Service:** Formspree, Getform, or similar — no backend needed
3. **Email-only:** `mailto:` link (simplest, least user-friendly)

### Recommended: Next.js API Route
- Server action or API route at `/api/contact`
- Validates form data server-side
- Sends notification email to Saltom team
- Returns success/error response
- Rate limiting to prevent spam
- Optional: CAPTCHA integration (hCaptcha recommended)

---

## Environment Variables

```
REPLICATE_API_TOKEN=         # Replicate API key for image generation
NEXT_PUBLIC_SITE_URL=        # Public site URL for SEO
CONTACT_EMAIL=               # Email for form submissions
EMAIL_SERVICE_API_KEY=       # SendGrid/Resend API key (if used)
```

---

## Development Workflow

1. **Local Development:** `npm run dev` — Next.js dev server with hot reload
2. **Image Generation:** `npx tsx scripts/generate-images.ts` — one-time script
3. **Build:** `npm run build` — Static site generation
4. **Preview:** `npm run start` — Preview production build locally
5. **Deploy:** Push to Git → automatic Vercel deployment

---

## Browser Support

| Browser | Version | Notes |
|---------|---------|-------|
| Chrome | 90+ | Full support including backdrop-filter |
| Firefox | 103+ | backdrop-filter supported |
| Safari | 15+ | -webkit-backdrop-filter prefix |
| Edge | 90+ | Chromium-based, full support |
| Mobile Safari | 15+ | iOS support for glass effects |
| Chrome Android | 90+ | Full support |

**Fallback:** On browsers without `backdrop-filter` support, glass surfaces fall back to semi-transparent solid colors (slightly more opaque).
