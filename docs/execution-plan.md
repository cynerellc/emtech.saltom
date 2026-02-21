# Execution Plan — Saltom Medical Website

## Overview

This document outlines the step-by-step execution plan for building the Saltom Medical website. Tasks are organized in phases with dependencies clearly marked. Each phase builds upon the previous one.

---

## Phase 0: Project Setup & Data Preparation

### 0.1 Initialize Next.js Project
- Create Next.js 14+ project with App Router, TypeScript
- Configure `tsconfig.json` with strict mode
- Install dependencies: `tailwindcss`, `gsap`, `lucide-react`
- Configure Tailwind with custom design tokens (colors, fonts, spacing)
- Set up directory structure as defined in architecture.md

### 0.2 Configure Design System Foundation
- Define CSS custom properties for glass effects in `globals.css`
- Set up Tailwind config with custom colors (`primary: #C52725`, `secondary: #CC4918`)
- Configure Inter font via `next/font/google`
- Create glass utility classes (`.glass-light`, `.glass-dark`, `.glass-button`, etc.)
- Set up responsive breakpoint utilities

### 0.3 Prepare Product Data
- Create `src/data/products.json` with all 25 categories and products (max 5 per category)
- Define TypeScript types for Product and Category in `src/types/product.ts`
- Validate JSON structure against type definitions
- Include image path references pointing to `/public/images/products/`

### 0.4 Logo & Static Assets
- Place downloaded Saltom logo in `/public/images/logo/`
- Create light and dark logo variants if needed
- Set up `/public/catalogues/` directory for PDF catalogue
- Download/prepare partner brand logos

### 0.5 Image Generation Script
- Create `scripts/generate-images.ts` for Replicate API integration
- Configure two model endpoints: `google/nano-banana` and `google/nano-banana-pro`
- Define image prompts for all needed visuals (hero, about, categories, team, backgrounds)
- Implement download and file-saving logic
- Add `.env.local` template for `REPLICATE_API_TOKEN`
- Test and execute script to generate all required images

**Dependencies:** None (this is the foundation phase)

---

## Phase 1: Core Layout & UI Primitives

### 1.1 Root Layout
- Build `src/app/layout.tsx` with global font, metadata, viewport configuration
- Include smooth scroll provider (Lenis or native CSS smooth scroll)
- Set up GSAP registration in `src/lib/gsap.ts`

### 1.2 Navbar Component
- Build `src/components/layout/Navbar.tsx`
- Implement transparent → glass scroll transition (GSAP)
- Active link indicator (glass pill)
- Mobile hamburger menu trigger
- "Request Quote" CTA button
- Logo with light/dark variant switching on scroll

### 1.3 Mobile Menu
- Build `src/components/layout/MobileMenu.tsx`
- Full-screen glass overlay
- Staggered menu item animations
- Close on navigation or outside click

### 1.4 Footer Component
- Build `src/components/layout/Footer.tsx`
- 4-column grid layout
- Top gradient border accent
- Quick links, category links, contact info
- Copyright bar

### 1.5 Scroll Progress Indicator
- Build `src/components/layout/ScrollProgress.tsx`
- Thin gradient progress bar at top of viewport
- GSAP ScrollTrigger-based

### 1.6 UI Primitives
- Build all reusable components in `src/components/ui/`:
  - `GlassCard.tsx` — Configurable glass surface container
  - `GlassButton.tsx` — Primary, secondary, and ghost button variants
  - `GlassPill.tsx` — Compact tag/pill element
  - `GlassInput.tsx` — Form input with glass styling
  - `SectionLabel.tsx` — Uppercase label with accent line
  - `ParallaxBackground.tsx` — Parallax image wrapper using GSAP
  - `AnimatedCounter.tsx` — Number counting animation
  - `Breadcrumb.tsx` — Navigation breadcrumb with glass pills

**Dependencies:** Phase 0 complete

---

## Phase 2: Homepage

### 2.1 Hero Section
- Build `src/components/sections/home/HeroSection.tsx`
- Full viewport hero with parallax background
- GSAP text reveal animation (word-by-word)
- CTA button group
- Scroll indicator

### 2.2 Trust Indicators
- Build `src/components/sections/home/TrustIndicators.tsx`
- Glass strip with 4 animated counters
- GSAP ScrollTrigger-based counting animation

### 2.3 About Preview
- Build `src/components/sections/home/AboutPreview.tsx`
- Asymmetric two-column layout
- Glass-framed image with floating badge
- Key points list with stagger animation

### 2.4 Product Categories Section
- Build `src/components/sections/home/ProductCategories.tsx`
- Dark background with parallax pattern
- Category cards grid using `CategoryCard` component
- Stagger-in animation

### 2.5 Featured Products
- Build `src/components/sections/home/FeaturedProducts.tsx`
- Tab filter for category switching
- Product card grid with crossfade animation
- Uses `ProductCard` and `ProductGrid` components

### 2.6 Brand Partners
- Build `src/components/sections/home/BrandPartners.tsx`
- Auto-scrolling marquee (two rows, opposite directions)
- Partner logos on glass pills (grayscale → color on hover)
- Trust badges row

### 2.7 Why Choose Us
- Build `src/components/sections/home/WhyChooseUs.tsx`
- 3 feature cards with glass surfaces
- Icon animations on hover

### 2.8 Clientele & Reach
- Build `src/components/sections/home/ClienteleReach.tsx`
- Dark section with clientele type pills
- Stylized map SVG with animated dots

### 2.9 CTA Banner
- Build `src/components/sections/home/CtaBanner.tsx`
- Parallax background with dark overlay
- Catalogue download + contact CTAs

### 2.10 Assemble Homepage
- Compose all sections in `src/app/page.tsx`
- Test full scroll experience
- Verify all animations trigger correctly
- Performance testing for LCP and CLS

**Dependencies:** Phase 1 complete

---

## Phase 3: Products Infrastructure

### 3.1 Product Card Component
- Build `src/components/products/ProductCard.tsx`
- Glass surface with image, name, description, price, CTA
- Hover animations (GSAP)
- Dark and light variants
- Responsive variants (grid vs list layout)
- Skeleton loading state

### 3.2 Category Card Component
- Build `src/components/products/CategoryCard.tsx`
- Icon + name + count with glass surface
- Hover animations
- Icon mapping from Lucide icons

### 3.3 More Products Card
- Build `src/components/products/MoreProductsCard.tsx`
- Dashed border CTA card
- "View All" design with arrow icon
- Hover state with primary color tint

### 3.4 Product Grid Component
- Build `src/components/products/ProductGrid.tsx`
- Responsive grid layout wrapper
- Handles stagger animation for children
- Supports grid/list view toggle

### 3.5 Product Quick View (Slide-Over)
- Build `src/components/products/ProductQuickView.tsx`
- Slide-over panel from right
- Glass blur overlay
- Condensed product information
- "View Full Details" link

### 3.6 Product Image Gallery
- Build `src/components/products/ProductImageGallery.tsx`
- Primary image with thumbnails
- Click-to-switch with crossfade
- Optional lightbox mode

### 3.7 Product Specs Table
- Build `src/components/products/ProductSpecsTable.tsx`
- Glass surface table with alternating rows
- Responsive (stacks on mobile)

**Dependencies:** Phase 1 complete (can run parallel to Phase 2)

---

## Phase 4: Products Pages

### 4.1 Products Listing Page
- Build `src/app/products/page.tsx`
- Page hero with search
- Sticky category quick-nav (`CategoryNav.tsx`)
- Repeating category sections with featured products
- "More Products" CTA cards
- Catalogue download CTA

### 4.2 Category Details Page
- Build `src/app/products/[category]/page.tsx`
- Implement `generateStaticParams()` for all categories
- Category hero banner
- Description + stats section
- Full product grid with sort/filter
- Related categories section
- Quote request CTA

### 4.3 Product Details Page
- Build `src/app/products/[category]/[product]/page.tsx`
- Implement `generateStaticParams()` for all products
- Product hero (image gallery + key info)
- Tabbed description/specs/certifications
- Related products row
- CTA strip

**Dependencies:** Phase 3 complete

---

## Phase 5: About Page

### 5.1 About Page Sections
- Build all components in `src/components/sections/about/`:
  - `CompanyStory.tsx` — Two-column story with overlapping images
  - `MissionVision.tsx` — Two glass cards side by side
  - `Timeline.tsx` — Horizontal/vertical milestone timeline with scroll animation
  - `Infrastructure.tsx` — Full-width image with glass content overlay
  - `Partners.tsx` — Partner cards grid
  - `Team.tsx` — Team member cards with portraits
  - `Certifications.tsx` — Certification cards on dark background

### 5.2 Assemble About Page
- Compose all sections in `src/app/about/page.tsx`
- Add page hero banner
- Test scroll animations and parallax
- Verify responsive behavior

**Dependencies:** Phase 1 complete (can run parallel to Phase 3/4)

---

## Phase 6: Contact Page

### 6.1 Contact Page Sections
- Build all components in `src/components/sections/contact/`:
  - `ContactCards.tsx` — Phone, email, address cards
  - `ContactForm.tsx` — Glass-styled form with validation
  - `MapSection.tsx` — Embedded map with glass frame
  - `WorkingHours.tsx` — Schedule display
  - `Faq.tsx` — Accordion FAQ component

### 6.2 Form API Route
- Build `src/app/api/contact/route.ts`
- Server-side form validation
- Email sending integration
- Error handling and rate limiting

### 6.3 Assemble Contact Page
- Compose all sections in `src/app/contact/page.tsx`
- Test form submission flow
- Verify validation behavior
- Test responsive layout

**Dependencies:** Phase 1 complete (can run parallel to Phase 3/4/5)

---

## Phase 7: Polish & Optimization

### 7.1 Page Transitions
- Implement subtle page transition effects
- Smooth scroll reset on navigation
- Loading state between pages (if needed)

### 7.2 Animation Fine-Tuning
- Review all GSAP animations for timing and easing
- Ensure `prefers-reduced-motion` is respected everywhere
- Test on real devices (especially mobile)
- Optimize animation performance (reduce paint/layout thrashing)

### 7.3 SEO Implementation
- Add metadata to all pages (`generateMetadata`)
- Implement JSON-LD structured data (Organization, Product, BreadcrumbList)
- Generate sitemap with `next-sitemap`
- Add `robots.txt`
- Verify Open Graph and Twitter Card tags

### 7.4 Performance Optimization
- Audit Core Web Vitals (Lighthouse)
- Optimize image sizes and formats (WebP/AVIF via next/image)
- Review and minimize JavaScript bundle size
- Implement font subsetting
- Test and optimize backdrop-filter performance
- Add loading priority to above-fold images

### 7.5 Accessibility Audit
- WCAG AA compliance check
- Keyboard navigation testing on all interactive elements
- Screen reader testing
- Color contrast verification (especially on glass surfaces)
- Focus management for modals/slide-overs

### 7.6 404 & Error Pages
- Build custom 404 page with glass styling
- Build error boundary page
- Both with navigation back to safety

### 7.7 Cross-Browser Testing
- Test on Chrome, Firefox, Safari, Edge (desktop + mobile)
- Verify backdrop-filter fallbacks
- Test on iOS Safari (glass effects)
- Test on low-end Android devices

**Dependencies:** Phases 2-6 complete

---

## Phase 8: Deployment & Launch

### 8.1 Pre-Launch Checklist
- All pages built and tested
- All images generated and optimized
- Product data verified
- Contact form working
- SEO tags in place
- Analytics integration (if applicable)
- Favicon and app icons
- Social media preview images

### 8.2 Deploy to Vercel
- Connect repository to Vercel
- Configure environment variables
- Set up custom domain
- Enable automatic deployments on push
- Configure redirects if needed (from old domain)

### 8.3 Post-Launch
- Verify production site functionality
- Check Core Web Vitals in production
- Monitor contact form submissions
- Set up uptime monitoring

**Dependencies:** Phase 7 complete

---

## Parallel Execution Strategy

Several phases can run in parallel to speed up development:

```
Phase 0 (Setup) ─────────────────────────────►
                                               │
Phase 1 (Layout & Primitives) ────────────────►
                                               │
                    ┌──────────────────────────►│
Phase 2 (Homepage) ┤                           │
                    └──────────────────────────►│
                    ┌──────────────────────────►│
Phase 3 (Products Components) ┤               │
                    └──────────────────────────►│
                                               │
Phase 4 (Products Pages) ────────────────────►│
                    ┌──────────────────────────►│
Phase 5 (About) ───┤                           │
                    └──────────────────────────►│
                    ┌──────────────────────────►│
Phase 6 (Contact) ─┤                           │
                    └──────────────────────────►│
                                               │
Phase 7 (Polish) ─────────────────────────────►│
                                               │
Phase 8 (Deploy) ─────────────────────────────►
```

**Key parallelism:**
- Phases 2 and 3 can run simultaneously (Homepage and Product Components)
- Phases 5 and 6 can run simultaneously (About and Contact pages)
- Phase 4 depends on Phase 3 completing first

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Replicate API rate limits | Generate images early; have fallback stock images |
| PDF product images low quality | Source alternatives from web; generate via AI |
| Backdrop-filter performance on mobile | Reduce blur values on mobile; test early |
| Large product data set | Lazy load below-fold category sections |
| Client content changes | Use JSON data source for easy updates |
| Glass effects on older browsers | Implement fallback to semi-opaque solid colors |
| Contact form spam | Implement rate limiting and optional CAPTCHA |

---

## Definition of Done (per Phase)

Each phase is considered complete when:
1. All components/pages in the phase are built and functional
2. Responsive design works across all breakpoints
3. Animations play correctly and respect reduced-motion preferences
4. No TypeScript errors or warnings
5. Basic accessibility checks pass (keyboard nav, contrast, alt text)
6. Code is clean, well-typed, and follows project conventions
