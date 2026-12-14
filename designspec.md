# BD SEO Award — Design Specification

**Product:** BD SEO Award (`bdseoaward.com`)  
**Document type:** Product and interface design requirements  
**Status:** Phase 1–3 static template implemented; Django conversion next  
**Last updated:** 12 December 2026  
**Related documents:** [agent.md](./agent.md) · [moderatorguideline.md](./moderatorguideline.md) · [wireframes.md](./wireframes.md)

---

## 1. Design objective

Design BD SEO Award as a credible, evidence-led awards program for Bangladesh. The interface must make it easy to:

- See who won each SEO field in the current year.
- Understand how awards are decided and what a score means.
- Browse previous award years and field histories.
- Vote in the People's Choice without confusing it with editorial awards.
- Explore the professional and company directory.
- Submit or claim a listing and request corrections.
- Read practical resources and events.

The design must communicate authority without implying that every listed professional is verified, that a score guarantees results, or that audience votes affect editorial decisions.

---

## 2. Brand and visual direction

### 2.1 Identity

- **Name:** BD SEO Award.
- **Wordmark:** "BD SEO Award" with a small "BANGLADESH" descriptor.
- **Monogram:** rounded square containing **BD** in white on navy.
- **Tone:** editorial, evidence-led, calm, Bangladesh-focused.
- **Tagline options:** "Top SEO in Bangladesh, field by field." / "Recognised work. Published evidence."

Final logo, favicon and social assets remain open; the current monogram is a working baseline.

### 2.2 Visual tokens (implemented)

| Token | Value | Usage |
|---|---|---|
| Navy 900 | `#142B45` | Headings, navigation, footer, dark bands |
| Blue 600 | `#2563EB` | Primary actions, links, selected states |
| Blue 700 | `#1D4ED8` | Hover/active primary actions |
| Page background | `#F1F5F9` | Page canvas and alternate sections |
| Surface | `#FFFFFF` | Cards, forms, header, tables |
| Text primary | `#172B3A` | Body text and metadata |
| Text secondary | `#475569` / `#64748B` | Supporting text |
| Border | `#E2E8F0` | Card edges, dividers, inputs |
| Amber 50/700 | `#FFFBEB` / `#B45309` | Winner marks, claim badges, archive notices |
| Emerald | Tailwind emerald | Confirmation states only |

Typography:

- Inter for interface text; Noto Sans Bengali for Bangla.
- Body 16px with comfortable line-height; metadata generally 13–14px.
- Restrained heading scale; 5xl maximum for page titles.
- Uppercase eyebrows at 11–12px with wide tracking.

Spacing and shape:

- 4px spacing base; 1200px content width.
- Cards: 12–16px radius. Buttons/inputs: 8–10px radius.
- 1px borders; subtle shadows for elevated cards only.
- Primary touch targets at least 44px high.

---

## 3. Information architecture

### 3.1 Global navigation (desktop)

Home · Awards · SEO Professionals · SEO Companies · Resources · About  
Secondary actions: Claim a Profile · **Submit a Listing** (primary)

The mobile menu repeats all links, plus Claim and Submit.

"People's Choice vote" is promoted on the awards page, homepage fields section and in every footer. It is not a top-level nav item, to avoid crowding.

### 3.2 Page inventory

| Page | Role |
|---|---|
| Home | Awards-first introduction: current winners, fields, process, directory, resources |
| Awards hub | Current edition, year switcher, winners, cycle, company-award status, archive cards |
| Award archive | One page per past edition (2025, 2024) with winners and archived notice |
| Award field | One page per field: winner, score breakdown, shortlist, evidence, past winners |
| People's Choice vote | Nominee selection, email verification model, rules, confirmation |
| Professionals / Companies | Directory with search, filters, sort, chips, empty state |
| Professional / Company profile | Full profile, status labels, evidence, contact, award history |
| Submit a listing | Individual/company forms with validation and confirmation |
| Claim a profile | Search, select, claim form, pending confirmation |
| About / Transparency | Purpose, listing process, status labels, independence, correction form, FAQ |
| Methodology | Criteria, weights, scale, evidence gate, ties, appeals, independence, company status |
| Verification | Status labels, identity/business levels, evidence labels, privacy |
| Resources | Filterable guides/research/explainers/interviews |
| Article | Editorial template with contents, tables, sources, correction route |
| Events | Upcoming/past events with organiser and role labels |

### 3.3 Year model

- 2026 is the current edition.
- 2025 and 2024 are archived editions.
- Year switcher appears on the awards hub and archive pages.
- Archives carry an "Archived" status, their evaluation period and a link to the current edition.
- Field pages list current results and a "Past winners" table.
- Profiles show an award history when applicable.

---

## 4. Page requirements

### 4.1 Homepage

1. Sticky white header with brand, navigation, Claim and Submit.
2. Hero: "Bangladesh SEO Awards 2026" eyebrow; headline "The top SEO professionals in Bangladesh, field by field."; supporting copy; "See the 2026 awards" and "Browse the directory" actions.
3. Current winners panel: six field rows with winner name and score; links to each field; "Past awards" link; sample-data note.
4. Awards by field: six cards with field description, winner, and field link; "2026 edition · Past award years".
5. How the awards work: eligibility, evidence, independent scoring, publication; links to methodology and verification.
6. Directory: professional/company entry cards; note that a listing is not a ranking.
7. Resources: three article cards (guide, explainer, interview).
8. Editorial independence band on navy.
9. Listing-owner CTA: submit and claim.
10. Footer: explore links, information links, archive, People's Choice, legal line.

Do not add invented counts, testimonials, client logos or unlabelled sample profiles.

### 4.2 Awards hub

- Breadcrumb, "Editorial awards" eyebrow, "BD SEO Awards 2026".
- Fact card: evaluation period, last reviewed, fields, methodology version.
- Year pills: 2026 current, 2025, 2024.
- Primary "Vote — People's Choice" button.
- Template-preview notice.
- Winners grid: field, winner, score, link to field page.
- Previous award years: archive summary cards.
- Award cycle: eligibility, review, publication, reassessment.
- Company awards: separate methodology, explicitly "in preparation"; no scores.
- Award integrity band.
- Correction CTA.

### 4.3 Archive page (e.g. 2025)

- Breadcrumb Home / Awards / 2025 archive.
- "Past awards · archive" eyebrow; year in H1.
- Year pills with the current page marked active.
- Fact card: evaluation period, last reviewed, fields, status "Archived".
- Archive notice: past edition, not current results, link to current awards.
- Six winner cards with score and "Archived result".
- "About archived results": not re-scored; corrections allowed; link to current awards.
- "Browse other years" pills.

### 4.4 Award field page

Order:

1. Breadcrumb Home / Awards / Field.
2. Field title ("Top Technical SEO Professionals in Bangladesh").
3. Fact card (evaluation period, last reviewed, methodology).
4. Template-preview notice.
5. Winner card: winner badge, initials, name, headline, location, status labels, profile/award actions, overall score, review facts.
6. Score breakdown table: criterion, weight, rating, points, total.
7. Runner-up and shortlist cards with scores.
8. "What was reviewed" evidence bullets and "Award scope & limits".
9. Past winners table: year, winner, score, archive link.
10. Other current fields.
11. Correction CTA.

### 4.5 People's Choice vote

- Header: voting period, one vote per verified email, results date, nominee count.
- Six nominee radio cards: field, name, headline, location.
- Email input with privacy note; consent checkbox; submit.
- Rules sidebar: one vote, verification, fraud removal, no live totals, shared ties.
- "Separate from the awards" callout linking to methodology.
- Previous People's Choice winners linked to archives.
- Privacy card.
- Confirmation state names the nominee and field, explains verification and duplicate prevention, and links back to awards.

### 4.6 Directory pages

Desktop: heading, search, sort, filter sidebar, result count, chips, cards, pagination.  
Mobile: search first, filters in a labelled panel, single-column cards.

Filters: location, specialization, services, industry, experience (professionals); location, specialization, industry, markets (companies). Filters only where data is consistent. Sort by name or recently updated; never by "rank".

Card content: initials/logo, name, headline, location, summary, specializations, status, view link. Fictional listings are labelled by the page-level template-preview notice; cards do not carry a "Sample" badge.

Empty state explains the cause and offers reset.

### 4.7 Profiles

**Individual profile (implemented as a single-page evidence portfolio)**

- Header: cover band, overlapping identity card, initials/photo, name, headline, location, experience with source, languages, availability, featured specializations, profile/claim status labels, award score badges, and a verification snapshot (identity, experience, projects, skills, achievements).
- Optional website and public links (LinkedIn, GitHub, YouTube); a website is never required.
- Award banner for the current year, linked to the field page, with prior-year history.
- Sticky section navigation (scrollspy + deep links): **Overview · Expertise · Open source · Projects · Events · Reviews · Ranking**. All sections are on one page; navigation scrolls to each section rather than hiding content.
- Overview: an editorial card with a "How I work" article and key facts (two columns on desktop, stacked on mobile), plus an always-visible career history. Location, experience, specialisations, reviews and contact links are not repeated from the header card.
- Area of expertise: controlled taxonomy grouped by the six fields as a plain capability list per field (icon, short description, capability names). No verification status, level badge or evidence link is shown in this list; detailed evidence review and reviewer notes stay in the verification system.
- Projects & case studies: anonymised or named case-study cards with a visual header, role, work, outcome, period, evidence state and privacy note. The same section contains a Published resources subsection: a two-column grid with image, type badge, attribution badge (Provided by professional / Provided by moderator / Collected by moderator), title, summary, creator/curator line, optional usefulness rating and a source link. Moderators may collect resources from any source or provide their own.
- Open source: two-column cards with image, contribution type and role badges (for example original tool, accepted pull request, script, WordPress plugin), field, period and a contribution link. No stars, forks or commit counts as credibility.
- Events: a compact timeline list of verified events only, newest first, with a date block, event name, location, role label (speaker, panelist, organiser, attendee, volunteer) and an optional event link. No verification status badges, posters, evidence URLs, long descriptions or separate per-role sections. Role-group filters (all, speaking, organisation, participation, support) are supported.
- Reviews: an overall summary card (score, stars, received count and an overall 5-to-1 distribution), three independent received categories with separate 5-to-1 distributions and a one-line explanation of each category, and verified individual review cards (reviewer name and role, category, score, date, source such as a Facebook comment, resource page or client engagement, quote, and context fields). Six collapsible criteria ratings appear only where a service engagement applies; free community help omits them. External reputation shows verified listings only, separated from BD SEO Award reviews. No reviews-given list is shown.
- Ranking: a current-position dashboard with an overall Bangladesh rank and six specialist ranks, including not-ranked and verification-pending states; an overall ranking-history chart with current, previous, highest and last-calculation date; and a compact ranking assessment (eligibility plus assessed evidence areas). Detailed methodology lives on the methodology page. No numeric score, evidence weights or fabricated positions are published.
- Sidebar (sticky): contact card, key information, public links.
- Attribution labels: "Provided by the professional/company"; verification labels are claim-specific.
- No popularity, follower or engagement metrics; no private evidence.
- Project, resource and open-source cards use illustrative stock photography stored locally in `assets/img`; replace with owned or appropriately licensed images before launch.

**Company profile**

- Header: logo, company name, descriptor, location, founded year, website, status labels.
- Overview, services, industries/markets, team capability, portfolio, last updated.
- Sidebar: key information, public links, company-award status, manage-profile card.
- Company awards remain a separate, unpublished methodology.
- No company score or position in the current template.

### 4.7.1 Profile information model

- Specialisations: Technical, Local, E-commerce, Content, International, AI Search / GEO.
- Verification states: Verified, Partially verified, Pending, Self-declared/Not verified, Rejected, Re-verification required, Insufficient evidence.
- Ranking states: Ranked, Not ranked (no field evidence), Insufficient evidence (gate not met), Eligible · Awaiting ranking, and Verification in progress. Never show a blank, zero or fabricated position.
- External reputation is never merged with platform reviews or used as a ranking point. The overall review rating summarises the three review categories, and category averages remain visible separately.
- The expertise list describes capabilities declared by the professional; it is not presented as verified endorsement and never creates ranking points.

### 4.8 Submit and claim

Submit: type selector (individual/company) with field switch; grouped fields; required markers; inline help; consent; confirmation state that explains review. Hidden sections are disabled to preserve native validation.

Claim: search fictional profiles, select one, show claim form (name, email, relationship, proof method, consent), confirmation explains "claim pending" and separation from expertise/awards.

### 4.9 About, methodology, verification

Editorial layouts with sticky contents lists on desktop.

- About explains purpose, listing flow, status meaning, independence, privacy, corrections and FAQ.
- Methodology presents the seven criteria, 0–5 scale, calculation, evidence tiers, gate, field awards, ties, review cycle, appeals, commercial independence, limitations and company status.
- Verification separates profile status, ownership, identity, business, evidence and award eligibility; explains privacy and document handling.

Both policy pages carry a visible "proposed/draft" notice where rules are not yet approved.

### 4.10 Resources, article and events

- Resources: featured article, type filters (working), article grid, events teaser, editorial policy.
- Article: category, title, standfirst, author/date/reading time, sticky contents, body with lists/tables/callouts, sources, correction route, related links.
- Events: upcoming and past event cards with date block, type, location, organiser and role; "event submissions not open yet" panel.

---

## 5. Components

- Header and mobile menu with `aria-expanded`, Escape handling and focus return.
- Footer with explore/information columns and archive/vote links.
- Primary and secondary buttons; disabled state.
- Cards: winner, award field, nominee, profile, article, event, archive.
- Profile section navigation with scrollspy, keyboard-accessible anchors and deep links.
- Verification snapshot chips and claim-level status labels.
- Expertise cards grouped by field with icon, description and a plain capability list.
- Project, resource, open-source and event evidence cards.
- Review category cards (separate averages/counts/distributions) and external reputation cards.
- Year pills with active state and `aria-current`.
- Status labels: Listed, Claim pending, Claimed, Unverified, Evidence reviewed.
- Winner badge (amber).
- Score chip and score table.
- Filter chips, selects, checkboxes, reset.
- Directory search with live result count.
- Forms: labels above inputs, required asterisks, help text, error association, confirmation panels.
- Contents/TOC navigation for policy and article pages.
- Correction form with success state.
- Pagination (single page in template).

---

## 6. Interaction states

Every interactive component must support:

- Default.
- Hover (subtle border/background change).
- Keyboard focus with a visible blue outline; white outline on dark surfaces.
- Disabled (e.g. unavailable actions) with explanatory text.
- Loading where asynchronous behaviour exists (not in static template).
- Error and validation messages.
- Success/confirmation only after an accepted action.

Specific confirmed behaviours:

- Mobile menu opens/closes; Escape returns focus.
- Directory filtering updates cards, count and chips; reset clears everything; URL parameters prefill.
- Submit form toggles individual/company fields and disables hidden inputs; requires at least one specialization/service.
- Claim flow selects a profile, fills the panel header, and confirms.
- Correction form confirms without sending.
- Vote form requires a nominee, email and consent; confirmation names the selection.
- Resource filters toggle categories with `aria-pressed`.
- Profile section navigation scrolls to the relevant section, updates the hash, highlights the active section on scroll (scrollspy), and works without JavaScript as in-page anchors.
- Skill evidence links jump to the relevant section and focus it.

---

## 7. Responsive behaviour

Mobile (≤ 640px):

- Single-column content.
- Compact header with accessible menu.
- Hero actions full width; winners panel stacks below copy.
- Award cards and winner score stack vertically.
- Tables scroll horizontally inside their container; page itself never scrolls horizontally.
- Filters in a side panel that becomes a stacked block.
- Profile sidebar follows the main content.
- Forms use one field per row where practical.

Tablet (641–1023px): two-column card grids where space permits; readable line lengths.

Desktop (≥ 1024px): 1200px grid; filter sidebar + results; profile main + 320px sidebar; sticky contents on policy pages.

Verified at 390px and 1366px for all pages: no page-level horizontal overflow.

---

## 8. Accessibility

- WCAG 2.2 AA contrast for text and controls.
- Visible focus indicators on every interactive element.
- Skip link and logical heading order.
- Programmatic labels for all inputs; no placeholder-only labels.
- Status communicated with text, not colour alone.
- Tables use captions, `scope`, and horizontal scroll containers.
- Keyboard-operable menus, filters, forms and disclosure (`details`).
- Reduced-motion support.
- Bengali text renders without clipping.
- Touch targets at least 44px where possible.

---

## 9. Content and microcopy

- Clear, direct English; specific over promotional.
- Never say "best", "top-rated" or "verified expert" unless the exact claim is supported.
- Prefer "winner, 2026 Technical SEO", "scored 86/100", "evaluation period".
- Explain scores as assessments, not certifications or predictions.
- Label fictional data once per page with the template-preview notice instead of per-card badges.
- Keep archived editions in their original context.
- State that People's Choice votes do not affect editorial awards.
- Use "listing is not a ranking or endorsement" in directory contexts.
- Provide correction routes on profiles, awards, articles and policies.

---

## 10. Status and boundaries

The static template implements Phases 1–3 in HTML/Tailwind:

- Phase 1 directory pages.
- Phase 2 awards, archives, methodology, verification and voting.
- Phase 3 resources, article and events.

Phase 4 community is not designed or included.

Visual approval: the navy/blue editorial baseline and homepage direction were approved on 10 December 2026. Content, sample data and final policy wording still require owner review before publication.
