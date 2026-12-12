# BD SEO Award — Moderator Guidelines

**Document type:** Operational moderator handbook  
**Applies to:** Directory reviewers, award evidence reviewers, verification reviewers, editorial approvers and People's Choice vote moderators  
**Status:** Proposed policy for the Django implementation; sample data in the static template is not a live decision  
**Last updated:** 12 December 2026  
**Related documents:** [agent.md](./agent.md) · [designspec.md](./designspec.md) · [methodology.html](./methodology.html)

---

## 1. Purpose and scope

This handbook explains how moderators should:

- Approve or decline individual and company directory listings.
- Review claims, identity and business checks.
- Assess award evidence, assign criterion ratings and recommend results.
- Moderate the People's Choice vote and remove fraudulent votes.
- Handle corrections, appeals and archived results.

Every decision must be fair, consistent, evidence-based, explainable and recorded.

Community moderation is out of scope. Phase 4 is on hold and no discussion, messaging or member features exist.

---

## 2. Separate the decisions

These are different decisions. Approval in one area never implies approval in another.

1. **Profile approval** — is the listing eligible and suitable for publication?
2. **Claim / ownership** — does the claimant control the profile or represent the company?
3. **Identity verification** — is the person real and consistent across sources?
4. **Business verification** — does the company exist and is the representative authorised?
5. **Evidence review** — has the submitted work been checked and classified?
6. **Award eligibility** — is there enough evidence to score the candidate in a field?
7. **Award score and result** — what do the approved ratings produce?
8. **Editorial publication** — has an authorised editor approved the result?
9. **People's Choice result** — have votes been verified, deduplicated and counted?

A profile may be approved while unclaimed and unverified. Identity verification does not prove SEO expertise. A provisional score does not authorise publication. Winning People's Choice does not change an editorial score.

---

## 3. Principles

- **Evidence before opinion.** Use submitted and checked evidence, not familiarity.
- **Equal treatment.** Apply the same rules to freelancers, agency staff, in-house professionals, educators and early-career candidates.
- **No pay-to-rank.** Payment, premium profiles, advertising, sponsorship or referrals never affect approval, scores or votes.
- **No popularity scoring.** Followers, likes, shares, group membership and vote counts are not proof of SEO ability.
- **Assess context.** Consider project scope, contribution, client resources, competition and implementation.
- **Missing evidence is not proof of poor skill.** Use “insufficient evidence”.
- **Protect privacy.** Request only what is needed; keep evidence restricted.
- **Give a fair opportunity to clarify.** Request missing information before declining.
- **Record reasons.** Every substantive decision needs a written rationale.
- **Declare conflicts.** Recuse yourself where impartiality could reasonably be affected.

---

## 4. Roles and permissions

| Action | Reviewer | Senior editor |
|---|---|---|
| Request missing information | Yes | Yes |
| Review routine profile submissions | Yes | Yes |
| Approve/decline routine profiles | If authorised | Yes |
| Review straightforward claims | If trained | Yes |
| Approve identity/business verification | Only if trained | Yes |
| Mark evidence as reviewed | If trained | Yes |
| Assign provisional criterion ratings | Trained award reviewer | Yes |
| Approve a field award result | No | Authorised editor |
| Publish an edition | No | Owner/authorised editor |
| Remove fraudulent votes | Vote moderator | Senior editor |
| Decide contested appeals | Not if involved originally | Independent reviewer |
| Correct or suspend a published award | Escalate | Authorised editor |

Permissions must be enforced in the Django admin or reviewer interface, not only in documentation.

---

## 5. Workflow and statuses

### 5.1 Review sequence

1. Identify the submission/request type.
2. Check required fields and supporting material.
3. Check duplicates and conflicting claims.
4. Review evidence relevant to the decision.
5. Apply the checklist.
6. Record findings, evidence references, uncertainty and decision.
7. Notify the person with a clear next step.
8. Escalate anything outside your authority.
9. Publish only after explicit editorial approval.

### 5.2 Decisions

| Decision | When to use |
|---|---|
| Approve | Requirements met and evidence supports approval. |
| Request information | Missing or correctable issue; not a rejection. |
| Hold / escalate | Dispute, conflict, serious uncertainty or outside authority. |
| Decline | Clear eligibility/policy failure after fair review. |
| Suspend / withdraw | Published record needs temporary restriction or removal. |

### 5.3 Targets (proposed)

- Automatic acknowledgement.
- Routine first review within 5–10 business days where workload permits.
- 7–14 calendar days for applicants to respond to information requests.
- Explain delays; never auto-reject because an internal target was missed.

---

## 6. Individual profile review

### Approve when

- Identifiable individual meeting the approved Bangladesh connection.
- Meaningful, relevant SEO description and specializations.
- Relevant links are reachable and not deceptive.
- Permission exists for images, logos, testimonials and case studies.
- Unverified claims are not presented as verified.
- No unresolved impersonation or material policy issue.

### Request information when

- Identity or Bangladesh connection is unclear.
- Description is too vague for relevance.
- Required fields are missing.
- Portfolio links are inaccessible.
- The candidate's contribution to team work is unclear.
- Publication permission is uncertain.

### Decline when

- Demonstrable impersonation.
- Clearly unrelated to SEO and ineligible.
- Material fabrication after adequate review.
- Uncorrected misrepresentation after a fair opportunity.
- Prohibited, abusive, fraudulent or malicious content.

Do not decline someone for being early-career, remote, Bangla-first, without a personal website or with limited public visibility.

### Checklist

- [ ] Listing type is Individual.
- [ ] Identity and Bangladesh connection are clear or marked pending.
- [ ] Description, services and specializations are meaningful.
- [ ] Links checked where practical.
- [ ] Claims are not incorrectly labelled as verified.
- [ ] Media permission is adequate.
- [ ] No unresolved duplicate, impersonation or safety issue.
- [ ] Decision and rationale recorded.

---

## 7. Company profile review

Approve when company identity, Bangladesh connection, official presence, meaningful SEO service and submitter authority are clear, and public materials are used with permission.

Request information when trading name, website and identity are unclear; SEO capability or authority needs clarification; team, founded-year or outcomes claims need support; or client materials lack permission.

Decline for fictitious/impersonated businesses, failure of eligibility rules, fabricated material claims, unestablished authority or unresolved policy violations.

Do not equate office size, team size, advertising spend or brand recognition with SEO quality.

### Checklist

- [ ] Listing type is Company.
- [ ] Company identity and business presence are clear.
- [ ] Bangladesh eligibility met or pending.
- [ ] SEO is a meaningful service.
- [ ] Team and experience claims are accurate.
- [ ] Client names, logos and case studies have permission.
- [ ] Claimant authority checked where relevant.
- [ ] No unresolved impersonation, duplicate or safety issue.
- [ ] Decision and rationale recorded.

---

## 8. Claims, identity and business verification

A claim establishes control of a profile or authority to represent a company. It does not establish SEO expertise or award eligibility.

Approved methods may include:

- Email address associated with the person or company.
- Domain-control check.
- Confirmation through an established official channel.
- Written authorisation from an appropriate company representative.

Email OTP or social login proves channel control at that time, not legal identity.

### Identity levels

| Level | Status | Meaning |
|---|---|---|
| 0 | Unverified | No identity checks completed. |
| 1 | Contact verified | Control of an approved contact channel confirmed. |
| 2 | Identity reviewed | Trained reviewer completed an identity-consistency check. |
| 3 | Professional verified | Identity plus relevant professional/work evidence reviewed; not a ranking or quality guarantee. |

### Verification rules

- Use only approved evidence types.
- Match evidence to the person or business.
- Never request documents via public comments, ordinary email or messaging apps.
- Restrict access to evidence; log reviews.
- Record method, outcome, reviewer, date and limitations.
- Escalate suspected forgery, conflicting claims or uncertainty.
- Do not collect identity documents until a secure process, retention policy and lawful basis are approved.

---

## 9. Award evidence review

Only trained award reviewers assess evidence and assign ratings.

### 9.1 Record for each material claim

- Claim assessed.
- Evidence and source.
- Date/period covered.
- Candidate's stated role.
- Evidence classification.
- Reviewer findings and limitations.
- Whether sensitive material was redacted.

Never publish private evidence. A screenshot alone may not prove the full context of a result.

### 9.2 Evidence levels

| Level | Meaning | Treatment |
|---|---|---|
| Self-reported | Claim without supporting material | Record as a claim; never label independently verified. |
| Document-supported | Exports, records or work samples | Assess authenticity, context, date and attribution. |
| Independently corroborated | Credible independent source or authorised reference | Record what was corroborated and scope. |
| Publicly verifiable | Reliable public source | Record URL and review date. |

### 9.3 Criteria and weights

| Criterion | Weight |
|---|---:|
| Proven SEO results | 30 |
| Technical and strategic expertise | 20 |
| Case studies and project experience | 15 |
| Professional experience | 10 |
| Knowledge and industry contribution | 10 |
| Professional reputation | 10 |
| Transparency and professional conduct | 5 |

Rate each criterion 0–5. Points = (rating ÷ 5) × weight. Retain ratings, evidence references and written rationale; never store only the total.

### 9.4 Insufficient evidence on its own

- Client logos without details or permission.
- Testimonials without reliable context.
- Traffic graphs without dates, source, filters and comparison periods.
- Ranking screenshots without query, location and date.
- Certificates without issuer and relevance.
- Follower counts, group membership or admin status.
- Stage photographs without event and role evidence.
- Claimed years without relevant work history.
- Domain rating, authority or backlink counts alone.

### 9.5 Minimum evidence gate

Do not assign or publish a score unless reviewers can:

- Identify the candidate and relevant work.
- Review at least one meaningful project or work sample.
- Understand the candidate's own contribution.
- Assess the major criteria fairly.
- Identify material limitations or contradictions.

If the gate is not met, use **Insufficient evidence**; do not assign zero to every criterion.

### 9.6 Field awards

- Use the same criteria across fields.
- Require field-relevant evidence.
- Do not rank a professional in a field without evidence in that field.
- Do not publish a field award without enough eligible candidates and comparable evidence.
- Publish a shared position where the evidence does not support a meaningful distinction.

---

## 10. People's Choice voting moderation

The People's Choice is separate from editorial awards. Vote counts never affect scores, shortlists or positions.

### 10.1 Verification requirements

- A vote counts only after email verification.
- Enforce one verified vote per person per edition.
- Store a hash of the identifier where possible; never publish voter identity.
- Expire unused verification tokens.
- Apply rate limits and basic abuse checks.

### 10.2 Fraud handling

Signals include:

- Many votes from one network or device fingerprint.
- Disposable or invalid email domains at abnormal rates.
- Bursts inconsistent with the voting window.
- Coordinated campaigns to buy or exchange votes.
- Scripted submissions.

Response:

1. Preserve relevant records privately.
2. Remove clearly automated or duplicate votes.
3. Escalate suspected coordinated fraud to a senior editor.
4. Do not publicly accuse an individual or nominee on suspicion.
5. Re-run deduplication before publishing results.
6. Record the action, reason, reviewer and date.

### 10.3 Results

- Publish only after the voting window closes and verification is complete.
- Do not display live totals.
- Publish ties as shared results.
- Show the voting period, verification method and separation from editorial awards.
- Corrections to a published result follow the appeal process.

---

## 11. Annual archives

- Each edition is stored with its year, evaluation period, methodology version and publication date.
- Archived results are not re-scored when methodology changes.
- Factual corrections are allowed and recorded; scores remain as published unless a documented correction justifies a change.
- The current edition is marked separately from archives.
- Old award URLs remain stable.
- Field pages must show the current result and past winners without mixing years.

---

## 12. Conflicts of interest

Declare any personal, professional, financial, client, employment or competitive relationship that could affect judgment.

If a conflict exists or is uncertain:

1. Declare it privately in the review record.
2. Stop scoring or approving the affected case.
3. Ask a senior editor to reassign it.
4. Do not share confidential reviewer notes with candidates or other reviewers.

Commercial staff must never control editorial scoring or vote validation.

---

## 13. Second review and escalation

Require a second independent review or senior decision for:

- Shortlisted or high-scoring candidates.
- Borderline or disputed scores.
- Significant reviewer disagreement.
- Conflicting identity, ownership or business claims.
- Suspected forged evidence or impersonation.
- Material complaints or appeals.
- Suspected vote fraud.
- Suspension or removal of a published result.

Escalate immediately for threats, doxxing, sensitive personal data, suspected fraud, legal requests or risk of harm.

---

## 14. Corrections and appeals

Anyone can request:

- Correction of factual profile information.
- Missing evidence to be considered.
- Review of a status or award decision.
- Removal of inaccurate, abusive or unauthorised information.

Process:

1. Record the date and the exact decision challenged.
2. Classify the issue: factual, evidentiary, procedural or methodological.
3. Assign an independent reviewer where practical.
4. Review original evidence and any new material.
5. Apply the methodology version that governed the original decision.
6. Record the outcome and rationale.
7. Notify the person.
8. Update the public record if a correction is approved.

An appeal is not a negotiation over a preferred score. Archived results are corrected, not silently rewritten.

---

## 15. Records and privacy

Each substantive decision records:

| Field | Contents |
|---|---|
| Record ID | Profile, claim, candidate, vote batch or appeal ID |
| Review type | Profile, claim, identity, business, evidence, award, vote, appeal |
| Reviewer | Authorised reviewer ID |
| Date | Decision date |
| Policy version | Handbook and methodology version |
| Evidence reviewed | Source references and dates |
| Findings | Facts and unresolved issues |
| Decision | Approve, request information, hold, decline, escalate |
| Reason | Explanation tied to a rule or criterion |
| Score | Criterion ratings and calculation where applicable |
| Conflict declaration | None, or details stored privately |
| Next action | Publish, respond, second review, appeal, correct |

Retention, access and deletion follow the approved privacy policy. No identity documents, private contact details, raw voter emails or reviewer notes in public content, Git or static builds.

---

## 16. Message templates

**Profile approved:** “Your profile has passed directory review and is approved for publication. This does not automatically mean identity verification, evidence review or award eligibility.”

**More information required:** “We need the following before completing review: [items]. Your submission is on hold for clarification; this is not a rejection.”

**Profile declined:** “We are unable to approve this submission. Reason: [specific policy reason]. You may request reconsideration through [route].”

**Claim evidence needed:** “We could not yet establish control of this profile. Please provide one approved form of evidence: [method]. Do not send identity documents through unsecured channels.”

**Award evidence insufficient:** “The submission does not yet contain enough assessable evidence for a fair score. Areas needing support: [criteria]. This does not mean you lack the skill.”

**Vote issue:** “We could not verify this vote. [Reason]. If you believe this is an error, contact [route].”

**Correction received:** “We received your correction request and will review it under the published policy. A reviewer not involved in the original decision will assess disputes where practical.”

---

## 17. Training and quality assurance

Before live decisions, reviewers should:

- Read this handbook, the methodology and public policies.
- Complete sample profile decisions.
- Score the same sample evidence independently with another reviewer.
- Discuss differences and evidence standards.
- Demonstrate fair handling of Bangla-language and Facebook contributions.
- Demonstrate privacy-safe evidence handling.
- Understand escalation, correction and conflict procedures.

During operation:

- Audit a decision sample periodically.
- Compare scoring consistency.
- Clarify rubric definitions where disagreement is systematic.
- Record policy changes and retrain on material revisions.
- Check for bias against freelancers, in-house staff, smaller cities, Bangla contributors and low-visibility professionals.

---

## 18. Phase boundaries and owner approvals

### Phase 1 — Directory
Profile, claim, correction and basic review workflows only.

### Phase 2 — Awards, archives, voting
Evidence scoring, result publication, verification levels, annual archives and People's Choice moderation may operate only after owner approval of the methodology, evidence rules, permissions and vote process.

### Phase 3 — Resources
Editorial review follows a separate content policy covering sourcing, attribution, corrections and sponsorship.

### Phase 4 — Community
On hold. No community moderation policy or interface exists.

Owner must approve before launch:

- Final eligibility and Bangladesh connection rules.
- Award weights, evidence gate and public score display.
- Company award methodology.
- Verification methods and document handling.
- Vote eligibility, fraud thresholds and result publication.
- Retention and deletion rules.
- Appeals timelines and public explanations.

Until approved, this handbook is a proposed operating guide.
