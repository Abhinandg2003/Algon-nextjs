// Batch 4: three UAE healthcare-IT how-to posts (NABIDH, e-claims, DHA-approved EMR) and two hospital-money posts (revenue leakage audit, software ROI).
const posts = [
  // PURPOSE: A Dubai clinic owner or vendor engineer stuck on how NABIDH onboarding actually works gets the DHA-sourced sequence, the mandatory HL7 identifiers, the v2.5 vs v2.5.1 answer from DHA's own spec, what is NOT published (fees, per-branch rules) and a vendor proof list, which the sales pages that rank (Pabau, Clinicea, e&) never provide.
  {
    slug: "nabidh-integration-dubai-clinic-software",
    title: "NABIDH Integration for Dubai Clinics: Steps, HL7 Testing and Cost",
    metaTitle: "NABIDH Integration: Steps, HL7 Testing and Cost",
    description:
      "NABIDH integration for Dubai clinics: the DHA onboarding sequence, mandatory HL7 identifiers, v2.5 vs v2.5.1, timing, cost and what to make your vendor prove.",
    excerpt:
      "How a Dubai clinic's software connects to NABIDH: the onboarding steps, the HL7 fields DHA makes mandatory, what DHA publishes about timing and cost (and what it does not), and a vendor proof list.",
    category: "Healthcare IT",
    tags: ["NABIDH", "HL7", "Dubai", "EMR integration"],
    keywords: [
      "nabidh integration",
      "connect clinic software to nabidh",
      "nabidh onboarding",
      "nabidh hl7",
      "nabidh developer portal",
      "nabidh emr integration",
      "nabidh integration cost",
      "nabidh per branch",
    ],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1600&q=80",
    imageAlt: "Network patch panel with blue and grey Ethernet cables, representing the secure connection between a clinic's EMR and the NABIDH health information exchange",
    content: `To connect a Dubai clinic's software to NABIDH, the facility signs DHA's onboarding agreement, the EMR sends HL7 v2 messages to NABIDH's developer portal until they are accepted, and DHA then assigns a launch date. The proof you keep is the approval email for tested connectivity, which DHA's licensing manual lists among the items a facility should hold for inspection.

This guide is for the clinic owner or IT lead who needs that email, and for the engineer who has to earn it. It covers the sequence, the identifiers and code sets DHA's specification makes mandatory, the HL7 version question, what is and is not published about timing and cost, and what to make a vendor prove. For the regulator overview, read our guides to [EMR software in the UAE](/blogs/emr-software-uae) and [hospital management systems in the UAE](/blogs/hospital-management-system-in-uae).

## What DHA requires, and where it says so

Four public DHA documents define what your software must do.

| DHA document | What it settles | Date |
|---|---|---|
| [Manual for Licensing Health Facility](https://dha.gov.ae/uploads/122024/Manual%20for%20Licesning%20Health%20Facility-202420241233143.pdf), v1.2 | To activate a facility licence, show an EMR that complies with the NABIDH minimum data set, connectivity requirements and standards (7.2.4). Hold the approval email for tested NABIDH connectivity for inspection (7.2.6.10) | Effective 30 Sep 2026 |
| [NABIDH HL7 API Documentation](https://nabidh.dha.gov.ae/cms/uploads/2e7d1d314895443b98019bd4c6e0acfc.pdf), v1.0 | HL7 v2.5 and C-CDA v2.1, message types, mandatory identifiers, code sets, acknowledgement codes, VIP and opt-out rules | 19 Jul 2020 |
| [Standards for Interoperability and Data Exchange](https://www.dha.gov.ae/uploads/102022/NABIDH%20Policies%20%26%20Standards%20-%20Interoperability%20and%20Data%20Exchange%20Standards2022100429.pdf), v2 | HL7 v2 is the recommended standard; systems should also support FHIR and IHE profiles | 2025 |
| [Guideline for EMR Transition](https://www.dha.gov.ae/uploads/072024/EMR%20Transition%20Guidline2024727664.pdf), v1 | Selection criteria, a 60-day typical timeline, one month's notice to NABIDH when you change EMR | Effective 25 Sep 2024 |

Two cautions. The API document is dated 2020, and its own disclaimer says DHA policies and HL7 specifications change frequently, so treat it as the base to confirm at onboarding, not as the final specification. And DHA's Technical and Operational Standards say all facilities must comply with the published NABIDH standards. A DHA circular of 26 May 2025 (external circular 0954) carries an attachment titled "Facilities Mandated to Integrate with Nabidh", which we could not open, so ask DHA for the current list for your facility type.

## The onboarding sequence, step by step

DHA's public documents set standards; they do not publish a procedure. The steps below come from [e&](https://www.eand.ae/en/smb/digital-solutions/healthcare/dubai.html), which describes itself as the exclusive provider of secure NABIDH connectivity, and from EMR vendors' help pages. Confirm each one with DHA when you apply.

1. **Readiness assessment.** The facility completes a readiness assessment. e& says to contact it to start, and a vendor help page points to an online form.
2. **Onboarding agreement.** The facility signs the data sharing agreement with DHA that fixes each party's responsibilities.
3. **Identifiers.** Gather the facility's Sheryan licence ID, each practitioner's Sheryan ID and, if one EMR serves several facilities, the EMR code.
4. **Interface build.** The vendor or integrator maps EMR events to HL7 messages and DHA code sets.
5. **Connection test.** The EMR is tested against NABIDH's developer portal until messages are accepted.
6. **Launch slot.** After a successful test, DHA assigns a launch date. Vendor help pages describe launches in waves, by technical readiness.
7. **Evidence.** File the approval email for tested connectivity. It is the item the licensing manual names.
8. **Operations.** Name the person who works rejected messages every day.

> **Tip:** Start the identifier work in week one. A practitioner whose Sheryan ID is missing or mistyped is the cheapest problem to find before testing and the slowest to find during it.

## What the HL7 messages must carry

NABIDH checks every inbound message in three layers: a security layer that validates the sending organisation, an API layer that authenticates and authorises it, and an exchange layer that queues it and checks structure, completeness, code values and duplicates. The reply is a commit acknowledgement. CA is used for accepted messages, and CE and CR for rejected ones. Treat CE and CR as work items with an owner, not as log lines.

The API document lists the supported content: ADT for registration, admission, transfer and discharge; ORM for orders; ORU for results; RDE for pharmacy; MDM for documents such as discharge summaries; VXU for immunisations; and C-CDA documents. These fields are mandatory.

| Field | What DHA's API document requires |
|---|---|
| MSH.4 sending facility | Sheryan facility ID for a single-facility EMR; the EMR's name for a multi-facility EMR |
| EVN.7.1 event facility | Sheryan ID of the facility where the encounter took place |
| PID.2 and PID.3 MRN | Assigning authority is the EMR code for multi-facility MRNs and the Sheryan facility ID for single-facility MRNs |
| PID.19 Emirates ID | Sent and format-validated; a passport or GCC number goes in PID.3 when there is no Emirates ID |
| PV1.19 visit number | Unique encounter ID, with the Sheryan facility ID as assigning authority |
| PV1.7 attending doctor | The practitioner's Sheryan ID; the same pattern applies to referring, consulting and admitting doctors |
| Coded fields | Code value, text and coding system name are all mandatory |
| Diagnosis, procedure, drug fields | ICD-10-CM for diagnoses, CPT for procedures (CDT for dental) and the Dubai Drug Code for medications, taken from the lists published on eClaimLink |

The last row matters beyond NABIDH. The same code lists drive insurance claims, so keep one code master for both; our guide to [UAE e-claims software](/blogs/uae-health-claims-eclaimlink-shafafiya-adoc) covers the claims side.

> **Watch out:** Per the API document, VIP data must not be sent, tourists must be flagged, and data for a patient who opts out is still sent, because NABIDH hides it on its portals. An EMR that filters opt-outs at source breaks the third rule; one that sends VIP records breaks the first.

## HL7 v2.5 or v2.5.1: what DHA says

DHA's July 2020 API document says the exchange supports HL7 v2.5 and C-CDA v2.1. DHA's 2025 interoperability standard recommends HL7 v2 without naming a minor version and asks systems to support FHIR and IHE profiles as well. Some vendors describe their NABIDH messages as v2.5.1.

That is a later minor revision, so it does not prove a mismatch, but only NABIDH's test environment can tell you what it accepts. Write the version into the statement of work and make "accepted by NABIDH in testing" the acceptance test, not "conforms to v2.5.1". Our guide to [HL7 and FHIR integration](/blogs/hl7-fhir-integration-guide) explains how HL7 v2 and FHIR R4 differ.

## How long will it take, and what does it cost?

The only DHA timing we found sits in the EMR transition guideline: most facilities should complete an EMR transition, including data migration and connectivity to NABIDH, eClaim and public-health systems, within 60 days, and large hospitals may take 6 to 9 months. That is a whole-project figure, not a NABIDH-only one. A promise shorter than that should say what it leaves out.

No DHA document we read states a connection fee, and e&'s page lists no price for NABIDH connectivity. The costs you will meet are your vendor's and your own.

| Cost line | Who sets it | What is published |
|---|---|---|
| NABIDH participation | DHA | No fee in the DHA documents above |
| Secure connectivity | e& | No price on e&'s page |
| Interface build, testing and activation | Your EMR vendor or integrator | Vendor-specific; ask for a line item, per facility or per EMR instance |
| Identifier mapping and data clean-up | Your team and the vendor | Internal time: Sheryan IDs, practitioner records, code sets |
| Monitoring and rejection handling | Vendor or in-house | Not published; ask who owns it after go-live |

## Branches: what is confirmed and what is not

Confirmed: every message identifies the facility by Sheryan ID, and a multi-facility EMR sends its own name in MSH.4 and uses the EMR code for shared MRNs. Licensing is per facility, and the licensing manual lists the connectivity approval email among the items ready when a licence is activated.

Not published: whether each branch needs its own readiness assessment, test slot or connectivity line. Ask DHA in writing, and ask your vendor whether it prices per facility or per EMR instance.

## What to make your vendor prove before you pay

1. **A live reference.** One clinic like yours with a working production connection, and permission to see its approval email for tested connectivity.
2. **The version in writing.** The HL7 version and message list, with NABIDH's test-environment acceptance as the acceptance test.
3. **An acknowledgement log.** A sample showing CA, CE and CR counts by week and who works each rejection.
4. **Outage behaviour.** What happens to messages when NABIDH or the network is unavailable: queued, retried and replayed in order, or dropped.
5. **Identifier handling.** Sheryan facility and practitioner IDs, the EMR code and an Emirates ID reader at registration.
6. **Privacy rules.** VIP suppression, tourist flag and opt-out data still sent.
7. **Contract terms.** Who pays when DHA changes the specification, response times, and UAE hosting, as covered in our note on [health data residency](/blogs/health-data-residency-india-uae-cloud).

## How Algon builds NABIDH-ready integration layers

We build HL7 and FHIR interfaces between your clinic or hospital system and the systems around it, where those systems support them. Each connection has a named owner, a log of what moved and an alert when something fails, which is how we run every [healthcare integration](/healthcare/healthcare-integration) project. For NABIDH, the design we would propose is a mapping layer from your records to DHA's identifiers and code sets, a queue that holds and replays messages when the exchange is unreachable, acknowledgement handling that turns every CE or CR into a task with an owner, and logs an inspector or vendor can read. Our published case studies do not include a NABIDH connection, so we do not claim one here.

We work from Kochi with working-hours overlap with the UAE, in short cycles, so you see test messages moving before the build is finished. The code and the accounts stay in your name. DHA, not us or any vendor, approves a facility's connection; what we make sure of is that the evidence you hold, from message logs to the approval email, is complete. If you are still choosing an EMR, start with our guide to [verifying a DHA-approved EMR claim](/blogs/dha-approved-emr-nabidh-ready).

## What to do next

1. Request DHA's current NABIDH specification and the list of facilities mandated to integrate, through your onboarding contact.
2. Ask your vendor for the seven items in the proof list above, in writing, before signing.
3. Collect Sheryan IDs for the facility and every practitioner, and fix gaps now.
4. Name the person who will work rejected messages from day one.
5. Keep the approval email with your licensing file.`,
    faq: [
      {
        q: "What is NABIDH and who must connect?",
        a: "NABIDH is the Dubai Health Authority's health information exchange. DHA's Technical and Operational Standards apply to DHA-licensed facilities in the public and private sectors and say they must comply with the published NABIDH standards. DHA's licensing manual also asks a facility to show a NABIDH-compliant EMR before its licence is activated.",
      },
      {
        q: "How do I connect my clinic software to NABIDH?",
        a: "Complete DHA's readiness assessment, sign the onboarding agreement, build the HL7 interface and test it against NABIDH's developer portal, then keep the approval email for tested connectivity once DHA confirms. e& provides the secure connectivity, and your EMR vendor normally builds the interface.",
      },
      {
        q: "Which HL7 version does NABIDH use?",
        a: "DHA's NABIDH API document (v1.0, July 2020) says NABIDH supports HL7 v2.5 and C-CDA v2.1. DHA's 2025 interoperability standard recommends HL7 v2 and expects FHIR and IHE support. Some vendors state v2.5.1, so get the accepted version from DHA at onboarding and write it into the contract.",
      },
      {
        q: "How long does NABIDH onboarding take, and does each branch need its own?",
        a: "DHA publishes no NABIDH-only timeline. Its EMR transition guideline says most facilities complete a whole EMR transition, including NABIDH and eClaim connectivity, within 60 days. DHA's specification identifies each message by the facility's Sheryan ID, but we found no statement on separate onboarding per branch, so ask DHA in writing.",
      },
      {
        q: "Is NABIDH connection mandatory for DHA-licensed clinics?",
        a: "For a new facility it is effectively required: the licensing manual asks for a NABIDH-compliant EMR at activation and the approval email for tested connectivity at inspection. A DHA circular of 26 May 2025 lists facilities mandated to integrate; we could not open its attachment, so check the list for your facility type.",
      },
      {
        q: "What is the difference between NABIDH, Malaffi and Riayati?",
        a: "Each is the health information exchange tied to a licensing authority: NABIDH for DHA-licensed facilities in Dubai, Malaffi for DOH-licensed facilities in Abu Dhabi, and Riayati for MoHAP-supervised facilities, mainly in the Northern Emirates. A group with sites in several emirates connects each site to the exchange of its own regulator.",
      },
    ],
    cta: {
      title: "Need a NABIDH-ready integration layer built or checked?",
      text: "Tell us your EMR or hospital system and your facility type. We will map what DHA's specification needs against what your system sends today.",
      href: "/healthcare/healthcare-integration",
    },
  },

  // PURPOSE: A UAE hospital's billing or IT lead facing two 1 January 2027 payment changes (Dubai code sets and DRG, Abu Dhabi ADOC) gets a date-by-date, circular-by-circular engineering checklist for the billing module, with the DHA/DOH figures that are primary-sourced separated from the PD-05-2025 timelines that only a law-firm summary supports; law firms cover the policy, no developer or vendor covers the software.
  {
    slug: "uae-health-claims-eclaimlink-shafafiya-adoc",
    title: "UAE Health Insurance E-Claims Software: eClaimLink, Shafafiya, ADOC",
    metaTitle: "UAE E-Claims Software: eClaimLink, Shafafiya, ADOC",
    description:
      "UAE health insurance e-claims software in 2027: what changes on 1 January in Dubai (code sets, DRG) and Abu Dhabi (ADOC), and a billing-module checklist.",
    excerpt:
      "Two UAE claims changes land on 1 January 2027. A circular-by-circular checklist for the billing module across eClaimLink, Shafafiya and ADOC, and the Northern Emirates' e-claims post office.",
    category: "Healthcare IT",
    tags: ["eClaimLink", "Shafafiya", "ADOC", "UAE claims"],
    keywords: [
      "uae health insurance e-claims software",
      "eclaimlink",
      "shafafiya",
      "adoc abu dhabi",
      "dha claims policy pd-05-2025",
      "hospital billing software uae",
      "doh shadow billing adoc",
      "riayati e-claims post office",
    ],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1600&q=80",
    imageAlt: "Aerial view of Dubai's coastline and a sail-shaped hotel, representing health insurance claims handled across the UAE's emirates",
    content: `UAE health insurance e-claims software has to connect to a different system in each regulator's territory: eClaimLink in Dubai (DHA), Shafafiya in Abu Dhabi (DOH) and the Riayati e-Claims Post Office in the Northern Emirates (MoHAP). Two changes take effect on 1 January 2027. Dubai moves claims to the 2024 code sets and a new DRG grouper and base rate, and Abu Dhabi makes ADOC the primary payment mechanism for outpatient care.

This post is an engineering checklist for the billing module, built from DHA and DOH circulars we read in full. It does not repeat the regulator overview in our guides to [hospital management systems in the UAE](/blogs/hospital-management-system-in-uae) and [EMR software in the UAE](/blogs/emr-software-uae). Today is 1 December 2026, so the cutover is a month away.

## What changes on 1 January 2027, and what has already changed

| Emirate | Change | Effective | Source |
|---|---|---|---|
| Dubai | 2024 versions of ICD-10-CM, CPT and HCPCS Level II become mandatory for claims with a date of service on or after the cutover | 1 Jan 2027, 00:00 | [DHA GC 06-2026](https://www.isahd.ae/content/docs/GC%2006-2026_Circular%20on%20the%20Update%20of%20Code%20Sets%2C%20DRG%20Payment%20Parameters%2C%20IR-DRG%20Grouper%20Version%2C%20and%20Payment%20Systems.pdf), 30 Oct 2026 |
| Dubai | New DRG payment parameters, a base rate of AED 7,560 (about US$2,060) and IR-DRG grouper 3.5.5 for inpatient and day-case claims | 1 Jan 2027, 00:00 | DHA GC 06-2026 |
| Abu Dhabi | ADOC becomes the primary reimbursement mechanism for outpatient services | 1 Jan 2027 | [DOH circular 2026/76](https://www.doh.gov.ae/-/media/976B3ECBEBD240558CF0F900052AA896.ashx), 14 May 2026 |
| Abu Dhabi | Shadow billing data submitted through Shafafiya; mandatory for outpatient providers, insurers and TPAs, except dental providers and pharmacies | Since 1 Jul 2026 | DOH circular 2026/76 |
| Dubai | Claims management directive PD-05-2025 | 16 Nov 2025, as reported | Law-firm summary; directive text not available to us |

Dates move. DHA first set 1 April 2026 for the code-set and DRG update (GC 06-2025, 23 December 2025), deferred it on 17 March 2026 (GC 02-2026) and set 1 January 2027 on 30 October 2026. Keep every effective date in configuration, not in code.

> **Key takeaway:** Dubai and Abu Dhabi change how claims are classified and priced on the same day. Run test claims dated either side of 1 January before the date, not after it.

## Dubai: eClaimLink and the November 2025 directive

eClaimLink is DHA's e-claim system, and its own site credits a partnership with Dimensions Healthcare. On 7 October 2025 DHIC told insurers, TPAs and brokers that new policy directives revoke and replace earlier regulatory documents (GC 05-2025). The claims management directive, PD-05-2025, is reported as effective on 16 November 2025.

As of 1 December 2026 the regulations page on DHA's ISAHD health insurance site lists PD-01 to PD-04-2025 but not PD-05-2025, so we could not read the directive. What follows is the [Al Tamimi summary carried by Legal500](https://www.legal500.com/intelligence/united-arab-emirates/insurance/dubai-issues-comprehensive-overhaul-of-health-insurance-claims-management-framework), not DHA's text.

| Reported requirement | What your billing module needs |
|---|---|
| All claims submitted electronically through eClaimLink; manual submission prohibited | No paper or hand-typed path; one generated submission per claim |
| Pre-authorisation submitted within one hour of the physician's order | An order timestamp and a visible clock on the insurance desk screen |
| Insurer response within 6 hours (elective outpatient), 24 hours (elective inpatient), immediately (emergency) | Due times by case type, with escalation when a response is overdue |
| Initial claims paid within 45 days, resubmissions within 30 days; a disputed claim may be resubmitted twice | Ageing from submission date and a resubmission counter that flags the third attempt |
| A 141-day adjudication cycle | Left out of design rules: the summary does not say how it is counted |

Ask your main insurers' provider teams for the directive text, or write to DHIC at ISAHD@dha.gov.ae, the contact given in GC 05-2025. Until then, hold every window above as configuration.

## Dubai code sets and DRG: choose the version by date of service

GC 06-2026 is specific. Claims with a date of service (DOS) on or after 00:00 on 1 January 2027 use the 2024 versions. Resubmissions, reconciliations and adjustments for earlier dates of service keep the 2021 versions, whatever the submission date. The 2024 versions are already available on eClaimLink for testing.

| Claim | DOS | Submitted | Code set |
|---|---|---|---|
| New outpatient claim | 28 Dec 2026 | 5 Jan 2027 | 2021 versions: the DOS is before the cutover |
| New outpatient claim | 2 Jan 2027 | 4 Jan 2027 | 2024 versions |
| Resubmission after a denial | 20 Dec 2026 | 10 Feb 2027 | 2021 versions, whatever the submission date |
| Inpatient stay, admitted 30 Dec 2026, discharged 3 Jan 2027 | Not defined | n/a | The circular does not say which date counts as DOS |

The last row is a real gap. The circular applies the new DRG parameters and grouper 3.5.5 to inpatient and day-case claims with a DOS on or after the cutover, without defining DOS for a stay that spans it. Ask DHA before 1 January through the contact in the circular (DHA-DRGProject@dha.gov.ae), and let your system read the rule from a setting.

One more constraint sits in the same circular. The licence for CPT and HCPCS Level II is limited to claims processing in the DHA-regulated environment and does not extend to internal HIS platforms or clinical documentation unless the rights holders authorise it separately. If your EMR shows CPT descriptions to clinicians, ask the vendor how that use is licensed.

## Abu Dhabi: Shafafiya today, ADOC from 1 January 2027

[DOH's Shafafiya page](https://www.doh.gov.ae/en/shafafiya) describes a Post Office that works only through web services. Senders upload XML files addressed by SenderID and ReceiverID, and each partner must check for new files. DOH provides no upload tool and states that it does not regulate particular software, so your hospital system or billing software has to implement the web services itself. The Dictionary page lists 18 web services, XSDs for claim submission, remittance advice, prior request, prior authorisation and e-prescription, and a Public Test Environment.

Under the [DOH Claims and Adjudication Rules v2025.1](https://www.doh.gov.ae/-/media/Feature/shafifya/Prices/Adjudication-Rules/DOH-Claims-and-Adjudication-Rules-V20251.ashx), outpatient encounters are paid on fee for service or on per diem for selected codes, and related services given on the same day under the same physician go in a single claim, pharmacy benefit claims excepted. IR-DRG is mandatory for inpatient and day-case encounters except dental, and since 1 November 2025 ambulatory surgical and medical procedures are billed on IR-DRG too. The rules also say DRG relative weights apply only to the current grouper version, so store the grouper version on every claim.

ADOC, the Abu Dhabi Outpatient Classification, replaces the outpatient payment method on 1 January 2027. DOH circular 2026/76 says shadow billing through Shafafiya began on 1 July 2026 and must not disturb normal claims settlement, so your system produces a shadow record alongside the claim that actually gets paid. As of 1 December 2026, DOH's Prices page lists the ADOC v1.5 definitions manual, price list, classification mapping tool, counting rules, draft adjudication rules and shadow billing materials.

> **Watch out:** When we opened those ADOC links they led to the Shafafiya portal login, so we have not read them and do not describe ADOC's grouping logic. Your billing lead needs a portal account. DOH's contact for ADOC questions is HealthSystemFinancing@doh.gov.ae.

## Northern Emirates: the Riayati e-Claims Post Office

MoHAP's Riayati e-Claims Post Office governs health insurance operations and claims processing in the Northern Emirates. Start dates differ between reports: Gulf News in June 2022 said it was introduced on 1 April 2022, while press reports from October 2020 and September 2021 describe earlier Post Office announcements, so we do not rely on one date. MoHAP's own description, which we could see only as a search-result summary, says it serves providers and payers in the Northern Emirates: providers use one portal to send eligibility and authorisation requests and e-prescriptions, submit claims and read payer responses. We could not open MoHAP's page from our network, so confirm integration details and any 2027 changes with MoHAP before you plan this build.

## The billing-module checklist

| What to build | Rule it answers to | Test it in the demo |
|---|---|---|
| Effective-dated code sets and DRG parameters, chosen by DOS | DHA GC 06-2026 | Bill claims dated 31 Dec and 2 Jan and show which tables each used |
| Grouper version stored on every inpatient and day-case claim | DHA GC 06-2026; DOH rules v2025.1 | Open a claim and show its grouper version |
| Claim states: prepared, submitted, accepted, remitted, denied, resubmitted, closed | Reported PD-05-2025 windows | Resubmit a denied claim twice; the third attempt should be flagged |
| Pre-authorisation clock from order to submission | Reported PD-05-2025 one-hour rule | Place an order and show the elapsed time on screen |
| Related same-day outpatient services under one physician in a single claim | DOH rules v2025.1, 4.1.3 | Add a consultation, lab and X-ray to one visit; one claim should result |
| ADOC shadow record kept separate from the paid claim | DOH circular 2026/76 | Show both records for one outpatient visit |
| Remittance matching to claim lines, with denial reasons | Both emirates | Import a remittance with a partial denial and reconcile it |
| Test run before go-live | DOH Public Test Environment; 2024 code sets on eClaimLink for testing (GC 06-2026) | Ask for the last test report |
| Effective dates and time windows held as configuration | The 2026 deferral history | Change a date without a code release |

Denials are where leakage shows up first; our [revenue leakage audit](/blogs/hospital-revenue-leakage-audit) shows how to measure them, and our guides to [revenue cycle management](/blogs/revenue-cycle-management-healthcare) and [autonomous medical coding](/blogs/autonomous-medical-coding-claim-denials) cover prevention. NABIDH uses the same code lists, which is why our [NABIDH integration guide](/blogs/nabidh-integration-dubai-clinic-software) tells you to keep one code master.

## How Algon builds claims integrations

The design we would propose is a claims layer built as its own component beside the billing module, so a regulator's change touches one place. It would hold effective-dated code and DRG tables chosen by date of service, a claim state machine with resubmission counters, remittance reconciliation, and windows and dates in configuration. Our published case studies include no UAE claims project, so we do not claim one. Each connection has a named owner, a log of what moved and an alert when something fails, which is how we run [healthcare integration](/healthcare/healthcare-integration) work generally.

For billing itself we built the billing, admin and analytics modules of a hospital operating system for a specialty mental-health hospital in Kerala; the [billing, admin and analytics case study](/work/hospital-os-billing-admin-analytics) shows the approach. We deliver from Kochi with time-zone overlap with the UAE, build in short cycles you see early, and keep code and accounts in your name.

## What to do next

1. Read DHA GC 06-2026 and DOH circular 2026/76 in full, and get a Shafafiya portal account for the ADOC materials.
2. Ask your vendor in writing for the release date of the 2024 code sets and grouper 3.5.5, and whether code sets follow DOS.
3. Run test claims dated 31 December and 2 January in the vendor's test system before the cutover.
4. In Abu Dhabi, build a monthly report comparing shadow ADOC values with fee-for-service payments.
5. Move every date and time window into configuration.`,
    faq: [
      {
        q: "What is eClaimLink and who must use it?",
        a: "eClaimLink is DHA's e-claim system for Dubai, and its site credits a partnership with Dimensions Healthcare. A law-firm summary of the claims directive reported as effective on 16 November 2025 says all Dubai claims must be submitted through it and manual submission is prohibited. Providers, insurers and TPAs are all in scope.",
      },
      {
        q: "What changed in Dubai's health insurance claims policy in November 2025?",
        a: "DHIC's claims management directive, reported by Al Tamimi as effective 16 November 2025, replaces earlier claims regulations and requires electronic submission through eClaimLink. The summary also reports a one-hour pre-authorisation submission rule and 45-day and 30-day payment windows. DHA's own text was not available to us, so verify these with your insurers.",
      },
      {
        q: "What is ADOC in Abu Dhabi and when does it start?",
        a: "ADOC is the Abu Dhabi Outpatient Classification, DOH's new payment method for outpatient care. Shadow billing through Shafafiya has been mandatory since 1 July 2026 for outpatient providers, insurers and TPAs, except dental providers and pharmacies. ADOC becomes the primary outpatient reimbursement mechanism on 1 January 2027, per DOH circular 2026/76.",
      },
      {
        q: "What is Shafafiya and how does it relate to ADOC shadow billing?",
        a: "Shafafiya is DOH's data standards portal and its Post Office, where providers and payers exchange claim XML through web services. ADOC shadow billing data goes through it according to the ADOC Definitions Manual, while normal claims continue to be settled as usual.",
      },
      {
        q: "How do claims work in the Northern Emirates?",
        a: "MoHAP's Riayati e-Claims Post Office is the channel for health insurance claims processing in the Northern Emirates. MoHAP describes a single portal where providers send eligibility and authorisation requests and e-prescriptions, submit claims and read payer responses; we could see that only as a search-result summary, so confirm details with MoHAP.",
      },
      {
        q: "Will my current hospital software support the 1 January 2027 changes?",
        a: "Ask your vendor three things in writing. For Dubai: the release date for the 2024 code sets and IR-DRG grouper 3.5.5, and whether code sets are chosen by date of service. For Abu Dhabi: whether the system produces ADOC shadow data and applies the classification mapping.",
      },
      {
        q: "Which code set version applies to a Dubai claim in 2027?",
        a: "Claims with a date of service on or after 1 January 2027 use the 2024 versions of ICD-10-CM, CPT and HCPCS Level II. Resubmissions, reconciliations and adjustments for earlier dates of service keep the 2021 versions regardless of when they are submitted, per DHA GC 06-2026.",
      },
    ],
    cta: {
      title: "Is your billing module ready for 1 January 2027?",
      text: "Send us your current claim flow. We will map it against the DHA and DOH changes and show what needs to move.",
      href: "/healthcare/healthcare-integration",
    },
  },

  // PURPOSE: A Dubai clinic about to sign an EMR contract searches "DHA approved EMR" and finds only vendor badges; this post says plainly that no public DHA list exists (what DHA publishes instead), converts DHA's own EMR selection guideline into contract clauses and demo tests, and gives a five-step verification plus a decoder for "NABIDH-ready" marketing, which no competitor teaches because it deflates their badge.
  {
    slug: "dha-approved-emr-nabidh-ready",
    title: "DHA Approved EMR: Is There a List? How to Verify a NABIDH Claim",
    metaTitle: "DHA Approved EMR: Is There a List? Verify NABIDH",
    description:
      "Is there a DHA approved EMR list? We found none. See what DHA publishes instead, its EMR selection criteria as contract clauses, and 5 checks for NABIDH claims.",
    excerpt:
      "No public DHA-approved EMR list turned up in DHA's documents. Here is what DHA publishes instead, its own EMR selection criteria turned into contract clauses, and five checks for a NABIDH-ready claim.",
    category: "Healthcare IT",
    tags: ["DHA", "EMR", "NABIDH", "Vendor selection"],
    keywords: [
      "dha approved emr",
      "dha approved emr list",
      "nabidh ready emr",
      "is there a dha approved emr",
      "verify nabidh connection",
      "dha emr requirements",
      "dha approval process",
      "emr transition dha",
    ],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80",
    imageAlt: "Person signing papers at a desk, representing signing an EMR contract after checking the vendor's NABIDH claims",
    content: `There is no public list of DHA-approved EMR products that we could find in DHA's licensing, NABIDH or EMR-transition documents. What DHA does is test a facility's connection to NABIDH, and its licensing manual asks the facility to hold the approval email for that tested connectivity. A vendor's "DHA approved" or "NABIDH ready" badge is therefore a claim about other clinics' connections, and you can check it.

This guide turns DHA's own documents into a verification routine for a clinic or hospital choosing an EMR in Dubai. It does not repeat the feature lists in our guide to [EMR software in the UAE](/blogs/emr-software-uae); for the connection mechanics, see our guide to [NABIDH integration](/blogs/nabidh-integration-dubai-clinic-software).

## What DHA publishes, and what it does not

| Item | Published? | Where |
|---|---|---|
| Public list of approved EMR products | None found | Not in any of the DHA documents below |
| EMR selection requirements | Yes | [Guideline for EMR Transition](https://www.dha.gov.ae/uploads/072024/EMR%20Transition%20Guidline2024727664.pdf), issued 25 Jun 2024, section 5 |
| Licensing evidence | Yes: an EMR that complies with the NABIDH minimum data set, connectivity requirements and standards, plus the approval email for tested connectivity | [Manual for Licensing Health Facility](https://dha.gov.ae/uploads/122024/Manual%20for%20Licesning%20Health%20Facility-202420241233143.pdf) v1.2, 7.2.4 and 7.2.6.10, effective 30 Sep 2026 |
| Data recording rules | Yes | [Health Data Quality Policy](https://www.dha.gov.ae/uploads/082022/Health%20Data%20Quality%20Policy2022839141.pdf), v2, effective 1 Nov 2023 |
| Count of connected systems | Totals only | End of June 2025: 91 EMR systems and nearly 1,888 licensed facilities, [as reported from DHA's figures](https://www.dubaieye1038.com/news/local/dubais-nabidh-platform-surpasses-10-million-medical-records) |

The count shows the market is broad, and none of the sources names the 91 systems. On our reading, the approval is of a connection at a facility, not of a product. Ask DHA's health informatics team (nabidh@dha.gov.ae is the contact in the transition guideline) whether it can confirm a vendor's claim.

> **Key takeaway:** Treat "DHA approved EMR" as unverified until the vendor shows a facility-level approval email for tested NABIDH connectivity from a live customer.

## DHA's EMR selection criteria, as contract clauses

Section 5 of the EMR transition guideline is the closest thing to a DHA checklist. Each row below is a clause you can put in a contract and a test you can run in a demo.

| Requirement (clause) | Contract wording | Demo test |
|---|---|---|
| Health data stored in the UAE; no cloud provider outside the UAE; cloud providers approved or certified by DESC, with documented agreements (5.4, 5.5) | Hosting region and named cloud provider, with DESC evidence | Ask for the vendor-to-provider agreement |
| Locally registered representative in the UAE guaranteeing installation and support (5.6) | Name and licence of the representative | Call the support line |
| Security assessment of the vendor; ISO 27001 and HIPAA preferred (5.7, 5.21) | Right to assess and audit | Ask for certificates |
| Vendor responsible for code set revisions: CPT, ICD, SNOMED CT, NABIDH standards (5.11; recommended) | Update delivery windows | Ask when the 2024 code sets ship |
| Consent management inside or integrated (5.12; recommended) | Included in scope | Record an information-sharing consent |
| Single sign-on capability to NABIDH (5.14) | Included in scope | Open NABIDH from the patient screen |
| MFA, audit trail, view-only auditor role (5.17.1 to 5.17.3) | Included in scope | Log in as an auditor and try to edit |
| MRN search, merge and demerge (5.17.4) | Included in scope | Merge two duplicates and reverse it |
| Role-based access and break-the-glass access (5.18, 5.19; recommended) | Included in scope | Trigger a break-the-glass event and read the log |

For the hosting rules in depth, see our note on [health data residency in India and the UAE](/blogs/health-data-residency-india-uae-cloud). The guideline also says the cloud solution should integrate with laboratory, radiology, billing and NABIDH systems (5.5). If a specialty module is missing, it says to scope a separate solution and the integration with it (5.13).

> **Tip:** Paste the table into your request for proposal and ask each vendor to answer the demo-test column with a live screen share, not a paragraph of prose.

## Five checks that verify a NABIDH-ready claim

1. **Ask for the approval email.** Request, with the customer's permission, the NABIDH approval email for tested connectivity from a live facility of your type. It is the same document DHA's licensing manual asks facilities to hold.
2. **Compare the specification.** Get the HL7 version in writing. DHA's July 2020 API document says HL7 v2.5 and C-CDA v2.1; the 2025 interoperability standard recommends HL7 v2 and expects FHIR and IHE support.
3. **Read the acknowledgement log.** Ask for a week of CA, CE and CR counts and who works each rejection.
4. **See the NABIDH icon live.** DHA's [physician quick reference guide](https://nabidh.dha.gov.ae/cms/uploads/0265995ffdce404a8e430d0db0f56461.pdf) says that, depending on the facility's set-up, a clinician opens NABIDH from an icon on the EMR's patient screen or through the NABIDH Clinical Portal. Ask a reference clinic to open it from the EMR in front of you.
5. **Test the privacy rules.** Per DHA's API document, VIP data is not sent, tourists are flagged, and opt-out patients' data is still sent.

When you call the reference clinic, ask five things. When did you receive your approval email? How many rejected messages do you clear in a week, and who clears them? What happened the last time NABIDH was unavailable? How long did the vendor take the last time DHA changed a specification? Was that change charged extra?

## Tie payment to your own approval

Even a vendor with many live clinics cannot hand you an approval. The licensing manual asks your facility to hold its own approval email for tested connectivity. Make that email a payment milestone, and state who fixes and who pays if DHA rejects the first test messages. Add the guideline's recommendation that the vendor manages code set revisions (5.11) as a contract term with delivery windows; our guide to [UAE e-claims software](/blogs/uae-health-claims-eclaimlink-shafafiya-adoc) shows why, with the 1 January 2027 code-set change.

> **Watch out:** A badge shows that someone else's facility was approved. Until your own email arrives, your facility has proved nothing to an inspector.

## The data-quality rules an EMR must make easy

DHA's Health Data Quality Policy turns EMR design into measurable duties. Entities must use an Emirates ID reader at registration, so the EMR has to support one. As we read the policy's table, the Emirates ID or its substitute (a mandatory field), the full name as in the passport, the VIP and sensitive-information flags and consent must be recorded within the first hour; the emergency exception covers an Emirates ID that is not yet available. Diagnoses, vitals, allergies, problems, procedure, laboratory, radiology and medication data, and admissions must reach 99% within 12 hours. Errors are measured over a week.

Ask the vendor for a report that shows time from event to record by user. If it cannot produce one, you cannot show an inspector you meet the policy.

## NABIDH-ready claims, decoded

| Claim you will hear | What it can prove | What to ask |
|---|---|---|
| "DHA approved EMR" | Nothing public; we found no list | Which facility's approval email can I see? |
| "NABIDH certified" | A tested connection somewhere | Certified by whom, for which facility, on which date? |
| "NABIDH integrated" | A connection exists | Live in production, or tested only? |
| "HL7 v2.5.1 compliant" | A claim about the vendor's build | What does NABIDH's test environment accept? |
| "Live in a week" | A quick interface build | DHA's guideline expects most transitions to take 60 days; what does the week include? |
| "Malaffi and Riayati ready" | Other exchanges | These are separate connections with separate regulators |

## Switching EMR in Dubai: the one-month notice

If you replace an EMR, DHA's guideline says to tell the NABIDH team at least one month before the transition, tell it again when the old EMR closes so connectivity can be shut down, and support re-integration as early as possible after the switch (15.1 to 15.4). It also says most facilities should complete a transition within 60 days and large hospitals may take 6 to 9 months, and that a replacement should not exceed three months for small facilities and nine months for large ones (6.1).

Build those dates into the vendor contract, not just the project plan.

## Working with Algon on a DHA-ready EMR choice

We do not sell an EMR with a badge. We build integration layers and custom hospital systems, and the checks in this guide are the standard we hold that work to: message logs, a named owner for every rejection and an alert when something fails.

If the EMR you pick lacks a piece, such as claims connectivity, consent capture or a reporting layer, we build around it through our [healthcare integration](/healthcare/healthcare-integration) service, with a named owner for each hand-off and code and accounts in your name. If you need a system shaped around your workflows, we build a [hospital management system](/healthcare/hospital-management-system) from proven building blocks used in earlier deployments. We work from Kochi with time-zone overlap with the UAE. DHA, not us, approves your NABIDH connection, so we never claim that on a vendor's behalf. For the policy backdrop on data and AI, see our guide to [AI in healthcare in the UAE](/blogs/uae-healthcare-ai-and-genomics-policy).

## What to do next

1. List the facility type and emirates you need to cover before talking to vendors.
2. Send each vendor the clause table above and ask for written answers.
3. Request the approval email for tested connectivity from one live customer per vendor.
4. Run the five checks on a shortlist of two.
5. Put code-set update windows and the one-month NABIDH notice into the contract.`,
    faq: [
      {
        q: "Is there a DHA-approved EMR list?",
        a: "We found no public list in DHA's licensing manual, NABIDH policies or EMR transition guideline. DHA approves a facility's connection to NABIDH, and the licensing manual asks the facility to hold the approval email for tested connectivity. Ask DHA's health informatics team to confirm any vendor claim.",
      },
      {
        q: "Is NABIDH connection mandatory for DHA-licensed facilities?",
        a: "DHA's Technical and Operational Standards say all DHA-licensed facilities must comply with the published NABIDH standards, and the licensing manual asks a facility to show a NABIDH-compliant EMR at activation. A DHA circular of 26 May 2025 lists mandated facilities; we could not open its attachment.",
      },
      {
        q: "How do I check that my EMR is connected to NABIDH?",
        a: "Ask for the approval email for tested connectivity, review a week of acknowledgement counts, and open NABIDH from the EMR's patient screen. DHA's physician guide describes the NABIDH icon on the EMR's patient screen as one way in.",
      },
      {
        q: "Can I use an EMR hosted outside the UAE?",
        a: "DHA's EMR transition guideline says a new EMR must not store, process or handle health data with a cloud service provider outside the UAE, and the vendor should use cloud providers approved or certified by DESC. See also our guide to health data residency.",
      },
      {
        q: "What happens if I change my EMR?",
        a: "Tell the NABIDH team at least one month before the transition, tell it again when the old EMR closes, and plan re-integration as early as possible afterwards. DHA expects most facilities to finish a transition within 60 days and large hospitals in 6 to 9 months.",
      },
      {
        q: "Is NABIDH the same as Malaffi or Riayati?",
        a: "No. They are separate exchanges for different regulators: NABIDH for DHA in Dubai, Malaffi for DOH in Abu Dhabi and Riayati for MoHAP. A vendor ready for one is not automatically ready for the others.",
      },
    ],
    cta: {
      title: "Choosing an EMR for a Dubai facility?",
      text: "Send us your shortlist. We will review the contract clauses and run the verification checks with you before you sign.",
      href: "/healthcare/healthcare-integration",
    },
  },

  // PURPOSE: A hospital finance head or owner who suspects billing leaks gets what the listicles lack: 12 leak points each with a concrete sample test and evidence source, a one-week sampling method with sample-size maths and a worked rupee example, a straight statement that no Indian leakage percentage is publicly sourced (so measure), and a recoverability step.
  {
    slug: "hospital-revenue-leakage-audit",
    title: "Revenue Leakage in Hospitals: 12 Leak Points and a One-Week Audit",
    metaTitle: "Revenue Leakage in Hospitals: 12 Leak Points",
    description:
      "Revenue leakage in hospitals: 12 leak points, each with a test you can run, plus a one-week sampling audit, sample-size maths and a worked rupee example.",
    excerpt:
      "A hospital revenue leakage audit you can run in one week: 12 leak points with a test and an evidence source for each, how many bills to sample, and a worked example in rupees.",
    category: "Hospital Management",
    tags: ["Revenue leakage", "Billing audit", "Charge capture", "Hospital finance"],
    keywords: [
      "revenue leakage in hospitals",
      "hospital revenue leakage audit",
      "charge capture hospital",
      "hospital billing audit",
      "missed charges hospital",
      "package billing leakage",
      "revenue leakage rate",
      "hospital billing errors",
    ],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=1600&q=80",
    imageAlt: "Printed forms and a pen on a desk, representing a paper-trail audit of hospital bills against clinical records",
    content: `Revenue leakage in a hospital is care that was delivered but never billed, billed at the wrong price, or billed and never collected. The only way to learn your own rate is to trace a random sample of discharges backwards, from the case file and the stores to the final bill, and price everything that should have been charged. One week, one small team and a spreadsheet are enough for a first pass.

This guide gives you 12 leak points, each with a test and the place to find the evidence, then the sampling method, the sample-size maths and a worked example in rupees. It builds on [where hospital revenue leaks](/blogs/hospital-billing-software-india), which explains the billing design side. This post is about measuring.

## What leakage is, and the number nobody can give you

Leakage has three forms: missed charges (service delivered, no charge created), mispriced charges (wrong tariff, package or discount) and uncollected charges (billed, then written off or short-paid). Audits that count only the first form undercount.

Vendor pages we saw quote much higher rates with no method shown. The one widely repeated figure we could trace is in an [HFMA article](https://www.hfma.org/revenue-cycle/charge-capture/55358/) on US hospitals: "as much as 1 percent of net charges" lost to charge integrity leakage, with no source named. We found no published, method-backed figure for Indian hospitals. That is why you sample your own.

> **Key takeaway:** A leakage percentage from someone else's hospital tells you nothing about yours. A sample of 100 to 150 of your own bills does.

## The 12 leak points, each with a test

| # | Leak point | The test in your sample | Evidence to pull |
|---|---|---|---|
| 1 | Consumables and implants issued but not billed | Match ward and OT store issues to consumable lines on the bill | Store issue slips, OT implant sticker sheet |
| 2 | Doctor and consultant visits | Count visit notes and ward-round entries against visit charges | Progress notes, consultant visit book |
| 3 | Room, bed and nursing after transfers | Replay bed movements, including night transfers, against room tariff lines | Bed movement log, nursing chart |
| 4 | Package inclusions and exclusions | Check items billed inside a package that should be extra, and extras absorbed | Package master, estimate, final bill |
| 5 | Pharmacy issued versus billed | Reconcile pharmacy issues to the patient against pharmacy lines; check returns were credited | Pharmacy issue register, returns |
| 6 | Lab and radiology add-ons | Match orders and results to billed tests, including add-ons and repeats | Lab and radiology order logs |
| 7 | OT and procedure charges | Compare theatre time, surgeon, anaesthesia and equipment with OT lines | OT register, anaesthesia chart |
| 8 | Discounts and waivers | List every discount; check approver and limit | Concession register, approval log |
| 9 | Insurance approval limits | Compare billed amount with approved amount and enhancements | Pre-authorisation and enhancement letters |
| 10 | Non-payable and short-paid items | Compare settlement with the claim; list deductions by reason; check the patient was told in advance | Settlement advice, deduction letters |
| 11 | Late charges after bill close | Count charges dated after the bill closed and check whether they were billed | Charge timestamps against final bill time |
| 12 | Tariff and rate-master errors | Check each line against the tariff in force on that date for that payer; list manual overrides | Tariff history, override log |

Points 1 to 8 are process gaps by nature: the service happened in a department that does not create the charge, or a rule was bypassed. Points 9 and 10 are insurer gaps, covered in depth in our guide to [TPA claims management](/blogs/hospital-insurance-tpa-claims-management). Points 11 and 12 are system and master-data gaps.

## The one-week sampling method

A published family-practice method follows the same logic: collect the week's documentation, compare it with the charges entered, then look for patterns by provider and service ([Family Practice Management, 2009](https://www.aafp.org/pubs/fpm/issues/2009/0300/p15.html)). Scaled to a hospital:

1. **Day 1: define and sample.** Name a team of four or five from finance, nursing, a clinician and IT, none from the billing desk. List discharges from one full month that ended at least 30 days ago, add a random number to each row, sort and take the first 120. Make sure the sample holds at least 30 insured and 20 package cases.
2. **Day 2: build evidence packs.** For each sampled case, pull the case file, medication chart, store issues, lab and radiology orders, OT record, bed movements, final bill and any insurer correspondence. If files are on paper, allow an extra day.
3. **Days 3 to 5: trace.** Split the 120 bills among four reviewers. Each lists every service delivered with its source document, prices it at the tariff in force that day, compares it with the bill and codes each difference to one of the 12 leak points. Our planning assumption is 20 to 30 minutes a bill. A second reviewer re-traces every fifth bill to check consistency.
4. **Day 6: reconcile and value.** A third person settles differences. Confirm every flagged item by hand; in a Novant Health review reported by HFMA, 70 to 75 percent of the flagged errors were false positives.
5. **Day 7: roll up and assign.** Total by leak point, department and payer type. Give each leak point one owner and a fix date.

> **Watch out:** Never let the billing desk choose the sample. A hand-picked sample measures how good your best bills are, not how much you lose.

> **Tip:** A month that ended at least 30 days ago lets late charges and insurer settlements land before you audit, so they appear in the sample.

A spreadsheet's random-number column is enough for the sample. If you later want formal estimates, the US Office of Inspector General offers a free sampling tool, [RAT-STATS](https://oig.hhs.gov/compliance/rat-stats/index.asp), which OIG says helps select random samples and estimate improper payments.

## How many bills is enough?

The count of bills with at least one error carries a margin of error. If about 15% of bills leak, at 95% confidence:

| Bills sampled | Margin of error on the 15% rate |
|---|---|
| 60 | plus or minus 9.0 points |
| 120 | plus or minus 6.4 points |
| 200 | plus or minus 4.9 points |
| 400 | plus or minus 3.5 points |

The formula is 1.96 × the square root of p × (1 − p) ÷ n, where p is the share of bills with an error. For a first pass, 100 to 150 bills is enough to rank your leak points. You are not trying to prove an exact rupee figure; the rupee total is noisier than the bill count, so treat it as a range and repeat the audit after fixes.

## A worked example: 120 discharges from a 75-bed hospital

These numbers are illustrative, not a benchmark. The hospital is the same one used in our [hospital software ROI worked example](/blogs/hospital-management-software-roi-worked-example): 5,475 discharges a year at an average bill of ₹40,000. The 120 sampled bills should have totalled ₹48,00,000.

| Leak point | Events found | Value missed |
|---|---|---|
| 1 Consumables and implants | 7 | ₹14,500 |
| 2 Doctor visits | 5 | ₹7,500 |
| 3 Room and nursing after transfer | 3 | ₹6,000 |
| 4 Package extras not billed | 2 | ₹9,000 |
| 5 Pharmacy issued, not billed | 4 | ₹5,000 |
| 6 Lab and radiology add-ons | 2 | ₹3,500 |
| 8 Discounts without approval | 2 | ₹2,500 |
| Total | 25 events in 18 bills | ₹48,000 |

This illustrative sample shows no events for points 7 and 9 to 12; yours may differ. Bill-level rate: 18 of 120, or 15.0%, with a margin of about 6.4 points. Value-level rate: ₹48,000 ÷ ₹48,00,000 = 1.0%. Annualised: 1.0% of ₹21.9 crore of inpatient billing is about ₹21.9 lakh a year. The largest single category, consumables and implants, is 30% of the value found, so it gets the first owner and fix.

## Not everything you find is recoverable

Estimate a recoverable share for each leak point before you quote a figure. A charge found after discharge may be recoverable from a cash patient only with consent, and not at all from an insurer's settled claim. Package patients may have absorbed extras under their contract. Fixing the process recovers future leakage, not the past.

Our ROI example assumes half of the leakage found is recovered going forward. Replace that with your own estimate per leak point. A small audit on a second sample four weeks after the fixes shows whether the rate has dropped.

## Where UAE hospitals leak differently

In the UAE, our reading (not a measured figure) is that more leakage sits in claim denials, late submissions and coding errors than in missed charges, because most patients are insured and claims run through eClaimLink, Shafafiya or Riayati. Measure denial reasons by payer and resubmission outcomes in the same sample. Our guide to [UAE e-claims software](/blogs/uae-health-claims-eclaimlink-shafafiya-adoc) lists what the billing module must track. In Kerala, scheme claims add their own steps, covered in our [PM-JAY and KASP claims guide](/blogs/pmjay-kasp-hospital-software-kerala).

## How Algon builds charge capture at source

Most of the 12 leak points close when the department that delivers a service creates the charge at that moment. In the [hospital operating system](/healthcare/hospital-management-system) we built for a specialty mental-health hospital in Kerala, consultations, dispensed medicines, lab tests and bed-days raise charge lines as they happen, packages apply across an episode, discounts and cancellations carry reasons, and every figure traces back to the clinical event that created it. The [billing, admin and analytics case study](/work/hospital-os-billing-admin-analytics) describes it. The same principle would apply to store issues and OT records, where leak points 1 and 7 sit, but the case study does not claim those modules.

Management dashboards then show revenue, pending bills and collections by department, doctor and date, and the checks from this audit can become standing reports: unbilled services, package variance, discounts by approver and deductions by insurer, as suggested in our [hospital KPI guide](/blogs/hospital-kpis-dashboard). We fix the process and data first, build in short cycles you see early, and keep code and accounts in your name.

## What to do next

1. Name the audit team, without anyone from the billing desk, and book the week.
2. Pull a full month of discharges that ended at least 30 days ago and draw a random sample of 120.
3. Trace each bill against the 12 leak points and record events and rupees.
4. Roll up by leak point, rank by value, and give each one an owner.
5. Re-sample four weeks after the first fixes, and feed the rate into your software business case.`,
    faq: [
      {
        q: "How much revenue do hospitals lose to leakage?",
        a: "We found no published, method-backed figure for Indian hospitals. The one widely repeated number, as much as 1 percent of net charges lost to charge integrity leakage, comes from a US HFMA article that names no source. Vendor pages we saw quote far higher rates without showing a method, so measure your own with a sample.",
      },
      {
        q: "How do I audit hospital billing for missed charges?",
        a: "Draw a random sample of discharges, assemble each case's clinical and store records, price every service delivered at the tariff in force, and compare it with the bill. Divide the value of differences by the value that should have been billed to get your leakage rate.",
      },
      {
        q: "How many bills do I need to sample?",
        a: "For a first pass, 100 to 150 discharges is enough to rank leak points. At about 15% of bills with an error, 120 bills gives a margin of roughly 6.4 points at 95% confidence, 200 gives 4.9 and 400 gives 3.5.",
      },
      {
        q: "What is charge capture in a hospital?",
        a: "Charge capture is recording each billable service against the patient when it happens so that it reaches the bill. Most leakage is a capture failure: the service happened, but no department created the charge.",
      },
      {
        q: "Is all revenue leakage recoverable?",
        a: "No. Charges found after discharge may be recoverable from a cash patient only with consent, and not from an insurer's settled claim, and package patients may have absorbed extras by contract. Estimate a recoverable share for each leak point; the ROI example uses 50% as an assumption.",
      },
      {
        q: "Who should run a hospital billing audit?",
        a: "A small team independent of the billing desk: a finance lead, a nurse, a clinician and someone from IT. Reviewers trace the bills, a second reviewer re-traces a fifth of them, a third person settles differences, and billing staff supply records but do not score their own bills.",
      },
    ],
    cta: {
      title: "Want charges captured where care happens?",
      text: "Tell us how your hospital bills today. We will map where charges are created, where they are not, and what a hospital system would change.",
      href: "/healthcare/hospital-management-system",
    },
  },

  // PURPOSE: A hospital owner or CFO building a software business case gets what the top result (Healthray, fictional "units", unsupported 75% recovery, no payback calculation) does not: a fully worked 75-bed model in rupees with every input labelled, formulas to paste into a spreadsheet, year-by-year cash flow, payback month, a sensitivity grid, a negative-ROI scenario and the break-even leakage rate.
  {
    slug: "hospital-management-software-roi-worked-example",
    title: "Hospital Management Software ROI: A Worked 75-Bed Example in Rupees",
    metaTitle: "Hospital Software ROI: Worked 75-Bed Example",
    description:
      "Hospital management software ROI worked in rupees for a 75-bed hospital: inputs, formulas, cash flow, payback month, sensitivity and a negative-ROI case.",
    excerpt:
      "A 75-bed hospital software business case worked in rupees: every input labelled, formulas you can paste into a spreadsheet, payback month, a sensitivity grid and the case where ROI is negative.",
    category: "Hospital Management",
    tags: ["ROI", "Business case", "Hospital software", "Payback"],
    keywords: [
      "hospital management software roi",
      "roi of hospital management system",
      "hms payback period",
      "hospital software business case",
      "hospital software roi excel",
      "hospital management software roi calculator",
      "how to calculate hms roi",
      "hms cost benefit analysis",
    ],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1600&q=80",
    imageAlt: "A green seedling growing out of a small pile of coins, representing the return on a hospital software investment",
    content: `In the worked example below, a 75-bed Indian hospital spends about ₹24.1 lakh up front and ₹7.6 lakh a year, pays back in month 31 and nets ₹33.9 lakh over five years, a 55% return on its five-year spend. Change two assumptions, a leakage rate of 0.3% and no headcount saving, and the same hospital does not pay back within five years.

Every input is shown, so you can paste the formulas into a spreadsheet and replace our placeholders with your own numbers. The costs are illustrative placeholders, not vendor prices; get quotes for the real ones. Amounts convert at about ₹94 per US dollar, which is approximate: ₹24.1 lakh is about US$25,600.

## How the model works

Five rules keep it honest. One-time costs are paid at month 0. Recurring costs run from month 1. Benefits start in month 4 after implementation, at half rate for six months, then at full rate from month 10. The horizon is five years. And only changes caused by the software count; if you already run an HMS, count the difference, not the whole.

| Item | Formula |
|---|---|
| Admissions a year | Beds × occupancy × 365 ÷ average length of stay |
| IPD revenue | Admissions × average IPD bill |
| B1 missed charges recovered | IPD revenue × leakage rate × share recovered |
| B2 pharmacy loss avoided | Pharmacy purchases × expiry and stock-loss rate × share cut |
| B3 claim deductions recovered | Insured IPD revenue × deduction and rejection rate × share recovered |
| B4 cash released by faster claims | Insured IPD revenue ÷ 365 × days saved × cost of capital |
| B5 staff time | Posts actually avoided × annual cost |
| B6 forms and paper | Annual spend avoided |
| Net annual benefit | B1 + B2 + B3 + B4 + B5 + B6 − recurring costs |
| 5-year ROI | (5-year benefits − 5-year costs) ÷ 5-year costs |
| Payback month | First month where cumulative benefits minus cumulative costs, including one-time costs, reaches zero |

In a spreadsheet, put monthly benefit and cost in two rows, take the difference, build a running total, and find the first month where the total is zero or above.

## Inputs: the 75-bed hospital

All values are assumptions for illustration. The third column says where to find yours.

| Input | Value | Where to find yours |
|---|---|---|
| Beds, occupancy, stay | 75 beds, 60%, 3.0 days | Bed census, discharge register |
| Admissions a year | 5,475 | 75 × 0.60 × 365 ÷ 3.0 |
| Average IPD bill | ₹40,000 | Billing report |
| IPD revenue | ₹21.9 crore | 5,475 × ₹40,000 |
| OPD revenue | ₹2.4 crore | 100 visits × 300 days × ₹800 |
| Insured share of IPD revenue | 35%, or ₹7.665 crore | TPA ledger |
| Pharmacy purchases | ₹3.6 crore a year | Purchase ledger |

## Costs: what the hospital pays

| One-time cost | ₹ | Note |
|---|---|---|
| Licence, implementation and configuration | 12,00,000 | Placeholder; use your quote |
| Integrations (lab analysers, accounting) and migration | 3,00,000 | Placeholder |
| GST at 18% on the two lines above | 2,70,000 | Assumed not recoverable because healthcare services are exempt; confirm with your CA |
| Hardware | 4,00,000 | PCs, printers, scanners, network |
| Training and parallel running | 2,40,000 | 60 staff × 16 hours × ₹250 an hour |
| Total one-time | 24,10,000 | |

| Recurring cost, per year | ₹ | Note |
|---|---|---|
| AMC and support, including GST | 2,50,000 | Placeholder |
| System administrator and project owner | 3,60,000 | ₹30,000 a month |
| SMS, WhatsApp, connectivity | 60,000 | |
| Hosting or server upkeep and backups | 90,000 | |
| Total recurring | 7,60,000 | About US$8,100 |

Our [hospital software price guide](/blogs/hospital-management-software-price-in-india) explains the hidden-cost lines, and our note on [cloud versus on-premise](/blogs/cloud-vs-on-premise-hospital-management-system) shows how hosting changes the recurring line.

## Benefits: six lines, each with a formula

| Line | Base assumption | Annual ₹ |
|---|---|---|
| B1 missed charges | 1.0% leakage × 50% recovered of ₹21.9 crore | 10,95,000 |
| B2 pharmacy loss | ₹3.6 crore × 0.6% loss × 40% cut | 86,400 |
| B3 claim deductions | ₹7.665 crore × 3% × 20% recovered | 4,59,900 |
| B4 cash released | ₹7.665 crore ÷ 365 × 4 days × 11% | 92,400 |
| B5 staff time | One post avoided at ₹25,000 a month | 3,00,000 |
| B6 forms and paper | Registers, printing | 1,00,000 |
| Total at full run-rate | | 21,33,700 |

B1 uses 1.0% because it is the only published anchor we could trace: an [HFMA article](https://www.hfma.org/revenue-cycle/charge-capture/55358/) on US hospitals says as much as 1 percent of net charges are lost to charge integrity leakage, with no source named. Indian hospitals have no equivalent, so [measure yours with a one-week audit](/blogs/hospital-revenue-leakage-audit). B4 rests on a plain fact: [CARE Ratings' hospital methodology](https://www.careratings.com/upload/NewsFiles/GetRated/Rating%20Methodology%20_Hospitals%20-%20September%202022..pdf) notes that TPA and CGHS business realises payment with delay compared with cash business. The 4 days saved and the 11% cost of capital are assumptions; use your own.

> **Watch out:** B5 counts only if payroll actually changes. A saving that does not reduce a post or avoid a hire is not a saving.

## Year-by-year cash flow and the payback month

| Year | Benefits ₹ | Recurring cost ₹ | One-time cost ₹ | Net ₹ | Cumulative ₹ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 24,10,000 | −24,10,000 | −24,10,000 |
| 1 | 10,66,850 | 7,60,000 | 0 | 3,06,850 | −21,03,150 |
| 2 | 21,33,700 | 7,60,000 | 0 | 13,73,700 | −7,29,450 |
| 3 | 21,33,700 | 7,60,000 | 0 | 13,73,700 | 6,44,250 |
| 4 | 21,33,700 | 7,60,000 | 0 | 13,73,700 | 20,17,950 |
| 5 | 21,33,700 | 7,60,000 | 0 | 13,73,700 | 33,91,650 |

Year 1 benefits are half of the run-rate because of the three months of implementation and six months of ramp: 21,33,700 × 6 ÷ 12 = 10,66,850. Five-year benefits are 96,01,650 and five-year costs are 62,10,000, so net is 33,91,650 and ROI is 54.6%.

Payback: after year 2 the hospital is ₹7,29,450 short. Each month of year 3 adds 13,73,700 ÷ 12 = 1,14,475, so it takes 6.4 more months. That is month 24 plus 6.4, so payback falls in month 31.

## Sensitivity: which assumption matters most

The leakage rate and the share you recover decide the result. Each cell shows the five-year net in ₹ lakh and the payback month, with every other input at base. "None" means no payback within the five-year model.

| Leakage rate | 25% recovered | 50% recovered | 75% recovered |
|---|---|---|---|
| 0.25% | −9.2 / none | −3.0 / none | 3.1 / month 55 |
| 0.5% | −3.0 / none | 9.3 / month 47 | 21.6 / month 37 |
| 1.0% | 9.3 / month 47 | 33.9 / month 31 | 58.6 / month 24 |
| 1.5% | 21.6 / month 37 | 58.6 / month 24 | 95.5 / month 19 |
| 2.0% | 33.9 / month 31 | 83.2 / month 20 | 132.5 / month 16 |

Break-even over five years needs about ₹13.8 lakh of annual benefit at run-rate. If the staff and paper savings are real, B1 only has to reach ₹3.4 lakh, which is a 0.31% leakage rate at 50% recovery. If they are not, B1 has to reach ₹7.4 lakh, or 0.68% at 50% recovery.

> **Key takeaway:** Within the ranges tested, the leakage rate you recover moves the five-year result far more than any cost line. Measure it before you negotiate price.

## When the ROI is negative

| Scenario | Changes from base | Run-rate benefit | 5-year net | Payback |
|---|---|---|---|---|
| Conservative | 0.3% leakage, 40% recovered; pharmacy cut 20%; claims recovery 10%; 2 days saved; no staff or paper saving | 5,82,150 | −35,90,325 (−58%) | None in five years |
| Base | The case modelled above | 21,33,700 | 33,91,650 (55%) | Month 31 |
| Optimistic | 2.0% leakage, 70% recovered | 41,04,700 | 1,22,61,150 (197%) | Month 17 |

In the conservative case run-rate benefit is below the ₹7.6 lakh recurring cost, so the hospital loses money every year. That does not make buying wrong. A hospital whose billing is already tight may still need a system for NABH digital records, ABDM or insurer connectivity; see our guides to [NABH 6th edition software requirements](/blogs/nabh-6th-edition-hospital-software-checklist) and [ABDM integration cost](/blogs/abdm-integration-cost-india). But it is a capability purchase, and the business case should say so.

> **Tip:** Present the conservative case first. A board that has seen the downside trusts the base case more.

## Working with Algon on a hospital business case

We start from your numbers, not ours. The audit in our companion guide is something your own team can run in a week, and its output tells us which processes are worth changing and so which modules to scope. From that we give you a scoped estimate to drop into the cost tables above. We fix the process and data before adding anything else, work around a named owner for every hand-off, build in short cycles you see early, and keep code and accounts in your name.

If a packaged product fits, say so to your vendor and to us; our guide to [custom versus off-the-shelf hospital software](/blogs/custom-vs-off-the-shelf-hospital-software) sets out how to decide. When it does not, we build a [hospital management system](/healthcare/hospital-management-system) from proven building blocks used in earlier deployments instead of from zero.

## What to do next

1. Copy the formulas into a spreadsheet and replace every input with your own.
2. Run the one-week audit to replace the 1.0% leakage placeholder.
3. Get line-item quotes for every cost row, including hardware, training and GST.
4. Decide which staff savings you will actually bank, and by when.
5. Re-run the sensitivity grid with your numbers, and read the negative case before you present.`,
    faq: [
      {
        q: "How do you calculate ROI for hospital management software?",
        a: "Add up the annual benefits (missed charges recovered, pharmacy loss avoided, claim deductions recovered, cash released, staff time, paper), subtract recurring costs, and compare five years of benefits with five years of one-time and recurring costs. ROI is five-year net divided by five-year cost, and payback is the first month cumulative cash turns positive.",
      },
      {
        q: "How long is the payback period for a hospital management system?",
        a: "In our worked 75-bed example it is month 31 in the base case, month 17 in the optimistic case and not within five years in the conservative case. It depends mostly on your leakage rate and on whether you actually remove cost, so ask any vendor for the model behind a payback claim.",
      },
      {
        q: "Is there a hospital software ROI calculator in Excel?",
        a: "You can build one in under an hour from the formulas above: an inputs block, a costs block, six benefit formulas and a 60-row monthly table with a running total. We publish the formulas rather than a locked calculator so you can check every assumption.",
      },
      {
        q: "Which savings should I count for an HMS?",
        a: "Count missed charges recovered, pharmacy expiry and stock loss avoided, claim deductions recovered, cash released by faster claims, staff time you will actually remove and paper costs. Leave out anything that does not change cash, and count only the difference from your current system.",
      },
      {
        q: "What costs besides the licence belong in the ROI?",
        a: "Implementation, integrations and data migration, GST, hardware, training and parallel-running staff time, annual support, a system administrator, messaging charges and hosting. Our example adds up to ₹24.1 lakh one-time and ₹7.6 lakh a year for a 75-bed hospital, as placeholders.",
      },
      {
        q: "When is the ROI of a new HMS negative?",
        a: "When leakage is already low and you do not remove headcount. In our conservative case, 0.3% leakage and no staff saving give ₹5.8 lakh of annual benefit against ₹7.6 lakh of recurring cost, so five-year net is negative. The purchase may still be right for compliance or connectivity.",
      },
    ],
    cta: {
      title: "Want a business case built on your numbers?",
      text: "Share your bed count, billing volumes and current system. We will help you measure leakage and size the software that fits.",
      href: "/healthcare/hospital-management-system",
    },
  },
]
export default posts
