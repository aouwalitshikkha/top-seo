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

### 4.3 Navigation by release phase

**Phase 1 — Directory MVP**
- Home
- SEO Professionals
- SEO Companies
- Categories and locations, where useful listing coverage exists
- Submit a Listing
- Claim a Profile
- About / Transparency
- Basic verification-status explanations

**Phase 2 — Trust and rankings**
- Rankings
- Ranking Methodology
- Expanded Verification Policy and evidence-review information

**Phase 3 — Resources and industry information**
- Resources
- Guides, research, interviews, and event information

**Phase 4 — Community**
- Community and member participation features

Do not display inactive Phase 2–4 destinations as if they are available MVP features. Navigation should expose only capabilities that have actually launched. The phase sequence is intentional: community is the final major product phase and is excluded from the MVP.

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

### 5.5 Community and professional network — Phase 4

Community is part of the long-term product vision but is explicitly the **last major delivery phase**. It is not part of the Directory MVP, Phase 2 trust/ranking work, or Phase 3 resources work.

Potential future features may include professional discussions, Q&A, knowledge sharing, member contributions, networking, and community events. Before this phase is approved, define:
- Who can participate and under what account rules.
- Moderation, reporting, appeals, and escalation processes.
- Rules against spam, fake credentials, undisclosed promotion, harassment, and manipulated reviews.
- Privacy, consent, data-retention, and user-safety requirements.
- How conflicts of interest and commercial relationships are disclosed.

Do not design or present community feeds, discussion boards, member messaging, Q&A, or community moderation interfaces as MVP features. Do not launch public reviews or ratings without a separate authenticity, dispute, moderation, and anti-manipulation policy.

### 5.6 Resources and industry information — Phase 3

Resources are a separate growth phase after the directory MVP and trust/ranking phase. Potential content includes Bangladesh SEO market explainers, interviews, research, practical guides, educational material, and directory updates.

Resources are not required for MVP launch. Publish only original or properly sourced material. Clearly distinguish research findings, estimates, opinions, and sponsored content.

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

## 9. Approved delivery sequence and phase boundaries

The owner has clarified the release order. The sequence below is the current product plan and supersedes any earlier wording that grouped community with the initial growth phase. It is a planning decision, not implementation authorization.

### Phase 0 — Product definition and design
- Confirm directory eligibility, taxonomy, and geographic coverage.
- Define profile submission, claim, correction, privacy, and removal rules.
- Complete information architecture, wireframes, visual design, and responsive specifications.
- Define MVP acceptance criteria and launch measures.
- Keep all work in planning/design documentation until implementation is separately authorized.

### Phase 1 — Directory MVP
The MVP is a useful, trustworthy directory—not a ranking platform or community platform.

Included:
- Homepage and directory discovery.
- Separate SEO professional and SEO company directories.
- Individual and company public profile pages.
- Search and practical filters.
- Profile submission and claim requests.
- Basic profile review and correction/removal request handling.
- Clear, limited listing/claim status indicators and explanations.
- About / Transparency and essential policy information.
- Responsive layouts, accessibility, analytics, and operational basics.

MVP exclusions:
- Public ranking lists, leaderboards, rank positions, and numeric ranking scores.
- Full evidence-based ranking assessment and ranking appeals.
- Resources hub, editorial guides, research library, and interviews.
- Community feeds, discussions, Q&A, messaging, member networking, and community moderation.

The MVP may communicate what a status means, but must not imply that a basic claim or contact check certifies professional skill or SEO results. Do not expose ranking placeholders as if rankings are live.

### Phase 2 — Trust and editorial rankings
- Expanded identity and business verification workflows.
- Structured evidence submission and review.
- Evidence-backed case studies and evidence-quality labels.
- Individual ranking methodology and a separately approved company methodology.
- Ranking pages, specialist rankings, score breakdowns, review dates, and methodology disclosures.
- Ranking correction/appeal workflow, second review, and audit history.
- Moderator and editorial dashboard capabilities required for these workflows.

Do not activate public rankings until the methodology, eligibility, evidence gate, reviewer permissions, and publication process are approved.

### Phase 3 — Resources and industry information
- SEO guides, explainers, interviews, educational resources, and industry research.
- Event and seminar information where useful and properly sourced.
- Professional contributions as editorial/resource content, with consent and attribution.
- Clearly labelled sponsored material only if a commercial policy is approved.

This phase is not a dependency for launching the directory MVP or Phase 2 rankings.

### Phase 4 — Community (final phase)
- Member discussions and Q&A.
- Knowledge sharing and member contributions.
- Professional networking and community participation.
- Community moderation, reporting, safety, and dispute workflows.

Community is deliberately last. No community UI or user-generated discussion functionality belongs in the MVP or earlier phases. Future architecture/design may avoid blocking this phase, but must not expand the MVP to include it.

Do not assume optional commercial features belong to any phase without separate approval.

## 10. Directory MVP acceptance criteria

The MVP is limited to the directory and its essential ownership/update workflows. It should not be considered ready until the approved scope demonstrates that:

- A visitor can clearly distinguish individual SEO professionals from SEO companies.
- A visitor can browse and find relevant listings using search and useful filters.
- Each public profile has a clear purpose and meaningful, non-misleading information.
- Listing and claim statuses are explained accurately; no status implies SEO expertise has been certified unless that specific review has occurred.
- A person or authorized company representative can submit a listing or request to claim a profile.
- Submissions and profile changes are reviewed before publication.
- Users can report inaccurate information and request corrections or removal.
- Authorized administrators can review, approve, request information, decline, and update directory submissions with an audit trail.
- Private evidence and non-public personal/business data are not exposed.
- Any paid placement, if separately approved, is clearly labelled and does not affect organic directory order or editorial judgment.
- Core pages are accessible, mobile-usable, responsive, secure, and technically testable.
- Critical MVP workflows have documented test cases before launch.

MVP release gate: there must be no public ranking scores or rank positions, no resources hub requirement, and no community/discussion functionality. Ranking acceptance criteria belong to Phase 2; resources to Phase 3; community to Phase 4.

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
- Detailed launch criteria and acceptance tests for the approved Directory MVP scope.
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

The owner has approved the **hybrid long-term directory/rankings/community direction**, serving both businesses and SEO professionals, listing both Bangladesh-based individuals and companies, with English as the initial interface/content language. The owner has also confirmed the release order: Directory MVP first; trust and rankings second; resources and industry information third; community last. Community is explicitly excluded from MVP.

This file records the current strategy and proposed requirements. **Planning documentation is the only authorized work at this stage. Do not begin implementation.** Wait for the owner's next instruction and obtain explicit approval of a defined implementation scope before coding or configuring anything.


## 15. Detailed SEO professional ranking plan (proposed — not yet approved for publication)

This section expands the editorial ranking requirements into an operational planning framework for the individual SEO professional ranking. It is a proposal for validation, not a final public policy and not an instruction to publish rankings or assign scores now.

### 15.1 Ranking purpose and principles

The ranking should help businesses identify SEO professionals with demonstrated ability and help credible professionals receive recognition for their work.

The ranking must:
- Prioritize demonstrated SEO ability and evidence over popularity.
- Reward quality and relevance of work, not the number of claims a person makes.
- Be fair to specialists, independent consultants, in-house professionals, educators, and emerging professionals.
- Compare like with like where possible.
- Be transparent about criteria, evidence limits, evaluation dates, and editorial judgment.
- Avoid implying that a score guarantees future results or predicts how Google will rank a client's website.
- Remain independent of paid listings, advertising, sponsorships, and subscription status.

The primary ranking should measure demonstrated professional capability. Public recognition and reputation may contribute, but must remain a limited part of the score.

### 15.2 Proposed overall score: 100 points

Use the following initial weighting for an individual SEO professional. These weights replace the earlier rough 25/20/20/15/10/10 proposal in Section 5.4 for planning purposes. They remain provisional until tested and approved.

| Criterion | Weight | What is evaluated |
|---|---:|---|
| Proven SEO results | 30 | Quality and credibility of documented outcomes, organic performance improvements, conversions or leads where relevant, and successful resolution of SEO problems |
| Technical and strategic expertise | 20 | Ability to diagnose, explain, and plan SEO work across relevant technical, content, analytical, and strategic areas |
| Case studies and project experience | 15 | Quality, complexity, relevance, clarity, and verifiability of completed projects |
| Professional experience | 10 | Relevant responsibilities, depth of hands-on work, and consistency of professional practice |
| Knowledge and industry contribution | 10 | Original research, useful articles, educational material, talks, mentoring, and constructive community contribution |
| Professional reputation | 10 | Credible independent references, authentic client feedback, and relevant professional recommendations |
| Transparency and professional conduct | 5 | Accuracy of claims, disclosure of limitations and conflicts, ethical practices, and clarity about the person's own contribution |
| **Total** | **100** | |

Do not award points simply because a professional has many followers, a large personal website, a high domain authority, many backlinks, a large number of certificates, or a long list of clients. Evaluate relevance and evidence quality.

### 15.3 Scoring scale and calculation

Reviewers should assign a criterion-level evidence rating from 0 to 5:

| Rating | Label | General interpretation |
|---:|---|---|
| 0 | No evidence | No usable evidence was submitted or found |
| 1 | Very limited | Unsupported assertion or weak, incomplete evidence |
| 2 | Basic | Some relevant evidence, but important context or corroboration is missing |
| 3 | Good | Relevant evidence with reasonable context and a clear explanation |
| 4 | Strong | Detailed, consistent evidence with meaningful corroboration |
| 5 | Excellent | High-quality, specific, well-contextualized evidence with strong independent corroboration where feasible |

Calculate criterion points as:

**Criterion points = (criterion rating ÷ 5) × criterion weight**

Add the seven criterion results to produce a score out of 100. Retain the individual criterion ratings and evidence notes; never store only the final total.

A score of 0 means no evidence was available for that criterion. It does not automatically mean the professional lacks that capability. The public methodology must explain this distinction.

Do not calculate or publish an overall score if the minimum evidence threshold in Section 15.7 is not met. Show “Insufficient evidence for ranking” instead.

### 15.4 Detailed assessment guidance

#### A. Proven SEO results — 30 points

Evaluate:
- Whether the starting situation and problem are clearly described.
- Whether the professional explains their own role and the work they personally performed.
- Whether results are supported by relevant dated evidence.
- Whether changes are measured over an appropriate period.
- Whether seasonality, migrations, algorithm updates, brand demand, paid campaigns, and other possible influences are acknowledged where relevant.
- Whether business outcomes such as qualified leads or conversions are included when available and appropriate.
- Whether the evidence is consistent with the explanation.

Potential evidence:
- Redacted Google Search Console exports or screenshots with dates and filters.
- Redacted analytics reports where appropriate.
- Before-and-after organic search data with comparable periods.
- Documented technical fixes and subsequent validation.
- Client-approved outcome summaries or references.
- Publicly accessible case studies with enough context to assess the claim.

Do not treat a traffic increase alone as proof that one person caused the increase. Do not require every project to disclose confidential revenue, conversion, or client data.

#### B. Technical and strategic expertise — 20 points

Evaluate relevant ability to:
- Diagnose crawling, indexing, rendering, canonicalization, duplication, and site architecture issues.
- Explain technical SEO trade-offs and prioritize fixes.
- Conduct useful technical audits and communicate actionable recommendations.
- Develop content, information architecture, internal linking, and search-intent strategies.
- Use measurement and analysis appropriately.
- Work with relevant tools and data without treating tool scores as proof of expertise.
- Explain the limits and uncertainty of SEO recommendations.

Evidence may include anonymized audit excerpts, technical explanations, diagnostic case studies, original research, presentations, or structured work samples. Do not require access to a client's private systems.

#### C. Case studies and project experience — 15 points

Evaluate:
- Relevance and complexity of projects.
- Clear problem, context, scope, actions, and outcome.
- Clarity about the professional's own contribution versus the wider team.
- Evidence supporting the claims.
- Lessons learned, limitations, and what did not work.
- Relevance to the claimed specialization.

Repeated descriptions of the same project should not be counted as multiple independent projects.

#### D. Professional experience — 10 points

Evaluate:
- Relevant roles and responsibilities.
- Breadth or depth of hands-on SEO work.
- Experience with different site types, industries, or technical environments where relevant.
- Continuity and recency of relevant work.
- Evidence or references supporting material claims.

Years of experience alone should not determine the score. Do not assume that a person with more years is automatically more capable than a newer specialist.

#### E. Knowledge and industry contribution — 10 points

Evaluate the usefulness, originality, accuracy, and relevance of:
- Technical articles and tutorials.
- Original research and analysis.
- Conference or seminar presentations.
- Teaching, mentoring, and educational resources.
- Constructive professional community contributions.

Follower counts, post frequency, engagement totals, and self-published promotional content are not substitutes for quality. Do not require professionals to be public speakers or frequent content creators to qualify.

#### F. Professional reputation — 10 points

Evaluate:
- Authentic, relevant client references.
- Independent recommendations with identifiable context.
- Credible testimonials that can be checked or corroborated.
- Evidence of reliable communication and professional delivery.
- Patterns of substantiated complaints or unresolved concerns, handled fairly and with a right of response.

Do not use anonymous or unverifiable reviews as decisive evidence. Do not allow a competitor's allegation to reduce a score without a documented, fair review process. Do not publish allegations or private disputes as ranking explanations.

#### G. Transparency and professional conduct — 5 points

Evaluate:
- Accurate representation of qualifications, clients, results, and experience.
- Disclosure of team involvement and subcontracted work.
- Clear distinction between verified facts and personal claims.
- Appropriate permission to use client names, logos, screenshots, and case studies.
- Disclosure of commercial relationships and conflicts of interest.
- Professional handling of corrections and evidence requests.

### 15.5 Evidence quality and verification

For every material claim, record:
- Claim being evaluated.
- Evidence type and source.
- Date or period covered.
- Whether evidence is public, owner-submitted, client-confirmed, or independently corroborated.
- Reviewer assessment and limitations.
- Whether sensitive information was redacted.
- Review date and evidence expiry/recheck date where appropriate.

Use a practical evidence classification:

1. **Self-reported:** supplied by the professional without corroboration.
2. **Document-supported:** supported by relevant documents, screenshots, exports, or work samples.
3. **Independently corroborated:** checked against a credible independent source or confirmed by an authorized client/reference.
4. **Publicly verifiable:** can be checked through a reliable public source.

These evidence labels describe the evidence, not the person's overall quality. Do not expose confidential evidence publicly. Publish only an appropriate summary of what was reviewed.

A claimed profile, identity-verified badge, or business-verified badge must not automatically increase the ranking score. Identity verification establishes identity; it does not establish SEO ability.

### 15.6 Eligibility for the individual professional ranking

Before a professional is considered, require:
- A profile that meets the published individual listing eligibility rules.
- A credible connection to Bangladesh under the directory's approved geographic policy.
- A sufficiently complete professional profile.
- At least one relevant project, work sample, or other substantive evidence of SEO practice.
- Agreement to the ranking's evidence, privacy, and editorial rules.
- No unresolved material issue that makes fair evaluation impossible.

The exact minimum evidence threshold, eligible professional categories, and geographic connection test require owner approval before launch.

Do not exclude a capable professional solely because they are freelance, work remotely, are employed in-house, are early-career, or have limited public visibility. If evidence is insufficient, use “Insufficient evidence for ranking” rather than a negative judgment.

### 15.7 Minimum evidence gate

A numerical score should be published only when:
- The profile has enough information to identify the professional and their relevant work.
- At least one meaningful project or work sample has been reviewed.
- The reviewer can assess the professional's own contribution.
- There is sufficient evidence to score the major criteria fairly.
- The evidence is not obviously contradictory, misleading, or unlawfully obtained.

A possible launch rule to test is: evidence must be available for Proven SEO Results and at least three other criteria, including at least one project or technical work sample. This is a proposal, not an approved threshold.

Where the minimum gate is not met:
- Do not assign a public overall score.
- Do not place the person in a numbered ranking.
- Allow the person to improve the profile and submit additional evidence.
- Explain what type of evidence is missing without exposing internal reviewer notes.

### 15.8 Separate rankings by specialization

The overall ranking should not be the only way users discover expertise. Create specialization rankings only when there are enough eligible candidates and enough comparable evidence.

Potential categories:
- Technical SEO.
- Local SEO.
- E-commerce SEO.
- International SEO.
- Enterprise SEO.
- Programmatic SEO.
- Content SEO.
- SEO analytics and measurement.
- Semantic SEO.
- AI Search / GEO.

For a specialization ranking:
- Define the specialization and its boundaries.
- Use the same core principles but assess specialization-specific evidence more deeply.
- Require relevant projects or work samples in that specialization.
- Avoid publishing a category page with too few credible candidates.
- State that a specialization ranking is not a general ranking of all SEO ability.

A professional may appear in multiple specializations only when the evidence supports each one.

### 15.9 Emerging professional recognition

An optional “Emerging SEO Professionals” list may recognize people with a shorter professional history but promising, well-supported work.

This should be a separate recognition program, not a shortcut into the main ranking. Define an experience window and eligibility rules before use. Evaluate quality of work, learning, transparency, and evidence rather than age or social popularity. Do not label people “best” based only on potential.

### 15.10 Tie-breaking and close scores

If two candidates have equal or nearly equal scores:
1. Compare evidence quality and corroboration.
2. Compare the Proven SEO Results criterion.
3. Compare the relevant specialization evidence for the ranking in question.
4. Have a second reviewer independently assess the candidates.
5. If a meaningful distinction cannot be supported, publish a shared position or alphabetical ordering rather than inventing a difference.

Do not use paid status, profile completeness unrelated to ranking evidence, follower count, or submission date as tie-breakers.

### 15.11 Review process and editorial governance

Recommended workflow:
1. Confirm candidate eligibility.
2. Gather and classify evidence.
3. Assign a primary reviewer.
4. Score each criterion with written rationale.
5. Conduct a second review for shortlisted candidates and any disputed or unusually high/low scores.
6. Check conflicts of interest.
7. Give candidates a reasonable opportunity to correct factual errors before publication.
8. Approve the final ranking through an editorial decision.
9. Publish the methodology, evaluation period, last-reviewed date, and evidence limitations.
10. Retain an internal audit record.

Reviewers must disclose personal, professional, financial, client, employment, or competitive relationships that could affect impartiality. A conflicted reviewer must not score or approve the affected candidate.

Do not allow a candidate to buy, negotiate, or exchange favors for a ranking position. Commercial staff must not control editorial scoring.

### 15.12 Review frequency, updates, and appeals

Proposed operating policy:
- Review published rankings at least every six months.
- Reassess sooner when credible new evidence, a material correction, a profile change, or a substantiated complaint could affect eligibility or scoring.
- Display the evaluation period and last-reviewed date.
- Keep a dated record of score changes and ranking methodology versions.
- Do not silently change a published score.
- Provide a clear factual correction and appeal channel.
- Have a different reviewer examine an appeal where practical.
- Explain the outcome to the affected professional.
- Remove or suspend a ranking entry when eligibility or evidence can no longer be responsibly supported.

A ranking is an editorial assessment at a point in time, not a permanent certification.

### 15.13 Public ranking page and profile display

A public ranking entry may display:
- Rank or shared position.
- Professional name and profile link.
- Professional headline and location.
- Main specialization.
- Overall score, only if the scoring system and minimum evidence gate are approved and met.
- Short evidence-based editorial summary.
- Verification status with a clear explanation.
- Evaluation period and last-reviewed date.
- Link to the ranking methodology and correction/appeal policy.

Avoid exposing:
- Private evidence files.
- Client confidential data.
- Personal contact details not approved for publication.
- Internal reviewer deliberations.
- Sensitive identity documents.
- Unsubstantiated negative comments.

Consider showing criterion-level scores only if the evidence and explanation are sufficiently robust. A total score without context may create false precision.

### 15.14 Commercial independence and prohibited ranking advantages

The following must never directly increase an editorial score or guarantee a ranking:
- Paid subscription or premium profile.
- Sponsored or featured placement.
- Advertising spend.
- Referral commissions.
- Reciprocal links.
- Social follower counts or raw engagement.
- Domain Rating, Domain Authority, or backlink counts on their own.
- Number of profile views or directory reviews.
- Unverified claims of client count, revenue, traffic, or ranking wins.
- Personal relationships with the directory owner or reviewers.

If the directory later sells promotion, label it clearly and display it separately from organic ranking positions. The same scoring rules must apply to paying and non-paying candidates.

### 15.15 Fairness, limitations, and safeguards

Recognize that SEO outcomes depend on many factors, including client resources, website history, competition, implementation capacity, market conditions, and search-engine changes. A professional may make strong contributions without having full control over the final outcome.

Therefore:
- Assess the quality of reasoning and work as well as outcomes.
- Consider project context and the professional's actual level of control.
- Do not penalize someone merely because a client did not implement recommendations.
- Do not reward someone for results they cannot reasonably attribute to their own work.
- Provide equivalent evidence options for people whose clients cannot disclose analytics publicly.
- Allow redacted evidence and private review.
- Avoid bias toward large agencies, famous clients, English-only publications, or people with high public visibility.
- Use consistent criteria and reviewer guidance.
- Monitor scoring patterns for systematic bias.
- Make clear that the ranking is not a guarantee, certification, hiring recommendation, or endorsement of every service offered.

### 15.16 Separate framework for SEO companies

Do not apply the individual professional score unchanged to companies. A company ranking needs its own approved methodology because the unit being evaluated is a team and organization rather than one person's expertise.

Potential company criteria to research and design separately:
- Demonstrated client outcomes and case-study evidence.
- Team capability and relevant specialist coverage.
- Delivery process, quality assurance, and reporting.
- Relevant industry and technical experience.
- Client references and reputation.
- Transparency, contracts, communication, and ethical conduct.
- Business identity and operational legitimacy.

A company must not receive a higher score simply because it has more employees, a larger office, a larger advertising budget, or a more famous brand. Identify which team members performed the work in submitted case studies. Keep company verification separate from performance assessment.

### 15.17 Pilot and validation before public launch

Do not publish a national ranking immediately using untested weights.

Recommended pilot:
1. Build a small, diverse test cohort of approximately 20–30 consenting or otherwise appropriately researched professionals.
2. Include different experience levels, specializations, work models, and geographic locations.
3. Collect evidence using the same instructions for every candidate.
4. Have at least two reviewers score a sample independently.
5. Compare reviewer agreement and investigate large scoring differences.
6. Check whether the model unfairly favors public visibility, agency employment, large clients, or one specialization.
7. Test whether evidence can realistically be checked without collecting excessive personal or confidential data.
8. Adjust the criteria and weights based on documented findings.
9. Publish the final methodology and effective date before the first public ranking.
10. Reassess the model after the first review cycle.

Do not imply that a pilot score is an official public ranking. Do not publish candidate information without an appropriate lawful basis and privacy review.

### 15.18 Ranking policy decisions requiring owner approval

Before implementation or public publication, the owner must approve:
- The final purpose and name of each ranking.
- Eligibility rules and Bangladesh connection criteria.
- Final weights and criterion definitions.
- Minimum evidence gate.
- Whether public numerical scores will be shown.
- Whether criterion-level scores will be shown.
- Accepted evidence and private-review procedures.
- Reviewer count, independence, and conflict-of-interest rules.
- Tie-breaking and appeal procedures.
- Review cadence and methodology versioning.
- Candidate notification and consent/privacy approach.
- Whether an emerging-professional list will exist.
- Separate methodology and minimum candidate count for company rankings.
- The first ranking's evaluation period and publication date.

Until these decisions are approved, treat all weights, thresholds, examples, and workflows in this section as planning proposals only. No person or company should be scored, ranked, contacted, or publicly described as a ranking candidate based solely on this planning document.

## 16. Automation and human-review operating model

### 16.1 Operating principle

Use automation for repetitive, objective, traceable tasks; use AI to organize information and assist reviewers; retain human authority over identity, evidence credibility, professional quality, ranking decisions, disputes, and publication.

The system may collect evidence, extract facts, flag inconsistencies, calculate provisional scores, and prepare reviewer recommendations. It must not independently declare a person or company verified as an SEO expert, approve a ranking, or publish an editorial ranking without human authorization.

The suggested target of automating approximately 70–80% of repetitive administrative work is an initial planning target, not a measured commitment. Trust and accuracy take priority over automation coverage.

Use three operating levels:

1. **Automated:** deterministic checks, workflow routing, reminders, calculations, and routine data processing.
2. **AI-assisted:** extraction, summarization, comparison, anomaly flags, and preliminary recommendations that cite the submitted evidence.
3. **Human-approved:** credibility judgments, verification decisions, final criterion scores, eligibility, appeals, and publication.

### 16.2 Profile submission and directory administration

**Suitable for automation**
- Account registration and supported sign-in flows.
- Required-field, format, and basic consistency validation.
- Profile completion indicators.
- Website URL reachability, HTTPS, redirect, and basic page availability checks.
- Social/profile link format checks.
- Potential duplicate detection using names, domains, email addresses, and profile URLs.
- Submission receipts, status updates, and routine reminders.
- Change history and audit-event creation.

**Requires human review**
- Confirming whether two similar records refer to the same person or company.
- Assessing whether a profile is relevant to the directory and meets eligibility rules.
- Investigating impersonation, suspicious submissions, misleading claims, or unusual links.
- Deciding whether submitted profile text and images may lawfully and appropriately be published.
- Approving first publication and material profile changes.

Automated duplicate detection must create a review flag, not merge or reject profiles conclusively. A successful website or social-link check proves availability or control only to the extent of the check; it does not prove professional competence.

### 16.3 Account, ownership, and verification workflows

**Suitable for automation**
- Email verification links or one-time codes.
- Supported OAuth authentication.
- Claim-request intake and status tracking.
- Secure evidence-upload intake, file-type/size checks, malware scanning where supported, and access logging.
- Reminders for incomplete verification requests.
- Updating workflow status after a reviewer records a decision.
- Recording what verification method was used and when.

**Requires human review**
- Determining whether a claimant is the person named in a profile.
- Confirming that a company representative is authorized to claim a company profile.
- Reviewing identity or business documents under a documented, privacy-conscious policy.
- Assessing whether a portfolio or case study belongs to the claimant and what their contribution was.
- Resolving conflicting ownership claims and suspected impersonation.

Email verification proves access to an email address. OAuth proves access to an account. Neither alone proves legal identity, business authority, ownership of every linked website, SEO expertise, or the accuracy of profile claims.

Keep the following concepts separate: account authentication, profile ownership/claim, identity verification, business verification, evidence review, and ranking eligibility.

### 16.4 Evidence intake and processing

**Suitable for automation**
- Accepting supported evidence formats and recording metadata.
- Extracting dates, metrics, URLs, labels, and other relevant fields from submitted files.
- Parsing submitted Search Console or analytics exports where the format is supported.
- Calculating descriptive before/after changes and clearly stating the comparison periods.
- Organizing evidence by project and ranking criterion.
- Detecting missing fields, inconsistent dates, repeated files, and possible duplicate testimonials.
- Preparing a checklist of claims that lack supporting material.
- Recording evidence source, submission date, review date, and access permissions.

**AI-assisted**
- Summarizing case studies into problem, context, professional contribution, actions, results, and limitations.
- Extracting technical issues and proposed solutions from audit samples.
- Mapping evidence to the relevant scoring criteria.
- Identifying claims that appear inconsistent across submitted materials.
- Drafting reviewer notes and questions for clarification.
- Suggesting preliminary criterion ratings with an explanation and direct references to the supplied evidence.

**Requires human review**
- Deciding whether evidence is authentic, relevant, sufficient, and appropriately attributed.
- Evaluating the professional's actual contribution rather than the wider team's or client's work.
- Assessing causality and context behind traffic, ranking, indexing, lead, or revenue changes.
- Checking whether comparison periods and measurement methods are fair.
- Confirming client references and testimonials where needed.
- Deciding whether an apparent inconsistency is an error, a reasonable difference in context, or a material concern.
- Determining whether evidence can be used without disclosing confidential or personal information.

A metric calculation is not proof of causation. AI extraction is not authentication. Automated checks and AI recommendations must retain links to source evidence and disclose uncertainty.

### 16.5 Ranking calculations and recommendations

**Suitable for automation**
- Applying the approved 0–5 ratings and criterion weights.
- Calculating criterion points and provisional totals.
- Checking whether the minimum evidence gate is satisfied based on reviewer-recorded evidence statuses.
- Producing score sheets and comparison views.
- Identifying ties, missing ratings, expired reviews, and material score changes.
- Maintaining dated score and methodology-version history.

**AI-assisted**
- Preparing a rationale draft for a reviewer-assigned rating.
- Highlighting evidence gaps or differences between reviewers.
- Comparing a candidate's evidence with the published rubric.
- Suggesting questions that would help resolve an ambiguous assessment.

**Requires human review and approval**
- Confirming eligibility and whether the evidence gate is genuinely met.
- Assigning or approving criterion-level ratings.
- Resolving reviewer disagreements and conflicts of interest.
- Approving shortlist decisions, tie outcomes, and final ranking positions.
- Approving any change to the methodology or its weights.

The calculation engine must not invent ratings or convert missing evidence into a positive score. No automated score change may silently alter a public ranking.

### 16.6 Publication and public profile updates

**Suitable for automation after approval**
- Generating ranking tables from explicitly approved records.
- Sorting candidates according to approved scores and tie rules.
- Preparing profile and ranking page data from approved fields.
- Generating appropriate metadata and structured data from visible, approved facts.
- Displaying evaluation periods, methodology versions, and last-reviewed dates.
- Sending publication and review notifications.
- Tracking correction requests and scheduled reassessment dates.

**AI-assisted**
- Drafting concise profile summaries and evidence-based ranking descriptions.
- Checking drafts for unsupported superlatives, inconsistent claims, and missing qualifications.

**Requires human approval**
- Approving public profile summaries and ranking descriptions.
- Confirming that published claims match reviewed evidence.
- Approving the final ranking order and publication.
- Approving material corrections, suspensions, removals, and appeal outcomes.

A ranking must never be published merely because a scheduled job completed or a score crossed a threshold. Publication requires an explicit recorded editorial approval.

### 16.7 Monitoring and periodic reassessment

**Suitable for automation**
- Reminders for the proposed six-month ranking review.
- Notifications when a profile owner submits a material update.
- Periodic checks for broken public links and unavailable websites.
- Flags for stale evidence, expired verification checks, or incomplete records.
- Monitoring for changes to public profile URLs and other approved public facts.
- Queueing records that need a reviewer decision.

**Requires human review**
- Deciding whether a changed website or profile affects eligibility or score.
- Assessing new evidence and material complaints.
- Deciding whether a listing or ranking entry should be corrected, suspended, or removed.
- Approving a reassessment and any resulting public change.

A broken link or automated alert is a reason to investigate, not automatic proof of misconduct or loss of professional quality.

### 16.8 AI reviewer assistant safeguards

AI may assist with extraction, organization, summaries, rubric mapping, missing-evidence flags, and draft recommendations. For every recommendation, it should:
- Cite or identify the exact submitted evidence used.
- Separate observed facts from interpretation.
- State missing context and uncertainty.
- Avoid filling gaps with assumptions or outside claims that have not been reviewed.
- Preserve the original source and extracted text for reviewer comparison.
- Allow the human reviewer to accept, edit, or reject the recommendation.
- Record that the output was AI-assisted where relevant to the audit trail.

AI must not independently:
- Verify a person's legal identity or a company's legal status.
- Authenticate a case study, testimonial, client relationship, or claimed result.
- Decide that a person has acted dishonestly or committed misconduct.
- Assign a final public ranking score or position.
- Resolve an appeal or ownership dispute.
- Publish, suspend, or remove a profile or ranking entry without authorized human approval.

Do not send confidential client evidence, identity documents, or other sensitive material to an AI service unless the service, access controls, retention terms, and lawful basis have been reviewed and approved.

### 16.9 Recommended workflow

1. Person or company submits a profile or claim.
2. Automated validation checks required fields, formats, links, and possible duplicates.
3. A human reviewer assesses eligibility and approves, rejects, or requests corrections.
4. The profile is published with accurate ownership and verification labels.
5. A candidate submits ranking evidence through a controlled private workflow.
6. Automated processing extracts supported facts, calculates descriptive metrics, and organizes evidence.
7. AI may prepare evidence summaries, rubric mapping, and questions for the reviewer.
8. A human reviewer assesses evidence quality, context, attribution, and criterion ratings.
9. A second reviewer independently checks shortlisted, disputed, unusually high-scoring, or otherwise sensitive cases.
10. The system calculates the provisional weighted score from approved ratings.
11. An authorized editor checks conflicts, eligibility, methodology compliance, and candidate-facing factual corrections.
12. An authorized editor explicitly approves the ranking for publication.
13. The publication process generates public pages only from approved records.
14. Automated reminders and monitoring identify records due for reassessment.
15. Human reviewers reassess material changes, appeals, and periodic reviews.

### 16.10 Separate workflow statuses

Do not overload one status field to represent different kinds of approval. Maintain distinct status dimensions.

| Dimension | Suggested statuses |
|---|---|
| Profile | Draft, Pending Review, Approved, Rejected, Suspended, Withdrawn |
| Claim / ownership | Unclaimed, Claim Pending, Claimed, Disputed |
| Identity | Not Requested, Pending, Verified, Rejected, Expired |
| Business | Not Requested, Pending, Verified, Rejected, Expired |
| Evidence | Not Submitted, Submitted, Processing, Ready for Review, Reviewed, Insufficient, Rejected |
| Ranking eligibility | Not Evaluated, Eligible, Ineligible, More Information Required |
| Ranking review | Not Started, In Review, Second Review, Changes Requested, Approved, Rejected |
| Publication | Unpublished, Approved to Publish, Published, Correction Pending, Suspended, Withdrawn |

Record who changed each status, when, why, and which evidence or policy version supported the decision. A status transition must be permission-controlled and auditable.

### 16.11 Human-review levels and escalation

One authorized moderator may handle routine profile corrections and straightforward submissions under documented rules.

Require a second independent reviewer or senior editorial approval for:
- National or major category ranking shortlists.
- Unusually high or borderline scores.
- Significant disagreement between reviewers.
- Disputed ownership, identity, or business claims.
- Appeals and material complaints.
- Potential conflicts of interest.
- Material changes that could substantially alter a published position.
- Suspension or removal decisions involving a published ranking entry.

A reviewer must disclose relevant personal, professional, financial, client, employment, or competitive relationships and recuse themselves when impartiality could reasonably be affected.

### 16.12 Data separation and access controls

Keep public directory content separate from private operational and evidence data.

Potentially public, after approval:
- Approved profile fields.
- Public portfolio and case-study links.
- Explicit verification labels and their defined scope.
- Approved ranking position, score (if approved), methodology version, and review date.

Private by default:
- Identity and business documents.
- Private evidence files and raw exports.
- Client-confidential information.
- Reviewer notes and internal deliberations.
- Draft scores and unapproved recommendations.
- Claim disputes, appeals, and moderation records.
- Private contact details and account information.

Apply least-privilege access, secure file handling, retention limits, deletion procedures, and audit logging. Do not place private evidence, identity documents, internal notes, or unapproved scores in a public repository or static-site build.

The exact technical architecture and vendors remain undecided unless separately approved. This section defines operating requirements, not a technology-stack decision.

### 16.13 Initial automation priority

Recommended order for a future approved implementation:

1. Profile form validation and submission tracking.
2. Duplicate detection with human confirmation.
3. Email/account verification and claim-request workflow.
4. Secure evidence intake and metadata tracking.
5. Evidence organization and deterministic metric extraction.
6. Reviewer dashboard and audit trail.
7. AI-assisted evidence summaries and rubric mapping, with source references.
8. Human-entered criterion ratings and automated weighted calculations.
9. Second-review and editorial-approval workflow.
10. Approved-content publication and scheduled reassessment reminders.

Do not begin these implementation tasks until the owner approves a defined implementation scope. Validate privacy, security, reliability, and reviewer workload before enabling automated processing of real candidate data.

### 16.14 Decisions requiring owner approval

Before implementation, approve:
- Which profile checks are mandatory and which are advisory.
- Accepted authentication and claim-verification methods.
- Evidence formats, storage, retention, and deletion rules.
- Which metrics may be extracted automatically and how they are calculated.
- Whether and which AI services may process submitted evidence.
- Reviewer roles, permissions, and second-review triggers.
- Which score fields are private and which may be public.
- Who can grant final publication approval.
- Monitoring frequency and reassessment escalation rules.
- The technical architecture, vendors, costs, and data-processing arrangements.

Until these decisions and an implementation scope are approved, this section is an operational planning proposal only. It does not authorize account creation, evidence collection, candidate assessment, verification, ranking, publication, or application development.

## 17. Bangladesh-specific community contribution and recognition

### 17.1 Recognize how the local SEO community shares knowledge

The directory and ranking methodology should reflect the ways SEO professionals in Bangladesh actually contribute to the industry. Professional knowledge sharing does not happen only through personal websites, blogs, international publications, or formal conferences.

Relevant contributions may take place through:
- Facebook posts, educational threads, tutorials, discussions, and live sessions.
- Helpful answers and sustained participation in relevant Facebook SEO groups and communities.
- Practical problem-solving and peer support in online communities.
- Seminars, workshops, meetups, webinars, conferences, and university or training events.
- Invited talks, panel discussions, demonstrations, and technical presentations.
- Mentoring, teaching, training sessions, and knowledge-sharing initiatives.
- Articles, research, podcasts, videos, newsletters, and other public platforms.

Use a platform-neutral approach. Do not assume that a contribution is less valuable because it was published on Facebook rather than on a personal website or an international publication.

### 17.2 How Facebook and social-platform contributions should be assessed

Facebook can be an important source of evidence for professional knowledge sharing in Bangladesh. Consider relevant public posts, tutorials, technical explanations, live sessions, group discussions, and helpful answers where they can be reviewed fairly.

Assess:
- Technical accuracy and usefulness.
- Originality and depth of the explanation.
- Whether the contribution helps others understand or solve a real SEO problem.
- Consistency and sustained contribution over time.
- Relevance to the professional's claimed specialization.
- Evidence that the account or content belongs to, or was created by, the candidate.
- Whether the content is educational and constructive rather than primarily promotional.

Do not award points based on:
- Follower or friend counts.
- Likes, reactions, comments, shares, or views alone.
- Membership in a large Facebook group.
- Admin or moderator status by itself.
- Viral reach or controversy.
- Repeated promotional posts or engagement-exchange activity.
- Screenshots of engagement numbers without reviewable content and context.

A useful technical post with modest reach may be more valuable than a popular post with little educational substance. Do not require candidates to make private Facebook profiles or closed-group content public. Candidates may submit links or evidence for confidential reviewer assessment, subject to privacy and platform rules.

Where content is in Bangla, reviewers should be able to assess it in Bangla or use a reliable translation process. Do not disadvantage a candidate merely because their useful contribution is in Bangla rather than English.

### 17.3 How speaking, seminars, and event participation should be assessed

Recognize professionals who contribute as speakers, trainers, panelists, workshop leaders, mentors, or technical demonstrators.

Possible evidence:
- Event organizer or institution announcement.
- Official event page, agenda, speaker profile, or archived event listing.
- Organizer confirmation.
- Presentation slides, session materials, recordings, or photographs where authorized.
- A description of the topic, audience, date, and the candidate's role.
- Evidence of repeated teaching, mentoring, or workshop delivery.

Distinguish the nature of participation:
- Speaker or presenter.
- Panelist or discussion contributor.
- Workshop or training facilitator.
- Host or moderator.
- Attendee or participant.

Do not treat attendance as equivalent to speaking. Do not award points merely for the number of event appearances, event size, a prestigious-sounding event name, or a photograph on a stage. Assess the substance, relevance, quality, and evidence of the contribution. An organizer-confirmed small technical workshop may be more meaningful than an unverified claim of speaking at a large event.

Do not imply that an event appearance proves SEO expertise by itself. It is evidence of knowledge sharing and professional contribution, not a substitute for project evidence or technical assessment.

### 17.4 Apply these contributions within the existing ranking model

Facebook activity, community participation, speaking, teaching, and other knowledge-sharing work should normally be assessed under **Knowledge and industry contribution (10 points)** in the individual professional scoring model.

Do not create extra points on top of the 100-point model simply because a candidate is active on multiple platforms. Do not count the same contribution more than once across articles, social posts, presentations, and event records.

The existing criterion should assess quality, usefulness, originality, accuracy, relevance, and consistency—not popularity or quantity. A candidate who contributes mainly through Facebook or local Bangladeshi events should have a fair opportunity to demonstrate this criterion.

Candidates should not be penalized for having limited public content if they demonstrate expertise through strong project evidence and other criteria. Public speaking and social-media activity are not mandatory eligibility requirements.

### 17.5 Evidence review and fair access

For each submitted contribution, record:
- Platform or event type.
- Link, title, date, and topic.
- Candidate's role and claimed contribution.
- Whether the material is publicly accessible or privately submitted for review.
- Evidence source and verification method.
- Reviewer's assessment of quality and relevance.
- Any limitations, translation needs, or uncertainty.

Reviewers may use public links, organizer confirmations, submitted materials, or other reasonable corroboration. A screenshot alone should not be treated as conclusive proof if the underlying contribution or event can reasonably be checked.

Respect privacy, consent, copyright, and platform access rules. Do not scrape private groups, access closed communities without authorization, or publish private discussions and member details. Do not require candidates to disclose private group membership or personal conversations.

### 17.6 Future discovery and community recognition features

Potential future directory features may include:
- A knowledge-sharing or community-contribution section on professional profiles.
- Links to selected educational Facebook posts, videos, articles, and technical discussions.
- A speaking and event history with verified roles and dates.
- Separate recognition for educators, speakers, researchers, mentors, and community contributors.
- Interviews or community spotlights that explain a person's contribution with context.

These should be optional profile features, not automatic ranking boosts. Any recognition label must have published criteria and supporting evidence. Do not create a popularity leaderboard based on social engagement.

### 17.7 Automation boundaries for social and event evidence

Automation may:
- Check whether a submitted public URL is reachable.
- Record submitted links, dates, titles, and evidence metadata.
- Detect repeated links or duplicate submissions.
- Extract event details from submitted public pages for reviewer confirmation.
- Prepare a contribution portfolio for the reviewer.

AI may summarize submitted posts, presentations, or event materials and suggest how they relate to the rubric. It must cite the supplied material and indicate uncertainty.

Human reviewers must determine whether the contribution is genuinely the candidate's, whether the content is useful and technically sound, what role the candidate played at an event, and how much weight it deserves. Do not use automated scraping or engagement metrics to assign contribution scores.

### 17.8 Decisions requiring owner approval

Before launch, approve:
- Which social platforms and community formats may be submitted as evidence.
- Whether private or closed-group evidence may be reviewed and under what consent and privacy safeguards.
- Accepted evidence for speaker, trainer, panelist, mentor, and organizer roles.
- How Bangla-language contributions will be reviewed consistently.
- Whether community contribution and speaking recognition will appear on public profiles.
- Whether any separate awards or recognition categories will be introduced.

Until approved, this section is a planning proposal. It does not authorize scraping social platforms, joining private groups, contacting event organizers, collecting candidate data, or assigning ranking scores.

