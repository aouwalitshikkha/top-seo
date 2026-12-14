# BD SEO Award — Page Inventory & Wireframe Notes

**Document type:** Low-fidelity page layouts, flows and interaction requirements  
**Status:** Matches the implemented Phase 1–3 static template; Django conversion next  
**Last updated:** 12 December 2026  
**Related documents:** [agent.md](./agent.md) · [designspec.md](./designspec.md) · [moderatorguideline.md](./moderatorguideline.md)

---

## 1. Purpose and rules

These wireframes define content order, page structure and key interactions. They are not pixel specifications; the implemented HTML/Tailwind template is the visual reference.

Rules:

- Awards come first; the directory supports discovery and does not drive results.
- Present winners field by field; never invent an overall ranking across fields.
- Archive each edition; do not mix years on one result view.
- Keep People's Choice visually and verbally separate from editorial awards.
- Label sample data in the template.
- Design mobile-first; all flows must work at 390px.
- Do not add community, messaging, Q&A or member feeds.

---

## 2. Sitemap

```
Home
├── Awards (current edition)
│   ├── Award field × 6
│   ├── People's Choice vote
│   ├── Methodology
│   └── Awards archive
│       ├── 2025 archive
│       └── 2024 archive
├── SEO Professionals
│   └── Professional profile
├── SEO Companies
│   └── Company profile
├── Submit a Listing
├── Claim a Profile
├── Resources
│   ├── Article
│   └── Events
└── About / Transparency
    └── Verification
```

Year switching appears on the awards hub and archive pages. Field pages show current results plus a past-winners table; separate archive pages hold each year's six winners.

Primary navigation: Home · Awards · SEO Professionals · SEO Companies · Resources · About.  
Secondary actions: Claim a Profile · Submit a Listing.  
People's Choice is promoted from the awards page, homepage and footer.

---

## 3. Shared shell

```
┌─────────────────────────────────────────────────────────────────────┐
│ BD SEO Award    Home Awards Professionals Companies Resources About │
│                                    Claim a Profile  [Submit Listing]│
├─────────────────────────────────────────────────────────────────────┤
│                         PAGE CONTENT                                │
├─────────────────────────────────────────────────────────────────────┤
│ Explore: Awards 2026 · People's Choice · Archive · Directory · ...  │
│ Information: Methodology · Verification · About · Corrections       │
│ © BD SEO Award · bdseoaward.com                                     │
└─────────────────────────────────────────────────────────────────────┘
```

Mobile: wordmark + menu button; vertical menu with all links; menu closes on link click or Escape; focus returns to the button.

---

## 4. Homepage

Order:

1. Header.
2. Hero (left): eyebrow "Bangladesh SEO Awards 2026"; H1 "The top SEO professionals in Bangladesh, field by field."; supporting copy; "See the 2026 awards" + "Browse the directory"; independence note.
3. Hero (right): 2026 winners panel — six rows (field, winner, score), "View all award fields", "Past awards", sample note.
4. Value strip: curated directory, clear listing process, transparent information, Bangladesh focused.
5. Awards by field: six cards with winner and field link; "2026 edition · Past award years"; "Vote — People's Choice" and methodology links.
6. How the awards work: four steps: eligibility, evidence, independent scoring, publication; methodology/verification buttons.
7. Directory: professional and company cards; "listing is not a ranking" note.
8. Resources: three article cards.
9. Independence band (navy).
10. Listing-owner CTA.
11. Footer.

Mobile stacking: copy → actions → note → winners panel → value strip → fields → process → directory → resources → independence → CTA → footer.

---

## 5. Awards hub (2026)

```
Breadcrumb Home / Awards 2026
Editorial awards
BD SEO Awards 2026
[copy] [year pills: 2026 current | 2025 | 2024]
[Vote — People's Choice]
                         [Fact card: evaluation period, last reviewed,
                          fields, methodology version, methodology link]
[Sample notice]
2026 award winners                    Scores out of 100
[Technical] [Local] [E-commerce]
[Content] [International] [AI Search / GEO]
   each: field · winner · score · view field
Previous award years
[2025 archive card] [2024 archive card]
Award cycle (4 steps)
Company awards (separate, in preparation)
Award integrity band
Correction CTA
```

Interactions:

- Year pills link to `awards-2025.html` / `awards-2024.html`.
- Field cards link to the relevant field page.
- Vote button links to `vote.html`.
- No live vote totals or company scores.

---

## 6. Archive page (2025 / 2024)

```
Breadcrumb Home / Awards / 2025 archive
Past awards · archive
BD SEO Awards 2025
[year pills, 2025 active]
[copy: archived edition]
                         [Fact card: evaluation period, last reviewed,
                          six fields, status Archived]
[Archive notice: past edition, sample data, link to 2026]
2025 winners (six cards, score, "Archived result")
About archived results (not re-scored; corrections allowed)
Browse other years [pills, current year active]
```

Archived winners are not linked to current field pages, to avoid implying they are current results. Field pages link back to the relevant archive.

---

## 7. Award field page

```
Breadcrumb Home / Awards / Technical SEO
2026 award · Technical SEO
Top Technical SEO Professionals in Bangladesh
[copy]
                         [Fact card: evaluation period, last reviewed,
                          candidates reviewed, methodology]
[Sample notice]
[Winner card: 2026 winner badge · initials · name · headline · location
 status labels · summary · View profile / How scoring works
 overall score card: 86/100, evidence, period, reviewed, second review]
How the 86 was scored
[Criterion | Weight | Rating | Points table + total]
Runner-up & shortlist
[Runner-up card] [Shortlist card]
What was reviewed                    Award scope & limits
[evidence bullets]                   [limits + eligibility link]
Past winners — Technical SEO
[2025 winner · score · view archive]
[2024 winner · score · view archive]
Other 2026 fields                    [All awards]
Correction band
```

No winner name may appear without the year and field context. Scores are shown only when the evidence gate is met.

---

## 8. People's Choice vote

```
Breadcrumb Home / Awards / People's Choice vote
Audience vote
People's Choice 2026
[copy: separate from editorial awards]
                         [Fact card: voting period 10–31 Dec 2026,
                          one vote per person, results 8 Jan 2027,
                          six nominees]
[Template notice]
Choose one nominee
[6 nominee cards: field · 2026 winner, name, headline, location]
Email address [ required, privacy note ]
[ ] consent
One verified vote · closes 31 Dec      [Cast your vote]
```

Confirmation state:

```
Vote received (preview)
Nominee: [name]   Field: [field]
In production: verification email required; duplicates rejected.
[Back to awards] [Voting rules]
```

Sidebar: voting rules; "separate from the awards"; previous People's Choice winners linked to archives; privacy.

States:

- No nominee → native validation blocks submit, first radio focused.
- Invalid email → field error.
- Consent missing → field error.
- Success → form hidden, confirmation shown and focused.

---

## 9. Directories

```
SEO Professionals
[copy] [Search] [Sort]
┌ Filters ─┐ ┌ Results ──────────────────────┐
│ Location │ │ Showing 6 of 6 · chips · reset│
│ Specs    │ │ [Profile card]               │
│ Services │ │ [Profile card]               │
│ Industry │ │ ...                          │
│ Exp.     │ │ [Empty state] [Pagination]   │
└──────────┘ └──────────────────────────────┘
```

- Search matches name, headline and summary.
- Filters: any-of within checkbox groups; exact match within season selects.
- Chips remove individual filters; reset clears all.
- URL parameters (`?q=`, `?spec=`, `?location=`) prefill the page.
- Sort by name or recently updated; never "rank".
- Cards carry no "Sample" badge; one template-preview notice per page labels fictional content.
- Empty state offers reset; pagination hidden when no results.

Companies mirror the structure with industry and markets filters and company cards.

---

## 10. Profiles

Professional:

```
Breadcrumb Home / Professionals / Name
[initials] Name [Award Winner]
Headline · Location · Experience (source) · Languages · Availability
[Listed] [Claimed] [Identity verified]
[Website] [LinkedIn] [GitHub] [Claim this profile]
[Award banner: 2026 winner · field · score · view award]
[Verification snapshot: Identity · Experience · Projects · Skills · Achievements]
[Sample notice]

Sticky section navigation: Overview · Expertise · Open source · Projects · Events · Reviews · Ranking
All sections appear on one page; the navigation anchors to each section.

OVERVIEW (single card)
"How I work" article (two columns with key facts on desktop)
Key facts: current role, services, markets, availability, ranking
Career history (always visible)
Correction link
No repeated location, experience, specialisations, reviews, links or award badge from the header card
Last updated · report/correction

AREA OF EXPERTISE
Six field groups as a plain capability list (icon, short description,
capability names). No verification status, level or evidence link.

PROJECTS & CASE STUDIES
Case cards: role, work, outcome, period, evidence state, privacy note.
Published resources subsection: two-column cards with type, attribution
(provided/collected by professional or moderator), creator/curator and link.

RESOURCES (inside Projects & case studies)
Original vs curated badges, creator/curator, verification,
optional usefulness rating.

OPEN SOURCE
Original tools and substantive contributions; role, dates,
evidence and verification. No stars/forks/commit counts.

EVENTS
Compact timeline of verified events only, newest first: date block,
event name, location, role label (no verification badges).
Role-group filters: all, speaking, organisation, participation, support.

REVIEWS
Reviews received: overall summary card (score, stars, received count and
overall 5-to-1 distribution), three independent categories with full
5-to-1 distributions and a short explanation each, and verified individual
review cards with reviewer, source, context and criteria ratings. Criteria
apply only to service engagements, not free Facebook help. No reviews-given list.
External reputation: each platform separate, with rating scale,
listing type, verification and last-checked date. Never merged.

RANKING
Current dashboard: overall Bangladesh rank plus six specialist ranks
(ranked / not ranked / verification pending). Ranking history chart with
current, previous, highest and last-calculation date. Compact ranking
assessment. No numeric score or evidence weights. Methodology is a separate page.

The sticky navigation highlights the current section (scrollspy), supports hash deep links and jump links from the skills evidence, and works as plain anchors without JavaScript. All sections are visible in the page; nothing is hidden behind a tab.

Company:

```
[logo] Company
Descriptor · location · founded
[Listed] [Business details unverified]
[Website] [Claim this company]
Main: overview, services, industries/markets, team capability,
case studies, last updated
Sidebar: key information, public links, company awards status,
manage this profile
```

Attribution labels distinguish provided and reviewed information. Individual profiles may show ranking context and award history; company profiles must not display a company score until a company methodology is approved.

---

## 11. Submit and claim flows

### Submit a listing

```
Submit a listing
[copy] [Template notice]
What are you listing?
[Individual] [SEO company]      ← radio cards
Fields marked * required
Individual: Basic information → SEO profile → Public links → Consent
Company:    Company info → Services & markets → Public links → Consent
[Back to directory]             [Submit for review]
```

- Hidden type group is `hidden` and its controls disabled.
- At least one specialization (individual) and one service (company) required.
- Confirmation replaces the form and states review is pending; back action restores the form.

### Claim a profile

```
Claim a profile
[copy: claim ≠ expertise or award]
Find your profile [search]
[Ayesha Rahman] [Select]
[Northline SEO] [Select]
[Tanvir Hossain] [Select]
[Delta Search Labs] [Select]
No match: submit a new listing

[Claim panel: selected name/meta]
Name · Email · Relationship · Verification method · Notes
[ ] consent
[Choose a different profile] [Submit claim request]
```

- Selecting a profile reveals the panel and focuses the first field.
- Successful submit shows a pending-review confirmation.
- "Choose a different profile" hides the panel and returns focus to search.

---

## 12. Policy, resources and events

About: purpose, listing flow, awards and evidence, status labels, independence, privacy, correction form with success state, FAQ.

Methodology: sticky contents; purpose, score meaning, eligibility, criteria table, 0–5 scale, calculation example, evidence tiers, gate, field awards, ties, review cycle, appeals, independence, limitations, company status, approval status.

Verification: separate decisions, profile labels, identity levels, business verification, evidence labels, what is checked/not claimed, privacy, request flow.

Resources: featured article, working type filters, article grid, events teaser, editorial policy.

Article: category, title, standfirst, author/date/reading time, sticky contents, body with headings/lists/table/callout, sources, related links, correction route.

Events: upcoming/past cards with date block, type, location, organiser and role; "submissions not open" panel.

---

## 13. Shared states

| State | Treatment |
|---|---|
| Default | Clear labels, visible actions, readable content |
| Hover | Subtle border/background feedback |
| Keyboard focus | Strong visible outline; white on dark surfaces |
| Disabled | Muted styling plus explanatory text |
| Empty search | Reason, reset and browse-all actions |
| No approved listings | Honest explanation; no invented profiles |
| Validation error | Field-level message and clear summary |
| Submission received | Confirmation and next steps; never "approved" |
| Claim pending | Neutral status; no implication of approval |
| Archived edition | "Archived" badge; link to current edition |
| Vote received | Selected nominee/field; verification explanation |
| Unavailable content | Explanation and correction route |

---

## 14. Responsive behaviour

Mobile:

- Single column; header menu; full-width primary actions.
- Winners panel and award cards stack.
- Tables scroll inside their own container; page does not scroll horizontally.
- Filters stack above results.
- Forms one field per row where practical.
- Vote nominee cards single column.

Tablet: two-column grids where space permits.

Desktop: 1200px grid; filter sidebar; profile main + sidebar; sticky contents on policy pages.

---

## 15. URL and SEO notes

Static template files map to future Django routes:

| Static file | Planned route |
|---|---|
| `index.html` | `/` |
| `awards.html` | `/awards/` |
| `awards-2025.html` | `/awards/2025/` |
| `technical-seo.html` | `/awards/2026/technical-seo/` |
| `vote.html` | `/vote/` |
| `professionals.html` | `/professionals/` |
| `professional-profile.html` | `/professionals/<slug>/` |
| `companies.html` | `/companies/` |
| `company-profile.html` | `/companies/<slug>/` |
| `methodology.html` | `/awards/methodology/` |
| `verification.html` | `/verification/` |
| `resources.html` | `/resources/` |
| `resource-article.html` | `/resources/<slug>/` |
| `events.html` | `/events/` |

- One canonical URL per result and profile.
- Archive URLs remain stable.
- Avoid indexable filter combinations; canonicalise directory results.
- Do not mark up unsupported ratings or awards.

---

## 16. Sample data rules

- Use one template-preview notice per page instead of per-card "Sample" badges.
- Do not use real people's images or company logos without permission.
- Do not fabricate case-study outcomes, traffic, clients, testimonials or credentials.
- Clearly distinguish 2026 current results from 2025/2024 archives.
- Replace every fictional name, score, date and vote with approved records before launch.

---

## 17. Review checklist

- [ ] Awards are presented field by field and year by year.
- [ ] Year switcher and archived notices are clear.
- [ ] Field pages show current result, breakdown and past winners.
- [ ] People's Choice is visibly separate from editorial awards.
- [ ] Voting requires a nominee, verification email and consent.
- [ ] Directory filters, chips, count and empty state work.
- [ ] Profiles distinguish provided and reviewed information.
- [ ] Submission and claim flows explain what happens next.
- [ ] Correction routes exist on every result and profile.
- [ ] No community or messaging UI exists.
- [ ] Mobile layouts are complete and usable.
- [ ] All fictional data is labelled by the page-level template-preview notice.
