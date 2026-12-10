# Boga Loka — B2B F&B Business Partner Website

Premium company profile and inquiry website for **Boga Loka**, a B2B business partner for the Food & Beverage industry in Indonesia.

> **Provisional content notice:** all business contact details, social links, and photography in this repository are development placeholders. They must be replaced and verified before production use. The website runs the inquiry forms in demo mode by default and does not deliver or persist submissions.

---

## 1. Project Overview

The website presents three connected solution pillars:

1. **Supply Solutions** — food and beverage ingredients, production supplies, packaging, and consumables.
2. **Equipment & Supplies** — kitchen, production, serving, packaging, and operational equipment.
3. **Digital Business Solutions** — inventory, procurement, operational management, and business information systems, presented as a capability under gradual development.

Primary goals:

- Communicate Boga Loka as a strategic F&B business partner, not a B2C marketplace or food delivery brand.
- Present a premium, modern, editorial visual identity.
- Drive qualified merchant consultations and supplier partnership applications.
- Stay fast, accessible, responsive, SEO-friendly, and easy to maintain.
- Avoid fabricated statistics, testimonials, client logos, certifications, and operational claims.

The experience is a one-page Indonesian landing page plus a privacy policy page.

---

## 2. Technology Stack

- **Next.js 16** with App Router
- **React 19**
- **TypeScript** in strict mode
- **Tailwind CSS 4**
- **Framer Motion** for purposeful reveal, parallax, navigation, accordion, and form feedback animations
- **React Hook Form** + **Zod** + `@hookform/resolvers` for form state and validation
- **Lucide React** for icons
- **next/font** with Plus Jakarta Sans (display) and Manrope (body)
- **next/image** with responsive remote image handling
- **Next.js Metadata API**, JSON-LD, `robots.ts`, `sitemap.ts`, and generated Open Graph image

Three.js / React Three Fiber is intentionally not included. The hero uses a layered editorial composition, SVG/CSS ecosystem motif, and lightweight parallax instead. This keeps LCP and mobile performance strong without adding a heavy WebGL dependency solely for decoration.

---

## 3. Getting Started

### Requirements

- Node.js 20.9+ (Node.js 24 recommended)
- npm 10+

### Install

```bash
cd boga-loka
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Typecheck

```bash
npm run typecheck
```

### Production build

```bash
npm run build
npm start
```

### Optional checks

There is no lint script yet. Run `npm run typecheck` and `npm run build` before deploying. Add ESLint if the project adopts a lint policy.

---

## 4. Project Architecture

```text
boga-loka/
├── src/
│   ├── app/
│   │   ├── api/inquiry/route.ts      # Validated inquiry endpoint (demo adapter)
│   │   ├── privacy-policy/page.tsx   # Privacy policy
│   │   ├── globals.css               # Design tokens, base styles, utilities
│   │   ├── icon.svg                  # Provisional favicon / brand mark
│   │   ├── layout.tsx                # Fonts, metadata, shell, JSON-LD
│   │   ├── opengraph-image.tsx       # Generated social image
│   │   ├── page.tsx                  # Home page + FAQ structured data
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── animations/               # Reveal, stagger, parallax wrappers
│   │   ├── forms/                    # Merchant and supplier forms
│   │   ├── layout/                   # Header, mobile navigation, footer, WhatsApp
│   │   ├── sections/                 # Landing page sections
│   │   │   └── EcosystemDiagram.tsx  # Abstract line-art ecosystem overlay (CTA background)
│   │   └── ui/                       # Buttons, cards, fields, accordion, logo
│   ├── config/
│   │   ├── content.ts                # Solutions, categories, process, FAQ, segments
│   │   ├── images.ts                 # Centralized temporary photography
│   │   ├── navigation.ts
│   │   ├── seo.ts
│   │   └── site.ts                   # Brand + contact placeholders
│   ├── lib/
│   │   ├── analytics.ts              # Provider-agnostic event abstraction
│   │   ├── inquiry-api.ts            # Client request helper
│   │   ├── inquiry-events.ts         # Category/tab preselection events
│   │   ├── inquiry-service.ts        # Server delivery adapter
│   │   ├── utils.ts
│   │   └── validations.ts            # Zod schemas
│   └── types/
│       └── index.ts
├── public/
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

### Rendering strategy

- Server Components are the default.
- Client Components are limited to navigation, animated wrappers, category interactions, FAQ, contact tabs, forms, the floating WhatsApp button, and generated image route.
- No global state library is used.
- All content and contact configuration is centralized.

---

## 5. Configuration Guide

### Business identity and contact placeholders

Edit:

```text
src/config/site.ts
```

Replace:

- `email`
- `whatsappDisplay`
- `whatsappNumber` (digits only, international format, e.g. `62812...`)
- `phoneDisplay`
- `phoneHref`
- `address`
- `serviceArea`
- `instagram`
- `linkedin`
- `url` and other brand metadata

After replacing the domain, update `siteConfig.url`. It is used by metadata, canonical URLs, structured data, `robots.txt`, and the sitemap.

Contact values are intentionally marked as placeholders in the UI. Remove or adapt the placeholder notices once verified business information is available.

### Content

Edit `src/config/content.ts` to update:

- Solution pillars and category lists
- Need categories and preselected inquiry values
- Value propositions
- Partnership steps
- Business segments
- FAQ questions and answers
- Merchant business types, supplier company types, and product categories

Keep FAQ answers transparent. Do not add unsupported delivery times, availability guarantees, certifications, or performance claims.

### Images

Edit `src/config/images.ts`.

All current assets live in `public/images/` as local AVIF files for development preview. They are still placeholder photography, not licensed brand assets. Original Unsplash source links are preserved in each image object's `source` field in `src/config/images.ts`. Before production:

1. Obtain owned or properly licensed photography with a consistent color grade.
2. Prefer authentic Indonesian F&B operational contexts.
3. Replace files in `public/images/` and update paths in `src/config/images.ts` if filenames change.
4. Keep descriptive Indonesian alt text.
5. If you switch to an external asset CDN, configure `next.config.ts` → `images.remotePatterns`.

No local image path is referenced unless it exists.

### Brand identity

The provisional logo lives in:

- `src/components/ui/Logo.tsx`
- `src/app/icon.svg`
- `src/app/opengraph-image.tsx`

It uses an abstract connected B/L monogram with a forest-green structure and orange connection nodes. Replace all three when the official logo is approved, including the compact and light-background variants.

### SEO

Edit `src/config/seo.ts` and `src/app/layout.tsx`.

Included:

- Title and description
- Canonical URL
- Open Graph and Twitter metadata
- Keywords
- Robots directives
- Organization and WebSite JSON-LD
- FAQPage JSON-LD from visible FAQ content
- Generated Open Graph image
- `robots.ts`, `sitemap.ts`, and theme color

Do not add ratings, reviews, verified phone numbers, opening hours, credentials, or postal addresses unless they are genuinely supported.

---

## 6. Inquiry Forms and Backend Integration

### Current behavior

- `POST /api/inquiry` validates requests with Zod.
- `src/lib/inquiry-service.ts` uses a **DemoInquiryAdapter**.
- The adapter returns a clear demo response with a reference ID.
- No data is delivered, stored, logged, or sent to a third party.
- Both forms show a visible demo/configuration message after submission.

This satisfies the requirement to avoid pretending that an inquiry was delivered.

### Connecting a real backend

1. Implement a new adapter in `src/lib/inquiry-service.ts` that conforms to:

```ts
export interface InquiryDeliveryAdapter {
  readonly mode: "demo" | "custom";
  deliver(payload: InquiryPayload): Promise<InquiryApiResponse>;
}
```

2. Replace `new DemoInquiryAdapter()` with your adapter.
3. Possible destinations:
   - Transactional email provider
   - CRM API
   - WhatsApp Business API
   - Existing NestJS backend
   - Serverless function or queue
4. Keep secrets server-side. Never expose API keys through `NEXT_PUBLIC_*`.
5. Add rate limiting, spam protection, retention rules, consent logging, and error monitoring before production.
6. Do not log full personal data or form payloads.
7. Update the success copy so it reflects real delivery status.

Recommended production response contract:

```ts
type InquiryApiResponse =
  | {
      ok: true;
      demo: false;
      referenceId: string;
      message: string;
    }
  | {
      ok: false;
      message: string;
      fieldErrors?: Record<string, string[]>;
    };
```

The client helper is `src/lib/inquiry-api.ts`. Category cards preselect the merchant form through browser events defined in `src/lib/inquiry-events.ts`; supplier CTAs switch the inquiry tab without a page reload.

---

## 7. Analytics

`src/lib/analytics.ts` provides a provider-agnostic `trackEvent` function. It currently:

- Pushes to `window.dataLayer` if present.
- Logs only in development.
- Loads no third-party scripts.

Defined events:

- `primary_cta_click`
- `whatsapp_click`
- `supplier_cta_click`
- `merchant_form_start`
- `merchant_form_submit`
- `supplier_form_start`
- `supplier_form_submit`
- `navigation_click`

Add analytics only after the business provides tracking configuration, privacy disclosure, and consent requirements.

---

## 8. Accessibility and Motion

Implemented considerations:

- Skip link
- Semantic landmarks and heading hierarchy
- Keyboard-accessible mobile navigation with Escape close and focus containment
- Arrow-key navigation for inquiry tabs
- Visible focus styles
- Accessible FAQ accordion with `aria-expanded` and `aria-controls`
- Form labels, required/optional indicators, error announcements, and consent checkbox
- Reduced-motion support via CSS and Framer Motion
- Content remains visible without JavaScript (CSS reveal animations are decorative enhancements)
- Touch-friendly controls
- Color contrast checked against the brand palette

Animations use transforms and opacity, with reduced-motion fallbacks. Avoid adding constant floating elements, scroll hijacking, or long entrance sequences.

The CTA background (`src/components/sections/EcosystemDiagram.tsx`) is a decorative, stroke-only SVG diagram rendered with `currentColor` at low opacity. Its flow lines use a CSS dash-offset keyframe (`eco-flow` in `globals.css`) to suggest movement, and the animation is disabled under `prefers-reduced-motion`.

---

## 9. Performance Notes

- Server Components by default.
- `next/image` with responsive sizes and AVIF/WebP output.
- Hero image is the only prioritized image.
- Parallax is a small transform-based client effect.
- No WebGL, chart library, carousel library, or third-party script is loaded.
- Fonts are loaded through `next/font`.
- The Open Graph image is generated at build/runtime rather than shipping a large static asset.
- Re-run Lighthouse against the production build after replacing placeholder images and deploying to the final domain.

Targets (not guarantees): Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+.

---

## 10. Deployment

### Vercel

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Set the root directory to `boga-loka` if the repository contains sibling projects.
4. Framework preset: Next.js.
5. Build command: `npm run build`.
6. Output: default Next.js output.
7. Add the production domain and update `siteConfig.url`.
8. Replace placeholder contact information and assets before publishing.

### Self-hosted

```bash
npm ci
npm run build
npm start
```

Run behind a reverse proxy with HTTPS, configure request size limits, and add rate limiting at the proxy or application layer for the inquiry endpoint.

### Pre-launch checklist

- [ ] Replace all placeholder business and contact data.
- [ ] Replace all placeholder photography with licensed brand photography.
- [ ] Approve and replace the provisional logo.
- [ ] Connect the inquiry adapter to a real delivery destination.
- [ ] Add spam/rate-limit protection.
- [ ] Add verified privacy policy and consent copy.
- [ ] Update domain in `src/config/site.ts`.
- [ ] Run `npm run typecheck` and `npm run build`.
- [ ] Test forms, tabs, category preselection, WhatsApp links, and mobile navigation.
- [ ] Run Lighthouse on mobile and desktop.
- [ ] Validate structured data and Open Graph previews.
- [ ] Remove demo notices only after real delivery is working.

---

## 11. QA Notes

Verified in the development environment:

- TypeScript strict typecheck passes.
- Next.js production build succeeds.
- Local placeholder images load from `public/images/` without external fetches.
- No-JS rendering keeps main content visible.
- axe-core color-contrast and label-name checks pass on the landing page.
- `robots.txt`, `sitemap.xml`, icon, and Open Graph route are generated.
- Inquiry API validates payloads and returns an explicit demo response.

This project is a complete implementation, not a static design proposal.
