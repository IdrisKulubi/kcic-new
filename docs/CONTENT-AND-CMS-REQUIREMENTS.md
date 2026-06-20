# KCIC content and CMS requirements

The current site can begin as static Next.js content, but these fields should be modelled from day one so it can move cleanly into a CMS later. A headless CMS is recommended for programmes, newsroom content, reports, vacancies and procurement notices.

## Core content types

| Type | Required fields | Important rules |
| --- | --- | --- |
| Programme | Title, slug, status, summary, body, sectors, countries, funders, start/end dates, metrics, hero image, contact, application URL | Status controls whether an Apply CTA can appear. |
| Impact metric | Label, value, unit, period, scope, source title/URL, last verified date | Never render a metric without its period and scope. |
| Impact story | Title, slug, summary, full story, enterprise/community, sector, location, programme, author, date, images, related metrics | Get consent for people and business details. |
| Article | Title, slug, category, excerpt, body, author, published date, cover image, SEO fields | Categories: News, Insight, Event, Podcast, Media coverage. |
| Event | Title, date/time, location, format, summary, registration URL, event image, status | Archive automatically after event; preserve recap if available. |
| Report/document | Title, type, reporting period, summary, file, accessibility description, published date | PDFs must be tagged/readable and have descriptive links. |
| Team member | Name, role, biography, portrait, leadership group, LinkedIn URL | Board and staff displayed as separate groups. |
| Opportunity | Title, type, status, closing date, eligibility, application URL, contact | Supports careers, procurement and calls for applications. |
| Partner | Name, logo, partner type, website, approved display status | Logos require explicit display approval. |

## Shared editorial fields

Every publishable item needs: owner, reviewer, draft/published/archived status, publish date, last reviewed date, SEO title, meta description, social image, accessibility alt text and related content.

## Editorial workflow

1. Content owner supplies draft, verified facts and image permissions.
2. Programme/communications lead checks accuracy, safeguarding and partner/funder references.
3. Web editor checks clarity, links, alt text and SEO.
4. Approver publishes or schedules content.
5. Owner reviews time-sensitive pages at least every quarter; opportunities, events and programme status are reviewed weekly while active.

## Content rules

- Use concrete language: name the sector, geography, enterprise stage and outcome.
- Spell out abbreviations on first reference (for example, **productive use of solar energy (PUSE)**).
- Use sentence case for headings, except proper nouns.
- State the source/reporting period close to every number.
- Keep image alt text descriptive; do not start it with "image of".
- Do not publish beneficiary names, exact locations or photographs where consent is unclear.

## Asset requirements

| Asset | Minimum delivery standard |
| --- | --- |
| Hero image | 2400 px wide, landscape, WebP/AVIF derivative plus original, permission recorded. |
| Card image | 1200 × 800 px, landscape, focal point supplied. |
| Portrait | 800 × 1000 px, consistent neutral background where possible. |
| Partner logo | SVG preferred; transparent PNG fallback; brand-use approval recorded. |
| Document | Accessible PDF, meaningful filename, title, period and short summary. |

## First content collection pack

Before building all routes, request from KCIC:

- Current programme one-pagers, opening/closing dates and application destinations.
- Latest annual/impact report and approved impact-metric spreadsheet.
- 6–10 consented enterprise/community stories across priority sectors.
- Approved leadership/board/staff list, bios and portraits.
- Partner and funder logo-use permissions.
- Policy, safeguarding, procurement and careers documents.
- Approved social links, map location and contact-routing inboxes.
