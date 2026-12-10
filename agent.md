# TOP SEO BANGLADESH — Agent Instructions, Strategy & Requirements

## 1. Project status and authorization

**Project:** Top SEO Bangladesh  
**Repository:** `aouwalitshikkha/top-seo`  
**Visibility:** Private  
**Default branch:** `main`

**Current phase: Strategy and requirements only.**

The owner has approved preparing the project strategy and requirements and updating this file. This approval does **not** authorize implementation.

Do not:
- Write application code or create application scaffolding.
- Choose or configure a technology stack, hosting provider, database, framework, or infrastructure.
- Install dependencies or create deployment workflows.
- Import, scrape, or publish real people's or companies' personal/business data.
- Create public listings, contact people, send invitations, or make claims on behalf of listed parties.
- Create GitHub issues, milestones, project boards, or additional planning documents unless separately requested.
- Start implementation until the owner explicitly approves a defined implementation scope.

When the owner approves a later phase, work only within that scope. Ask one focused question if a blocking decision remains unresolved.

## 2. Approved project direction

The following decisions were explicitly selected by the owner:

| Decision | Approved direction |
|---|---|
| Purpose | Hybrid: directory, rankings, and professional community/network |
| Audience | Both businesses looking to hire SEO expertise and SEO professionals seeking visibility and professional recognition |
| Listing scope | Both individual SEO professionals and SEO companies |
| Geographic scope | Bangladesh-based individuals and companies |
| Initial language | English |

These are approved product-direction decisions. They should not be silently changed.

### 2.1 Product vision

Build a credible, useful, independent directory of SEO professionals and SEO companies based in Bangladesh. Help businesses discover and evaluate SEO expertise, while giving professionals and agencies a structured way to present their capabilities, experience, work, and professional presence.

Over time, the product may also become a source of transparent editorial rankings, industry information, and professional networking.

### 2.2 Positioning

Position Top SEO Bangladesh as an evidence-led industry directory, not merely a collection of SEO landing pages or a pay-to-rank marketplace.

Trust, profile accuracy, useful discovery, fair treatment, transparent ranking methodology, and clear separation of advertising from editorial judgment are core product principles.

Do not claim that the directory represents every SEO professional or company in Bangladesh unless coverage can be demonstrated.

## 3. Audiences and their needs

### 3.1 Businesses and organizations seeking SEO services

They need to:
- Discover relevant individual consultants and SEO companies.
- Filter by location, specialization, industry experience, and service type.
- Understand what a provider actually does.
- Review credible portfolios, case studies, experience, and public professional information.
- Compare providers without misleading or unverifiable claims.
- Contact a provider through contact details or links the provider has chosen to publish.

### 3.2 Individual SEO professionals

They need to:
- Submit or claim a professional profile.
- Describe their specializations, experience, services, industries, and target markets.
- Link to their website, portfolio, LinkedIn, published work, and case studies.
- Correct profile information and request verification.
- Understand listing, verification, ranking, and moderation rules.
- Build professional visibility without having to purchase a ranking.

### 3.3 SEO companies and agencies

They need to:
- Submit or claim a company profile.
- Explain services, team capabilities, industries, locations, and markets served.
- Link to their official website and public business profiles.
- Present evidence-backed case studies and portfolio work.
- Correct company information and request business verification.
- Understand the difference between a normal listing and paid promotion.

## 4. Directory scope and information architecture

The directory has two primary listing types. Keep them distinct in the product, data model, submission process, profile layout, and evaluation criteria.

### 4.1 Individual SEO professional listings

A professional profile may include:
- Full professional name.
- Profile image, where supplied and authorized.
- Professional headline or designation.
- Bangladesh location (city/area where appropriate).
- Short professional biography.
- Years or range of experience, with the basis made clear.
- SEO specializations.
- Services offered.
- Industries and business types served.
- Markets served (for example, Bangladesh, UK, or USA).
- Official website and portfolio links.
- LinkedIn and other relevant public professional links.
- Case studies, published work, and speaking or teaching experience where evidence is available.
- Profile status, verification status, and last-reviewed date.
- Contact methods the professional has explicitly chosen to make public.

Do not infer experience, client results, qualifications, or employment history from a name or social profile.

### 4.2 SEO company listings

A company profile may include:
- Company or trading name.
- Logo and other authorized brand assets.
- Official website.
- Headquarters and Bangladesh operating locations.
- Founded year, only when supported.
- Team-size range, only when supported or company-declared and labelled accordingly.
- Company description.
- SEO services and specializations.
- Industries served.
- Markets served.
- Public business and social profiles.
- Portfolio and case studies with source links.
- Public contact channels selected by the company.
- Profile status, verification status, and last-reviewed date.

Do not classify a general digital marketing agency as an SEO company solely because it mentions SEO. Require evidence that SEO is a meaningful service.

### 4.3 Suggested top-level navigation

- Home
- SEO Professionals
- SEO Companies
- Rankings
- Categories
- Locations
- Resources
- Community (future capability)
- Submit a Listing
- Claim a Profile
- About
- Verification Policy
- Ranking Methodology

Navigation and page availability must follow the approved release scope; this list is a product proposal, not an instruction to build every section in the first release.

### 4.4 Suggested specialization taxonomy

Potential professional and company specializations:
- Technical SEO
- Local SEO
- E-commerce SEO
- International SEO
- Enterprise SEO
- Programmatic SEO
- Content SEO
- Link Building
- Semantic SEO
- SEO Auditing
- Analytics and Measurement
- AI Search / Generative Engine Optimization (GEO)

Use controlled categories and clear definitions. Avoid creating near-duplicate categories for minor wording differences. Allow more than one relevant specialization per listing.

### 4.5 Locations

Potential location filters include Dhaka, Chattogram, Sylhet, Khulna, Rajshahi, Cumilla, and other Bangladesh locations as supported by real listings.

Only publish a location page when it contains useful, sufficiently distinct information and actual relevant listings. Do not generate thin location pages simply to target city keywords.

## 5. Core product capabilities

The following are requirements for product planning. They do not authorize implementation.

### 5.1 Directory discovery
- Separate browse/search experiences for professionals and companies.
- Search by name and relevant profile fields.
- Filters for location, specialization, service, industry, and other useful attributes.
- Clear listing summaries and profile detail pages.
- Useful empty states and clear explanations of filters.
- No fabricated ratings, review counts, ranking positions, or verification labels.

### 5.2 Profile submission and ownership
- Submission flow for a new professional or company listing.
- Profile-claim flow for an existing researched listing.
- A way for owners to propose corrections and updates.
- Review and approval before submitted changes become public.
- Clear indication of which fields are owner-provided and which have been independently checked.
- A way to request removal or report inaccurate, abusive, or unauthorized information.

### 5.3 Verification
Use explicit, understandable verification levels. At minimum, distinguish:
- **Unverified:** listed, but identity/business details have not been independently checked.
- **Claimed:** a person or authorized company representative has demonstrated control of the profile or an associated channel; this does not mean all claims are verified.
- **Identity verified / Business verified:** the relevant identity or business evidence has been reviewed under a documented policy.
- **Evidence reviewed:** specified portfolio or case-study evidence has been checked; this is not a guarantee of results or quality.

Do not use a single badge in a way that implies all claims, skills, outcomes, or quality have been certified. Explain exactly what each status means, what evidence is accepted, who reviewed it, and when it was last reviewed.

Do not collect more identity documents or personal data than is necessary. Define retention, access, deletion, and security rules before collecting sensitive documents.

### 5.4 Editorial rankings
Rankings are an editorial feature, not the directory's default sort order.

Potential ranking pages include:
- Top SEO Professionals in Bangladesh.
- Top SEO Companies in Bangladesh.
- Best Technical SEO Consultants in Bangladesh.
- Best Local SEO Agencies in Bangladesh.
- Other narrowly defined lists where sufficient evidence exists.

Before publishing a ranking:
- Define its purpose, eligibility, geographic scope, evaluation period, and methodology.
- Publish the criteria, weights (if a weighted score is used), evidence expectations, and limitations.
- Apply criteria consistently to comparable candidates.
- Keep individual and company evaluation criteria distinct.
- Record sources, research date, reviewer notes, and any conflicts of interest.
- Provide a correction or appeal channel.
- Revisit rankings periodically and show the review date.
- Do not imply that a ranking is objective or exhaustive when editorial judgment is involved.
- Never sell or guarantee an editorial position.

A possible evaluation framework for later validation is:
- Demonstrated expertise and specialization: 25%.
- Verified experience and relevant projects: 20%.
- Case studies and supporting evidence: 20%.
- Professional or business reputation: 15%.
- Industry specialization and relevance: 10%.
- Public professional presence and transparency: 10%.

These weights are **provisional recommendations only**. They are not approved as a final scoring formula. Validate the criteria, feasibility, fairness, and evidence requirements before using them publicly. Do not assign numeric scores where evidence is insufficient.

### 5.5 Community and professional network
The hybrid vision may include professional contributions, educational resources, discussions, interviews, events, and knowledge sharing.

Community features are not automatically part of the first release. Before enabling user-generated content, define:
- Who can participate and under what account rules.
- Moderation and reporting processes.
- Rules against spam, fake credentials, undisclosed promotion, harassment, and manipulated reviews.
- Privacy and consent requirements.
- How conflicts of interest and commercial relationships are disclosed.

Do not launch public reviews or ratings without a clear moderation, authenticity, dispute, and anti-manipulation policy.

### 5.6 Resources and industry information
Potential resources include Bangladesh SEO market explainers, interviews, research, practical guides, and directory methodology updates. Publish only original or properly sourced material. Clearly distinguish research findings, estimates, opinions, and sponsored content.

## 6. Trust, editorial independence, and commercial rules

1. Free inclusion and paid promotion must be separate concepts.
2. Payment must not automatically grant verification or improve an editorial ranking.
3. Clearly label sponsored, featured, or promoted placements.
4. Publish eligibility, verification, correction, removal, and ranking policies.
5. Do not publish fake reviews, fabricated client logos, invented case studies, or unsubstantiated performance claims.
6. Do not guarantee rankings, traffic, leads, revenue, or search-engine outcomes.
7. Do not make defamatory or unsupported negative claims about a person or company.
8. Provide a clear correction, complaint, and appeal process.
9. Keep an audit trail for significant verification and editorial ranking decisions.
10. Disclose relevant commercial relationships and conflicts of interest.

Possible future revenue models include premium profile features, clearly labelled featured placements, advertising, and industry reports. These are options for later business-model approval, not commitments or first-release requirements.

## 7. Data quality, privacy, and safety requirements

- Record the source and date for researched listing information.
- Distinguish owner-submitted information from independently verified information.
- Track profile status and last-reviewed date.
- Provide correction, claim, and removal request mechanisms.
- Collect only data necessary for the stated directory purpose.
- Obtain permission before publishing non-public contact details, photographs, or submitted materials.
- Do not expose private email addresses, phone numbers, identity documents, or internal moderation notes.
- Define access controls and retention periods for verification evidence.
- Protect accounts, submissions, and administrative functions against unauthorized access and abuse.
- Establish a process for handling impersonation, fraudulent listings, malicious links, and misleading claims.
- Do not scrape sites or platforms in ways that violate applicable terms, privacy expectations, or law.

## 8. Search and content quality requirements

Search visibility matters, but it must follow a useful product rather than drive thin or duplicated pages.

- Give each valuable profile a clear, descriptive, stable URL.
- Use distinct page purposes for professional profiles, company profiles, category pages, location pages, and editorial rankings.
- Create unique profile content; do not publish templated biographies that add no value.
- Use accurate titles, headings, descriptions, canonical URLs, and internal links.
- Add structured data only when the page visibly supports the marked-up facts and the chosen schema is appropriate.
- Do not use review, rating, or award markup for unsupported or self-serving claims.
- Manage profile changes, removals, duplicates, and unavailable pages with appropriate redirects or status responses.
- Prevent low-quality search/filter combinations from creating uncontrolled indexable URL spaces.
- Avoid doorway pages, keyword stuffing, mass-generated city pages, link schemes, and other search spam.
- Make pages accessible, mobile-friendly, fast, secure, and understandable.
- Measure crawl/indexing health and user outcomes; do not treat indexing or ranking as guaranteed.
- Treat AI search visibility as a possible future research area, not a promise or substitute for useful directory information.

## 9. Proposed delivery phases

These phases are a recommended sequence, subject to owner approval.

### Phase 0 — Product definition and validation
- Confirm the value proposition and directory eligibility.
- Validate demand with businesses and SEO professionals.
- Finalize taxonomy and geographic coverage.
- Define submission, claim, verification, privacy, correction, and removal policies.
- Decide whether initial listings are manually curated, self-submitted, or both.
- Validate ranking methodology before publishing rankings.
- Decide the minimum viable release and success measures.

### Phase 1 — Directory MVP
Potential scope:
- Separate professional and company listing types.
- Public profile pages.
- Browse, search, and useful filters.
- Submission and admin review.
- Basic claim and correction requests.
- Clear listing and verification statuses.
- Core policy and methodology pages.
- Basic analytics and operational monitoring.

### Phase 2 — Trust and editorial rankings
- More complete verification workflows.
- Evidence-backed case studies.
- Editorial ranking pages with published methodology.
- Review dates, correction/appeal workflow, and ranking history where useful.

### Phase 3 — Community and growth
- Professional contributions and community features.
- Interviews, resources, and industry research.
- Optional commercial features with clear sponsorship labels.
- Additional discovery features based on measured user needs.

Do not assume all proposed capabilities belong in the MVP. Prioritize a small, trustworthy directory before adding complex community or monetization features.

## 10. Proposed MVP acceptance criteria

A future MVP should not be considered ready until the approved scope demonstrates that:

- A visitor can distinguish professionals from companies.
- A visitor can find relevant listings using search and useful filters.
- Each public profile clearly identifies its listing type and provides meaningful, non-misleading information.
- Listing status and verification meaning are visible and understandable.
- A person or authorized representative can submit a listing or claim a profile.
- Submissions and edits are reviewed before publication.
- Users can report inaccurate information and request corrections or removal.
- Administrative users can review, approve, reject, and update submissions with an audit trail.
- Private verification evidence and non-public personal data are not exposed.
- Sponsored placements, if enabled, are clearly distinguished from organic directory results and editorial rankings.
- Editorial rankings, if included, have a published methodology and supporting evidence.
- Important pages are accessible, mobile-usable, secure, and technically testable.
- The project has documented tests for its critical workflows before launch.

These criteria must be narrowed and made testable against the final approved MVP scope before implementation.

## 11. Measurement and success

Define a baseline before setting numerical targets. Potential measures include:
- Number of complete, eligible professional profiles.
- Number of complete, eligible company profiles.
- Share of listings with current source/review dates.
- Share of claimed and verified profiles, reported separately.
- Search-to-profile-view and profile-to-contact engagement.
- Listing submission completion and approval rates.
- Correction and removal request handling time.
- Search/filter usefulness and zero-result rate.
- Organic landing-page quality and qualified referral activity.
- User feedback from both businesses and listed professionals.

Do not optimize for listing volume alone. Accuracy, usefulness, and trust are more important than a large count of weak profiles.

## 12. Decisions still requiring owner approval

Do not silently decide these items:
- Final domain/brand presentation and tagline.
- Whether the directory is strictly limited to Bangladesh-based providers or also includes foreign providers serving Bangladeshi clients. Current approved scope is Bangladesh-based individuals and companies.
- Exact listing eligibility and minimum evidence.
- Whether anonymous browsing is allowed and whether accounts are required for submissions, claims, or community participation.
- Final verification levels and acceptable evidence.
- Final ranking criteria, scoring weights, review cadence, and appeals.
- Whether public reviews or ratings will exist.
- MVP feature boundary and launch criteria.
- Business model, pricing, advertising, and premium features.
- Technology stack, architecture, hosting, and deployment.
- Legal/privacy requirements and document-retention policy.
- Initial research/list-building process and launch coverage target.

## 13. Working and research standards

1. Follow the owner's approved direction and ask one focused question when a blocking decision is missing.
2. Do not invent project facts, market size, competitor capabilities, provider credentials, rankings, testimonials, or performance outcomes.
3. Separate verified facts, owner-provided claims, assumptions, hypotheses, and recommendations.
4. For external research, prefer primary sources, cite sources, and record the research date.
5. For competitor research, compare actual product features and methodology; do not copy content or assume a competitor's claims are true.
6. Inspect the repository and existing assets before any approved change.
7. Make the smallest change that satisfies the task and preserve existing work.
8. Protect credentials, API keys, personal data, customer data, and private business information. Never commit secrets.
9. Obtain explicit approval before publishing, deploying, spending money, contacting third parties, collecting sensitive documents, or modifying external properties.
10. Do not report a task as complete unless the result has been checked.

## 14. Current instruction

The owner has approved the **hybrid directory/community/rankings direction**, serving both businesses and SEO professionals, listing both Bangladesh-based individuals and companies, with English as the initial language.

This file records the current strategy and proposed requirements. **Planning documentation is the only authorized work at this stage. Do not begin implementation.** Wait for the owner's next instruction and obtain explicit approval of a defined implementation scope before coding or configuring anything.
