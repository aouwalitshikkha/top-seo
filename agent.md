# BD SEO AWARD — Agent Instructions, Strategy & Requirements

**Project:** BD SEO Award  
**Domain:** `bdseoaward.com`  
**Repository:** `aouwalitshikkha/top-seo`  
**Default branch:** `main`  
**Document status:** Current product strategy, requirements and delivery status  
**Last updated:** 12 December 2026

---

## 1. Project status and authorization

**Current phase:** Phase 1–3 static template complete. Django implementation is the next approved step.

The owner has approved the product direction, brand, page design and the static HTML/Tailwind template. The following work has been completed and committed:

- Homepage and awards-first information architecture.
- Six per-field award pages for the 2026 edition.
- Year archives for 2025 and 2024.
- People's Choice voting page and flow.
- SEO professional and company directories with working filters.
- Individual and company profile pages.
- Listing submission and profile claim flows.
- About/transparency, methodology, verification, resources, article and events pages.

The following is **not** authorized or complete:

- Production backend, database, authentication or hosting.
- Real profiles, real award results, real evidence or real votes.
- Public publication of any award, score, verification status or vote.
- Collection of personal data, identity documents or confidential client material.
- Community, forum, messaging or member-network features.

All data in the static template is fictional sample data and is labelled as such. Do not present sample winners, profiles, companies, articles or events as real.

### 1.1 Working rules

1. Keep the awards independent: no paid positions, paid verification or paid influence over scores.
2. Publish awards only through the approved methodology, evidence review and editorial approval.
3. Protect private data; never commit secrets, identity documents or client evidence.
4. Use sample data only where it is clearly labelled.
5. Ask one focused question when a blocking product decision is unresolved.
6. Make the smallest change that satisfies the task and preserve existing work.
7. Do not report work as complete unless it has been checked.

---

## 2. Approved project direction

| Decision | Approved direction |
|---|---|
| Brand | BD SEO Award (`bdseoaward.com`) |
| Purpose | Annual editorial awards for top SEO professionals in each field, supported by a national directory, resources and a People's Choice vote |
| Audience | Businesses seeking SEO expertise; SEO professionals and companies seeking recognition and visibility |
| Listing scope | Individual SEO professionals (award focus) and SEO companies (directory; company awards later) |
| Geographic scope | Bangladesh-based individuals and companies |
| Language | English |
| Editions | One award edition per year, archived permanently |
| Phase 4 | Community is on hold and excluded from current scope |

### 2.1 Positioning

BD SEO Award is an evidence-led, field-by-field awards program for Bangladesh. It is not a pay-to-rank marketplace, a review site or a social network. The directory supports discovery but does not determine award results. Audience voting is a separate recognition and never changes editorial scores.

### 2.2 Annual model

Every edition records:

- Award year.
- Evaluation period.
- Methodology version.
- Fields awarded.
- Winner, runner-up and shortlist per field.
- Criterion ratings, total score and evidence summary.
- Review dates and correction/appeal route.
- People's Choice result, published separately after voting closes.

Archived editions remain published as originally approved. They are not re-scored when the methodology changes.

---

## 3. Award fields

The 2026 edition recognises six fields:

1. Technical SEO
2. Local SEO
3. E-commerce SEO
4. Content SEO
5. International SEO
6. AI Search / Generative Engine Optimization (GEO)

Each field has its own award, evidence standard and review. A professional may appear in more than one field only when the evidence supports each field. Winning one field does not imply a position in another.

Additional fields may be added in a later edition after the owner approves the definition and evidence requirements.

---

## 4. Pages in the current template

| Page | Purpose |
|---|---|
| `index.html` | Awards-first homepage: 2026 winners, fields, process, directory, resources |
| `awards.html` | Current edition hub: winners, cycle, company-award status, previous years |
| `awards-2025.html`, `awards-2024.html` | Archived editions with winners, scores, evaluation periods |
| `technical-seo.html`, `local-seo.html`, `ecommerce-seo.html`, `content-seo.html`, `international-seo.html`, `ai-search-geo.html` | Field detail: winner, score breakdown, shortlist, evidence, past winners |
| `vote.html` | People's Choice voting: nominees, one verified vote, confirmation |
| `professionals.html`, `companies.html` | Directory with search, filters, sorting and empty states |
| `professional-profile.html`, `company-profile.html` | Individual profile is a single-page evidence portfolio with sticky section navigation (overview, area of expertise, open source, projects with published resources, events, reviews, ranking); company profile covers overview, services, team capability, case studies and status |
| `submit-listing.html` | Individual/company submission with validation and confirmation |
| `claim-profile.html` | Find profile, submit claim, pending confirmation |
| `about.html` | Purpose, status labels, independence, correction form and FAQ |
| `methodology.html` | Eligibility, criteria, scoring, evidence gate, appeals, independence |
| `verification.html` | Profile labels, identity/business levels, evidence labels, privacy |
| `resources.html`, `resource-article.html`, `events.html` | Phase 3 editorial resources and events |

Shared assets: `assets/styles.css`, `assets/tailwind.config.js`, `assets/app.js`.

The static pages are the design reference for Django templates. Navigation, components and content ordering should be preserved unless a documented decision changes them.

---

## 5. Editorial award methodology (summary)

The full public methodology lives in `methodology.html`. The approved planning model uses seven criteria weighted to 100:

| Criterion | Weight |
|---|---:|
| Proven SEO results | 30 |
| Technical and strategic expertise | 20 |
| Case studies and project experience | 15 |
| Professional experience | 10 |
| Knowledge and industry contribution | 10 |
| Professional reputation | 10 |
| Transparency and professional conduct | 5 |

Reviewers assign a 0–5 evidence rating per criterion. Criterion points = (rating ÷ 5) × weight. Criterion ratings, evidence references and written rationale must be retained; a total alone is not a valid record.

### 5.1 Eligibility

- Complete profile meeting directory eligibility.
- Credible Bangladesh connection under the approved policy.
- At least one relevant project or work sample in the field.
- Agreement to evidence, privacy and editorial rules.
- No unresolved material issue preventing fair evaluation.

Freelance, in-house, early-career and Bangla-first professionals are not excluded.

### 5.2 Minimum evidence gate

No numerical score or position is published unless reviewers can identify the professional, review at least one meaningful project, understand the person's own contribution and assess the major criteria. Where the gate is not met, publish “Insufficient evidence” rather than a negative judgment.

### 5.3 Evidence quality

Every material claim records the source, date, stated role and limitations. Evidence is classified as self-reported, document-supported, independently corroborated or publicly verifiable. Classification describes the evidence, not the person.

### 5.4 Integrity rules

- Paid listings, advertising, sponsorship, referrals and premium profiles never change a score, shortlist or position.
- Followers, engagement, domain rating, backlink counts and profile views are not scored on their own.
- Shortlisted, high-scoring and disputed cases receive a second independent review.
- Reviewers declare conflicts and recuse themselves where impartiality could be affected.
- Awards are reviewed at least every six months; published changes are dated and recorded.
- Corrections and appeals are available for every published result.

Weights, thresholds and procedures remain subject to owner approval before real publication.

---

## 6. People's Choice voting

The People's Choice is a separate audience recognition. It is not part of the seven-criteria rubric and never changes an editorial score, shortlist or position.

### 6.1 Voting rules

- Nominees are the current edition's field winners (six nominees in 2026).
- One vote per person, per verified email address.
- A vote counts only after email verification.
- Automated, bulk or paid votes are removed.
- Live totals are not displayed; results are published after voting closes.
- Ties are published as a shared result.
- Email addresses are used only for verification and duplicate prevention, and are never published.

### 6.2 Implementation requirements

- Verification token with expiry.
- Unique constraint per edition and verified email (store a hash, not the raw email, where possible).
- Rate limiting and basic abuse detection.
- No public tally before close.
- Results published only from verified, deduplicated records.
- Clear separation from editorial awards on every voting and results page.

---

## 7. Directory and verification

The directory lists SEO professionals and companies. Listing is free and reviewed. A listing is not a ranking, award or endorsement.

Status vocabulary:

- **Listed** — reviewed and published.
- **Claim pending** — ownership request under review.
- **Claimed** — control or company authority confirmed; not an expertise certification.
- **Unverified** — identity or business details not independently checked.
- **Evidence reviewed** — specified evidence checked; not a guarantee of results.

Identity and business verification are separate decisions from award eligibility. Verification never increases an award score by itself.

---

## 8. Trust, privacy and safety

- Publish eligibility, verification, correction and ranking policies.
- Record sources and dates for researched information.
- Distinguish owner-provided from independently reviewed information.
- Collect only necessary data; obtain permission for images, logos and case studies.
- Never publish private contact details, identity documents or reviewer notes.
- Keep evidence access role-based, logged and time-limited.
- Handle impersonation, fraudulent listings and misleading claims through a documented process.
- Do not publish fake reviews, ratings, statistics, testimonials or client logos.

---

## 9. Search and content quality

- Give profiles, award pages, field pages and archives stable, descriptive URLs.
- Publish unique, useful content; do not generate thin city or category pages.
- Use accurate titles, descriptions, canonicals and internal links.
- Add structured data only where the visible page supports it; do not mark up unsupported ratings or awards.
- Avoid keyword stuffing, doorway pages, link schemes and mass-generated pages.
- Keep pages accessible, fast, mobile-friendly and secure.
- Archived editions must remain crawlable with their original publication context.

---

## 10. Delivery phases

### Phase 1 — Directory MVP (template complete)
Homepage, professional/company directories, profiles, submission, claim, About/Transparency, status explanations.

### Phase 2 — Awards and trust (template complete)
Award hub, six field pages, yearly archives, methodology, verification policy, People's Choice voting.

### Phase 3 — Resources and events (template complete)
Resource hub, article template, event listings, editorial policy.

### Phase 4 — Community (on hold)
Not designed, built or authorized. Do not add discussion, messaging, Q&A, member feeds or community moderation to the current product.

---

## 11. Django implementation requirements

The next implementation phase converts the static template into Django without changing the approved design.

Suggested models:

```
AwardYear(year, evaluation_start, evaluation_end, reviewed_on,
          methodology_version, status, is_current, voting_opens_at,
          voting_closes_at, results_published_at)

AwardField(slug, name, description, is_active)

AwardResult(award_year, field, profile, rank, score, summary,
            evidence_status, published_at)

CriterionScore(award_result, criterion, weight, rating, points, rationale)

Nominee(award_year, field, profile, is_active)
Vote(nominee, email_hash, token, verified_at, created_at, ip_hash)

ProfilePosition(profile, title, employer, employment_type,
                start_date, end_date, is_current, verification_state,
                public_visibility)

Skill(slug, name, field, taxonomy_version, is_active)
SkillClaim(profile, skill, competency_level,
           status,                # self_assessed | partially_verified | verified
           evidence_group)        # optional FK; null for self-assessed
EvidenceGroup(profile, label, summary, private_evidence_refs, reviewed_at)
SkillVerificationNote(claim, reviewer, note, created_at)  # internal only

Project(profile, title, industry, market, period, problem, role, work,
        outcome, evidence_state, public_summary, private_evidence_ref)

Resource(profile, title, type, platform, published_on, role,
         original_or_curated, verification_state)
OpenSourceContribution(profile, project, role, summary, dates,
                       verification_state, evidence_url)

EventParticipation(profile, event, role, session, evidence_state)

ReviewReceived(profile, category, rating, body, reviewer_visibility,
               verification_state, published_at)
ReviewGiven(profile, reviewed_profile, category, rating, published_at)
ExternalReputation(profile, platform, listing_type, rating_scale, rating,
                   review_count, verified, last_checked_at, source_url)

RankingSnapshot(profile, award_year, field, rank, previous_rank,
                highest_rank, score, confidence, calculated_at)
```

Requirements:

- Keep private evidence and votes out of public templates, static builds and logs.
- Enforce visibility permissions server-side for positions, projects, resources, events, reviews and ranking history.
- Store reviewer identities privately; never expose anonymous-public reviewer identity.
- Treat external reputation as separate from platform reviews; never merge scores.
- Use server-side validation and CSRF protection for all forms.
- Enforce one verified vote per edition per person at the database level.
- Do not show unpublished scores, votes or statuses.
- Provide admin workflows for review, correction, publication and appeals.
- Use environment variables for secrets; never commit credentials.

---

## 12. Measurement

- Number of complete, eligible professional and company profiles.
- Share of profiles with current source and review dates.
- Award page engagement and methodology page usage.
- Voting participation and verified-vote conversion.
- Correction and appeal handling time.
- Search visibility for award, field and archive pages.
- User feedback from businesses and listed professionals.

Do not optimize for listing volume or vote volume alone. Accuracy, trust and evidence quality take priority.

---

## 13. Decisions still requiring owner approval

- Final domain email addresses and contact routes.
- Final eligibility rules and minimum evidence.
- Whether company awards launch in 2027 and with which methodology.
- Final scoring weights, evidence gate and public score display.
- Voting eligibility (open public vote vs account required) and fraud thresholds.
- Retention and deletion policy for votes, accounts and evidence.
- Legal/privacy wording and imprint details.
- Production hosting, database and deployment.
- Launch coverage target and first real research cohort.

---

## 14. Working standards

1. Inspect the repository before changing it.
2. Preserve the approved visual system and page structure.
3. Use labelled sample data until real approved content exists.
4. Separate facts, owner claims, assumptions and recommendations.
5. Prefer primary sources; record research dates.
6. Never invent awards, scores, winners, testimonials or results.
7. Protect credentials and personal data.
8. Get approval before publishing, deploying, contacting third parties or collecting sensitive documents.
9. Verify changes in a browser at desktop and mobile widths.
10. Report only what has been checked.

---

*This document replaces the earlier general directory/rankings planning brief. The product is now the annual BD SEO Award with directory, archives, voting and resources.*
