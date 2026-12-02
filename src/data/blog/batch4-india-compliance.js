// Batch 4: India compliance posts (ABDM cost and certification runbook, NABH 6th edition IMS checklist, NABH-certified software, PM-JAY and KASP claims).
const posts = [
  // PURPOSE: A hospital owner or HMS vendor holding an ABDM quote of Rs 6 lakh to Rs 15 lakh and unable to tell if it is fair; the top results give a bundle price with no split, no sources and contradictory floors. This post builds the cost from sourced line items (NHA fees: none published; two third-party audits; engineering), converts a quote into person-days at Clutch's India rate band, and works the NHA's April 2026 incentive rules to show DHIS is not a payback case.
  {
    slug: "abdm-integration-cost-india",
    title: "ABDM Integration Cost in India: M1, M2 and M3 Line by Line (2026)",
    metaTitle: "ABDM Integration Cost in India: M1, M2, M3 Line by Line",
    description: "ABDM integration cost in India, line by line: engineering person-days, the two audits, exit paperwork, running costs and what the incentive scheme pays back.",
    excerpt: "NHA lists no fee for ABDM sandbox, certification or production credentials. Here is where the money actually goes, how to convert a quote into person-days, and why the incentive scheme will not pay it back.",
    category: "Healthcare IT",
    tags: ["ABDM", "ABHA", "Integration Cost", "Healthcare IT"],
    keywords: ["abdm integration cost", "abha integration cost", "abdm m1 m2 m3 cost", "abdm certification cost", "abdm integration with hms", "abdm safe to host audit", "abdm sandbox exit", "digital health incentive scheme"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=1600&q=80",
    imageAlt: "Calculator, pen and printed forms on a desk, representing the line-by-line cost of ABDM integration",
    content: `ABDM integration costs an Indian hospital or HMS vendor roughly ₹6.5 lakh to ₹15 lakh (about $6,900 to $16,000) for M1 to M3 and a security audit, with testing-agency fees on top, according to the one published integrator estimate we found. That figure is vendor-reported and unsourced. NHA's own pages list no fee for sandbox access, certification or production credentials. What you pay for is engineering, two outside audits and rework.

That makes a quote checkable. At India's typical vendor rates, a ₹6 lakh to ₹15 lakh quote buys roughly 16 to 80 person-days, and NHA's test packs show what those days must cover. This post builds the cost line by line. For what ABDM is, read our [ABDM integration guide](/blogs/abdm-integration-hospital-software). For the vendor-side process, see the [sandbox-to-production runbook](/blogs/abdm-sandbox-certification-vendor-runbook).

> **Key takeaway:** The Digital Health Incentive Scheme will not pay this back. In the worked example below the whole incentive pool is about ₹1.6 lakh a year, so budget ABDM as an interoperability cost, not an earner.

## What NHA charges, and what it does not

NHA's developer portal describes sandbox access, functional testing, the security audit, the exit form and production credentials. It states no fee for any of them. It also never says they are free, so get that confirmed in writing. The money goes to your engineers, two outside auditors and your own staff.

| Cost line | Paid to | Published figure | How to price it |
|---|---|---|---|
| Sandbox access and production credentials | NHA | None on the pages we read | Ask NHA support to confirm in writing |
| Engineering for M1, M2, M3 (M4 if you onboard facilities) | Your vendor or team | None | Person-days times day rate |
| Functional testing report | Agency empanelled by NHA | Unpublished | Three quotes; ask NHA for the current roster |
| Web application security audit (Safe to Host) | STQC-approved or CERT-In empanelled auditor | Unpublished; one integrator guide says ₹50,000 to ₹2 lakh (vendor-reported) | Quote per platform |
| Exit paperwork | You | None | Internal time: GSTIN certificate, signed undertaking, courier |
| Hosting and monitoring for a public callback URL | Your cloud provider | None | Existing infrastructure plus logging |
| Data cleanup and terminology coding | Your team and vendor | None | Hospital hours to map diagnoses, labs and drugs to standard codes |
| Training and go-live support | Vendor or hospital | None | Front-desk hours times staff count |
| Re-audit, API-version changes, support | Vendor | None | A named annual maintenance line |

Anyone quoting one bundled number should be able to fill every row. If a quote has no line for the two audits, ask whether the agencies' fees are inside the price.

> **Watch out:** Published ABDM cost estimates are not consistent with each other. One page we read shows floors of ₹6 lakh, ₹6.5 lakh and ₹7 lakh in different places and is unclear on whether testing-agency fees are included. Ask for the formula, not the total.

## Which milestones you need, and what the test packs check

Cost scales with milestones. NHA's current portal (HIE-CM v3) assigns them by role rather than as one bundle.

| Role of your software | M1 ABHA | M2 provider | M3 user | M4 registries |
|---|---|---|---|---|
| Facility software (HMIS) | Required | The bulk of your build | Where it also reads records it did not create | Required |
| User-only (insurer, referral, analytics) | Required | Not needed | The bulk of your build | Confirm at onboarding |

Three details move the bill. Certification runs once for the whole integration, with no per-milestone submission, and M4 has no separate certification. M3 lists M1 as a prerequisite, not M2. And for a hospital, the incentive scheme pays only for transactions from software integrated up to M3, so a hospital that wants incentives should price M3. Older forum replies and vendor guides describe a two-milestone minimum, so ask NHA to confirm which milestones your product needs before you price.

The official test packs show where the effort sits.

| Milestone | Official test cases | What drives effort |
|---|---|---|
| M1 ABHA | 100 listed, in 17 sections | Which creation and login routes you build; consent before Aadhaar; one ABHA per patient ID; returning-patient matching |
| M2 provider | 13, all mandatory | Linking in both directions, patient matching, consent-checked sharing, encryption, FHIR bundles |
| M3 user | 16 (8 mandatory for all, 8 more for private entities) | The consent lifecycle (request, deny, grant, expire, revoke) and fetching each record type |
| M4 registries | 190 listed; no separate certification | Native facility and professional registration, if you onboard customers |

M2 is usually the largest line. NHA defines eight record types for sharing: seven clinical (diagnostic report, discharge summary, health document, immunisation, OP consultation, prescription, wellness) and one billing (invoice). Each type you share is built as a FHIR document bundle and validated against the NRCeS implementation guide.

## What a quote implies in person-days

Cost is effort times rate, so convert the quote. [Clutch's 2026 pricing guide](https://clutch.co/developers/pricing) reports $25 to $49 an hour as the typical band for software firms in India (updated 21 September 2026). At 8 hours a day and about ₹94 to the dollar, that is roughly ₹18,800 to ₹36,850 per person-day.

| Quote | In USD (approx.) | Person-days at $25 an hour | Person-days at $49 an hour |
|---|---|---|---|
| ₹6 lakh | $6,383 | 32 | 16 |
| ₹10 lakh | $10,638 | 53 | 27 |
| ₹15 lakh | $15,957 | 80 | 41 |

Now ask the vendor to split those days. A defensible quote gives M1, M2, M3, data mapping, fixes after testing and project management their own rows. If the quote has no days for a fix cycle, it assumes the first test run passes. Plan for at least one fix cycle.

> **Tip:** Rates are not the whole story. A team that has already shipped M2 with FHIR bundles and a callback gateway needs fewer days than one learning the specification. That, more than the hourly rate, is why quotes vary.

## The two audits and the paperwork outside the headline price

NHA's [go-live page](https://docs.abdm.gov.in/docs/hiecm/v3/getting-started/going-live) puts two third parties between your build and production. An empanelled agency does functional testing and issues a report. An STQC-approved or CERT-In empanelled agency runs a web application security assessment and issues a Safe to Host certificate. NHA's [security audit page](https://docs.abdm.gov.in/docs/hiecm/v3/getting-started/security-audit) says an audit by anyone else does not count.

Scope rules change the price:

- Each platform needs its own audit: a website, an Android app and an iOS app are three audits.
- The audit runs on your staging URL, and the certificate then covers the same application in production.
- A new module in an already-certified application needs only the new module audited.
- Major changes and backend changes need a new audit, and the certificate has an expiry date.

The exit form also needs your GSTIN certificate and a signed undertaking, with the signed hard copy sent to NHA by Speed Post or courier. NHA does not publish agency fees or the current roster of functional-testing agencies on these pages, and third-party write-ups disagree on how many agencies are empanelled. Ask integration.support@nha.gov.in for the list.

## Three build paths and how the bill changes

| Path | What you pay for | Cost shape | Main risk |
|---|---|---|---|
| Your HMS vendor already has NHA approval | Configuration, code mapping, training | Smallest, often a line item or tier | The approval belongs to the vendor's product; ask for proof and the version you will run |
| Integration layer beside a non-ABDM HMS | M1 to M3, callback gateway, both audits | Full engineering plus audits | Your HMS must hold structured data; scanned PDFs do not become FHIR bundles |
| Custom HMS built with ABDM from the start | ABDM becomes part of the data model | Extra design effort rather than a separate project | Certification waits for the build; go-live depends on audit slots |

The second path is where most quotes are written, and the data is its main cost driver. If discharge summaries are free text in scanned files, M2 exposes that quickly. Our [HL7 and FHIR integration guide](/blogs/hl7-fhir-integration-guide) explains the underlying standards, and duplicate patient records are covered in [master patient index, UHID and ABHA](/blogs/master-patient-index-uhid-abha).

## The incentive offset: a worked example

The Digital Health Incentive Scheme (DHIS) pays facilities and software vendors per eligible record. NHA's [Corrigendum 7](https://rajswasthya.rajasthan.gov.in/admin/upload/letter/2026/05/40%20Dt.05.05.2026%20NHM%20CSR%20NDHM%20%28ABDM%29-01779-PART-14.pdf), dated 9 April 2026, holds the latest rules we could verify. It runs from April to September 2026, subject to funds. We found no later corrigendum, so check abdm.gov.in/dhis before relying on any of this.

- Only transactions above 100 a month earn anything, and the first 100 are deducted from the lowest-value records first.
- Category 1 (KYC-verified ABHA address; diagnostic report or discharge summary): ₹10 to the facility, ₹5 to the software vendor.
- Category 2 (other record types such as prescriptions and OP consultations): ₹5 and ₹2.5.
- Scan and Share and health locker transactions are excluded from record-linking incentives.
- One transaction per ABHA a day and five a month.
- Hospitals must run software integrated up to M3, vendors need a valid security certificate, and from July 2026 the software must be compliant with the v3 versions of M1, M2 and M3.

Assume a hospital generates 500 Category 1 and 900 Category 2 eligible records a month. The numbers are illustrative.

| Line | Facility | Software vendor |
|---|---|---|
| Category 1: 500 records | ₹5,000 | ₹2,500 |
| Category 2: 900 records | ₹4,500 | ₹2,250 |
| Less the first 100 records, at the lowest rate | -₹500 | -₹250 |
| Monthly total | ₹9,000 | ₹4,500 |
| Per year | ₹1,08,000 | ₹54,000 |

Together that is ₹1.62 lakh a year, about $1,720, of which ₹1.08 lakh goes to the facility and ₹54,000 to the software vendor. Against ₹6 lakh to ₹15 lakh, recovering the build would take between 3.7 and 9.3 years if one party collects both shares, longer for a hospital that collects only its own, and only if the scheme continues at these rates. NHA also states that it monitors eligible transactions and can disallow or take back incentives where it finds misuse.

## Costs that arrive after go-live

ABDM changes while you build. Corrigendum 7 required v3-compliant M1, M2 and M3 for incentives from July 2026, with April to June as a catch-up window. Any integration built on older API versions needed another pass. NHA's own validation guidance pins the NRCeS implementation guide to a version (6.5.0 at the time of writing), and that moves too.

Put these in a named maintenance line: re-audit when the certificate expires or the backend changes, API and implementation-guide upgrades, monitoring of failed callbacks, and front-desk retraining. One integrator's guide estimates ₹50,000 to ₹3 lakh a year for maintenance including re-audits (vendor-reported). Treat that as a prompt to ask, not a benchmark.

## Is ABDM mandatory, and is the cost worth paying?

The government's stated position is that ABDM is voluntary. A [PIB release of 17 December 2024](https://pib.gov.in/PressReleasePage.aspx?PRID=2085201) says "ABDM is voluntary in nature". We found no national rule that makes ABDM milestone certification a condition of AB-PMJAY empanelment, although some vendor blogs claim a 2026 deadline. Check your State Health Agency, not a blog.

ABDM becomes a practical requirement in three places: incentive payments, NABH's HIS/EMR and clinic software certification (which requires a valid ABDM M3 certificate, covered in [NABH-certified hospital software explained](/blogs/nabh-certified-hospital-software-explained)), and any tender or insurer contract that names it. Price ABDM against those, not against a mandate. For the other side of the national stack, see [NHCX for hospitals](/blogs/nhcx-national-health-claims-exchange-for-hospitals) and [Scan and Share and UHI](/blogs/abdm-scan-and-share-uhi-hospital-guide).

## How Algon builds ABDM integrations

We build ABDM integration as a layer beside the hospital system, so a hospital does not have to replace working software to join the network. Our [healthcare integration](/healthcare/healthcare-integration) work builds ABDM-ready flows for health IDs and record sharing, with logging and an alert to a named owner when an interface fails.

How we work is what keeps cost visible. Every step has a named owner, we build in short cycles you see early, and we fix the process and data before building on top. For ABDM that means cleaning diagnosis, lab and drug coding before the M2 build, not after it fails a test. Code and accounts are in the client's name.

We design ABDM-ready flows. We do not sell a ready-made certified product, and the testing report and Safe to Host certificate come from the third parties NHA names, not from us. We do not publish prices here because scope depends on your records, but we write scope, owners, timeline and cost down milestone by milestone for your approval before any build starts, so you can compare us with any other quote. The structured records in our [hospital operating system for a Kerala mental-health hospital](/work/hospital-os-patient-records-opd), built with 50+ modules in three months, are the kind of data M2 needs. [Ask for a scoped estimate](/healthcare/healthcare-integration).

## What to do next

1. Ask NHA support to confirm in writing which milestones your product needs and the current list of functional-testing agencies.
2. Ask every vendor for person-days per milestone, fix cycles, and which audit fees are inside the price.
3. Count your eligible records: KYC-verified ABHA-linked discharge summaries, reports and prescriptions in a month. Rerun the incentive table with your numbers.
4. Sample 50 discharge summaries. If most are scanned files, budget data cleanup before the M2 build.
5. Name one owner for ABDM and register sandbox credentials in the entity that will own the certificate.`,
    faq: [
      { q: "How much does ABDM integration cost for a hospital in India?", a: "NHA's pages list no fee. One integrator's published estimate is ₹6.5 lakh to ₹15 lakh for M1 to M3 and a security audit, with testing-agency fees extra, which is vendor-reported. At India's typical vendor rates a ₹6 lakh to ₹15 lakh quote equals roughly 16 to 80 person-days, so ask for person-days per milestone and which audit fees are included." },
      { q: "What is the difference between ABDM M1, M2 and M3?", a: "M1 creates and verifies ABHA, M2 makes the software a health information provider that links and shares records with consent, and M3 makes it a health information user that fetches records with consent. NHA's current portal also lists M4 for registry integration. Our ABDM integration guide explains each in detail." },
      { q: "Is ABDM integration mandatory for hospitals?", a: "No. A PIB release of 17 December 2024 says ABDM is voluntary in nature, and we found no national rule making certification a condition of AB-PMJAY empanelment. It is a practical requirement for incentive payments, for NABH software certification and where a tender or contract names it." },
      { q: "How long does ABDM certification take from sandbox to production?", a: "NHA publishes no durations for reviews, demos or approvals. One integrator's guide reports 4 to 7 months end to end for an existing HMS, which is vendor-reported. Our sandbox runbook lists the three waits you cannot control." },
      { q: "Can I do ABDM M3 without M1 and M2?", a: "Not without M1. NHA's M3 page lists completing M1 and registering the entity in NHPR as prerequisites and does not list M2. Which milestones your product needs depends on its role, so confirm with NHA support before you price." },
      { q: "Does the Digital Health Incentive Scheme offset the integration cost?", a: "Only a little. Under NHA's Corrigendum 7 (April to September 2026) our worked example of 500 Category 1 and 900 Category 2 records a month earns about ₹1.62 lakh a year across facility and vendor. We found no corrigendum extending the scheme beyond September 2026, so check abdm.gov.in/dhis." },
    ],
    cta: { title: "Get a milestone-by-milestone ABDM estimate", text: "We write ABDM scope, owners, timeline and cost down milestone by milestone before any build starts, so you can compare any quote line by line.", href: "/healthcare/healthcare-integration" },
  },

  // PURPOSE: Hospital quality managers, CIOs and owners preparing for NABH 6th edition who ask what their HMS must do; no vendor has written this (results are NABH PDFs, training sites and paid document packs). This post reads the official 6th edition PDF: the 7 IMS standards, 45 objective elements and 9 core elements by level, the scoring rule that makes core elements decisive, each standard as a demo-testable HMS capability plus an assessor-ready export, what changed from the 5th edition, and what NABH does not require.
  {
    slug: "nabh-6th-edition-hospital-software-checklist",
    title: "NABH 6th Edition Hospital Software Checklist: the IMS Chapter",
    metaTitle: "NABH 6th Edition Hospital Software Checklist (IMS)",
    description: "NABH 6th edition hospital software checklist: all 7 IMS standards and 45 objective elements as testable HMS features, with the evidence an assessor can ask for.",
    excerpt: "The IMS chapter is where NABH's 6th edition judges your software: 7 standards, 45 objective elements, 9 of them core. Here is each one as a demo test and an export.",
    category: "Hospital Management",
    tags: ["NABH", "NABH 6th Edition", "IMS", "Hospital Software"],
    keywords: ["nabh 6th edition hospital software", "nabh 6th edition ims chapter", "nabh 6th edition checklist", "nabh information management system standards", "nabh 6th edition standards and objective elements", "nabh digital record requirements", "nabh core objective elements", "nabh audit trail requirements"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1589279003513-467d320f47eb?w=1600&q=80",
    imageAlt: "Two clinicians reviewing patient records on a desktop screen in a bright office, representing medical record review under NABH standards",
    content: `NABH's 6th edition judges your hospital software through one chapter, the Information Management System (IMS): 7 standards and 45 objective elements, 9 of them core. Core elements are assessed in every assessment and each must score at least 4 out of 5, so the records and controls behind them decide how your software fares. Below, each IMS standard becomes something you can test in a demo and an export an assessor can ask for.

The 6th edition has applied to new applications since 1 January 2025. NABH's [migration notification of 10 September 2024](https://portal.nabh.co/Announcement/Notification%20%E2%80%93%20Implementation%20Plan%20of%206th%20Edition%20Standards.pdf) also puts surveillance assessments due after 31 March 2025, and re-accreditation applications filed after 31 December 2024, on the 6th edition. It covers organisations with more than 50 sanctioned inpatient beds. For what NABH expects of vendors in general, read our [NABH compliant hospital management software guide](/blogs/nabh-compliant-hospital-management-software). This post is the standard-by-standard checklist.

## The 6th edition in numbers, and the scoring rule that matters

| Item | 6th edition figure | Why it matters to software |
|---|---|---|
| Chapters | 10, the first five patient-centred and the last five organisation-centred | IMS is chapter 10 |
| Standards | 100 | IMS has 7 |
| Objective elements (OEs) | 639 | IMS has 45 |
| Core OEs | 105 (9 in IMS) | Assessed in every assessment; each must score at least 4 |
| Commitment, achievement, excellence OEs | 457, 60 and 17 | Assessed at the final assessment, surveillance and re-accreditation |
| IMS split | 9 core, 33 commitment, 2 achievement, 1 excellence | The achievement and excellence OEs are IMS.1.e, IMS.5.d and IMS.1.h |

Scoring is by sample. Each OE is scored from 1 to 5 on the share of sampled records or observations that meet it: a 4 is good compliance, where 61 to 80 per cent of samples meet the requirement, and a 5 needs 81 to 100 per cent. To be accredited at the final assessment a hospital needs at least 80 per cent overall compliance, no core OE below 4, and an average of at least 4 for every standard and every chapter. Weak system documentation can pull a score down by one.

> **Key takeaway:** A core OE drops below 4 when 60 per cent or fewer of sampled records meet it. Mandatory fields that stop a non-compliant entry from being saved protect you better than retraining alone.

## IMS.1 to IMS.3: information needs, data control and the record

The table gives NABH's standard, the OE count, what we would test in an HMS demo, and the evidence to have ready. NABH publishes its interpretation of each OE only in a separate paid guidebook, so the third column is our engineering reading of the OE wording, not NABH's text.

| Standard | OEs | What the HMS must do | Evidence to export |
|---|---|---|---|
| IMS.1 Information needs of patients, visitors, staff, management and external agencies are met | 8 (1 core, 1 achievement, 1 excellence) | Identify information needs (core, documented) and capture and disseminate them (documented); IT purchases match those needs; a maintenance plan for IT and network; a contingency plan that keeps information capture and dissemination running (IMS.1.e); accurate information resources; contribution to external databases as law requires, such as materiovigilance; digital health used to improve efficiency, safety and experience (IMS.1.h) | Information-needs matrix by user group; IT maintenance log; downtime procedure with paper forms and a re-entry log; list of statutory reports fed |
| IMS.2 Processes for management and control of data and information | 5 (all commitment) | Standardised data collection through mandatory fields and master lists; data analysed for needs; timely, accurate dissemination; stored and retrievable data (documented); clinicians and managers take part in choosing data | Data dictionary; master-data change log; a retrieval test; report schedule |
| IMS.3 Patients have a complete and accurate medical record | 7 (2 core: IMS.3.a and IMS.3.c) | One unique identifier per medical record (core); defined record contents (documented); a complete, up-to-date, chronological account (core); only authorised staff make entries (documented); every entry signed, dated and timed; author identifiable; authorised abbreviations only | Duplicate-UHID report with merge history; record templates by specialty; user-role matrix; an audit-log sample showing user, date and time per entry; approved abbreviation list |

IMS.3.a, the unique identifier, moved from commitment to core in the 6th edition, so duplicate registrations are now an accreditation risk and not only a billing one. See [master patient index, UHID and ABHA](/blogs/master-patient-index-uhid-abha) for how to prevent them.

Downtime deserves its own drill. IMS.1.e is an achievement-level OE, and NABH's summary of changes says its interpretation now adds that downtime is to be monitored. Log every outage with start, end and records re-entered.

## IMS.4 to IMS.7: continuity, security, retention and review

| Standard | OEs | What the HMS must do | Evidence to export |
|---|---|---|---|
| IMS.4 The medical record reflects continuity of care | 8 (all commitment) | Reason for admission, diagnosis and care plan; assessments and re-assessments; investigation results and care given; procedures; transfer details; a signed discharge summary; cause-of-death certificate copy; care providers can reach current and past records | List of discharged files without a signed summary; completeness report by doctor; a test where a covering doctor opens a past episode |
| IMS.5 Confidentiality, integrity and security are maintained | 6 (3 core: a, b, c) | Role-based access; no silent edits, with corrections kept as amendments; security controls (documented); newer security technology; disclosure only as the patient authorises or law requires; requests for record access handled consistently (documented) | User-access review record; audit-log export for one episode (view, create, edit, print); backup restore test report; disclosure and request register |
| IMS.6 Current documents and records are available and retained | 4 (2 core: a, b) | Document control with versions and review dates (core); retention by record type (core); retention keeps confidentiality; destruction only per written guidance | Controlled-document register; retention schedule in the system; destruction log with approvals |
| IMS.7 Medical records are reviewed | 7 (1 core: a) | Periodic review; a representative sample on statistical principles; named reviewers; defined parameters; both active and discharged patients; deficiencies documented; corrective and preventive action | Record-audit output: sample, checklist, deficiency list, closure tracking |

> **Watch out:** An audit log that exists but cannot be exported for one patient in minutes will not help in an assessment. Test the export before the assessor asks.

## KPIs: what the HIS must compute, and the fallback NABH expects

The 6th edition ends with a Key Performance Indicator annex. Its introduction says guidance explains how data can be captured from the HIS or EMR, and that where the system cannot collate a numerator or denominator it should at least allow manual entry of both, so the indicator value is still calculated automatically.

For the first indicator, time for initial assessment of indoor patients, the annex describes a system time stamp at the patient's arrival at the bed and another when the doctor documents the assessment. It adds that the system should track how many records could not be captured because of incomplete data.

Build for three things: time stamps captured at the point of care, a visible count of records excluded for incomplete data, and manual numerator and denominator entry that feeds the same calculation. Our [hospital KPIs dashboard guide](/blogs/hospital-kpis-dashboard) covers indicator design.

## What changed from the 5th edition

NABH's own summary of changes lists these IMS differences:

- IMS.1.h is new: digital health technology to improve operational efficiency, patient safety and patient experience (excellence level).
- IMS.1.f moved from excellence to commitment.
- IMS.3.a, the unique identifier, moved from commitment to core.
- IMS.1.e (contingency plan): the interpretation adds that downtime is to be monitored.
- IMS.4: the interpretation adds electronic signed medical records and the cause of death in the record.
- IMS.5.c: the interpretation adds risk assessment.
- IMS.6: the interpretation stresses implementing system documentation, and the medical council reference became the National Medical Commission.
- IMS.7: the interpretation stresses review of both physical and electronic records, and a checklist is added to the review (IMS.7.e).

The edition also pruned objective elements to 639 in total.

## Evidence an assessor can ask your HMS to produce

1. Audit-log export for one patient episode: who created, viewed, edited and printed, with times (IMS.3.d to IMS.3.f, IMS.5).
2. User-access matrix by role, and the last access review with a sign-off (IMS.3.d, IMS.5.a).
3. Backup schedule, and the date and result of the last restore test (IMS.1.e, IMS.5.b, IMS.5.c).
4. Downtime procedure, paper forms that mirror the screens, and the log of records re-entered after the last outage (IMS.1.e).
5. Duplicate-UHID report with merge history (IMS.3.a).
6. List of discharged files missing a signed discharge summary (IMS.4.f). Our [discharge process guide](/blogs/discharge-process-in-hospitals) covers the workflow behind it.
7. Retention schedule and destruction log (IMS.6.b, IMS.6.d).
8. The last record-review sample with deficiencies and the corrective actions closed (IMS.7).

If your vendor needs a day of custom work to produce any of these, treat that as a finding before the assessor does. Access control and disclosure also overlap with the [DPDP Act obligations for hospitals](/blogs/hospital-data-security-dpdp-act), so one permissions model can serve both.

## What NABH does not require of your software

The IMS chapter names no product, no vendor and no software certification. Accreditation is granted to the hospital. The standards describe records in both physical and electronic form, and NABH's change summary refers to both.

NABH does run a separate Digital Health Standards programme that certifies HIS, EMR and clinic software, which we explain in [NABH-certified hospital software explained](/blogs/nabh-certified-hospital-software-explained). It is a trust marker for vendors, not a prerequisite for hospital accreditation. Organisations with 50 beds or fewer sit under NABH's [small healthcare organisation programme](https://nabh.co/programmes/small-healthcare-organisation-shco-accreditation-programme/), which has its own standard, so check the current edition before you plan.

## Working with Algon on records that survive an NABH sample

We build hospital operating systems in which every record carries a user and a time stamp, access is role-based, and corrections leave a trail, because those are the properties IMS.3 and IMS.5 test. Our [hospital management system](/healthcare/hospital-management-system) service lists an audit trail on every record, role-based access, and a backup and recovery plan among the controls built in from the first module.

We shape the system around your existing NABH documentation: your forms, your abbreviation list and your retention schedule. The new system runs alongside your registers until each department trusts it, and each hand-off has a named owner. The records and OPD modules and the inpatient, pharmacy and lab modules of our [Kerala mental-health hospital build](/work/hospital-os-patient-records-opd) show the approach in practice; see also the [inpatient, pharmacy and lab case study](/work/hospital-os-ipd-pharmacy-lab).

We do not sell a ready-made product, we will not call any custom build NABH-certified, and we cannot make a hospital accredited. What we can do is make the evidence cheap to produce.

## What to do next

1. Download [NABH's 6th edition standards](https://portal.nabh.co/images/Standards/NABH%20Hospital%20Accreditation%20Standard%206th%20Edition%20January%202025.pdf), read chapter 10, and mark the 9 core OEs.
2. Run the eight exports above in your current HMS this week and note which take more than an hour.
3. Pull 30 recent discharged files and check each for a signed, dated, timed entry with an identifiable author. A core element needs more than 60 per cent of sampled files to pass.
4. Test a backup restore and a downtime drill before the assessor does.
5. Give your vendor a written list of gaps with dates.`,
    faq: [
      { q: "How many standards and objective elements are in the NABH 6th edition?", a: "The 6th edition has 10 chapters, 100 standards and 639 objective elements. Of these 105 are core, 457 are commitment, 60 are achievement and 17 are excellence. The Information Management System chapter has 7 standards and 45 objective elements." },
      { q: "What changed in the IMS chapter between the 5th and 6th edition?", a: "IMS.1.h is a new excellence-level element on digital health technology, IMS.1.f moved from excellence to commitment, and IMS.3.a (unique identifier) became a core element. Several interpretations were also extended, for example to monitor downtime and to cover electronic signed records." },
      { q: "Do I need an HMS to get NABH accreditation?", a: "The standards name no product or software requirement. They require complete, authenticated, secure and reviewed medical records, and an HMS makes that cheaper to prove when assessors sample records. Check your case with NABH or your consultant." },
      { q: "What records and audit logs will an NABH assessor ask to see?", a: "NABH scores sampled records against objective elements, so expect to show entries that are signed, dated and timed with an identifiable author, access controls, and evidence of record review. NABH's standard does not list exports, so the eight in this post are our reading of the wording." },
      { q: "How many chapters are there in the NABH 6th edition?", a: "Ten: Access, Assessment and Continuity of Care; Care of Patients; Management of Medication; Patient Rights and Education; Infection Prevention and Control; Patient Safety and Quality Improvement; Responsibility of Management; Facility Management and Safety; Human Resource Management; and Information Management System." },
      { q: "What does NABH expect during software downtime?", a: "IMS.1.e expects a contingency plan that keeps information capture, integration and dissemination running. NABH's summary of changes says the interpretation now adds that downtime is to be monitored, so keep paper forms, a re-entry process and a downtime log." },
    ],
    cta: { title: "Make NABH evidence a by-product of daily work", text: "We build hospital systems around your NABH documentation, so audit trails, signed records and exports exist before the assessor arrives.", href: "/healthcare/hospital-management-system" },
  },

  // PURPOSE: A hospital buyer who reads "NABH certified", "NABH accredited", "NABH compliant" and "NABH ready" on vendor sites and cannot tell which is real; the top result uses the terms interchangeably and no neutral explainer exists. This post separates what NABH actually issues from claims nobody issues, gives NABH's own eligibility gates (ABDM M3 certificate plus 3 or 10 deployments), fees and test design, a claim-verification table, and a ten-minute verification routine built from NABH's live directory, with what we observed on 1 December 2026.
  {
    slug: "nabh-certified-hospital-software-explained",
    title: "NABH Certified Hospital Software: What It Means, How to Verify",
    metaTitle: "NABH Certified Hospital Software: How to Verify the Badge",
    description: "NABH certified hospital software explained: what NABH really certifies, the ABDM gate, a claim-verification table and a ten-minute way to check a vendor.",
    excerpt: "NABH accredits hospitals and separately certifies software. 'NABH compliant' and 'NABH ready' are not NABH certifications. Here is what each badge proves and how to check it on nabh.co.",
    category: "Hospital Management",
    tags: ["NABH", "Certification", "HIS", "EMR"],
    keywords: ["nabh certified hospital software", "nabh accredited software", "is nabh certified software mandatory", "nabh ready vs certified", "nabh digital health standards", "nabh certified healthcare software list", "nabh software certification", "nesta testing nabh"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80",
    imageAlt: "A person reviewing and signing a paper document, representing checking certificates before signing a hospital software contract",
    content: `NABH certifies software only through its Digital Health Standards programme, and a product counts as NABH-certified only if it appears on NABH's own list of certified healthcare software with certificate numbers. "NABH accredited" belongs to hospitals. "NABH compliant", "NABH ready" and "NABH aligned" are not NABH certifications, and we found no NABH programme that issues them. The hospital standards we read contain no requirement to use certified software.

NABH-certified hospital software is a hospital information system (HIS), EMR or clinic management system (CMS) that has been tested by a NABH-empanelled agency against NABH's published test cases and approved by NABH's certification committee, with a certificate valid for two years at Basic or Advanced level.

## Seven claims on vendor brochures, and what each can really mean

| Claim | Who can issue it | What it proves | How to verify | What it does not prove |
|---|---|---|---|---|
| NABH-certified HIS, EMR or CMS | NABH, Digital Health Standards programme | One named product was tested and approved; two-year validity | NABH's certified software list: match product, certificate numbers, level, dates | That every objective element passed, that your customised build is covered, or that your hospital is accredited |
| NABH-accredited hospital | NABH, hospital accreditation | The hospital met hospital standards at assessment; valid four years | NABH certificate verification with the certificate number | Anything about the software it runs |
| NABH Digital Health accredited or certified (hospital) | NABH | A hospital's digital maturity: Silver, Gold or Platinum for accreditation, Silver for certification | The hospital's NABH certificate | That a given software product is certified |
| NABH compliant, ready or aligned | No NABH programme that we found | A vendor's own opinion | Ask which objective elements, which version, tested by whom | Anything |
| ABDM certified or M1-M2-M3 compliant | NHA, after sandbox exit and committee review | Software integrated and approved for ABDM production | Ask for the approval, milestones and date | NABH certification, or clinical content quality |
| Safe to Host or WASA certified | STQC-approved or CERT-In empanelled auditor | A web application security assessment of one platform | The certificate: scope, platform, expiry | That the whole system is secure; certificates expire |
| ISO 27001 | An accredited certification body | The vendor's information security management system | Certificate number, scope, certifying body | Product features |

For ABDM, NHA's sandbox page reports 670 successful integrators, but we could not find a public per-vendor list to check a claim against, so ask the vendor for the approval itself.

## What NABH certification tests

NABH runs two software programmes: [HIS and EMR certification](https://nabh.co/programmes/digital-health-standards-his-emr-systems/) (first edition, September 2024) and [clinic management system certification](https://nabh.co/programmes/digital-health-standards-for-clinic-management-system/) (first edition, September 2025). Both have Basic and Advanced levels and two-year validity. The process is online: application, fee, technical evaluation, demonstration and testing by NABH-approved agencies, assessment feedback, then a committee decision.

The HIS and EMR [test-case book](https://portal.nabh.co/images/Standards/Test%20Cases%20for%20NABH%20Digital%20Health%20Standard%20for%20HIS%20and%20EMR%20Systems.pdf) has eight chapters, including Digital Application Controls and Digital Operations Management, and we counted more than 220 objective-element tests. Most are run as a manual demonstration. A few are accepted on an external certificate. In the IMS chapter, for example, support for ABDM FHIR profiles and NHCX is confirmed by ABDM certification, ISO 27001:2022 and ISO 82304 are confirmed by external certificates, and the system must compute and export NABH KPIs. Coding tests cover ICD-10 or ICD-11 or SNOMED CT, lab terminologies, DICOM and drug coding.

| Programme | Eligibility | Levels | Listed fee for two years |
|---|---|---|---|
| HIS or EMR | At least 3 deployments in operational hospitals in India and a valid ABDM M3 compliance certificate | Basic, Advanced | 50,000 (Basic) or 1,00,000 (Advanced) for HIS or EMR alone; 75,000 or 1,50,000 for both |
| Clinic management system | At least 10 deployments in operational clinics in India and a valid ABDM M3 compliance certificate | Basic, Advanced | 25,000 (Basic) or 35,000 (Advanced) for CMS alone |

NABH's pages add 18 per cent GST, and testing charges are paid by the vendor directly to the testing agencies. The pages print the fees without a currency symbol; they are presumably rupees. NABH reserves the right to change fees and eligibility without notice.

## Two gates that rule out most products

The eligibility rules above have consequences you can use.

- **ABDM comes first.** A product without a valid ABDM M3 certificate cannot hold a NABH software certificate. "NABH-certified" therefore implies ABDM M3, and you should verify both. Our [sandbox-to-production runbook](/blogs/abdm-sandbox-certification-vendor-runbook) explains what that certificate takes.
- **Deployments count.** A system built for one hospital cannot apply, because the minimum is 3 hospital deployments or 10 clinics. A missing certificate on a custom build is not a defect. A product vendor with dozens of customers and no certificate is worth a question.

## Is NABH-certified software mandatory?

For hospital accreditation, no. The 6th edition's IMS chapter names no product or certification; our [NABH 6th edition checklist](/blogs/nabh-6th-edition-hospital-software-checklist) walks through what it does require. NABH's own FAQ frames vendor certification as a way to validate reliability and build trust, with a benefit in tenders, government empanelment and large deployments. That makes it a market advantage, not a precondition.

For insurers and schemes, the 6th edition says its standards provide an objective basis for empanelment by insurance companies. That concerns hospital accreditation. We found no scheme or insurer rule requiring certified software, so read your TPA contract or tender.

## What NABH's directory shows today

On 1 December 2026 the directory held 34 listings: 20 for HIS and EMR together, 10 clinic management systems, 2 HIS only, 1 EMR only and 1 oncology workstation. Thirty-one were at Advanced level and two at Basic; the oncology listing carries its own certificate type. Every NABH certificate we saw ran for two years and none had expired.

That is a small pool. A buyer shortlisting HIS products in India can check every certified option in an afternoon, and can use the same page to test any vendor who claims to be on it.

## How to verify a listing in ten minutes

1. Open [NABH's certified healthcare software page](https://nabh.co/nabh-certified-healthcare-software/) and filter by category and level.
2. Open the listing for the exact product the vendor is selling. One vendor can have separate listings for HIS, EMR and CMS.
3. Read the certificate numbers and dates. The numbers we saw follow a pattern such as DH-HIS-A-2026-0013, which appears to encode programme, product type, level (A or B), year and serial. Validity runs two years.
4. Match the legal entity on the listing to the party in your contract.
5. Read the objective-element coverage by chapter. Listings show total OEs, certified OEs and a coverage percentage per chapter (for example AAC, COP, MOM, DAC, DOM, FPM, HRM and IMS).
6. Check the security certificate dates.
7. Ask for the ABDM milestone approval and its date.
8. For a hospital's own accreditation, use the certificate verification tool on nabh.co with the certificate number.

> **Key takeaway:** "Certified" is not binary. On 1 December 2026 we opened all 34 listings. IMS coverage ranged from 33 to 100 per cent of certified objective elements, so two certified products can differ materially.

> **Watch out:** On 15 of those 34 listings the latest security certificate shown had an end date already past. That may be an upload lag rather than a lapse, but it is exactly the question to put to a vendor.

## Eight questions that expose "NABH ready"

1. Which NABH certificate number covers the exact version you will install for us?
2. Which objective elements are not certified, and when will they be?
3. Which NABH-empanelled testing agency tested it, and when?
4. Can we see the ABDM M3 approval and the current security certificate, with dates and platforms?
5. If you customise it for us, does the certified scope still apply?
6. Can you demonstrate live: an audit log for one patient, a role matrix, a backup restore, downtime mode and a KPI export?
7. Who renews the certificate in two years, and what happens to our contract if it lapses?
8. Which customers run the certified version in production?

Use these inside a wider selection process. Our guide on [how to choose hospital management software](/blogs/how-to-choose-hospital-management-software) covers references and demos, and [DPDP Act obligations for hospitals](/blogs/hospital-data-security-dpdp-act) covers the data side.

## How Algon approaches NABH and certification claims

We build systems around your hospital rather than sell a certified product, so we will not call a custom build NABH-certified. Our [hospital management system](/healthcare/hospital-management-system) work is built around your hospital's own documentation and processes, which is what an assessor actually samples.

What we can offer is process you can check. Every step and hand-off has a named owner. We build in short cycles you see early, and the new system runs alongside your registers until each department trusts it. We fix the process and the data before adding anything on top. Code and accounts are in your name, so if you later decide to certify a product you own, nothing is locked in a vendor's account.

We design the controls NABH's test cases look for, such as audit trails, role-based access and KPI export, and we will walk through the eight questions above with you for any vendor, including us. Our guide on [custom versus off-the-shelf hospital software](/blogs/custom-vs-off-the-shelf-hospital-software) covers when each route fits.

## What to do next

1. Before you shortlist, open NABH's listing for each product and record certificate numbers, level and dates.
2. Check the ABDM M3 approval and security certificate dates in writing.
3. Put the eight questions in your RFP and score answers, not claims.
4. Write certificate warranties and renewal duties into the contract.`,
    faq: [
      { q: "Is NABH certified software mandatory for hospitals?", a: "No. NABH accredits hospitals, and the standards for hospitals name no software product or software certification. NABH's separate Digital Health Standards programme certifies software and is a trust marker for vendors, not a precondition for hospital accreditation." },
      { q: "Does NABH certify software or hospitals?", a: "Both, through different programmes. Hospitals are accredited against the hospital standards, with a four-year certificate. HIS, EMR and clinic management software are certified under the Digital Health Standards, with a two-year certificate at Basic or Advanced level." },
      { q: "How can I check if a vendor's NABH claim is genuine?", a: "Find the exact product on NABH's certified healthcare software page and match the certificate numbers, level, validity dates and the legal entity to your contract. Then read the objective-element coverage by chapter and ask for the ABDM M3 approval and current security certificate." },
      { q: "What is the difference between NABH accredited, certified, compliant and ready?", a: "Accredited is issued to hospitals, and certified is issued to software or, for some programmes, to hospitals. Compliant, ready and aligned are not NABH certifications, and we found no NABH programme that issues them, so treat them as claims to test with specific questions." },
      { q: "What do NABH-empanelled software testing agencies test?", a: "They run NABH's test cases for the product: a manual demonstration for most objective elements and external certificates for a few, such as ABDM certification and ISO 27001:2022. The HIS and EMR test book has eight chapters, and vendors pay the agencies directly." },
      { q: "Is NABH-certified software mandatory for insurance empanelment?", a: "We found no insurer or scheme rule that requires it. NABH's 6th edition says its hospital standards provide an objective basis for empanelment by insurers, which concerns the hospital's accreditation, not its software. Check your TPA contract or tender." },
    ],
    cta: { title: "Check any vendor's NABH claim before you sign", text: "We build hospital systems around your own NABH documentation and will test any vendor's claims with you using the same questions.", href: "/healthcare/hospital-management-system" },
  },

  // PURPOSE: Kerala hospital owners and billing heads empanelled (or considering empanelment) under AB-PMJAY-KASP, who find only consumer hospital lists and government PDFs when they search for software. This post gives the actual clocks and rules (NHA claims manual, CAG audit, Kerala SHA circulars and FAQ), turns them into a clock-and-checklist table, a rejection-reason-to-control table and a claim-board data model, adds the April 2026 NHCX incentive line and the Oommen Chandy scheme change, and states which rules are dated and must be re-confirmed.
  {
    slug: "pmjay-kasp-hospital-software-kerala",
    title: "PM-JAY and KASP Hospital Software: What It Must Track in Kerala",
    metaTitle: "PM-JAY and KASP Hospital Software: What It Must Track",
    description: "PM-JAY and KASP hospital software must run claim clocks, enforce document checklists and track queries to payment. Rules and a rejection table for Kerala.",
    excerpt: "KASP claims are won or lost on clocks and documents. Here are the rules with sources and dates, and what your hospital software must track to avoid auto-rejection and short payment.",
    category: "Hospital Management",
    tags: ["PM-JAY", "KASP", "Claims", "Kerala"],
    keywords: ["pmjay kasp hospital software", "kasp claim software kerala", "pmjay claim rejection reasons", "pmjay empanelment software requirements", "kasp hospital empanelment", "pm-jay claim turnaround time", "state health agency kerala claims", "hospital software for ayushman bharat claims"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1600&q=80",
    imageAlt: "Surgical team gathered under an operating theatre light, representing the procedure packages hospitals claim under PM-JAY and KASP",
    content: `KASP is Kerala's version of AB PM-JAY, and for a hospital its claim outcomes depend heavily on clocks and documents. A claim is lost to a 48-hour pre-authorisation window, an upload that slips past 45 days or a query nobody answered. Hospital software must therefore do four things: run the clocks, block claims whose documents are missing, track every claim from query to payment, and reconcile what was claimed with what was paid.

This post lists the rules with sources and dates, then turns them into software requirements. It is for Kerala hospitals; the clocks come from national PM-JAY documents that Kerala's State Health Agency (SHA) applies.

> **Watch out:** The clocks below come from NHA's Claims Adjudication Manual 2.0 (October 2020, hosted on SHA Kerala's site), a CAG audit and SHA circulars. NHA and SHA revise them. Confirm the current clocks with your SHA District Project Coordinator before you configure anything.

## KASP by the numbers: why claim hygiene decides cash flow

| Hospitals | Pre-authorisations | Claims | Claimed amount | Average claim |
|---|---|---|---|---|
| Public | 45,34,917 | 44,99,128 | ₹6,293.0 crore | ₹13,987 |
| Private | 28,75,260 | 28,58,252 | ₹3,585.7 crore | ₹12,545 |

The counts and amounts are cumulative to October 2026 from the SHA Kerala [treatment support page](https://sha.kerala.gov.in/?page_id=3013). The average is claimed amount divided by claims, our calculation. SHA's home page lists 180 public and 365 private empanelled hospitals. The scheme covers ₹5 lakh per family per year, SHA has run it in trust mode since 1 July 2020, and its scheme page says claims are serviced by a TPA or implementation support agency.

At about ₹12,500 ($133) per private claim, each rejection or short payment is small and frequent. That is why the system must catch it, not a month-end review. Cash flow is a state-level concern too. KASP payments to hospitals in 2025-26 were about ₹410.6 crore to private hospitals and ₹608.1 crore to public hospitals, according to the Kerala Assembly reply to question 211 of 22 June 2026.

## The clocks your system must run

The rules below are the private-hospital turnaround table in NHA's [Claims Adjudication Manual 2.0](https://sha.kerala.gov.in/wp-content/uploads/2022/08/Claims-Adjudication-Manual-2_0-final.pdf), as hosted by SHA Kerala.

| Step | Rule for private hospitals | What the HMS should do |
|---|---|---|
| Pre-authorisation after registration | Start within 48 hours; reminder at 24 hours; auto-rejection at 48 hours, then re-register | Start a countdown at beneficiary registration; alert at 24 hours |
| Pre-authorisation decision | 6 working hours as set in TMS; auto-approval after 6 hours | Show pending requests and time elapsed |
| Answering a pre-authorisation query | 24 hours; reminders at 24 and 48 hours; auto-reject after 72 hours | Route to the treating doctor with a visible timer |
| Claim upload after discharge | As soon as possible, within 7 days; 7 to 21 days needs SHA approval; 21 to 45 days needs CEO SHA approval; later is not admissible | Checklist gate before billing closure; ageing alerts at day 1, 3 and 5 |
| Answering a claim query | Within 7 days; reminders at days 1 and 3; auto-reject after day 7 | One owner per query; countdown |
| Payment | 15 days within the state; 30 days for portability | Ageing buckets by status; escalate at day 15 |
| Appeal | Grievance to the District Grievance Nodal Officer within 15 days of rejection | Show the appeal deadline beside every rejection |

Two details matter. First, the CAG's performance audit of PM-JAY (Report No. 11 of 2023) records that guidelines then cut payable claim amounts by 0.1 per cent for each day of upload delay beyond seven days from discharge. On an average private claim, eight days past that seven-day limit costs about ₹100. The [CAG chapter](https://cag.gov.in/uploads/download_audit_report/2023/09_Chapter-V-064d22bab412c53.02505839.pdf) also records the 15-day and 30-day payment rule.

Second, a [Kerala SHA circular of 22 July 2020](https://sha.kerala.gov.in/wp-content/uploads/2020/08/Circular-Claims_22072020.pdf) says processing doctors raise a query only once, and that a claim forwarded without the requested document is rejected. The second answer must be complete.

> **Key takeaway:** One query, seven days. Build the query response as a task with an owner, and do not enable "forward" until the requested document is attached.

## Documents by package: block the claim until they exist

| Situation | What SHA or NHA expects | HMS control |
|---|---|---|
| Every admission | Live photo of the beneficiary at the counter, or valid government ID in an emergency (SHA circular, 22 July 2020) | Mandatory capture at registration, tied to the episode |
| Haemodialysis | Patient details, diagnosis and date; dialysis chart with pre- and post-dialysis vitals, signed by authorised personnel | Template with required vitals and e-signature |
| Peritoneal dialysis | Details, diagnosis and date; consumables invoice; prescription signed by the treating doctor | Attachment slots that must be filled |
| Chemotherapy | Diagnosis; signed regimen charts with dates; transfusion slips if applicable; drug bar codes or invoice; a full cycle only with IP admission on day 1 and discharge on the last day, per HBP 2.0 | Cycle-aware admission and discharge dates |
| Radiotherapy | Diagnosis; dated charting signed by authorised personnel | Signed charting before claim |
| General ward claims | Case papers with the drug chart and progress notes for every day claimed (SHA FAQ) | Daily completeness check |
| Surgery | Pre- and post-operative imaging (SHA FAQ); OT and anaesthesia notes, implant sticker and discharge summary (NHA standard query list) | Package-linked checklist |

SHA's FAQ page was last modified in October 2025 and part of it is headed "FAQ by TPA", so treat it as guidance and confirm against current circulars.

## Rejection reasons and the control that prevents each

NHA's manual lists the standard claim rejection reasons that appear in the TMS drop-down. Most are about documents and timing, not clinical judgement.

| Standard rejection reason | Control in the HMS |
|---|---|
| Cash bill generated, paid by patient | Block patient-pay billing on a scheme episode unless a supervisor records a reason |
| Delayed or no query reply | Query inbox with owner and timer |
| Delayed or non-submission of claim | Days-since-discharge ageing board |
| Incomplete documents after multiple queries | Package checklist enforced before first submission |
| Unclear or overwritten documents | Legibility prompt at upload; typed discharge summary; no overwriting |
| OPD converted into IPD, justification not found | Mandatory admission justification for conversions |
| Outside scope of cover (exclusions) | Exclusion flags at the pre-authorisation stage |
| Package selection: hospital not empanelled for the specialty | Empanelled specialties held per hospital; block other packages |
| Package selection: mismatch with diagnosis, treatment, gender or age | Rule check at package selection |
| False or fraudulent claim | Audit trail with no silent edits |

This table is why our [TPA claims management guide](/blogs/hospital-insurance-tpa-claims-management) and our [hospital billing software guide](/blogs/hospital-billing-software-india) treat claim rules as data, not as a billing screen.

## The claim board: what to track and report

Whoever runs the hospital, the same handful of numbers tell you whether claims are flowing: total eligible claims, the eligible amount, claims approved fully and partially and the reasons, amounts received, and the number and amount of rejected claims. An unjust rejection should be followed up through the scheme's grievance route, so the board should show which rejections are still open. Confirm the current grievance process with your District Project Coordinator.

| Report | Fields | Reviewed by | Frequency |
|---|---|---|---|
| Claim ageing | Days since discharge; status (with claim processor, accounts, SHA, paid, rejected) | PM-JAY coordinator | Daily |
| Query tracker | Raised, answered, count, hours left | Treating doctor and coordinator | Daily |
| Rejection register | Reason, amount, appeal deadline | Billing lead | Weekly |
| Claimed, approved and paid | By package; partial approvals; short payments | Finance | Monthly |

Leakage from missed charges and short payments overlaps with our [hospital revenue leakage audit](/blogs/hospital-revenue-leakage-audit).

## NHCX and incentives: ask before you build

NHA's Digital Health Incentive Scheme Corrigendum 7 (9 April 2026) includes a line for AB PM-JAY claims filed in FHIR format through NHCX and linked to an ABHA address: ₹200 per claim or 10 per cent of the claim amount, whichever is lower, to the facility, and ₹10 per claim to the software vendor, capped at ₹1 crore each. The corrigendum ran from April to September 2026. On an average private KASP claim of ₹12,545, 10 per cent is ₹1,254, so the ₹200 limit would apply.

Your SHA can say if your claims can route that way. Kerala SHA's site links NHA's beneficiary, empanelment and provider portals, and we found no Kerala notice moving claims to NHCX. Keep any FHIR mapping in a separate layer. Our [NHCX guide](/blogs/nhcx-national-health-claims-exchange-for-hospitals) explains the exchange, and [ABDM integration cost](/blogs/abdm-integration-cost-india) shows how to price the work.

## When the scheme changes, build for it

On 25 September 2026 Kerala formed a technical committee to prepare, within four months, a detailed project report on the Oommen Chandy Health Insurance Scheme, which aims at cover of up to ₹25 lakh per family. [Onmanorama's report](https://www.onmanorama.com/news/kerala/2026/09/25/25-lakh-health-cover-for-every-family-panel-to-prepare-dpr-for-oommen-chandy-insurance-scheme.html) says the committee will examine integration with existing schemes, hospital empanelment and claims management, and that implementing it through SHA is one option. Nothing is final.

A claims module that hard-codes KASP package lists, rates and clocks will need rework. Keep the scheme, package master, rate list, document checklist and clock rules as dated data tables, and keep a state's rules separate from your billing logic. Our [best hospital management software in Kerala guide](/blogs/best-hospital-management-software-in-kerala) covers wider selection criteria.

## How Algon builds scheme-claim tracking into a hospital system

We build the claim board as part of the billing and discharge flow of a [hospital management system](/healthcare/hospital-management-system), with a named owner for each hand-off: registration, pre-authorisation, discharge, claim and payment. We build in short cycles, so your PM-JAY coordinator sees the clock board early and tells us what is wrong with it.

The billing, admin and analytics modules we built for a specialty mental-health hospital in Kerala, described in our [billing, admin and analytics case study](/work/hospital-os-billing-admin-analytics), are the blocks we start from. Scheme-specific rules are scoped with you against your SHA's current circulars. We fix the process and data first: package masters, document checklists and clock rules must be right before automation or AI is worth adding.

Connectors to NHA's portals or NHCX are scoped under our [healthcare integration](/healthcare/healthcare-integration) work, and only where the portal allows. We do not publish prices, and we do not promise payment outcomes, because payment depends on the scheme, not on software.

## What to do next

1. Ask your District Project Coordinator for the current clocks and document lists in writing.
2. Export 90 days of claims and compute days from discharge to upload, queries per claim, rejection reasons, and paid against claimed.
3. Fix the top reason first. It is usually documents or timing.
4. Put the clocks and checklists into your HMS with owners and timers.
5. Keep scheme data in dated tables so a change in Kerala's schemes is a configuration task.`,
    faq: [
      { q: "What is KASP and how is it different from PM-JAY?", a: "KASP, Karunya Arogya Suraksha Padhathi, is Kerala's convergence of AB PM-JAY with the earlier RSBY, CHIS, senior citizen and Karunya Benevolent Fund schemes. It covers ₹5 lakh per family per year, and since 1 July 2020 Kerala's State Health Agency has run it in trust mode." },
      { q: "What is the time limit for submitting a PM-JAY or KASP claim after discharge?", a: "NHA's Claims Adjudication Manual 2.0 asks private hospitals to submit as soon as possible and within 7 days. From 7 to 21 days needs SHA approval, 21 to 45 days needs CEO SHA approval, and beyond 45 days claims are not admissible. Confirm current limits with your SHA." },
      { q: "Why are PM-JAY claims rejected?", a: "NHA's standard rejection reasons are mostly about documents and timing: delayed or no query reply, delayed submission, incomplete or illegible documents, cash bills, package mismatch and exclusions. Few are clinical. That is why software controls on clocks and checklists matter." },
      { q: "How long does PM-JAY claim payment take?", a: "NHA's turnaround time is 15 days within the state and 30 days for portability claims. Actual payment depends on state funds, and Kerala used a bill-discounting facility in 2026 to keep claims settling. Track claim ageing instead of assuming the clock is met." },
      { q: "Do hospitals need ABDM or NHCX to claim under PM-JAY?", a: "We found no national rule requiring it. NHA's incentive scheme did include a payment for PM-JAY claims filed through NHCX between April and September 2026, so ask your SHA whether your claims can route that way before you invest." },
      { q: "Can a hospital appeal a rejected claim?", a: "Yes. NHA's manual lets an empanelled hospital file a grievance with the District Grievance Nodal Officer within 15 days of rejection, and the SHA can revoke a rejection. Show the appeal deadline next to every rejected claim." },
    ],
    cta: { title: "Track every KASP claim from query to payment", text: "We build claim clocks, document checklists and a claim board into hospital systems, scoped against your SHA's current circulars.", href: "/healthcare/hospital-management-system" },
  },

  // PURPOSE: A software vendor or CTO told to "get ABDM certified" who needs the sequence, gates, artefacts, owners and failure modes, not another what-is-ABDM page or cost table. Built from NHA's current developer portal as read on 1 December 2026 (HIE-CM v3 docs, M1 to M4 and P1 to P4, the relaunched sandbox): a six-stage runbook with owners, the official test-case counts and documented failure points, the multi-tenant bridge design, the exit-form documents, what NHA does not publish, and what is and is not mandatory. Cost is deliberately left to the sibling cost post.
  {
    slug: "abdm-sandbox-certification-vendor-runbook",
    title: "ABDM Sandbox Certification: A Vendor's Runbook to Production",
    metaTitle: "ABDM Sandbox Certification: Vendor Runbook to Production",
    description: "ABDM sandbox certification runbook for vendors: six stages from registration to production keys, with artefacts, test packs, audits and what is mandatory.",
    excerpt: "A vendor-side runbook from ABDM sandbox registration to production credentials, built from NHA's current developer portal: stages, owners, artefacts, test packs and failure points.",
    category: "Healthcare IT",
    tags: ["ABDM", "Sandbox", "Certification", "Integration"],
    keywords: ["abdm sandbox certification", "abdm sandbox", "abdm sandbox exit", "abdm m1 m2 m3 certification", "hip hiu integration", "abdm compliant software", "abdm production access", "safe to host certificate abdm", "abdm functional testing agency"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1600&q=80",
    imageAlt: "Network cables plugged into a patch panel, representing the interfaces between healthcare software and the national ABDM network",
    content: `ABDM sandbox certification is a six-stage path on NHA's developer portal: register an organisation, get credentials, build the milestones that match your product's role, test, pass a functional-testing report, a security audit and a Health Tech Committee demonstration, and then receive production credentials by email. Certification runs once for the whole integration, and M4 has no separate certification. NHA's pages publish no fees and no durations, so this runbook covers sequence, artefacts and failure modes.

It is written from NHA's developer portal as it stood on 1 December 2026, covering the HIE-CM v3 documentation and the relaunched sandbox. The sandbox page reports 670 successful integrators and 2,93,676 facilities using ABDM-enabled software, so the path is well travelled. For cost, see [ABDM integration cost line by line](/blogs/abdm-integration-cost-india). For what ABDM is, see the [ABDM integration guide](/blogs/abdm-integration-hospital-software).

## The six stages, who owns each, and what you hand over

| Stage | What happens | Artefact | Owner |
|---|---|---|---|
| 1 Onboard | Register the organisation; the Health Tech Committee approves access | Sandbox account; organisation, product and contact details; integration category | You |
| 2 Access | Receive client ID and secret; register one public callback URL | Credentials; reachable callback endpoint | You |
| 3 Build | Implement the milestones your role needs; test in sandbox | Working flows; your own test evidence | You |
| 4 Test, review, audit | Functional testing; NHA internal review and demo; security audit; exit form | Functional testing report; Safe to Host certificate; GSTIN certificate; signed undertaking | You with two third parties, then NHA |
| 5 Committee demonstration | The Health Tech Committee evaluates compliance, milestones, readiness and security | Committee decision | NHA |
| 6 Go live | NHA issues production credentials to the registered email | Production client ID and secret | NHA, then you |

> **Key takeaway:** Stages 4 to 6 happen once for the whole integration, not per milestone. Do not submit until every milestone your role needs works end to end.

## Stages 1 to 3: register, connect, build

Eligible entities are health information providers and users, service providers, payers and health-tech companies. You need a publicly reachable callback URL, organisation and product details, and an integration category. Approval comes from the Health Tech Committee, after which you receive a client ID and secret. The sandbox gateway is dev.abdm.gov.in with the header X-CM-ID set to sbx.

> **Tip:** Register under the legal entity that will own the product and its certificates. Production credentials go only to the registered email, and the exit form needs that entity's GSTIN certificate.

Pick milestones by role. NHA's table says facility software (HMIS-type) needs M1 and M4, treats M2 as the bulk of the build, and adds M3 where it also reads records it did not create. A user-only product such as an insurer or analytics tool needs M1, treats M3 as the bulk, does not need M2, and confirms M4 at onboarding. Personal health record apps use P1 to P3.

Design for many facilities from day one. NHA says one bridge serves every facility linked to it, whether that is one or a hundred. Client ID, secret and callback URL belong to your integration. Facility ID, bridge ID, HIP name and type belong to each facility. Every callback for every facility arrives at one URL, so route on the X-HIP-ID header for M2 or X-HIU-ID for M3 and drop callbacks for facilities you do not serve. NHA calls a callback URL or client secret stored in a facility's settings a design error.

Get a facility ID early. M2 cannot be tested end to end without one, and you can obtain it through the M4 APIs or manual registration on the NHPR portal.

## What the test packs check, and where integrations fail

| Milestone | Official test cases | Documented failure points |
|---|---|---|
| M1 ABHA | 100 listed in 17 sections, across creation and login routes | Aadhaar sent before consent is collected fails testing (CRT_ABHA_102); OTP resend after 60 seconds with at most 2 attempts; a returning patient must not create a duplicate; one ABHA per patient ID in the HMS |
| M2 provider | 13, all mandatory | Patient matching on user-initiated linking (mobile, then name, gender and age within 5 years); SMS deep link when no ABHA address exists; sharing only the permitted record types within the consent date range, encrypted |
| M3 user | 16: 8 mandatory for all, 8 more (fetching each record type) for private entities | Denied, expired and revoked consents must stop access; every fetch is a fresh permission check against an artefact the patient can revoke |
| FHIR bundles | NRCeS implementation guide 6.5.0, FHIR validator 6.2.1 | Wrong code system URI; attester organisation identifier not matching the facility's registered HIP ID; first entry not a Composition; absolute fullUrl values |

NHA's [M1 test case list](https://docs.abdm.gov.in/docs/hiecm/v3/resources/test-cases/m1) is grouped by route: Aadhaar OTP, face authentication, biometric, demographic for government integrators and driving licence. Choose the routes you will build before you estimate. Its build-quality guidance adds rules worth encoding early. OTP requests, verification and enrolment are not safe to retry. Callback handlers must deduplicate because ABDM repeats callbacks. Aadhaar numbers, OTPs and passwords must never reach a log or database. Scan-and-register must be acknowledged within thirty seconds.

Validate every bundle in your pipeline, not only before the audit. Our [HL7 and FHIR integration guide](/blogs/hl7-fhir-integration-guide) covers the standards, and our [DevOps in healthcare](/healthcare/devops-in-healthcare) service covers the release pipelines where such checks run. NHA's [bundle validation page](https://docs.abdm.gov.in/docs/hiecm/v3/resources/standards/fhir/bundles) lists the validator command and rules.

NHA's troubleshooting index names five symptoms: a callback that never arrives after a 202, every call returning 401, an OTP that never arrives, discovery or linking that is accepted and then stalls, and a consent stuck in Requested. When you raise a ticket, include the API called, the REQUEST-ID and TIMESTAMP headers, the full response and the callback body. Never post tokens, secrets or real patient identifiers.

## Stage 4: functional testing, security audit and the exit form

Contact an empanelled functional-testing agency, have it complete functional and non-functional testing, and share its report with NHA's integration team. NHA then schedules an internal demonstration after approving the reports.

The security audit is a Web Application Security Assessment by an STQC-approved or CERT-In empanelled agency, which issues a Safe to Host certificate. It runs on your staging URL and covers the same application in production. Each platform needs its own audit, a new module needs only itself audited, and major or backend changes need a new audit. The certificate has an expiry date.

Then complete the sandbox exit form: log in with your sandbox credentials, select the milestones you seek approval for, upload the functional testing report, Safe to Host certificate, GSTIN certificate and signed undertaking, and send the signed hard copy of the undertaking to NHA by Speed Post or courier. NHA's [go-live page](https://docs.abdm.gov.in/docs/hiecm/v3/getting-started/going-live) sets out the full sequence.

What NHA does not publish on these pages: fees, durations for reviews, demos and approvals, and the current roster of functional-testing agencies. Third-party write-ups disagree about how many agencies are empanelled, so ask integration.support@nha.gov.in for the current list in writing.

## Stages 5 and 6: committee, production and per-facility onboarding

The Health Tech Committee evaluates compliance with ABDM guidelines, implementation of each milestone, functional readiness and security. Its decision is recorded in four review stages, each with its own reviewer and date. Approval makes you eligible for production access.

NHA then issues a production client ID and secret to your registered email only. Production uses the gateway apis.abdm.gov.in. Production credentials fail against sandbox hosts and the reverse. A bundle that passes in sandbox with the sandbox facility identifier is wrong in production.

Certification does not onboard your customers. Each facility still needs a facility ID from the registry, professionals registered with their own IDs, and its software linked to your bridge as a provider or user. NHA's M4 page says facility onboarding is one search, three updates and a submit, and that a facility left in draft is not visible on ABDM. The HIP name must be 15 characters or fewer, contain no special characters, and be unique per bridge for the same facility. Patient duplicates are a common operational problem after go-live; see [master patient index, UHID and ABHA](/blogs/master-patient-index-uhid-abha) and [Scan and Share and UHI](/blogs/abdm-scan-and-share-uhi-hospital-guide).

## Planning the timeline when NHA publishes none

NHA's pages give no durations for reviews, demos or approvals. Integrator guides fill the gap with ranges that disagree. One reports 4 to 7 months end to end for an existing HMS and 8 to 12 months when the HMS and ABDM are built together. Another gives no week counts and says the length depends on the agency's calendar and the number of fix cycles. Both are vendor-reported.

Plan the critical path around three waits you do not control: the testing agency's slot, remediation after the security audit, and committee scheduling. Shorten what you can: book the agency while you build M2, run NHA's test cases yourself first, scope audits per platform early, and submit a complete exit pack, because one integrator write-up names incomplete submissions as the main cause of delay. Do not commit a go-live date to a customer until the functional testing report is in hand. Commit to the date you will submit.

## What is mandatory, and the M1-M3 versus M1-M4 naming

ABDM is voluntary. A PIB release of 17 December 2024 says "ABDM is voluntary in nature". We found no national deadline that makes milestone certification a condition of AB-PMJAY empanelment, although some vendor blogs claim one, and NHA's pages state none. Ask your State Health Agency.

It becomes a gate in practice in two places. NHA's April 2026 incentive corrigendum requires v3-compliant M1, M2 and M3 and a valid security certificate for incentives. NABH's HIS and EMR certification requires a valid ABDM M3 certificate; see [NABH-certified hospital software explained](/blogs/nabh-certified-hospital-software-explained). For cost implications, see our [cost post](/blogs/abdm-integration-cost-india).

On naming: older guides, including our [ABDM integration guide](/blogs/abdm-integration-hospital-software), describe M1 to M3. NHA's current portal lists M1 to M4 for providers, where M4 is native registration of professionals and facilities, and P1 to P4 for personal health record apps. The role table decides which apply.

## How Algon builds ABDM integrations for software vendors

We build the integration layer for vendors and hospitals through our [healthcare integration](/healthcare/healthcare-integration) service. For a vendor, that means ABDM-ready flows for health IDs and record sharing, built against test data first, with logging and failure alerts from the start, and every data flow documented. Logs and documented data flows are the kind of evidence worth having ready when the testing agency and the committee ask how the integration behaves.

We work around a named owner for each hand-off: credentials, the testing agency, the auditor and the NHA submission. We build in short cycles you can see, and we fix the data model before adding features on top. Sandbox accounts, credentials and code sit in your name.

We design ABDM-ready flows, and the functional testing report and Safe to Host certificate come from the third parties NHA names, not from us. Where you run releases through a pipeline, our healthcare DevOps work covers staged releases and monitoring, and a FHIR validation step can be one of the checks so errors surface before the audit.

## What to do next

1. Confirm in writing with NHA which milestones your role needs, the current testing-agency list and any fees.
2. Register the sandbox under the entity that will own the certificate, with a public callback URL.
3. Build the single-bridge, route-by-facility design before the first milestone.
4. Run NHA's published test cases and a FHIR validator in your pipeline until both are clean.
5. Book the testing agency and auditor while you finish M2, and submit one complete exit pack.`,
    faq: [
      { q: "What is the ABDM sandbox and how do I register?", a: "It is NHA's test environment where integrators build and validate flows against ABDM gateways before production. You register an eligible organisation, get approval from the Health Tech Committee, and receive a client ID and secret. You also need a publicly reachable callback URL." },
      { q: "What are ABDM milestones M1, M2 and M3, and what does certification test?", a: "M1 covers creating and verifying ABHA, M2 covers linking and sharing records as a provider, M3 covers fetching records with consent as a user, and M4 covers registry integration. Certification checks the milestones your role needs through NHA's test cases, a functional-testing report, a security audit and a committee demonstration." },
      { q: "How long does ABDM certification take?", a: "NHA's pages publish no durations. Vendor guides report anything from several months to a year, depending on build, testing-agency availability, audit fixes and committee scheduling. Plan around those three waits and avoid committing dates to customers early." },
      { q: "Is ABDM integration mandatory for hospitals?", a: "No. A PIB release of 17 December 2024 says ABDM is voluntary in nature. It becomes a practical requirement for incentive payments, for NABH software certification and where a contract or tender names it." },
      { q: "Is ABDM compliance mandatory for AB-PMJAY empanelled hospitals by 2026?", a: "We found no official national rule that says so, although some vendor blogs claim a 2026 deadline. Check your State Health Agency and the current NHA empanelment guidelines instead of relying on a vendor page." },
      { q: "How much does ABDM integration cost?", a: "NHA's pages list no fee for sandbox, certification or production credentials. The cost is engineering plus two third-party audits, which our cost post breaks down line by line with a worked person-day example." },
    ],
    cta: { title: "Plan your ABDM sandbox-to-production path", text: "We build ABDM-ready flows for health IDs and record sharing, with logging, failure alerts and documented data flows, and with credentials in your name.", href: "/healthcare/healthcare-integration" },
  },
]
export default posts
