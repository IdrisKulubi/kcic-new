# KCIC website information architecture

This structure turns the company profile into a clear public website. It complements the interaction and visual work already described in `HOMEPAGE.md`.

## Primary navigation

| Navigation item | Route | Visitor goal | Primary call to action |
| --- | --- | --- | --- |
| About KCIC | `/about` | Understand who KCIC is and why it exists. | Meet KCIC / Contact us |
| Our Work | `/our-work` | Explore KCIC's support model and focus sectors. | Explore sectors |
| Programmes | `/programmes` | Find live funding and enterprise-support opportunities. | View programme / Apply when open |
| Impact | `/impact` | See evidence of results and download reports. | Read impact stories |
| Newsroom | `/newsroom` | Follow news, insights, events and media. | Subscribe |
| Get involved | `/get-involved` | Partner, fund, join a programme or contact KCIC. | Talk to us |

## Recommended sitemap

```text
/
├── /about
│   ├── /about/team
│   ├── /about/careers
│   ├── /about/policies-and-disclosures
│   ├── /about/procurement
│   └── /contact
├── /our-work
│   ├── /our-work/approach
│   ├── /our-work/sectors/[sector]
│   ├── /our-work/partners
│   └── /our-work/cross-cutting-issues
├── /programmes
│   └── /programmes/[programme]
├── /impact
│   ├── /impact/theory-of-change
│   ├── /impact/reports
│   └── /impact/stories/[story]
├── /newsroom
│   ├── /newsroom/news
│   ├── /newsroom/insights
│   ├── /newsroom/events
│   ├── /newsroom/podcast
│   ├── /newsroom/media-coverage
│   └── /newsroom/[slug]
└── /get-involved
```

## Page blueprints

### Homepage

1. Mission-led hero and one primary CTA: **Explore our work**.
2. The climate challenge and why entrepreneurship matters.
3. KCIC's six support pillars.
4. Featured programmes with status labels: Open, Ongoing, or Closed.
5. Cumulative impact with reporting-year context.
6. Sector explorer.
7. A featured enterprise or community story.
8. Latest newsroom content, partner strip and email subscription.

### Programme detail

Every programme page should use the same order: overview, opportunity/problem, who it supports, countries/locations, what participants receive, results, stories, partners/funders, application status, FAQs and contact.

### Sector detail

Open with the climate or market opportunity, then show KCIC's role, relevant solutions, featured enterprises, related programmes, evidence/resources and a next step.

### Impact

Do not make this only a statistics wall. Pair each result area with a short explanation, source/year, and a human or enterprise story. Separate **cumulative organisational impact** from **programme-period results**.

## Conversion paths

| Audience | Likely journey | Success event |
| --- | --- | --- |
| Entrepreneur | Homepage → Programme → Eligibility/application | Completed application or eligibility enquiry |
| Funder/partner | Homepage → Impact/Approach → Get involved | Partnership enquiry |
| Policymaker | Sector → Enabling environment → Reports | Report download or meeting request |
| Journalist | Newsroom → Media coverage → Contact | Media enquiry |
| Job seeker | About → Careers | Application submission |

## URL and navigation conventions

- Use simple lower-case, hyphenated URLs and permanent redirects when routes change.
- Keep external documents and programme applications clearly marked as external.
- Retain the active navigation state and breadcrumb on all second-level pages.
- Place application CTAs only where an application is actually open; otherwise use "Register interest" or "Contact the programme team".
