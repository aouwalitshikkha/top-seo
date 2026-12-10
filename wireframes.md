# Top SEO Bangladesh — MVP Low-Fidelity Wireframes

**Document type:** Low-fidelity page layouts and interaction flows  
**Status:** Proposed for owner review  
**Scope:** Phase 1 Directory MVP only  
**Related documents:** [agent.md](./agent.md) · [moderatorguideline.md](./moderatorguideline.md) · [designspec.md](./designspec.md)

---

## 1. Wireframe rules

These wireframes define content order, page structure, and key interactions. They are not final visual designs or implementation specifications.

- Use neutral grey boxes and text labels; do not finalize colors, icons, imagery, or brand assets here.
- Use realistic content lengths in later design work, but do not invent real people, companies, testimonials, statistics, or results.
- Use clearly marked fictional sample data only in prototype demonstrations.
- Keep the MVP focused on finding and evaluating directory listings.
- Do not include rankings, ranking scores, a resources hub, or community features.
- Keep professional and company page types distinct.
- Make all core journeys usable on mobile as well as desktop.

## 2. MVP sitemap

```mermaid
flowchart TD
    H[Home]
    H --> P[SEO Professionals]
    H --> C[SEO Companies]
    H --> S[Submit a Listing]
    H --> CL[Claim a Profile]
    H --> A[About / Transparency]
    P --> PP[Professional Profile]
    C --> CP[Company Profile]
    S --> ST{Listing type}
    ST --> SI[Individual submission]
    ST --> SC[Company submission]
    CL --> CF[Find existing profile]
    CF --> CR[Claim request]
```

The primary public navigation contains Home, SEO Professionals, SEO Companies, Submit a Listing, Claim a Profile, and About / Transparency. Categories and locations are filters or contextual links, not mandatory top-level navigation items.

## 3. Shared desktop shell

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ TOP SEO BANGLADESH     Professionals  Companies  Submit  Claim  About   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│                         PAGE CONTENT                                   │
│                                                                         │
├─────────────────────────────────────────────────────────────────────────┤
│ About / Transparency | Policies | Contact | Correction request         │
└─────────────────────────────────────────────────────────────────────────┘
```

Header behavior:
- Wordmark links to Home.
- Navigation links lead only to live MVP pages.
- Submit and Claim remain easy to locate without overpowering discovery.
- On narrow screens, collapse navigation into an accessible menu.
- No Rankings, Resources, or Community menu item in MVP.

## 4. Homepage wireframe

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ HEADER: Wordmark | Professionals | Companies | Submit | Claim | About   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Find SEO professionals and companies in Bangladesh                    │
│  A clear, independent directory to explore SEO expertise.              │
│                                                                         │
│  [ Search by name, service, specialization or location          ][Go]  │
│                                                                         │
│  [ Browse Professionals ]              [ Browse Companies ]            │
│                                                                         │
├─────────────────────────────────────────────────────────────────────────┤
│  EXPLORE THE DIRECTORY                                                  │
│  ┌────────────────────────────┐  ┌────────────────────────────┐         │
│  │ SEO PROFESSIONALS          │  │ SEO COMPANIES              │         │
│  │ Short explanation          │  │ Short explanation          │         │
│  │ [Explore professionals]    │  │ [Explore companies]        │         │
│  └────────────────────────────┘  └────────────────────────────┘         │
├─────────────────────────────────────────────────────────────────────────┤
│  DIRECTORY PROFILES (only if approved listings exist)                   │
│  [Profile card]       [Profile card]       [Profile card]               │
├─────────────────────────────────────────────────────────────────────────┤
│  HOW THE DIRECTORY WORKS                                                │
│  1. Discover listings  2. Review profile information  3. Contact direct │
│  Short explanation of listing and claim labels.                         │
├─────────────────────────────────────────────────────────────────────────┤
│  ARE YOU AN SEO PROFESSIONAL OR COMPANY?                                │
│  [Submit a listing]                         [Claim an existing profile] │
├─────────────────────────────────────────────────────────────────────────┤
│  TRANSPARENCY: Independent directory • Clear status meanings            │
│  [About / Transparency]                                                 │
├─────────────────────────────────────────────────────────────────────────┤
│  FOOTER                                                                  │
└─────────────────────────────────────────────────────────────────────────┘
```

### Homepage behavior
- Search submits to the relevant directory/search results view.
- Browse Professionals and Browse Companies open their respective directories.
- Profile cards appear only when there are approved public listings.
- If there are not enough listings, omit the profile row rather than showing empty placeholders.
- No ranking sections, “top SEO” lists, community previews, resource teasers, or fabricated counters.

### Mobile stacking order
1. Compact header.
2. Headline and short description.
3. Search field and search action.
4. Two directory entry cards stacked vertically.
5. Approved profile cards, if available.
6. How it works.
7. Submit and claim actions.
8. Transparency link and footer.

## 5. SEO Professionals directory

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ SEO Professionals                                                       │
│ Browse individual SEO professionals based in Bangladesh.               │
│ [ Search professionals by name, service or skill                 ][Go] │
├───────────────────────┬─────────────────────────────────────────────────┤
│ FILTERS               │  Results: [actual count]                        │
│                       │  Sort: [Name v] [Recently updated v]            │
│ Location              │                                                 │
│ [Select location]     │  ┌───────────────────────────────────────────┐  │
│                       │  │ [Photo] Name                              │  │
│ Specialization        │  │         Professional headline              │  │
│ [ ] Technical SEO     │  │         Location                            │  │
│ [ ] Local SEO         │  │         Short profile summary                │  │
│ [ ] E-commerce SEO    │  │         [Specialization] [Specialization]   │  │
│                       │  │         [Status explanation] [View profile] │  │
│ Services              │  └───────────────────────────────────────────┘  │
│ [Select services]     │                                                 │
│                       │  ┌───────────────────────────────────────────┐  │
│ Industry              │  │ [Photo] Name ...                          │  │
│ [Select industry]     │  └───────────────────────────────────────────┘  │
│                       │                                                 │
│ Experience            │  [Previous]  Page 1 of N  [Next]                │
│ [Select range]        │                                                 │
│                       │                                                 │
│ [Apply filters]       │                                                 │
│ [Reset filters]       │                                                 │
└───────────────────────┴─────────────────────────────────────────────────┘
```

### Interactions and states
- Search and filters update the result set and visible result count.
- Active filters are shown as removable chips above results.
- Sort choices must not imply a quality ranking. MVP options: name and recently updated.
- Empty state: “No professionals match these filters.” Include Reset filters and a route to browse all professionals.
- A temporary loading state should preserve the page structure and announce that results are loading.
- If a filter has no reliable data, do not expose it merely to make the filter panel look complete.

### Mobile
- Search appears before filters.
- Filters open in a labelled drawer or expandable panel.
- Show active-filter count and selected chips.
- One profile card per row.
- Keep result count and sort control visible without crowding.

## 6. SEO Companies directory

Use the same overall directory structure as the professional directory, with company-specific filters and card content.

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ SEO Companies                                                           │
│ Explore SEO companies operating from Bangladesh.                        │
│ [ Search companies by name, service or industry                   ][Go]│
├───────────────────────┬─────────────────────────────────────────────────┤
│ FILTERS               │  Results: [actual count]                        │
│                       │  Sort: [Company name v] [Recently updated v]    │
│ Location              │                                                 │
│ [Select location]     │  ┌───────────────────────────────────────────┐  │
│                       │  │ [Logo] Company name                        │  │
│ Services              │  │        Location                             │  │
│ [Select services]     │  │        Short company description            │  │
│                       │  │        [SEO service] [Specialization]       │  │
│ Specialization        │  │        [Status explanation] [View company]   │  │
│ [Select]              │  └───────────────────────────────────────────┘  │
│                       │                                                 │
│ Industries            │  ┌───────────────────────────────────────────┐  │
│ [Select industries]   │  │ [Logo] Company name ...                    │  │
│                       │  └───────────────────────────────────────────┘  │
│ Markets served        │                                                 │
│ [Select markets]      │  [Previous]  Page 1 of N  [Next]                │
│                       │                                                 │
│ [Apply filters]       │                                                 │
│ [Reset filters]       │                                                 │
└───────────────────────┴─────────────────────────────────────────────────┘
```

Do not show star ratings, review counts, team-size comparisons, rank positions, or paid placement as a quality signal.

## 7. Individual professional profile

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ [Profile image]  Full Name                                               │
│                  Professional headline                                  │
│                  Location                                               │
│                  [Accurate status label + What this means]              │
│                  [Website] [LinkedIn] [Contact, if selected for public]  │
├─────────────────────────────────────────────────────────────────────────┤
│ MAIN CONTENT                                      │ OPTIONAL SIDEBAR    │
│                                                   ┌───────────────────┐ │
│ About                                              │ Key information   │ │
│ Short biography                                    │ Location          │ │
│                                                   │ Specializations  │ │
│ Specializations                                    │ Services          │ │
│ [Technical SEO] [Local SEO] ...                    │ Markets served    │ │
│                                                   └───────────────────┘ │
│ Services                                                                  │
│ Clear list of services                                                   │
│                                                                           │
│ Industries and markets served                                             │
│                                                                           │
│ Experience and work history                                               │
│ Only supplied and appropriately labelled information                     │
│                                                                           │
│ Portfolio and case studies                                                │
│ [Case study title / short context / source link]                          │
│                                                                           │
│ Articles, talks, teaching or contributions                                │
│ Only where supported by public links                                      │
│                                                                           │
│ Last updated / reviewed: [date, if available]                             │
│ [Report an issue] [Request a correction]                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                  │
└─────────────────────────────────────────────────────────────────────────┘
```

Rules:
- The primary column carries the professional story; the sidebar is supplementary and may move below the content on mobile.
- Status label must open a clear explanation.
- Clearly distinguish professional-provided information from information independently reviewed.
- Do not display a score, rank, rating, review count, or “top professional” badge.

## 8. Company profile

### Desktop

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ [Company logo] Company Name                                              │
│                Location / Bangladesh operating base                      │
│                [Accurate business/listing status + explanation]          │
│                [Official website] [Public contact links]                 │
├─────────────────────────────────────────────────────────────────────────┤
│ Company overview                                                         │
│ Company-provided description                                             │
│                                                                           │
│ SEO services and specializations                                         │
│ [Technical SEO] [E-commerce SEO] ...                                     │
│                                                                           │
│ Industries and markets served                                             │
│                                                                           │
│ Team information                                                         │
│ Only when supplied and appropriate to publish                            │
│                                                                           │
│ Portfolio and case studies                                                │
│ [Case study title / scope / source link]                                  │
│                                                                           │
│ Last updated / reviewed: [date, if available]                             │
│ [Report an issue] [Request a correction]                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                  │
└─────────────────────────────────────────────────────────────────────────┘
```

Do not imply that every team member, service, client, or result has been independently verified. No ranking score or company position in MVP.

## 9. Submit a Listing flow

### Flow

```mermaid
flowchart TD
    A[Submit a Listing page] --> B{Choose listing type}
    B --> C[Individual professional form]
    B --> D[SEO company form]
    C --> E[Review public information and consent]
    D --> E
    E --> F{Form valid?}
    F -->|No| G[Show field-level errors]
    G --> C
    F -->|Yes| H[Submission received]
    H --> I[Pending review explanation]
```

### Step 1 — Choose listing type

```text
┌───────────────────────────────────────────────────────────────┐
│ Submit a Listing                                               │
│ Add an SEO professional or SEO company to the directory.      │
│                                                               │
│ ┌────────────────────────────┐ ┌────────────────────────────┐ │
│ │ Individual professional    │ │ SEO company                │ │
│ │ For a person offering SEO  │ │ For an SEO business        │ │
│ │ services or expertise.     │ │ operating in Bangladesh.   │ │
│ │ [Continue]                 │ │ [Continue]                 │ │
│ └────────────────────────────┘ └────────────────────────────┘ │
│                                                               │
│ Explain review and publication process.                       │
└───────────────────────────────────────────────────────────────┘
```

### Step 2A — Individual form structure

```text
┌───────────────────────────────────────────────────────────────┐
│ Individual professional listing                               │
│                                                               │
│ BASIC INFORMATION                                             │
│ Full name *                 [____________________________]    │
│ Professional headline       [____________________________]    │
│ Location in Bangladesh *    [____________________________]    │
│ Short biography *           [____________________________]    │
│                                                               │
│ SEO PROFILE                                                   │
│ Specializations *           [Select one or more__________]    │
│ Services offered            [____________________________]    │
│ Industries served           [____________________________]    │
│ Markets served              [____________________________]    │
│ Experience                  [Select / enter range________]    │
│                                                               │
│ PUBLIC LINKS                                                  │
│ Website                     [____________________________]    │
│ LinkedIn                    [____________________________]    │
│ Portfolio / case studies    [____________________________]    │
│                                                               │
│ CONTACT AND CONSENT                                            │
│ Public contact preference   [____________________________]    │
│ [ ] I agree to the listing terms and public display notice.    │
│ [ ] I confirm the information is accurate to the best of me.  │
│                                                               │
│ [Review submission]                                            │
└───────────────────────────────────────────────────────────────┘
```

### Step 2B — Company form structure

```text
┌───────────────────────────────────────────────────────────────┐
│ SEO company listing                                           │
│                                                               │
│ COMPANY INFORMATION                                           │
│ Company name *              [____________________________]    │
│ Official website *          [____________________________]    │
│ Bangladesh location *       [____________________________]    │
│ Company description *       [____________________________]    │
│ Founded year                [____________]                    │
│ Team-size range             [Select / optional___________]    │
│                                                               │
│ SERVICES AND MARKETS                                           │
│ SEO services *              [Select one or more__________]    │
│ Specializations             [Select one or more__________]    │
│ Industries served           [____________________________]    │
│ Markets served              [____________________________]    │
│                                                               │
│ PUBLIC LINKS AND CONTACT                                       │
│ LinkedIn / business profile  [____________________________]    │
│ Portfolio / case studies     [____________________________]    │
│ Public contact preference    [____________________________]    │
│                                                               │
│ [ ] I am authorized to submit this company information.       │
│ [ ] I agree to the listing terms and public display notice.   │
│                                                               │
│ [Review submission]                                            │
└───────────────────────────────────────────────────────────────┘
```

These field groups are a wireframe proposal, not a final approved data-collection policy. Required fields, consent wording, validation, and retention must be reviewed before implementation. Do not request NID/passport details, confidential client files, or sensitive identity evidence in these forms.

### Step 3 — Review and confirmation

Before final submission, show:
- A readable summary of the information that may be published.
- Which fields are public.
- Consent and accuracy confirmations.
- Edit/back action.
- Final submit action.

After submission, show a confirmation page:
- “Your listing submission has been received.”
- A neutral “Pending review” state.
- What happens next and how the user can request a correction.
- Do not say “approved”, “verified”, or “published” until those actions actually occur.

## 10. Claim a Profile flow

### Flow

```mermaid
flowchart TD
    A[Claim a Profile page] --> B[Search for existing profile]
    B --> C{Correct profile found?}
    C -->|No| D[Offer Submit a Listing route]
    C -->|Yes| E[Select profile]
    E --> F[Explain claim and proof requirements]
    F --> G[Submit claim request]
    G --> H[Claim pending review]
    H --> I[Decision and next steps]
```

### Claim page

```text
┌───────────────────────────────────────────────────────────────┐
│ Claim a Profile                                                │
│ Claiming requests control of an existing directory record.    │
│ It does not certify SEO skill or guarantee a ranking.         │
│                                                               │
│ Find your profile                                              │
│ [Search name or company name____________________________]      │
│ [Search]                                                       │
│                                                               │
│ Matching profiles                                              │
│ [Profile result: Name / type / location] [Select]              │
│                                                               │
│ If you cannot find the profile: [Submit a new listing]        │
└───────────────────────────────────────────────────────────────┘
```

### Claim request form and confirmation

After selecting a profile:
- Show the selected profile so the claimant can confirm it is correct.
- Ask for claimant name and a contact channel.
- Ask the claimant to explain their relationship to the individual or company.
- Use only the proof method approved for the MVP.
- Do not introduce document upload or sensitive identity collection without an approved secure process.
- Explain that the request is pending and does not change the public profile immediately.

## 11. About / Transparency page

```text
┌───────────────────────────────────────────────────────────────┐
│ About Top SEO Bangladesh                                       │
│ What the directory is, who it serves, and its Bangladesh focus│
│                                                               │
│ OUR PURPOSE                                                    │
│ Short, factual explanation                                     │
│                                                               │
│ HOW THE DIRECTORY WORKS                                        │
│ Listing → Review → Publication → Correction                    │
│                                                               │
│ WHAT STATUS LABELS MEAN                                        │
│ Listed / Claimed / Unverified / Claim pending                  │
│ Each with a plain-language explanation                         │
│                                                               │
│ WHAT WE CHECK — AND WHAT WE DO NOT CLAIM                       │
│ Clear limitations; no implied expertise certification         │
│                                                               │
│ INDEPENDENCE AND PAID PROMOTION                                │
│ Explain separation of commercial promotion and editorial      │
│ decisions.                                                     │
│                                                               │
│ CORRECTIONS AND REPORTS                                        │
│ [Request a correction] [Report an issue]                       │
└───────────────────────────────────────────────────────────────┘
```

Do not publish provisional ranking weights here as an active ranking methodology. Rankings are a Phase 2 feature and require separate approval.

## 12. Shared interaction states

Design the following states for relevant pages and components:

| State | Expected treatment |
|---|---|
| Default | Clear labels, visible actions, readable content |
| Hover | Subtle feedback; never the only way to reveal information |
| Keyboard focus | Strong visible focus indicator |
| Loading | Preserve layout and communicate that work is in progress |
| Empty search | Explain no matches and offer reset/browse-all action |
| No approved listings | Explain that no public listings are currently available; do not invent content |
| Validation error | Field-level message plus clear summary where needed |
| Submission received | Confirmation and next-step explanation |
| Claim pending | Neutral status; no implication of approval |
| Unavailable profile | Explain unavailable state and provide a report/correction route |
| Error | Human-readable message and safe retry route |

## 13. Responsive wireframe rules

### Mobile
- Single-column page layout.
- Compact header with accessible menu.
- Search input full width.
- Filters in a drawer or disclosure panel, with selected filters summarized.
- Profile cards stacked vertically.
- Profile sidebars become sections in the main content flow.
- Forms use one field per row with comfortable tap targets.
- Avoid sticky elements that obscure content or actions.

### Tablet
- Two-column cards only where there is sufficient width.
- Filters may be a top panel or a narrow side panel.
- Maintain readable content widths.

### Desktop
- Directory filters may occupy a left sidebar.
- Results use the remaining content width.
- Profile content may use a main column and a modest supporting column.
- Forms use a readable maximum width and clear sections.

## 14. Content and sample-data rules

- Use placeholder labels such as “Sample Professional” only in internal mockups.
- Never publish prototype sample data to the real directory.
- Do not use real people's images or company logos without permission.
- Do not fabricate case studies, traffic growth, client names, testimonials, review counts, or credentials.
- Use “Not provided” or omit optional fields instead of inventing values.
- Avoid fake ranking badges and star ratings.
- Use Bangla names and text samples in visual QA to ensure correct font and line wrapping, without assuming the sample belongs to a real person.

## 15. Wireframe review checklist

- [ ] Homepage clearly directs visitors to professional or company discovery.
- [ ] Directory pages make search and filters easy to use.
- [ ] Professional and company cards show distinct, relevant information.
- [ ] Profile pages prioritize useful information and avoid unsupported claims.
- [ ] Status labels have clear explanations.
- [ ] Submission forms show public-display and consent information.
- [ ] Claim flow explains that a claim is not an expertise endorsement.
- [ ] No insecure identity-document upload is proposed.
- [ ] Empty, loading, error, pending, and confirmation states are covered.
- [ ] Mobile layout is defined for every MVP page type.
- [ ] No rankings, resources hub, or community UI appears in MVP.
- [ ] All prototype content is clearly fictional or owner-approved.

## 16. Next design activity

After owner review of these low-fidelity wireframes:
1. Resolve structural feedback and confirm the MVP page flows.
2. Confirm exact form fields and public/private field rules.
3. Confirm the visual identity direction and basic design tokens.
4. Produce high-fidelity desktop and mobile designs.
5. Review accessibility, content clarity, and responsive behavior.
6. Obtain written design approval before any frontend implementation.

**Authorization boundary:** This document is a planning artifact. It does not authorize application code, live data collection, public listing publication, or deployment.
