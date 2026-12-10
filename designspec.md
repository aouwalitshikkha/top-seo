# Top SEO Bangladesh — Design Specification

**Document type:** Product and interface design requirements  
**Status:** Proposed design specification for owner review  
**Scope:** Planning and design only; no frontend implementation is authorized  
**Related documents:** [agent.md](./agent.md) · [moderatorguideline.md](./moderatorguideline.md) · [wireframes.md](./wireframes.md)

---

## 1. Design objective

Design Top SEO Bangladesh as a credible, independent, evidence-led directory that helps businesses discover and evaluate Bangladesh-based SEO professionals and SEO companies.

The MVP should make it easy to:
- Find relevant professionals and companies.
- Understand each provider's services, experience, and areas of expertise.
- Review useful public profile information.
- Distinguish owner-provided information from information that has been checked.
- Submit a new listing or request ownership of an existing profile.

The design must communicate trust without implying that every listed person or company has been fully verified or ranked.

## 2. Product phases and design boundaries

The design must reflect the approved release sequence.

| Phase | Product scope | Design treatment |
|---|---|---|
| **Phase 1 — Directory MVP** | Homepage, professional/company directories, profiles, search and filters, submission and claim requests, basic status explanations, About/Transparency | Design in detail now |
| **Phase 2 — Trust and rankings** | Expanded verification, evidence review, ranking pages, score breakdowns, appeals, moderator/editor workflows | Reserve design patterns; detailed screens later |
| **Phase 3 — Resources** | Guides, interviews, research, educational resources, events | Future phase; not required for MVP |
| **Phase 4 — Community** | Discussions, Q&A, member contributions, networking, community moderation | Final phase; explicitly excluded from MVP |

### MVP exclusions

Do not include the following in MVP navigation, homepage sections, page templates, dashboards, or interactive prototypes:
- Community feed, discussions, Q&A, messaging, or member networking.
- Community member profiles or community activity streams.
- Public rankings, leaderboards, rank numbers, or numeric ranking scores.
- Ranking score breakdowns or ranking appeals.
- A resources hub, blog library, research library, or event directory.

Do not add “coming soon” community UI by default. Community may be considered in a later design cycle. Keep the underlying design language extensible without spending MVP screen space on future functionality.

## 3. Brand and visual direction

### 3.1 Recommended direction

Use a **modern editorial directory** direction:
- Professional, calm, credible, and information-led.
- More like a carefully curated professional directory than a social network.
- Clear typography and strong information hierarchy.
- Structured cards and comparison-friendly layouts.
- Restrained use of color, badges, shadows, and decorative graphics.
- Real profile information and evidence should be more prominent than marketing slogans.

The public directory should feel editorial and approachable. Any future administrative interface may use a more utilitarian SaaS-style layout, but it is not an MVP public-facing design deliverable.

### 3.2 Suggested visual tokens — provisional

The owner selected this proposed direction for the high-fidelity MVP design. Treat these values as the working design baseline; they may be tuned during visual review, but do not switch to a different visual direction without approval.

| Token | Suggested value | Intended use |
|---|---|---|
| Deep navy | `#142B45` | Primary text, navigation, strong headings |
| Blue | `#2563EB` | Primary actions and interactive links |
| Light background | `#F1F5F9` | Page sections and subtle surfaces |
| White | `#FFFFFF` | Cards and primary content surfaces |
| Muted text | Accessible neutral grey | Supporting information |
| Borders | Light neutral grey | Card and control boundaries |

Use accessible contrast for text, controls, focus states, and status indicators. Do not rely on color alone to communicate a status.

### 3.3 Typography

Recommended starting point:
- Inter or Manrope for Latin-script interface text.
- Noto Sans Bengali when Bangla text is displayed.
- Clear, readable body sizes and restrained heading scale.
- Avoid very small metadata, especially on mobile.

The initial interface language is English. The design should not prevent later Bangla support, and Bangla names or submitted content must render correctly.

### 3.4 Logo and brand assets

The final logo, symbol, wordmark, tagline, and brand assets have not yet been approved. Do not invent a permanent identity or build the visual system around an unapproved logo. Use a neutral text wordmark in early wireframes.

## 4. Information architecture — MVP

### Public navigation

Recommended MVP navigation:
1. Home
2. SEO Professionals
3. SEO Companies
4. Submit a Listing
5. Claim a Profile
6. About / Transparency

Categories and locations should primarily work as directory filters and useful landing pages where enough real listings exist. Do not create thin category or location pages just to fill navigation.

Verification explanations may live within About / Transparency or as a concise policy page. Rankings, Resources, and Community must not appear as active MVP destinations.

### Primary user journeys

**Business visitor**
1. Arrives at the homepage.
2. Chooses professionals or companies, or searches directly.
3. Applies relevant filters.
4. Opens a profile.
5. Reviews services, experience, specializations, portfolio, and status explanations.
6. Uses a provider-selected public contact method or website link.

**Professional or company owner**
1. Opens Submit a Listing or Claim a Profile.
2. Selects individual or company.
3. Completes the relevant form or identifies the existing profile.
4. Receives a clear submission/claim status and next-step explanation.
5. Can later request corrections or updates through the approved process.

**Visitor checking trust**
1. Sees a status label on a listing or profile.
2. Opens an explanation of exactly what that status means.
3. Understands what was checked and what was not checked.
4. Is not led to believe that a listing badge guarantees skill, results, or ranking.

## 5. MVP page requirements

### 5.1 Homepage

Purpose: explain the directory and route visitors to the right discovery path.

Recommended sections:
1. Header with logo/wordmark and MVP navigation.
2. Hero with a clear value proposition, short supporting explanation, and search entry point.
3. Two primary discovery paths: SEO Professionals and SEO Companies.
4. Search by name, specialization, service, or location.
5. A small selection of directory profiles only when real, approved listings exist.
6. Short explanation of how the directory works and what listing/verification labels mean.
7. Clear Submit a Listing and Claim a Profile calls to action.
8. About / Transparency link and concise editorial-independence statement.
9. Footer with policies, contact route, and essential navigation.

Do not display invented featured profiles, fabricated statistics, fake review counts, ranking badges, or empty “top professional” sections. If there are not enough approved profiles, use an honest directory introduction and discovery prompt instead.

### 5.2 SEO Professionals directory

Required elements:
- Page title and concise explanation of who appears in the directory.
- Search field.
- Filters for location, specialization, services, industries, and experience where reliable data exists.
- Sort options such as name or recently updated; do not offer “highest ranked” in MVP.
- Result count based on actual results.
- Profile cards with consistent information hierarchy.
- Clear empty state and reset-filters action.
- Pagination or an equally clear result-navigation pattern.

Professional card content may include:
- Authorized profile image or initials fallback.
- Name and professional headline.
- Location.
- A small number of relevant specializations.
- Concise description.
- Selected service or industry context.
- Accurate listing/claim status, if available.
- Link to the full profile.

Do not use star ratings, review counts, numerical scores, rank positions, or popularity indicators.

### 5.3 SEO Companies directory

Required elements:
- Page title and concise explanation.
- Search field.
- Filters for location, services, specializations, industries, and markets served where data supports them.
- Sort options that do not imply a ranking.
- Company cards with consistent information hierarchy.
- Result count, empty state, reset-filters action, and pagination.

Company card content may include:
- Authorized logo or neutral fallback.
- Company name.
- Headquarters or Bangladesh operating location, where confirmed.
- Short company description.
- Main SEO services and specializations.
- Industries or markets served, where supported.
- Accurate listing/business status.
- Link to company profile.

Do not rank companies by team size, office appearance, advertising, or paid placement.

### 5.4 Individual professional profile

Recommended content order:
1. Profile header: name, headline, location, image/initials, and accurate status labels.
2. Short professional overview.
3. Specializations and services.
4. Industries and markets served.
5. Experience and relevant work history, where supplied and appropriately labelled.
6. Portfolio and case studies, where authorized and available.
7. Public articles, talks, teaching, or other contributions when supported by links.
8. Public contact links selected by the professional.
9. Last updated/reviewed information and correction/report route.

Use clear labels such as “Provided by the professional” and “Reviewed by Top SEO Bangladesh” where appropriate. Do not imply independent verification of every profile field.

Do not show a ranking score, ranking position, or score breakdown in MVP.

### 5.5 Company profile

Recommended content order:
1. Company header: authorized logo, company name, location, website, and accurate status.
2. Company overview.
3. SEO services and specializations.
4. Industries and markets served.
5. Team information only where supplied and appropriate to publish.
6. Portfolio and case studies, with permission and context.
7. Public contact channels.
8. Last updated/reviewed information and correction/report route.

Distinguish company-declared information from independently checked facts. Do not imply that every team member or every claimed service has been verified.

Do not show a company ranking score or position in MVP.

### 5.6 Submit a Listing

The page should first explain eligibility and the review process, then let the user choose:
- Individual SEO professional.
- SEO company.

Form design requirements:
- Ask only for information needed to create a useful directory record.
- Group fields into understandable sections.
- Explain required versus optional fields.
- Provide inline validation and clear error messages.
- Explain consent and intended public display before submission.
- Warn users not to submit confidential client information or sensitive identity documents through an ordinary listing form.
- Confirm receipt without implying approval or verification.
- Provide a clear next-step message.

The final field list, consent language, and data handling must be approved before implementation.

### 5.7 Claim a Profile

The page should:
- Explain what claiming a profile means.
- Let the claimant locate the relevant individual or company profile.
- Explain that claim approval establishes control or authority, not SEO expertise or ranking.
- Explain the approved evidence/contact method without asking for sensitive documents through an insecure channel.
- Confirm receipt and show a neutral pending-review state.

Do not design an identity-document upload flow until secure collection, access, retention, and deletion policies are approved.

### 5.8 About / Transparency

Explain in plain language:
- What Top SEO Bangladesh is and who it serves.
- The directory's Bangladesh focus.
- How listings are submitted, claimed, reviewed, corrected, and removed.
- What each MVP status means and does not mean.
- The difference between directory inclusion, profile ownership, identity/business verification, evidence review, and future rankings.
- Editorial independence and the separation of paid promotion from trust labels or future ranking decisions.
- How to report an error or request a correction.

The MVP transparency page should not present unapproved ranking weights as an active methodology.

## 6. Status and trust presentation

Status labels must be specific, neutral, and explained. Use text plus an optional restrained icon; never rely on color alone.

Potential MVP labels, subject to the approved workflow:
- **Listed:** a directory record is published.
- **Claim pending:** an ownership request is being reviewed.
- **Claimed:** control of the profile or authority to represent the company has been established under the applicable process.
- **Unverified:** the relevant identity/business details have not been independently checked.

Only display labels that correspond to an actual recorded state. Do not display “Verified Expert”, “Top SEO”, “Trusted”, or similar broad endorsements unless a separately approved process justifies the exact claim.

Keep future identity/business verification and evidence-reviewed statuses visually distinct from basic claim status.

## 7. Reusable design components

MVP component inventory:
- Public header and footer.
- Search input and search suggestions, if supported.
- Filter controls and active-filter chips.
- Professional profile card.
- Company profile card.
- Profile header.
- Specialization/service chips.
- Status label with explanatory tooltip or linked explanation.
- Contact/link list.
- Case-study/portfolio item.
- Submission form fields and grouped form sections.
- Form validation and submission confirmation.
- Empty state and no-results state.
- Pagination.
- Breadcrumbs where useful.
- Report/correction link.
- Consent and privacy notice.
- Loading, error, and unavailable states.

Design components to be consistent across professional and company experiences while allowing the two profile types to retain distinct fields and content.

## 8. Responsive behavior

Design mobile-first, then adapt for tablet and desktop.

### Mobile
- Compact header and simple navigation.
- Search remains prominent.
- Filters open in a usable drawer or expandable panel.
- Cards use a clear single-column layout.
- Avoid dense multi-column profile details.
- Keep important contact and submission actions easy to reach.
- Ensure forms are comfortable to complete on a phone.

### Tablet
- Use flexible card grids where space permits.
- Keep filter controls visible or easily accessible.
- Preserve readable line lengths and spacing.

### Desktop
- Use a clear content-width system.
- Directory pages may use a main results column with a filter sidebar.
- Profile pages should use a readable main column and optional supporting information column only when it improves scanning.
- Avoid excessive empty space or oversized hero sections.

All layouts must support keyboard navigation, visible focus states, readable contrast, and accessible form labels.

## 9. Content and microcopy principles

- Use clear, direct English.
- Prefer specific explanations over marketing claims.
- Avoid “best”, “top”, “leading”, “number one”, or “trusted expert” unless a published and approved methodology supports the claim.
- Explain the difference between submitted, claimed, checked, and verified information.
- Do not use fake testimonials, client logos, statistics, or placeholder rankings.
- Keep empty states helpful and honest.
- Use neutral wording for pending, declined, or unverified states.
- Allow Bangla names and Bangla-language portfolio links/content to display correctly.

## 10. Future-phase design reservations

These are not MVP screens or commitments. They are recorded to avoid design decisions that would make later phases unnecessarily difficult.

### Phase 2 — Trust and rankings
Later design work may add:
- Verification and evidence submission experiences.
- Evidence-review status and explanation.
- Individual and company ranking pages using separately approved methodologies.
- Score breakdowns, methodology notes, evaluation dates, and appeals.
- Moderator/editor dashboard for submissions, claims, evidence, rankings, and audit history.

Do not design final ranking cards or dashboard workflows until the scoring and moderation rules are approved.

### Phase 3 — Resources
Later design work may add:
- Resource index and topic categories.
- Article, interview, research, and guide templates.
- Editorial attribution, citations, update dates, and correction information.
- Event/seminar information where justified.

### Phase 4 — Community
Community is the final phase. Later design work may add:
- Member discussions and Q&A.
- Contribution and profile participation.
- Networking and member interaction.
- Reporting, moderation, safety, and dispute interfaces.

Do not include community feeds, discussion controls, messaging, or community moderation in the MVP prototype.

## 11. MVP design deliverables

The low-fidelity page layouts, sitemap, and core interaction flows are documented in [wireframes.md](./wireframes.md). Review that document alongside this specification before high-fidelity design begins.

The design phase should produce:
1. Confirmed MVP sitemap and navigation.
2. User-flow diagrams for discovery, profile viewing, submission, and claiming.
3. Low-fidelity wireframes for all MVP page types.
4. A reusable visual design system and component inventory.
5. High-fidelity desktop and mobile designs for the homepage, directories, profiles, submission, claim, and About / Transparency pages.
6. Key interaction states: default, hover/focus, loading, empty, validation error, pending, and confirmation.
7. Responsive behavior notes.
8. Accessibility and content-design review.
9. A prototype for the main visitor and listing-owner journeys.
10. Owner review and written design approval before frontend implementation.

## 12. Design review checklist

Before approving MVP design, confirm:
- [ ] The first impression clearly explains the directory's purpose.
- [ ] Professionals and companies are easy to distinguish.
- [ ] Search and filters are easy to find and use.
- [ ] Profile cards show useful facts without implying a ranking.
- [ ] Profile pages distinguish supplied information from reviewed information.
- [ ] Status labels are accurate, restrained, and explained.
- [ ] Submission and claim flows explain what happens next.
- [ ] Forms do not request unnecessary or sensitive information.
- [ ] No community or resources functionality is presented as MVP.
- [ ] No public ranking or numeric score is presented as live in MVP.
- [ ] Mobile layouts are complete and usable.
- [ ] Keyboard access, focus states, contrast, and form labels are addressed.
- [ ] Empty, error, pending, and confirmation states are designed.
- [ ] No fabricated profiles, testimonials, statistics, or client logos appear.
- [ ] The design is consistent with agent.md and moderatorguideline.md.

## 13. Decisions still open for owner approval

Selected working direction: light editorial directory, restrained navy/blue palette, accessible neutral surfaces, Inter/Manrope with Noto Sans Bengali, and a simple text wordmark until brand assets are approved.

The following details remain open for owner approval:
- Final logo, symbol, wordmark treatment, and tagline.
- Whether the public interface should remain light-only or later support a dark theme.
- Exact card density and directory layout after visual review.
- Final search and filter field priority.
- Exact MVP form fields and consent language.
- Whether profile images/logos are optional and what fallback style to use.
- Exact status vocabulary and visual treatment.
- Final page copy and homepage content order.

---

## 14. Authorization boundary

This document authorizes design planning only. It does not authorize:
- Frontend or backend coding.
- Application scaffolding or infrastructure configuration.
- Database or technology-stack selection.
- Real profile collection, scraping, publication, or outreach.
- Live identity verification or evidence collection.
- Ranking publication.
- Community or resource feature implementation.

Obtain explicit owner approval for a defined implementation scope before beginning development.


## 15. High-fidelity MVP visual specification

**Status:** Visual baseline approved by the owner on 10 December 2026; detailed page content and component specifications continue below.  
**Design mode:** Light editorial directory.  
**Reference baseline:** Navy-and-blue palette, neutral surfaces, clear typography, restrained component styling.  
**Scope:** Public-facing Phase 1 MVP only.

### 15.1 Design principles

- Prioritize clarity, credibility, and useful information over decoration.
- Use a consistent centered content grid and predictable spacing.
- Give search and discovery more visual weight than promotional content.
- Use navy for structure and typography; blue for primary actions and links.
- Use white cards on a pale neutral page background, with subtle borders rather than heavy shadows.
- Keep status indicators neutral and descriptive; do not make an unverified listing look endorsed.
- Avoid star ratings, numeric scores, ranking labels, follower counts, and fabricated social proof.
- Do not add community, resources, ranking, or dashboard UI to the MVP screens.

### 15.2 Working design tokens

| Token | Working value | Usage |
|---|---|---|
| Navy 900 | `#142B45` | Main headings, navigation text, footer |
| Blue 600 | `#2563EB` | Primary buttons, links, selected controls |
| Blue 700 | `#1D4ED8` | Hover/active primary actions |
| Page background | `#F1F5F9` | Main page canvas and alternate sections |
| Surface | `#FFFFFF` | Cards, forms, navigation surface |
| Text primary | `#172B3A` | Body text and important metadata |
| Text secondary | `#64748B` | Supporting text and labels |
| Border | `#E2E8F0` | Card edges, dividers, input boundaries |
| Focus | `#2563EB` | Visible keyboard focus ring |
| Success / warning / error | Accessible semantic tones | Only for actual system states, always paired with text |

Typography:
- Latin: Inter as the primary UI family; Manrope may be used for display headings if visual consistency is maintained.
- Bengali: Noto Sans Bengali.
- Body text: target 16px desktop and mobile, with comfortable line-height.
- Supporting metadata: generally no smaller than 13–14px.
- Use a restrained heading scale; avoid oversized marketing-style hero typography.

Spacing and shape:
- Use a consistent 4px base spacing scale.
- Main content maximum width: approximately 1200px, adjusted where long profile content needs a narrower reading measure.
- Card radius: 12–16px.
- Input and button radius: 8–10px.
- Borders: 1px neutral border; shadows should be subtle and reserved for elevated overlays.
- Button heights: target at least 44px for comfortable touch use.

### 15.3 Shared public shell

**Desktop**
- White header with text wordmark at left and compact navigation at right.
- Primary navigation links: Home, SEO Professionals, SEO Companies, About.
- “Submit a Listing” as the primary navigation action.
- “Claim a Profile” remains accessible as a secondary link or contextual action.
- Main content aligned to a centered grid with consistent gutters.
- Footer on a navy or very dark neutral surface, containing essential navigation, transparency, contact, and policy links only.

**Mobile**
- Compact header with wordmark and accessible menu control.
- Navigation opens as a simple vertical panel.
- Primary action remains easy to reach without crowding the header.
- Avoid adding a bottom navigation bar; this is a directory, not a social app.

### 15.4 Homepage high-fidelity layout

1. Header and navigation.
2. Hero on a white or very light neutral surface:
   - Eyebrow: “Bangladesh SEO Directory” or equivalent plain descriptor.
   - Main heading explains that visitors can discover SEO professionals and companies in Bangladesh.
   - One concise supporting paragraph explaining the directory's purpose and evidence-aware approach.
   - Prominent search field with a clear search action.
   - Two clear discovery links/cards: “Find SEO Professionals” and “Find SEO Companies”.
3. Short “How the directory works” section with three simple steps: discover, review profiles, contact providers.
4. A small directory preview only when approved real listings exist. Otherwise show a useful explanation and directory links, not empty placeholder cards.
5. Trust and transparency explanation with a link to the full policy.
6. Submit a Listing and Claim a Profile calls to action.
7. Footer.

Do not use invented counts such as “500+ experts”, fake testimonials, client logos, or “top-rated” labels.

### 15.5 Directory page layouts

**Desktop**
- Page heading and short explanatory copy.
- Search input across the top of the content area.
- Two-column layout: filter sidebar and results area.
- Results header shows the actual result count and a neutral sort control.
- Cards use a consistent compact editorial layout with name, headline/company descriptor, location, a few specializations, short summary, status if recorded, and “View profile”.
- Pagination below results.

**Mobile**
- Heading and search first.
- Filter button opens a drawer or expandable panel with applied-filter count.
- Active filters appear as removable chips.
- Single-column result cards.
- Sort control remains available without consuming excessive vertical space.

Filters must only be offered where the underlying data is collected consistently. Never show a filter that produces misleading or empty taxonomy values.

### 15.6 Profile page layouts

**Individual profile**
- Top profile panel: image/initials, name, professional headline, location, and factual status label.
- Main content column: overview, services, specializations, industries/markets, experience, portfolio/case studies, public contributions.
- Supporting panel: website and selected public contact links, plus last-updated information.
- On mobile, stack the supporting panel after the profile summary and before long-form details where appropriate.
- Use explicit attribution labels where needed, such as “Information provided by the professional”.

**Company profile**
- Top panel: logo/fallback, company name, location, website, and factual status label.
- Main content: overview, services, specializations, industries/markets, team details where approved, case studies.
- Supporting panel: public contact routes and last-updated information.
- Never imply that all employees, clients, projects, or claimed services have been independently verified.

### 15.7 Submission and claim screens

- Use a narrow centered form column with a clear page title, brief explanation, and progress/section cues only if the form is genuinely multi-step.
- Group fields into logical sections and show required/optional labels.
- Keep labels above fields; do not rely on placeholder text as the only label.
- Provide inline validation near the affected field and a concise summary for submission-level errors.
- Explain public visibility and consent before the final submit action.
- Confirmation state must say the request was received, not approved.
- Claim flow must state that profile control/representation is separate from SEO expertise or ranking.
- Do not add identity-document upload in MVP.

### 15.8 About / Transparency screen

- Editorial page layout with a clear title and readable content width.
- Use a contents list or section links only if the page becomes long.
- Explain directory purpose, listing review, claim meaning, status definitions, corrections, and editorial independence.
- Use compact neutral status examples to explain terms; do not present unapproved Phase 2 ranking methodology as active.

### 15.9 Component states and interaction treatment

Every interactive component must have:
- Default state.
- Hover state where relevant.
- Keyboard focus state with visible contrast.
- Disabled state when unavailable.
- Loading state for asynchronous actions.
- Error state with actionable explanation.
- Success/confirmation state only after the action is actually accepted.

Forms additionally require required/optional indicators, invalid input styling, field-level help, submission-level error handling, and a confirmation screen.

Status labels should be small, text-led, and neutral. Use color only as a secondary cue. “Claim pending” must not visually resemble “Claimed”; “Listed” must not resemble “Verified”.

### 15.10 Accessibility and responsive acceptance

- All pages usable at 320px viewport width without horizontal page scrolling.
- Touch targets should generally be at least 44 by 44px.
- All form fields have programmatic labels and clear instructions.
- Keyboard users can reach every interactive control in a logical order.
- Focus indicators remain visible against all surfaces.
- Text and control contrast meet WCAG 2.2 AA where applicable.
- Information is not communicated by color alone.
- Respect reduced-motion preferences; avoid unnecessary animation.
- Layouts remain usable at 200% zoom.
- Bengali names and text do not clip or break layout.

### 15.11 High-fidelity review sequence

Review in this order:
1. Homepage desktop and mobile.
2. Professional directory desktop and mobile.
3. Company directory desktop and mobile.
4. Individual profile desktop and mobile.
5. Company profile desktop and mobile.
6. Submit listing and claim flows, including errors and confirmations.
7. About / Transparency page.
8. Shared component states and accessibility pass.

The design is ready for owner review when all MVP screens, mobile adaptations, and key states are represented consistently. Frontend implementation still requires a separate explicit authorization.



## 16. Homepage visual baseline approval and component specification

**Approval record:** The owner approved the navy-and-blue editorial visual baseline and the refined homepage desktop/mobile concept on 10 December 2026. This approval covers the visual direction and homepage layout as a design baseline; it is not approval to begin frontend implementation or to publish unreviewed content.

### 16.1 Approved visual decisions

- Use the light editorial direction with navy and blue as the primary brand colors.
- Use a white header, restrained typography, pale neutral surfaces, subtle borders, and clear primary/secondary actions.
- Use a desktop horizontal navigation and a compact mobile header with an accessible menu.
- Use a two-column desktop hero with concise directory-focused copy and optional Bangladesh-relevant imagery; stack the hero vertically on mobile.
- Keep discovery paths for professionals and companies equally clear.
- Use service/expertise tiles as a secondary discovery route.
- Keep the listing submission and profile-claim actions visible without making them dominate the page.
- Keep the design calm and informational; avoid social-network patterns and promotional clutter.

### 16.2 Homepage component order

1. **Global header**
   - Text wordmark.
   - Links: Home, SEO Professionals, SEO Companies, About.
   - Search entry point where it does not duplicate the hero search.
   - “Submit a Listing” primary action.
   - “Claim a Profile” secondary action.
   - Mobile menu with keyboard and screen-reader support.

2. **Hero**
   - Eyebrow: “Bangladesh SEO Directory”.
   - Suggested headline: “Find SEO Professionals and Companies in Bangladesh”.
   - Supporting copy: “Discover SEO professionals and agencies in Bangladesh, compare their expertise, and connect with the right partner for your business.”
   - Primary action: “Find Professionals”.
   - Secondary action: “Find Companies”.
   - Optional contextual image. It must not obscure text, reduce contrast, or make the page feel like a tourism site.
   - The hero does not need a large global search field if the two clear discovery actions are retained; if search is included, it must search the actual supported directory fields.

3. **Directory explanation strip**
   - Four concise value statements, with no numerical claims:
     - “Curated Directory” — SEO professionals and companies in one place.
     - “Clear Listing Process” — submission and review steps are explained.
     - “Transparent Information” — profile information and its source are clearly labelled.
     - “Bangladesh Focused” — built around the local SEO and digital industry.
   - Do not say every profile is verified, every claim is approved, or every listing has been independently reviewed unless the relevant workflow actually establishes that fact.

4. **Explore by Expertise**
   - Display a compact set of supported categories, such as Technical SEO, Local SEO, E-commerce SEO, International SEO, Content SEO, and AI Search / GEO.
   - Each tile links to a working directory filter or a category page only when sufficient approved listings exist.
   - Do not display category counts unless generated from current published records.

5. **Listing-owner call to action**
   - Heading: “List Your Profile or Company”.
   - Short explanation of who can submit a listing.
   - Actions: “Submit a Listing” and “Claim Your Profile”.
   - Do not imply that submission guarantees publication or verification.

6. **How the directory works**
   - Step 1: Discover professionals or companies.
   - Step 2: Review profile details and understand what information is owner-provided or checked.
   - Step 3: Contact a provider using their chosen public contact method.
   - Do not claim a formal verification process is complete in MVP if only basic listing review is active.

7. **Transparency statement**
   - Concise explanation that listing inclusion is not a ranking or endorsement.
   - Link to About / Transparency for review, claim, correction, and status explanations.

8. **Footer**
   - Essential directory links, About / Transparency, contact route, and approved policy links.
   - No Resources or Community destinations in MVP.

### 16.3 Homepage content and data safeguards

- Do not show invented directory totals, profile counts, company counts, review counts, or user statistics.
- Do not show sample names, portraits, company logos, testimonials, client logos, case studies, or profile cards as if they were real listings.
- If the directory has no approved public profiles yet, replace featured-profile sections with a useful explanation and discovery links.
- Do not use “Verified Profiles”, “Verified Experts”, “Top SEO”, “Best”, or similar endorsement language as a generic homepage claim.
- Any future status shown on the homepage must be tied to an actual recorded status and linked to its plain-language explanation.
- Do not display star ratings, rank positions, public scores, or popularity indicators in MVP.
- Use authentic, properly licensed imagery or a neutral abstract visual; do not treat generated sample profile content as real directory data.

### 16.4 Desktop and mobile acceptance

**Desktop**
- The hero uses a balanced text/image composition with enough space for the heading and both discovery actions.
- The value strip is concise and does not resemble a fabricated KPI dashboard.
- Expertise tiles form a clean, responsive row or grid.
- Listing-owner actions are visible but secondary to visitor discovery.
- Sections use consistent content width and spacing.

**Mobile**
- Header, hero heading, supporting copy, and discovery actions appear in a clear vertical sequence.
- Primary and secondary actions are full-width or otherwise comfortably tappable.
- Hero image follows the actions or is cropped to a low-height supporting visual.
- Value statements wrap into a readable grid or stack; no horizontal scrolling.
- Expertise tiles use a two-column grid where space allows, otherwise a single column.
- Listing-owner actions remain visible and do not interrupt the main discovery journey.

### 16.5 Approval boundary and remaining review

The owner has approved the visual baseline, not every final word, image asset, category, or data field. Final copy, logo/wordmark, imagery licensing, exact category availability, and actual directory data remain subject to review. The next design task is to finalize the homepage content and component-level states, then apply the approved visual system to the remaining MVP screens.

