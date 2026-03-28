# Contractor Website Template — Electrical (Ozark Electric Co.)

A single-page demo website template for an electrical contractor, built with **HTML5, CSS3, and Vanilla JavaScript**. Designed as a sample for a local SEO and web development company's demo collection.

## Business Details (Fictional)

- **Business**: Ozark Electric Co.
- **Location**: Bentonville, AR (Northwest Arkansas)
- **Service Area**: Bentonville, Rogers, Fayetteville, Springdale, Centerton, Bella Vista, Lowell, Siloam Springs, Pea Ridge, Cave Springs

## Design & Strategy

### StoryBrand Framework (Donald Miller)

The site follows the 7-part StoryBrand messaging structure:

1. **Hero (Character)**: Homeowners, property managers, and business owners in NWA
2. **Villain (Problem)**: Unsafe wiring, unreliable contractors, confusing quotes
3. **Guide**: Ozark Electric — empathy ("We know how stressful...") + authority (licensed, 17+ years)
4. **Plan**: 3 simple steps — Book → Quote → Done
5. **Call to Action**: "Schedule Your Free Inspection" (direct) + "See Our Work" (transitional)
6. **Failure**: Electrical fires, emergency costs, code violations
7. **Success**: Safe home, reliable power, peace of mind

### Marketing Psychology Principles Applied

- **Loss Aversion** — Problem section frames safety risks of inaction
- **Social Proof / Bandwagon** — Trust bar stats, 287 reviews, testimonial carousel
- **Authority Bias** — Licenses, certifications, master electrician credentials
- **Anchoring** — "$47,000 home fires" statistic sets urgency context
- **Reciprocity** — Free inspections and safety checklist
- **Commitment & Consistency** — Small first step (free inspection)
- **Scarcity / Urgency** — "Limited same-week availability"
- **Contrast Effect** — Before/after gallery, failure vs. success columns
- **Mental Accounting** — Financing calculator shows monthly instead of total cost
- **IKEA / Endowment Effect** — Interactive calculator lets users build their own quote
- **Pratfall Effect** — "We're not the cheapest — we're the one you won't have to call back"
- **Regret Aversion** — FAQ section addresses remaining objections

### Design Direction

- **Aesthetic**: Bold & Industrial — dark charcoal palette, electric amber/gold accents
- **Typography**: Archivo (headings) + Plus Jakarta Sans (body)
- **Colors**: Deep navy-charcoal backgrounds, amber accent (#D4940A / #E8A820), warm off-white text

## Schema Markup (SEO)

- `Electrician` (LocalBusiness subtype) — full NAP, service area, hours, reviews
- `WebSite` — site-level schema
- `FAQPage` — 8 questions with structured answers
- `BreadcrumbList` — single-page breadcrumb
- `Service` catalog — 12 services linked to the business entity
- `AggregateRating` + individual `Review` schemas

## Features

- Sticky navigation with scroll spy and mobile hamburger menu
- Animated trust bar counters
- Interactive before/after project sliders (pointer-based drag)
- Reviews carousel with autoplay, dots, and prev/next controls
- Financing calculator (configurable APR and term)
- FAQ accordion
- Contact/booking form with client-side validation
- Google Maps embed (placeholder — replace with your API key)
- Back-to-top button
- Scroll-triggered reveal animations
- Fully responsive (mobile-first breakpoints)
- Reduced motion support
- WCAG accessibility: focus states, ARIA labels, semantic HTML, skip targets

## File Structure

```
├── index.html          # Complete single-page site with embedded schema
├── css/
│   └── styles.css      # All styles — custom properties for easy theming
├── js/
│   └── main.js         # Navigation, carousel, calculator, form, animations
└── README.md
```

## Customization

All colors, fonts, and spacing are defined as CSS custom properties in `:root` at the top of `css/styles.css`. To rebrand:

1. Update color values (`--accent`, `--bg-primary`, etc.)
2. Swap Google Fonts link in `index.html` `<head>`
3. Replace business content (name, phone, address, services, reviews)
4. Replace schema markup data in the `<script type="application/ld+json">` block
5. Add real project photos to the before/after gallery
6. Connect the contact form to your backend (Formspree, Netlify Forms, etc.)

## Dependencies

- [Google Fonts](https://fonts.google.com/) — Archivo + Plus Jakarta Sans
- [Lucide Icons](https://lucide.dev/) — via CDN (MIT licensed)
- No build tools, frameworks, or package managers required
