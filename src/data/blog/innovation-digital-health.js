// Batch 2: digital health infrastructure and policy innovations in India, the UAE, the GCC and the US
const posts = [
  {
    slug: "nhcx-national-health-claims-exchange-for-hospitals",
    title: "NHCX for Hospitals: How the National Health Claims Exchange Works in 2026",
    metaTitle: "NHCX for Hospitals: How the Claims Exchange Works",
    description: "NHCX explained for Indian hospitals: what is live in 2026, the FHIR claim bundles, IRDAI cashless timelines, what your HMIS must change and how to onboard.",
    excerpt: "The National Health Claims Exchange replaces insurer portals with one FHIR-based pipe. Here is what is live, what your hospital software must change, and how to get onboarded without chaos.",
    category: "Healthcare IT",
    tags: ["NHCX","ABDM","Insurance Claims","FHIR"],
    keywords: ["nhcx","national health claims exchange","nhcx integration for hospitals","nhcx onboarding","nhcx fhir claim bundle","irdai cashless claim 1 hour rule","health claims exchange india","nhcx hmis integration"],
    date: "2026-11-06",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1600&q=80",
    imageAlt: "Billing terminal and payment card, representing digital insurance claim settlement between hospitals and insurers",
    content: `NHCX, the National Health Claims Exchange, is India's attempt to replace the dozens of insurer and TPA portals a hospital billing desk logs into every day with a single, standards-based pipe. Instead of typing the same pre-authorisation into five different websites, the hospital's software sends a structured FHIR message to the exchange, and the exchange routes it to the right payer.

It went live in June 2024 under the Ayushman Bharat Digital Mission (ABDM), run by the National Health Authority (NHA) with the insurance industry. Two years on, the picture is mixed: the plumbing works, insurers are connected, but hospital-side adoption is uneven. That gap is exactly where a well-prepared hospital can gain an advantage.

This guide explains what NHCX actually does in late 2026, what the message formats look like, how it fits with IRDAI's cashless timelines, and what you need to change in your hospital management system before you onboard. If you need the basics of the cashless process itself first, read our guide to [TPA management in hospitals](/blogs/hospital-insurance-tpa-claims-management).

## What NHCX is, and what it is not

NHCX is a message exchange, not a claims adjudication engine. It does not decide whether a claim is payable. It carries standard messages between "participants": hospitals (providers), insurers, TPAs and, in time, government schemes. Think of it as a switch, similar in spirit to how UPI routes payment messages between banks.

What it changes is the format and the channel:

- **One integration instead of many.** A hospital connects once and reaches every payer on the exchange, rather than maintaining logins and workflows for each insurer and TPA.
- **Structured data instead of PDFs.** Claims travel as FHIR R4 resources with coded diagnoses, procedures and amounts, with documents attached where needed.
- **Asynchronous, trackable messages.** Every request gets a correlation ID and a callback, so the status of a pre-auth or claim is visible in your own system instead of in someone's inbox.

What it does not change: your contracts with insurers, package rates, the medical scrutiny of a claim, or the clinical documentation a payer expects. Bad documentation sent faster is still bad documentation.

> **Key takeaway:** NHCX standardises the pipe and the message format. It does not fix weak discharge summaries, missing investigation reports or wrong tariff mapping. Those remain your problem.

## What is live in 2026

Public, official numbers on NHCX adoption are thin, so treat any vendor slide claiming "thousands of hospitals" with suspicion. Here is what can be stated with reasonable confidence:

- The exchange went online in June 2024 and the first claims flowed that month.
- Major insurers and TPAs have integrated, and industry commentary through 2025-26 describes the remaining public sector insurers being onboarded.
- A November 2025 Business Standard editorial described adoption as uneven across states and hospital networks, which matches what billing teams report on the ground.
- In March 2026 the NHA held an NHCX Innovation Meet at IIT Hyderabad, announced hackathon winners from 112 submissions, and announced an "NHCX-PMJAY Early Integrators" group, signalling that the government scheme side is being brought onto the same rails ([PIB release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2236366&reg=3&lang=1)).

For scale, the same Business Standard piece reported that general and health insurers settled ₹94,247 crore across 3.26 crore health insurance claims in 2024-25. Even a modest share of that volume moving to structured messages is a large change for hospital billing.

On mandates: as of late 2026 we have not seen a rule that compels a private hospital to join NHCX. The IRDAI health master circular of May 2024 asks insurers to work towards onboarding their network hospitals, and an IRDAI panel has recommended mandatory integration, but a recommendation is not a rule. Plan for NHCX becoming the default channel, not for a deadline that may or may not arrive.

## How NHCX fits with IRDAI's 1-hour and 3-hour rules

The pressure on hospitals did not start with NHCX. It started with IRDAI's master circular on health insurance, which applied from 1 August 2024. Insurers must decide on a cashless authorisation request within one hour of receiving it, and grant final discharge authorisation within three hours of the hospital's request. If the discharge authorisation is delayed beyond three hours, any additional amount the hospital charges for that delay is borne by the insurer ([Moneylife summary](https://moneylife.in/article/health-insurance-decide-cashless-request-in-1-hour-provide-final-authorisation-for-discharge-within-3-hours-says-irdai/74269.html)).

Those clocks only help you if your request is complete when it lands. A one-hour SLA on an incomplete pre-auth just produces a fast query. That is the real case for NHCX: a structured request with the right codes, amounts and attachments is far more likely to be decided in one pass than a scanned form.

| Stage | IRDAI expectation | What NHCX gives you | What your HMIS must supply |
|---|---|---|---|
| Eligibility | Not time-bound | CoverageEligibilityRequest and Response | Patient identity, policy details, payer ID |
| Pre-authorisation | Decision within 1 hour | Claim bundle with use = preauthorization | Provisional diagnosis, planned procedure, estimate, doctor notes |
| Enhancement / queries | Part of the same flow | Communication and CommunicationRequest | Additional documents on request |
| Discharge authorisation | Within 3 hours of request | Claim bundle with use = claim | Final bill, discharge summary, reports |
| Payment | Per contract | PaymentNotice, PaymentReconciliation | Matching against receivables |

## The message formats: what the FHIR bundles contain

NHCX uses FHIR R4 profiles published in the ABDM FHIR Implementation Guide maintained by NRCeS (version 6.5.0 at the time of writing). The [NHCX profiles in that guide](https://nrces.in/ndhm/fhir/r4/hcx-profile.html) define six bundles and a set of resource profiles:

- **CoverageEligibilityRequestBundle and ResponseBundle:** check whether a policy is active and what it covers.
- **ClaimBundle:** one bundle type used for pre-authorisation, predetermination or a final claim, depending on the Claim resource's "use" value.
- **ClaimResponseBundle:** the payer's adjudication or error.
- **InsurancePlanBundle:** a description of the insurance product and its benefits.
- **TaskBundle:** payment information, claim status checks, reprocessing and requests for supporting documents.
- **Resource profiles** for Communication, CommunicationRequest, Coverage, PaymentNotice and PaymentReconciliation round out the flow.

The guide states that the initial version focuses on the cashless claims process. Reimbursement claims and richer flows are on the roadmap, so design your integration to be version-aware rather than hard-coding today's profiles.

If your team is new to FHIR, start with our [HL7 FHIR integration guide](/blogs/hl7-fhir-integration-guide). NHCX is a good first real-world FHIR project because the scope is bounded and the profiles are published.

## What your hospital software must change

Most HMIS products in India were built around printing forms for TPA desks. NHCX needs the data behind those forms to be structured, coded and available at the moment of request. The typical gaps:

1. **Payer master data.** Every insurer and TPA needs its NHCX participant code mapped in your system, alongside your existing empanelment and tariff details.
2. **Coded clinical data.** Diagnoses and procedures must be captured as codes, not only free text, at admission and discharge.
3. **Itemised, mappable billing.** The final claim needs line items that map cleanly to the payer's expectations. A single "package charges" line hides the detail a payer queries.
4. **Document handling.** Discharge summaries, investigation reports and consent forms must be attachable as structured references, with sensible file sizes.
5. **Status tracking.** Pre-auth and claim status must live inside the HMIS, with the correlation IDs NHCX returns, so the billing desk stops checking portals.
6. **Callbacks.** NHCX is asynchronous. The payer's response arrives as a callback to an endpoint you expose. That endpoint has to be reachable, secure and reliable.

That last point catches on-premise hospitals. If your HMIS sits inside the hospital network with no public address, you need a small, hardened relay or gateway in the cloud that receives callbacks and passes them inward over an outbound connection. Each callback can also come in two shapes, a processed response or a protocol error, and both need handling.

> **Watch out:** Do not expose your on-premise HMIS database server directly to the internet just to receive NHCX callbacks. Put a minimal gateway in front and keep the core system private.

## Onboarding: from sandbox to production

The onboarding path is published by NHA and is broadly:

1. **Get your registry footing right.** Your facility should be on the Health Facility Registry, and your software should already be live on ABDM Milestone 1 (ABHA creation and verification). Vendors who have been through onboarding report that NHA expects M1 to be in place first. Our [ABDM integration guide](/blogs/abdm-integration-hospital-software) explains the milestones.
2. **Apply as a participant** through the NHCX sandbox, where the specifications and FHIR profiles live.
3. **Build and test** each use case against the sandbox: eligibility, pre-auth, claim, communication, payment.
4. **Validate your bundles.** Profile validation errors are the most common reason for delay. Run the official FHIR validator in your CI pipeline, not only at certification time.
5. **Certify and move to production,** then switch on one or two payers before going wide.

Timelines vary with how clean your data is. A hospital with structured billing and coded diagnoses can move through in a few months. One with free-text discharge summaries and package-only bills will spend most of that time fixing data, not code.

## A practical rollout plan for a 100-200 bed hospital

| Week | Focus | Output |
|---|---|---|
| 1-2 | Audit last 3 months of cashless claims | List of top query reasons and missing data |
| 3-4 | Fix masters: payers, tariffs, procedure codes | Clean mapping tables |
| 5-8 | Build bundles and callback gateway | Sandbox-passing eligibility and pre-auth |
| 9-10 | Claim, communication and payment flows | End-to-end sandbox journey |
| 11-12 | Certification and pilot with 1-2 payers | Live claims, measured against portal baseline |

Measure three things before and after: time from pre-auth request to decision, number of queries per claim, and days from discharge to payment. If NHCX is working for you, all three should improve.

## Mistakes we see hospitals make

- **Treating NHCX as an IT project.** It changes how the billing desk, ward doctors and the discharge team work. Train them before go-live.
- **Building a one-off integration.** Profiles will evolve. Keep the FHIR mapping in a separate layer so a version change does not ripple through the billing module.
- **Ignoring PM-JAY.** If you serve scheme patients, watch the NHCX-PMJAY integration track. One pipeline for private and scheme claims is the eventual goal.
- **Skipping reconciliation.** PaymentReconciliation messages only help if you match them against receivables automatically.

At Algon we build these integration layers as part of our [healthcare integration work](/healthcare/healthcare-integration), usually alongside the billing and TPA modules of a [hospital management system](/healthcare/hospital-management-system), because the data quality problem and the integration problem are the same problem.

> **Tip:** Pull your last 100 rejected or queried claims before you write a line of code. They tell you exactly which fields your bundles must get right.

## Conclusion

NHCX is not a future idea any more. The exchange is running, insurers are on it, and the NHA is pulling government schemes onto the same rails. What is missing is hospital-side readiness, and that is mostly about data: coded diagnoses, itemised bills, clean payer masters and a reliable callback endpoint.

Hospitals that fix those foundations now will see faster pre-auths under IRDAI's one-hour rule, fewer queries and cleaner reconciliation, whether or not a mandate ever arrives. If you want to see how your current billing data would fare, [talk to us](/contact) and we will walk through a sample of your claims.`,
    faq: [
      { q: "Is NHCX mandatory for hospitals in India?", a: "As of late 2026 there is no rule that compels a private hospital to join NHCX. IRDAI's May 2024 master circular asks insurers to work towards onboarding network hospitals, and an IRDAI panel has recommended mandatory integration, but hospitals should treat NHCX as the coming default rather than a fixed deadline." },
      { q: "What standard does NHCX use for claims?", a: "NHCX uses FHIR R4 profiles published in the ABDM FHIR Implementation Guide maintained by NRCeS. Key bundles include CoverageEligibilityRequestBundle, ClaimBundle, ClaimResponseBundle, TaskBundle and InsurancePlanBundle." },
      { q: "Does a hospital need ABDM integration before joining NHCX?", a: "In practice, yes. The facility should be on the Health Facility Registry and the software should be live on ABDM Milestone 1 before NHCX onboarding, according to vendors who have completed the process." },
      { q: "Does NHCX change IRDAI's cashless claim timelines?", a: "No. The one-hour decision on cashless authorisation and three-hour discharge authorisation come from IRDAI's health insurance master circular, effective 1 August 2024. NHCX is the channel that makes complete, structured requests easier to send within those clocks." },
      { q: "How long does NHCX integration take?", a: "It depends mostly on data quality. A hospital with coded diagnoses, itemised billing and clean payer masters can move from sandbox to production in a few months. Free-text records and package-only bills add significant cleanup time." },
      { q: "Can an on-premise HMIS connect to NHCX?", a: "Yes, but NHCX sends responses as callbacks, so you need a secure, internet-reachable endpoint. The usual pattern is a small cloud gateway that receives callbacks and relays them to the on-premise system over an outbound connection." },
    ],
    cta: {"title":"Get your hospital NHCX-ready","text":"We build FHIR claim integrations, callback gateways and the billing data cleanup that makes NHCX work in practice.","href":"/healthcare/healthcare-integration"},
  },
  {
    slug: "abdm-scan-and-share-uhi-hospital-guide",
    title: "ABDM Beyond M1-M3: Scan and Share, UHI and Registries for Hospitals",
    metaTitle: "ABDM Scan and Share, UHI and HPR/HFR for Hospitals",
    description: "ABDM in 2026 is more than ABHA: Scan and Share OPD tokens, the Unified Health Interface launched June 2026, HPR/HFR registries, and what hospitals should build.",
    excerpt: "ABHA numbers are only the start. Scan and Share, the newly launched Unified Health Interface and the professional and facility registries are where ABDM now touches daily hospital operations.",
    category: "Healthcare IT",
    tags: ["ABDM","UHI","Scan and Share","ABHA"],
    keywords: ["abdm scan and share","unified health interface","uhi abdm","abha scan and share opd registration","health professional registry hpr","health facility registry hfr","abdm 2026 updates","abha numbers 2025"],
    date: "2026-11-06",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=1600&q=80",
    imageAlt: "Healthcare professional using digital tools, representing ABDM services such as Scan and Share and UHI",
    content: `Most hospitals first met the Ayushman Bharat Digital Mission (ABDM) as a compliance item: create ABHA numbers, link records, clear the M1, M2 and M3 milestones. By 2026 the mission has grown well beyond that. Scan and Share has turned ABHA into an OPD registration shortcut, the professional and facility registries have become the trust layer for digital services, and the Unified Health Interface (UHI) launched nationally in June 2026.

For a hospital, these newer pieces matter more day to day than the milestones did. They affect how long patients queue, how your doctors appear in discovery apps, and whether your services can be booked from outside your own website.

This guide covers what is live, what the numbers show, and what your hospital software should do about each piece. If you need the milestone basics first, start with our [ABDM integration guide for hospital software](/blogs/abdm-integration-hospital-software).

## Where ABDM stands: the numbers

Official figures arrive through parliamentary replies and PIB releases, so they lag. The most solid recent data points:

- **ABHA accounts:** 79.71 crore created, with about 65.09 crore health records linked, as of 28 July 2025, according to a reply in the Lok Sabha ([The Week report](https://www.theweek.in/wire-updates/national/2025/08/01/del53-lsq-health-record.html)).
- **Health Facility Registry (HFR):** over 3.63 lakh facilities registered, per a February 2025 Rajya Sabha reply.
- **Healthcare Professional Registry (HPR):** over 5.64 lakh professionals registered at the same point.
- **Scan and Share:** as of November 2024, 17,481 facilities across 35 states and UTs had generated 6.64 crore OPD tokens, with the government estimating queue times falling from 30-40 minutes to 5-10 minutes.

The gap between ABHA accounts and linked records is the useful signal. Identity is largely done. Records flowing between facilities, with consent, is the part still being built, and that is where hospital software matters.

| ABDM building block | What it is | Why a hospital cares |
|---|---|---|
| ABHA | Patient health ID and address | Faster identity, record linking, consent |
| HFR | Registry of verified facilities | Required for discovery, NHCX, UHI |
| HPR | Registry of verified professionals | Doctor credentials for digital services |
| Scan and Share | QR-based OPD registration | Shorter registration queues |
| HIE-CM | Consent-based record exchange | Records arrive before the patient does |
| UHI | Open network for discovering and booking services | Patients can find and book you from third-party apps |

## Scan and Share: the quiet operational win

Scan and Share launched in October 2022. A patient scans a QR code at the registration counter with an ABHA-enabled app, consents to share their profile, and the hospital system receives demographics and returns a token number. No forms, no re-typing names into the HMIS.

Its value is not the technology, which is simple. It is the queue. Registration is often the first bottleneck in a busy OPD, and a profile that arrives pre-filled removes most of the typing. The National Health Authority has also tied Scan and Share transactions to the Digital Health Incentive Scheme (DHIS), which rewards facilities for ABDM-enabled transactions.

What your HMIS needs to do it well:

1. **Receive the profile share callback** and create or match the patient record automatically, with duplicate checks on ABHA number and mobile.
2. **Issue the token into your actual queue,** not a separate ABDM screen. If Scan and Share tokens live outside your [patient queue management system](/blogs/patient-queue-management-system), staff will ignore them.
3. **Support department-level QR codes** so a patient who scans at the cardiology counter lands in the cardiology queue.
4. **Fall back gracefully** when the patient has no ABHA or no smartphone. Assisted ABHA creation at the counter should take seconds, not minutes.

> **Tip:** Put the Scan and Share QR where patients wait, not only at the counter. A patient who scans while standing in line arrives at the desk already registered.

## The registries: HFR and HPR as the trust layer

HFR and HPR started as directories. They are now the gatekeepers. NHCX expects a registered facility. UHI restricts participation to HPR- and HFR-credentialed doctors and facilities. Digital prescriptions and records carry these identifiers so receiving systems can trust the source.

Practical implications:

- **Keep your HFR entry accurate.** Services, specialities, address and contact details on HFR feed discovery. Out-of-date entries mean patients find the wrong information.
- **Get every doctor on HPR,** including visiting consultants. A doctor without an HPR ID cannot be listed on UHI-based services.
- **Store HPR IDs in your doctor master.** Your HMIS should attach the HPR ID to prescriptions, discharge summaries and any record shared through ABDM.
- **Review quarterly.** Doctors join and leave. A small reconciliation report comparing your doctor master against HPR registrations saves embarrassment later.

## The Unified Health Interface: what launched in June 2026

UHI is the piece that changes how patients find you. It is an open network, built on open protocols developed by the NHA and inspired by the Beckn protocol used in India's open commerce networks. Any compliant app can let patients search for and book services from any compliant provider, much as any UPI app can pay any bank account.

The Union Health Minister launched UHI on 29 June 2026 ([Digital Health News](https://www.digitalhealthnews.com/jp-nadda-launches-unified-health-interface-for-seamless-healthcare-access)). The services listed at launch were:

- Blood bank discovery
- PM-JAY empanelled hospital search
- Jan Aushadhi Kendra discovery
- Ambulance discovery and booking
- Doctor consultations: discovering nearby providers and booking in-person visits

Lab, vaccination and pharmacy discovery are listed as next-phase services. Teleconsultation booking is part of the UHI design and appears in the [UHI sandbox documentation](https://uhi.abdm.gov.in/), but we have not seen confirmation that it is live nationally. The sandbox also notes that network policy and market rules are still being finalised.

What this means for a hospital: in the UHI model, your hospital (or your software) acts as a provider participant that answers search requests with your available doctors and slots, and accepts bookings from apps you do not control. That only works if your appointment system exposes real availability through an API.

> **Key takeaway:** UHI rewards hospitals whose appointment slots are already digital and accurate. If your schedule lives in a register at the front desk, there is nothing for UHI to discover.

## Consent-based record exchange: the piece that closes the gap

The numbers above show roughly 80 crore ABHA accounts but fewer linked records than accounts. Linking is also not the same as use: a record only helps when a treating doctor actually pulls it. The Health Information Exchange and Consent Manager (HIE-CM) is the mechanism meant to close that gap, and it is where most hospitals have done the minimum.

In the ABDM model your hospital plays two roles. As a **health information provider**, you make records you created (prescriptions, lab reports, discharge summaries) available, as FHIR documents, when a patient consents to share them. As a **health information user**, you request records from other facilities, and the patient approves the request in their ABHA app with a defined purpose, scope and expiry.

The common failure is technical compliance without workflow. The hospital can technically share and request records, but nobody at registration asks the patient whether they want their previous records pulled, and the doctor's screen has no place to show them. A working setup looks like this:

- At registration, the front desk offers to fetch prior records for patients who arrive with an ABHA.
- The consent request goes out with a sensible scope, for example the last two years of lab reports and discharge summaries.
- Once approved, fetched documents appear in a clearly marked "external records" panel in the doctor's view, separate from your own notes.
- Records your hospital creates are linked to the patient's ABHA at discharge or at the end of the OPD visit, automatically.

Done this way, the patient referred from a taluk hospital arrives with history, and repeat tests drop. That is the benefit ABDM was designed for, and it needs no new regulation, only a better-designed registration and OPD screen.

## What to build, in order

| Priority | Capability | Effort | Payoff |
|---|---|---|---|
| 1 | Scan and Share in the real OPD queue | Low | Immediate queue reduction, DHIS eligibility |
| 2 | HPR and HFR data hygiene | Low | Prerequisite for everything else |
| 3 | Consent-based record pull (M2/M3) at registration | Medium | Doctors see prior records before consult |
| 4 | Slot-level appointment API | Medium | Readiness for UHI and third-party booking |
| 5 | UHI provider participation | Medium-high | New discovery channel, especially for OPD |

Notice that items 3 and 4 are useful even if you never join UHI. Pulling prior records with consent improves consultations today, and a clean appointment API powers your own [online appointment booking](/blogs/online-appointment-booking-system-for-clinics) and WhatsApp flows.

## Common mistakes

- **Building ABDM as a separate module.** If ABDM screens sit beside the HMIS rather than inside the registration, OPD and discharge flows, staff will bypass them.
- **Creating ABHA numbers without linking records.** Linking discharge summaries, prescriptions and lab reports is what makes ABHA useful to the patient and to the next doctor.
- **Treating consent as a checkbox.** Consent artefacts have scope and expiry. Your system must respect them, and the DPDP Act raises the stakes for getting this wrong. See our [DPDP Act checklist for hospitals](/blogs/hospital-data-security-dpdp-act).
- **Assuming UHI is only for big chains.** A 40-bed hospital with good OPD specialists is exactly the kind of provider patients search for locally.

## How a Kerala hospital might sequence this

Take a typical 80-bed multi-speciality hospital in central Kerala with a busy OPD and many walk-ins. A sensible 2026-27 plan would be: turn on Scan and Share at registration and in the waiting area this quarter; clean up HPR registrations for all consultants, including visiting doctors; enable consent-based record pull so patients referred from smaller clinics arrive with history; and expose a slot API so the hospital can join UHI as the network matures. Malayalam-language patient messages and an assisted ABHA desk for elderly patients should run alongside, because a large share of OPD patients will not self-serve.

We build this kind of ABDM-native workflow into the registration and OPD modules of our [hospital management systems](/healthcare/hospital-management-system), and wire it to the wider [healthcare integration](/healthcare/healthcare-integration) layer so the same data serves NHCX, UHI and reporting.

## Conclusion

ABDM in 2026 is less about milestones and more about plumbing that changes daily operations. Scan and Share shortens queues now. HFR and HPR are the credentials every digital service checks. UHI, launched in June 2026, opens a discovery and booking channel that will favour hospitals with digital, accurate schedules.

None of these needs a big-bang project. Start with the queue, clean your registry data, and make your appointment system API-ready. The hospitals that do will find that each new ABDM service becomes a small configuration step rather than another rebuild.`,
    faq: [
      { q: "What is ABDM Scan and Share?", a: "Scan and Share is an ABDM service where a patient scans a QR code at a hospital counter with an ABHA-enabled app and shares their profile, so the hospital system registers them and issues an OPD token without manual data entry. It launched in October 2022." },
      { q: "What is the Unified Health Interface (UHI)?", a: "UHI is an open network under ABDM that lets any compliant app discover and book health services from any compliant provider. It was launched nationally on 29 June 2026 with services such as blood bank discovery, PM-JAY hospital search, ambulance booking and doctor consultations." },
      { q: "How many ABHA accounts have been created?", a: "According to a Lok Sabha reply, 79.71 crore ABHA accounts had been created and about 65.09 crore health records linked as of 28 July 2025. Later figures are higher, so check the ABDM public dashboard for current numbers." },
      { q: "Do doctors need to be on the Healthcare Professional Registry?", a: "For ABDM-based digital services, yes in practice. UHI participation is restricted to HPR- and HFR-credentialed doctors and facilities, and HPR IDs are used to establish trust in shared records and prescriptions." },
      { q: "Is UHI teleconsultation booking live?", a: "Teleconsultation is part of the UHI design and the sandbox documents it, but the launch services announced in June 2026 focused on discovery and in-person booking. Check the NHA's UHI pages for the current list of live services." },
      { q: "Does Scan and Share qualify for the Digital Health Incentive Scheme?", a: "The NHA has stated that Scan and Share registrations are incentivised under the Digital Health Incentive Scheme. Check the current DHIS terms with the NHA, as scheme details and timelines can change." },
    ],
    cta: {"title":"Make ABDM part of your daily workflow","text":"We build Scan and Share, consent-based record pull and UHI-ready appointment APIs directly into hospital registration and OPD.","href":"/healthcare/hospital-management-system"},
  },
  {
    slug: "esanjeevani-telemedicine-lessons-for-private-hospitals",
    title: "eSanjeevani at 50 Crore Consultations: Lessons for Private Hospitals",
    metaTitle: "eSanjeevani at 50 Crore: Lessons for Private Hospitals",
    description: "eSanjeevani crossed 50 crore teleconsultations in 2026. How its hub-and-spoke model works, who uses it, and what private hospitals can borrow for virtual care.",
    excerpt: "India's public telemedicine platform now handles lakhs of consultations a day. Its design choices, especially assisted hub-and-spoke care, hold practical lessons for private hospitals.",
    category: "Healthcare IT",
    tags: ["eSanjeevani","Telemedicine","Hub and Spoke","Virtual Care"],
    keywords: ["esanjeevani","esanjeevani 50 crore teleconsultations","esanjeevani hub and spoke model","telemedicine india public","assisted teleconsultation","hub and spoke telemedicine hospital","esanjeevani opd","telemedicine lessons india"],
    date: "2026-11-06",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=80",
    imageAlt: "Video consultation on a laptop, representing eSanjeevani teleconsultations between health workers and doctors",
    content: `eSanjeevani, the Health Ministry's national telemedicine platform, crossed 50 crore teleconsultations in 2026. It now handles roughly 2.5 to 3 lakh consultations a day, with peaks above 6 lakh. Whatever you think of public health IT, that is one of the largest telemedicine deployments in the world, and it runs in 15 languages across every state and union territory.

Private hospitals often look at eSanjeevani as irrelevant to them: free, government, rural. That misses the point. The platform's growth came from a specific design choice, assisted provider-to-provider consultation through a hub-and-spoke network, which solves problems private hospital groups face too.

This post looks at how eSanjeevani works, what its usage data tells us, and which lessons transfer to private providers building virtual care. For the software build side, see our guide to [telemedicine software development](/blogs/telemedicine-software-development).

## The numbers, and how they grew

The milestones, from parliamentary replies and Ministry releases:

- Over 33 crore consultations as of 23 January 2025.
- Over 43 crore as of 23 November 2025, according to the Minister of State's reply in Parliament ([IANS report](https://ianslive.in/esanjeevani-facilitates-over-43-cr-telemedicine-consultations-till-november-prataprao-jadhav--20251202173045)).
- Over 50 crore by October 2026 ([News On AIR](https://newsonair.gov.in/esanjeevani-achieves-milestone-of-50-cr-teleconsultations-from-across-the-country/)).

The October 2026 release also described the network behind those numbers:

| Metric | Figure (Oct 2026) |
|---|---|
| Ayushman Arogya Mandir spokes | More than 1.42 lakh |
| Medical hubs | Over 19,000 |
| Online OPDs | 901 |
| Registered healthcare providers | Over 2 lakh |
| Languages | 15 (English plus 14 Indian languages) |
| Share of use by women | Over 57% |
| Consultations by people aged 46+ | 40% |
| Consultations by people aged 60+ | 16.25% |

Two things stand out. First, women and older patients are heavy users, the groups private telemedicine apps often struggle to reach. Second, the scale sits on the spoke network, not on a consumer app.

## How the hub-and-spoke model works

eSanjeevani runs two variants:

- **eSanjeevani AB-HWC (provider-to-provider):** a patient visits an Ayushman Arogya Mandir (the renamed health and wellness centres), where a community health officer or health worker connects them to a doctor or specialist at a hub. The health worker is in the room, takes vitals, examines, and helps the patient follow the advice.
- **eSanjeevani OPD (patient-to-doctor):** a patient consults a doctor directly from a phone or computer, through the 901 online OPDs.

The assisted, provider-to-provider variant accounts for most of the platform's usage. That matters because it sidesteps the biggest weaknesses of direct-to-patient telemedicine: no physical examination, low digital literacy, poor connectivity at home, and patients who do not trust a stranger on a screen.

> **Key takeaway:** eSanjeevani scaled by putting a trained person next to the patient and a doctor on the screen. The technology is the easy part. The staffed spoke is the model.

## Features that matter beyond the video call

The 2026 platform does more than connect video:

- **AI-powered clinical decision support (AI-CDSS)** that supports providers during consultations.
- **Integration with ERSS-112,** the national emergency response system, so a consultation that turns into an emergency has a defined escalation path.
- **Specialist OPD teleconsultations** rolled out at AIIMS Jodhpur, AIIMS Jammu and AIIMS Patna.
- **Multilingual interface** across 15 languages.

The platform is developed by C-DAC, with C-DAC Mohali providing the engineering, and it won a Gold Award at the National Awards for e-Governance 2026.

All of these are workflow features, not video features. The private-sector lesson is the same: the video stack is a commodity, and the value sits in triage, escalation, records and follow-up.

## Five lessons for private hospitals

The platform's design choices translate into five practical lessons for private hospitals and hospital groups.

### Lesson 1: assisted spokes beat pure direct-to-patient

Many private hospitals in Kerala and elsewhere run satellite clinics, collection centres or tie-ups with smaller nursing homes. These are natural spokes. A nurse or junior doctor at the spoke, a specialist at the main hospital, and a structured teleconsult between them gives you:

- Specialist reach without the specialist travelling.
- Examination findings and vitals captured by a trained person, which makes the remote opinion safer.
- Referrals that land at the hub with history attached, rather than as a scribbled note.

| Model | Best for | Weakness |
|---|---|---|
| Direct-to-patient video | Follow-ups, report reviews, urban working adults | No exam, digital literacy barrier |
| Assisted spoke (nurse + remote doctor) | Rural catchments, elderly, chronic disease | Needs staffed spokes |
| Doctor-to-doctor (e-referral) | Specialist opinions, tele-radiology, tele-ICU rounds | Needs structured referral data |

### Lesson 2: language and the 46-plus patient

Forty per cent of eSanjeevani consultations come from people aged 46 and above, and over 57% of use is by women. Those are the patients who drive chronic disease follow-ups, maternal care and family health decisions.

A private telemedicine flow that works only in English, needs an app download and assumes the patient can manage a video call on their own will miss them. Practical fixes:

1. Offer booking and reminders on WhatsApp in Malayalam, Tamil, Hindi or the local language. Our guide to [WhatsApp automation for hospitals](/blogs/whatsapp-automation-for-hospitals-and-clinics) covers the patterns.
2. Allow a family member to join and manage the call.
3. Keep audio-only as a supported mode, not a failure state.
4. Send the prescription and advice as a simple message in the patient's language, not only a PDF.

### Lesson 3: design the escalation path first

eSanjeevani's link to ERSS-112 is a reminder that telemedicine needs a defined answer to "what happens when this is serious?" For a private hospital:

- Define red-flag symptoms that end the teleconsult and trigger an in-person visit or ambulance.
- Make sure the remote doctor can see the nearest emergency department, and that your ED can see the teleconsult note.
- Record the escalation decision in the patient record.

The Telemedicine Practice Guidelines issued in 2020 already expect the doctor to judge whether telemedicine is appropriate for the case. Your software should make that judgement easy to act on.

> **Watch out:** A telemedicine service without a documented escalation path is a liability. Build the "stop and refer" button before you build the waiting room animation.

### Lesson 4: records and continuity, not one-off calls

The biggest weakness of many private teleconsult products is that the consultation is an island. The note sits in a video vendor's system, the prescription is a PDF in WhatsApp, and nothing reaches the hospital's EMR.

For a hospital, every virtual consultation should:

- Create an encounter in the same record as in-person visits.
- Use the same prescription, lab order and follow-up modules.
- Link to the patient's ABHA where they consent, so the record can travel through ABDM.
- Feed the same dashboards you use for OPD volumes and revenue.

That is an [EMR and HMS](/blogs/emr-software-for-hospitals-in-india) design decision, not a telemedicine-vendor decision, which is why we usually build virtual care as a channel of the core hospital system rather than a separate app.

### Lesson 5: AI decision support belongs in the workflow

eSanjeevani's AI-CDSS sits inside the consultation, supporting the provider rather than replacing them. That is the right pattern for private hospitals too. Useful places for AI in a teleconsult flow:

- Structured pre-consult intake that summarises symptoms and history for the doctor.
- Prompting for missing vitals or red-flag questions at the spoke.
- Drafting the consultation note and patient instructions for the doctor to review.

Each of these keeps the clinician in control. Our [AI agents in healthcare](/healthcare/ai-agents-in-healthcare) work follows the same rule: the AI prepares, the clinician decides.

## What it costs and what it takes

Private hospitals often budget for a telemedicine platform and forget the operating model. The software is usually the smaller line. Indicative cost drivers for a hub-and-spoke service:

| Cost driver | What drives it up | What keeps it down |
|---|---|---|
| Spoke staffing | Full-time nurse per spoke, long hours | Shared staff at existing clinics or collection centres |
| Spoke equipment | Digital stethoscopes, ECG, connected devices | Start with a basic vitals kit, add devices per speciality |
| Connectivity | Rural sites with poor broadband | Dual-SIM 4G routers, audio fallback |
| Software | Separate telemedicine product plus integration | Teleconsult as a channel of the existing HMS |
| Doctor time | Ad hoc scheduling that interrupts OPD | Fixed teleconsult slots in the doctor roster |

The doctor-time line is the one that decides success. eSanjeevani runs over 19,000 hubs, which means doctors at those hubs have teleconsultation as a scheduled part of their day. When private hospitals make teleconsults an interruption between in-person patients, waits grow, spokes lose confidence and volumes fall.

Two operational habits from public programmes are worth copying. First, roster the hub doctor for teleconsult blocks the same way you roster OPD sessions, and publish those blocks to the spokes. Second, give spokes a simple dashboard of their own: consultations done, waiting times, referrals converted. Spoke staff who can see their numbers improve them.

## What eSanjeevani does not solve

It is worth being clear about the limits, so you do not copy them. A national platform has to serve every state with one design. It cannot integrate deeply with each private hospital's pharmacy, lab and billing. Follow-up continuity depends on the patient returning to the same spoke. And a free public service does not need to think about revenue cycle, packages or insurance. A private hospital does, which is one more reason to build virtual care inside the same system that handles billing and insurance claims.

## How to start: a 90-day pilot for a hospital group

1. **Pick one speciality and two spokes.** Diabetology or cardiology follow-ups work well because they are frequent and protocol-driven.
2. **Staff the spokes.** A trained nurse with a vitals kit and a reliable connection at each.
3. **Integrate with the core record.** Teleconsults create encounters in your HMS from day one.
4. **Define escalation and red flags** with your clinical team.
5. **Measure** consultations per day, conversion to in-person visits, no-show rates for follow-ups and patient satisfaction in the local language.

Expect the first month to be about workflow, not technology. That is normal.

## Conclusion

eSanjeevani's 50 crore consultations are not a story about video software. They are a story about assisted care, language, escalation and a network of staffed spokes. Private hospitals building virtual care can borrow every one of those ideas, and add what a public platform cannot: tight integration with their own records, pharmacy, labs and follow-up.

If you are planning a hub-and-spoke or virtual OPD service, start with the workflow and the record, then pick the video layer. [Talk to us](/contact) if you want help designing it around your existing hospital system.`,
    faq: [
      { q: "How many consultations has eSanjeevani done?", a: "eSanjeevani crossed 50 crore teleconsultations by October 2026, according to a Ministry release reported by News On AIR. It had recorded over 43 crore as of 23 November 2025." },
      { q: "What is the eSanjeevani hub-and-spoke model?", a: "In the provider-to-provider variant, a patient visits an Ayushman Arogya Mandir (spoke), where a health worker connects them to a doctor or specialist at a hub. The health worker assists with vitals and examination during the consultation." },
      { q: "Can private hospitals use eSanjeevani?", a: "eSanjeevani is a government platform for public health services. Private hospitals generally build their own telemedicine channels, but they can adopt the same design principles: assisted spokes, local language, defined escalation and integration with the patient record." },
      { q: "Who uses eSanjeevani the most?", a: "According to the October 2026 Ministry release, women account for over 57% of use, people aged 46 and above for 40% of consultations, and senior citizens aged 60 and above for 16.25%." },
      { q: "Does eSanjeevani use AI?", a: "Yes. The platform includes an AI-powered Clinical Decision Support System that supports providers during consultations, alongside integration with the ERSS-112 emergency response system." },
      { q: "What rules govern telemedicine in India?", a: "The Telemedicine Practice Guidelines issued in 2020 set the framework for registered medical practitioners, including judging whether telemedicine is appropriate for a case. Data handling also falls under the DPDP Act 2023 and its Rules." },
    ],
    cta: {"title":"Design virtual care that connects to your hospital","text":"We build hub-and-spoke teleconsultation, multilingual booking and EMR-integrated virtual OPDs for hospital groups.","href":"/healthcare/healthcare-software-development"},
  },
  {
    slug: "healthcare-ai-regulation-india-cdsco-icmr-sahi",
    title: "Healthcare AI Regulation in India: CDSCO, ICMR, SAHI and What Applies",
    metaTitle: "Healthcare AI Regulation in India: CDSCO, ICMR, SAHI",
    description: "Healthcare AI regulation in India in 2026: CDSCO's medical device software guidance, ICMR ethics, the SAHI strategy, BODH and DPDP, explained for buyers.",
    excerpt: "India has no single AI law for healthcare, but CDSCO, ICMR, the Health Ministry's SAHI strategy and the DPDP Act together decide what you can deploy. Here is how they fit.",
    category: "Healthcare AI",
    tags: ["AI Regulation","CDSCO","SaMD","ICMR"],
    keywords: ["healthcare ai regulation india","cdsco software as medical device","cdsco ai medical device guidance","icmr ai guidelines healthcare","sahi strategy ai healthcare india","bodh ai benchmarking","samd regulation india","algorithm change protocol cdsco"],
    date: "2026-11-06",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1600&q=80",
    imageAlt: "Abstract representation of artificial intelligence, illustrating regulation of AI used in Indian healthcare",
    content: `Healthcare AI regulation in India is not one law. It is four layers that apply at the same time: the Central Drugs Standard Control Organisation (CDSCO) for AI that counts as a medical device, ICMR's ethical guidelines for AI in health research and care, the Health Ministry's new national strategy (SAHI) with its BODH benchmarking platform, and the Digital Personal Data Protection Act for the data underneath.

For hospital leaders and product teams, the practical question is simpler: "Is this AI tool a regulated medical device, and if not, what do we still owe patients?" The answer depends mostly on what the tool's output is used for.

This guide explains each layer as it stands in late 2026, gives a decision table for common hospital AI use cases, and lists what to ask a vendor before you deploy. For the use cases themselves, see our overview of [AI in hospital management](/blogs/ai-in-hospital-management).

## Layer 1: CDSCO and software as a medical device

Software has been regulated as a medical device in India under the Medical Devices Rules, 2017 when it meets the definition of a device. What was missing was detailed guidance on how. On 21 October 2025, CDSCO released a draft guidance document on medical device software that fills that gap ([India Briefing summary](https://india-briefing.com/news/cdsco-draft-guidance-medical-software-40691.html)).

Its main points:

- **Two types of software.** Software in a Medical Device (SiMD) is embedded in, and inseparable from, a physical device. Software as a Medical Device (SaMD) is standalone software with a medical purpose.
- **Administrative software is out of scope.** Billing, appointment and other non-clinical systems are excluded. A hospital management system's billing module is not a medical device.
- **Four risk classes, A to D,** from low risk to high risk. Embedded software takes the class of its device. Standalone software is classed by how important its output is to clinical decisions and how serious the clinical situation is. The draft gives AI software for detecting diseases as an example in the moderate-to-high Class C band.
- **Who licenses.** Class A and B go to state licensing authorities. Class C and D go to CDSCO's Central Licensing Authority.
- **Lifecycle quality management** aligned with BIS, ISO or IEC standards.
- **An Algorithm Change Protocol** for AI and machine learning: developers must document and validate algorithm updates, such as retraining, and communicate them to the regulator.
- **Post-market duties,** including reporting cybersecurity vulnerabilities, maintaining performance records and periodic safety update reports.

Reports in 2026 differ on whether the guidance has been finalised. Check the current status on the CDSCO website before you rely on a specific clause, but the direction is clear and matches international practice.

> **Key takeaway:** Under the CDSCO approach, the question is not "does it use AI?" but "does its output inform diagnosis, treatment or monitoring?" A rostering model is not a device. A model that flags a chest X-ray as abnormal very likely is.

## Layer 2: ICMR's ethical guidelines

In 2023 ICMR issued its Ethical Guidelines for the Application of Artificial Intelligence in Biomedical Research and Healthcare, the first national ethics framework for health AI ([Down To Earth coverage](https://www.downtoearth.org.in/news/health/icmr-releases-guidelines-for-artificial-intelligence-use-in-the-health-sector-88338)). It sets out 10 patient-centric principles, covering areas such as autonomy, safety, data privacy, accountability and liability, transparency and explainability, fairness and non-discrimination, and validity.

The guidelines are not a licensing regime. They matter in three practical ways:

1. **Ethics committee review.** Any AI study, pilot or validation that uses patient data in a research context goes through an ethics committee, which will read your protocol against these principles.
2. **Procurement expectations.** Large hospitals and government buyers increasingly ask vendors how their product addresses explainability, bias and accountability. The ICMR principles are the vocabulary for those questions.
3. **Liability framing.** The guidelines emphasise clarity on who is accountable when AI contributes to a decision. Your contracts and clinical policies should answer that explicitly.

## Layer 3: SAHI and BODH, the 2026 national strategy

In February 2026, at the India AI Impact Summit, the Union Health Minister launched two initiatives ([Business Standard](https://www.business-standard.com/health/india-ai-summit-jp-nadda-launches-sahi-bodh-health-ai-126021701030_1.html)):

- **SAHI (Strategy for Artificial Intelligence in Healthcare for India)**, described by the Minister as a governance framework and national roadmap. It gives direction on governance, data stewardship, validation, deployment and monitoring of health AI.
- **BODH**, a benchmarking platform developed by IIT Kanpur with the National Health Authority. It evaluates AI models against diverse, anonymised real-world data without sharing the underlying datasets with the developer. It is positioned as a digital public good under ABDM.

BODH is the more immediately useful of the two for buyers. Until now, Indian hospitals had to take vendor accuracy claims largely on trust, often based on foreign datasets. An independent benchmark on Indian data, where the developer never sees the test set, is exactly what procurement teams need. Expect government and large private buyers to start asking whether a model has been evaluated on BODH.

## Layer 4: DPDP Act and Rules

Every AI system that touches patient data is processing personal data under the Digital Personal Data Protection Act, 2023. The DPDP Rules were notified on 13 November 2025, with most obligations coming into force 18 months later, around May 2027.

For AI specifically, the issues are:

- **Purpose and consent.** Using clinical records to train or fine-tune a model is a different purpose from treating the patient. Your notices and consents need to cover it, or you need a lawful basis that does.
- **Processors.** An AI vendor processing your patients' data is your data processor. You remain responsible.
- **Breach duties.** If a vendor's system leaks prompts containing patient data, that is your breach to report.

Our [DPDP Act checklist for hospitals](/blogs/hospital-data-security-dpdp-act) covers the operational side.

## Where common hospital AI tools fall

| AI use case | Likely CDSCO device? | Main obligations |
|---|---|---|
| Bed demand forecasting, rostering | No | DPDP, internal governance |
| Revenue cycle and claim scrubbing | No | DPDP, audit trail |
| Patient FAQ chatbot (no triage) | No | DPDP, clear disclosure, hand-off to humans |
| Ambient scribe drafting notes for doctor review | Generally treated as documentation support; depends on claims | DPDP, clinician sign-off, accuracy monitoring |
| Symptom triage that recommends urgency | Possibly, depending on intended use | Check classification, clinical validation |
| Radiology or ECG abnormality detection | Very likely (often Class C) | CDSCO licensing, Algorithm Change Protocol, post-market reporting |
| Sepsis or deterioration early warning | Likely | Clinical validation, monitoring, CDSCO status |

The intended-use statement drives classification. The same model marketed as "helps doctors prioritise their worklist" and "detects pneumonia" can land in different places. Read the vendor's claims, not only their brochure.

> **Watch out:** If a vendor says "we are not a medical device because a doctor reviews the output", check their marketing. If the product claims to detect or diagnose, a human-in-the-loop does not automatically take it out of scope.

## The IndiaAI Mission and what it funds

The IndiaAI Mission, approved in March 2024 with an outlay of ₹10,371.92 crore, funds compute, datasets and applications, with healthcare as one of the priority sectors. Related to it, AIIMS Delhi and IIT Delhi signed an MoU on 4 June 2025 to set up a Centre of Excellence for AI in healthcare as a Section 8 company with a reported ₹330 crore grant.

For private hospitals the relevance is indirect but real: public datasets, validated models and benchmarks coming out of these programmes will shape what "good enough" looks like in procurement, and some may become usable building blocks.

## What to ask an AI vendor before you deploy

1. What is the intended use, in writing, and what is the CDSCO classification you have assumed?
2. If it is a device, what is the licence status and who holds it in India?
3. What data was the model trained and validated on? Was any of it Indian? Has it been evaluated on BODH or an equivalent independent benchmark?
4. How are model updates handled? Is there an Algorithm Change Protocol and will we be told when the model changes?
5. Where is patient data processed and stored, and is it used to train your models?
6. What monitoring do you provide for drift, bias and false outputs after go-live?
7. Who is accountable, contractually, when the AI contributes to an adverse event?

If a vendor cannot answer the first four questions clearly, the product is not ready for clinical use in your hospital, however good the demo.

## How we approach this at Algon

When we build AI into hospital systems through our [clinical documentation AI](/healthcare/clinical-documentation-ai) and [AI agents in healthcare](/healthcare/ai-agents-in-healthcare) work, we start with intended use. Most hospital AI value today sits in operations, documentation and revenue cycle, outside device regulation, and that is where we usually recommend starting. Where a tool edges into clinical decision support, we design for clinician review, logging and monitoring from day one, so the evidence a regulator or ethics committee would ask for already exists.

> **Tip:** Keep a simple AI register: every AI tool in the hospital, its intended use, data flows, owner, classification view and last review date. It costs a spreadsheet and saves a crisis.

## Setting up a lightweight AI governance committee

Most Indian hospitals do not need a new department to govern AI. They need a small standing group that meets monthly and has authority to say no. A workable setup for a 100-300 bed hospital:

- **Members:** the medical director or a senior clinician as chair, the IT head, the quality or NABH coordinator, a data protection lead, and a nursing representative. Add the relevant department head when a tool affects them.
- **Remit:** approve new AI tools and significant updates, review the AI register, receive incident reports and decide when a tool should be paused.
- **Inputs:** the vendor answers to the questions above, a short local validation where the tool is clinical, and the data flow diagram showing where patient data goes.
- **Outputs:** a recorded decision for each tool, with conditions such as "drafts only, clinician must sign" or "pilot in one ward for eight weeks".

This mirrors what ethics committees already do for research and what NABH already expects for quality processes, so it fits existing hospital habits. It also gives you a ready answer when a regulator, insurer or patient asks how a decision involving AI was made.

## Conclusion

India's approach to healthcare AI in 2026 is layered rather than unified. CDSCO decides what is a device and how it is controlled, including how AI models may change. ICMR sets the ethical expectations. SAHI sets national direction, and BODH gives buyers a way to test claims on Indian data. The DPDP Act governs the data throughout.

For hospitals, the practical path is clear: classify every AI tool by intended use, start with operational and documentation use cases, demand independent validation for anything clinical, and keep a register. That is good governance whichever way the final rules settle.`,
    faq: [
      { q: "Is AI software regulated as a medical device in India?", a: "Yes, when its intended use meets the medical device definition under the Medical Devices Rules, 2017, such as diagnosis, monitoring or treatment. CDSCO's October 2025 draft guidance on medical device software explains classification, licensing and AI-specific controls. Administrative software like billing is excluded." },
      { q: "What is CDSCO's Algorithm Change Protocol?", a: "It is a requirement in CDSCO's draft medical device software guidance for AI and machine learning products. Developers must document and validate algorithm updates, such as model retraining, and communicate them to the regulator." },
      { q: "What are the ICMR guidelines for AI in healthcare?", a: "ICMR's 2023 Ethical Guidelines for the Application of Artificial Intelligence in Biomedical Research and Healthcare set out 10 patient-centric principles, including accountability, transparency, fairness, safety and data privacy. They guide ethics committees and research use rather than licensing." },
      { q: "What is SAHI in healthcare AI?", a: "SAHI, the Strategy for Artificial Intelligence in Healthcare for India, was launched by the Health Ministry in February 2026 at the India AI Impact Summit. It is a national framework for governance, data stewardship, validation, deployment and monitoring of AI in healthcare." },
      { q: "What is BODH?", a: "BODH is an AI benchmarking platform developed by IIT Kanpur with the National Health Authority. It evaluates healthcare AI models on anonymised real-world data without sharing the datasets with developers, and is positioned as a digital public good under ABDM." },
      { q: "Does the DPDP Act apply to hospital AI tools?", a: "Yes. Any AI tool processing identifiable patient data is processing personal data under the DPDP Act 2023. Hospitals remain responsible as data fiduciaries, including for vendors acting as processors. Most DPDP Rules obligations apply from around May 2027." },
    ],
    cta: {"title":"Deploy healthcare AI with governance built in","text":"We help hospitals choose and build AI for documentation, operations and decision support with clear intended use, logging and clinician review.","href":"/healthcare/ai-agents-in-healthcare"},
  },
  {
    slug: "uae-healthcare-ai-and-genomics-policy",
    title: "AI in Healthcare UAE: Regulators, Real Uses and What Providers Must Do",
    metaTitle: "AI in Healthcare UAE: Rules, Real Uses, What to Do (2026)",
    description: "AI in healthcare in the UAE: how DoH, DHA and MOHAP regulate it, AI on Malaffi, NABIDH and Riayati data, the Emirati Genome Programme and next steps.",
    excerpt: "How AI is used in UAE healthcare in 2026, what the DoH Responsible AI Standard, DHA AI policy and MOHAP initiatives require, and a practical checklist for providers and vendors.",
    category: "Healthcare IT",
    tags: ["UAE","Healthcare AI","DoH Abu Dhabi","Malaffi"],
    keywords: ["ai in healthcare uae","ai in healthcare dubai","ai in uae's healthcare system","doh abu dhabi responsible ai standard","dha artificial intelligence policy","ai clinician framework abu dhabi","uae healthcare ai regulation","emirati genome programme","malaffi ai risk profile"],
    date: "2026-11-06",
    updated: "2026-11-19",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=1600&q=80",
    imageAlt: "Scientist working in a laboratory, representing AI, genomics and precision medicine in UAE healthcare",
    content: `**AI in healthcare in the UAE** is already part of the system, not a pilot. Abu Dhabi's health information exchange, Malaffi, runs an AI risk profile that estimates each patient's risk of common chronic diseases. Pharmacogenomic results from the Emirati Genome Programme reach doctors through the same exchange. And every licensed healthcare entity in Abu Dhabi has been under the Department of Health's Responsible AI Standard since October 2025.

The UAE regulates AI in healthcare through its three health authorities rather than one national AI law: DoH in Abu Dhabi, DHA in Dubai and MOHAP federally and in the Northern Emirates. Each has its own policy, data exchange and expectations, and all sit on top of a federal health data law that keeps patient data in the country.

This guide explains how AI is used in UAE healthcare in 2026, what each regulator requires, how the data exchanges and genome programme fit in, and what hospitals, clinics and software vendors should do now.

## How AI is used in UAE healthcare today

The UAE's AI use cases fall into three tiers.

| Tier | Examples | Who runs it |
|---|---|---|
| System level | Malaffi patient risk profile; population analytics; genomics-linked research | Regulators and their data companies |
| Provider level | Imaging triage, clinical documentation, chatbots and patient intake, scheduling, revenue cycle checks | Hospitals and clinic groups, through vendors |
| Research level | AI clinician research, genomics trials, health language models | Research institutes and approved partners |

At system level, DoH and Malaffi announced a Patient Risk Profile in 2022 that scores patients against prevalent chronic conditions such as diabetes, heart failure, kidney disease and hypertension, plus acute events like heart attack and stroke ([DoH announcement](https://www.doh.gov.ae/en/news/Department-of-Health-and-Malaffi-use-AI-to-predict-patients-future-risk-of-disease-in-Abu-Dhabi)). By 2025, DoH described it as an AI-powered risk profile covering 14 diseases across Abu Dhabi hospitals and clinics, positioned as support for physicians rather than a replacement.

At federal level, MOHAP and Emirates Health Services have showcased projects such as an AI assistant that interviews patients before they meet a doctor and AI-assisted imaging, and MOHAP runs an AI Office focused on adoption, ethics and staff training.

For a broader view of what works clinically, see our [AI in healthcare examples](/blogs/ai-in-healthcare-examples).

## The regulators and their AI policies

### DoH Abu Dhabi: the most detailed rules

- **2018 AI policy.** DoH issued a policy on AI in healthcare in 2018, described as the region's first, setting minimum requirements for AI used by licensed providers, including validation and audits.
- **Responsible AI Standard (October 2025).** Document DoH/ST/DDGO/RAI/V1/2025, owned by DoH's Data and Digital Governance Office, applies to DoH and all licensed healthcare entities in Abu Dhabi. Legal summaries describe requirements for formal AI policies, governance structures, data protection impact assessments, audit rights over third-party AI vendors, and AI literacy training. Obtain the official text from DoH before mapping obligations.
- **Global AI governance declaration (April 2025).** At Abu Dhabi Global Health Week, DoH convened international officials to shape a declaration on AI governance principles for healthcare.
- **AI Clinician Framework (October 2026).** DoH published a framework setting out how AI clinician systems may eventually be authorised to perform clinical activities that would otherwise need a licensed clinician, starting with governed research in Abu Dhabi's "living lab" and requiring physician oversight and referral safeguards ([WAM report](https://www.wam.ae/en/article/17hh7ki-doh-publishes-clinician-framework-guide)). Future DoH policies will define which activities qualify and what evidence is needed.

### DHA Dubai: principles and oversight

Dubai Health Authority launched its AI policy for healthcare in September 2021. It applies to AI solutions used by medical facilities, specialists, drug manufacturers, health insurers, public health centres and researchers, and requires AI to be safe, secure and subject to supervision and monitoring by professional users, in line with UAE and Dubai laws ([Khaleej Times](https://www.khaleejtimes.com/business/tech/dubai-policy-launched-to-regulate-artificial-intelligence-in-healthcare)). DHA has since issued guidance on AI and data protection, and its NABIDH exchange sets the data standards AI tools in Dubai will draw on.

### MOHAP: federal direction

MOHAP held a forum on the ethics of AI in healthcare in February 2025 and, in February 2026, a workshop to develop a National Policy for the Promotion of Smart Health Services and AI in the Health Sector. It has also signed a 2024 agreement with AI71 on generative AI for healthcare. Expect federal policy to keep developing; check MOHAP's site before any federal-sector deployment.

| Regulator | Area | Key AI instrument | Exchange |
|---|---|---|---|
| DoH | Abu Dhabi | 2018 policy; Responsible AI Standard 2025; AI Clinician Framework 2026 | Malaffi |
| DHA | Dubai | AI policy for healthcare 2021; later AI and data protection guidance | NABIDH |
| MOHAP / EHS | Federal, Northern Emirates | AI Office; national AI policy in development | Riayati |

> **Key takeaway:** In the UAE, "which emirate?" is the first AI compliance question. A tool approved for a Dubai clinic still needs review against DoH rules before it runs in Abu Dhabi.

## The data underneath: Malaffi, NABIDH, Riayati and the federal law

AI is only as good as the data it learns from and reads. The UAE's three exchanges are Malaffi (DoH, Abu Dhabi), NABIDH (DHA, Dubai) and Riayati (MOHAP and EHS). In January 2023 the authorities announced integration between them, so clinicians can access relevant records across emirates. Each exchange still has its own onboarding and technical rules; our guide to [EMR software in the UAE](/blogs/emr-software-uae) covers them.

Two consequences for AI:

- **Data quality is a clinical safety issue.** Risk models running on exchange data depend on what providers submit. Poor coding or late submissions weaken everyone's predictions.
- **Data must stay in the country.** Federal Law No. 2 of 2019 restricts storing or processing health data outside the UAE except in permitted cases. An AI feature that sends patient data to a model hosted abroad is a cross-border transfer. Our guide to [cloud computing in healthcare and data residency](/blogs/health-data-residency-india-uae-cloud) explains the exceptions.

> **Watch out:** AI features arrive quietly inside software updates. A transcription or summarisation feature calling a model hosted outside the UAE can put a provider in breach without anyone noticing. Ask every vendor where inference runs.

## The Emirati Genome Programme and precision medicine

The Emirati Genome Programme aims to sequence the genomes of Emirati citizens for preventive and personalised care. More than 800,000 Emiratis had contributed samples by April 2025, according to [The National](https://www.thenationalnews.com/news/uae/2025/04/17/more-than-800000-emiratis-contribute-to-uae-genome-programme-to-boost-health-of-the-nation).

The link to everyday care is pharmacogenomics. Under a DoH and M42 collaboration announced in October 2023, physicians can access pharmacogenomic reports for consenting programme participants through Malaffi. A prescriber can see whether a patient's genes affect how they process a drug before prescribing.

For hospital software this creates a concrete design task:

1. At registration, check whether the exchange holds a pharmacogenomic report for the patient, respecting consent.
2. Store a reference and a short structured summary of relevant gene-drug findings.
3. When a drug on the hospital's gene-drug watch list is ordered, show a short alert with a link to the full report.
4. Record the prescriber's decision: proceed, change dose or switch drug.

The watch list must come from the hospital's pharmacy and therapeutics committee using recognised guidance, not from the software vendor. Keep alerts few and specific, or clinicians learn to ignore them.

## What UAE healthcare providers must do

| Area | Action |
|---|---|
| AI inventory | List every AI system, including AI features inside EMR, imaging, dictation and billing products |
| Governance | Assign a named owner per AI system; set up an AI committee; map the DoH standard or DHA policy to owners |
| Validation | Ask for evidence the model performs on a population like yours; run a local pilot before scaling |
| Monitoring | Track performance, overrides and incidents after go-live, not only at purchase |
| Transparency | Make AI-assisted content visible to clinicians; tell patients where appropriate |
| Data residency | Confirm inference, logs and backups stay in the UAE |
| Vendor contracts | Require AI disclosure, audit rights, update notice and incident reporting |
| Training | Brief clinicians and staff on what each tool does and does not do |

A practical 90-day start:

1. Build the AI register, starting with your five largest software vendors.
2. Obtain the regulator's current AI document for your emirate and assign each requirement an owner.
3. Audit your Malaffi, NABIDH or Riayati submissions for completeness and coding errors.
4. Ask every vendor in writing where AI inference runs and whether AI features can be switched off per facility.
5. Pick one bounded use case, such as clinical documentation drafts or appointment intake, and pilot it with logging and clinician review.

Our [hospital AI governance framework](/blogs/hospital-ai-governance-framework) gives templates for the register and committee.

## What software vendors must build

If you sell clinical software in the UAE, four capabilities are becoming baseline:

- **Exchange-native integration** with Malaffi, NABIDH and Riayati, sending complete, well-coded encounter data close to real time.
- **External data at the point of care**, such as pharmacogenomic results, shown at ordering and prescribing.
- **AI governance features:** per-facility switches for AI functions, logs of AI-generated content, visible labels on AI-assisted text, and exportable evidence for audits.
- **In-country AI endpoints** for any model that touches identifiable patient data.

> **Tip:** Design one integration layer with emirate-specific adapters instead of three separate integrations. It is cheaper to maintain as each exchange updates its rules.

## How Algon builds AI for UAE healthcare

Algon builds hospital systems and healthcare AI features for providers in the UAE, India and the US. For UAE work we start by agreeing the emirate, the regulator's AI requirements and the data flows, and name an owner for each AI feature on both sides. Hosting and model endpoints are set up in the UAE, AI output is logged and labelled for clinician review, and exchange integration runs through a shared [healthcare integration](/healthcare/healthcare-integration) layer.

We build in short cycles on the hospital's existing process, reusing proven modules from earlier hospital builds, and keep code and accounts in the client's name. Our team in Kochi, India works with daily overlap with UAE hours. For an example of AI inside a hospital system, see the [patient portal and AI layer](/work/hospital-os-patient-portal-ai) of a hospital operating system we built. Learn more about [AI agents in healthcare](/healthcare/ai-agents-in-healthcare) and [clinical documentation AI](/healthcare/clinical-documentation-ai), or read how to pick an [AI development company in Dubai and the UAE](/blogs/ai-development-company-dubai-uae).

## Conclusion

AI in healthcare in the UAE is moving from principles to operating rules. Abu Dhabi has the most detailed regime, with a 2018 policy, the 2025 Responsible AI Standard and the 2026 AI Clinician Framework. Dubai's 2021 policy sets principles and oversight, and MOHAP is developing national policy. Underneath sit connected exchanges, a genome programme past 800,000 participants and a federal law that keeps health data in the country. For providers and vendors the work is concrete: an AI register with owners, in-country inference, clean exchange data, validated and monitored models, and contracts that make vendors disclose their AI.`,
    faq: [
      { q: "How is AI used in healthcare in the UAE?", a: "At system level, Abu Dhabi's Malaffi exchange runs an AI patient risk profile covering 14 diseases. Providers use AI for imaging triage, clinical documentation, patient intake, scheduling and billing checks. Federal bodies have showcased AI patient-interview assistants and AI-assisted imaging." },
      { q: "Who regulates AI in healthcare in the UAE?", a: "The three health authorities: the Department of Health (DoH) in Abu Dhabi, the Dubai Health Authority (DHA) in Dubai, and the Ministry of Health and Prevention (MOHAP) federally and in the Northern Emirates. Each has its own AI policies, and all operate under the federal health data law." },
      { q: "What is the DoH Abu Dhabi Responsible AI Standard?", a: "A standard published in October 2025 (DoH/ST/DDGO/RAI/V1/2025) that applies to DoH and all licensed healthcare entities in Abu Dhabi. It turns responsible AI principles into operational requirements such as governance, impact assessments, vendor oversight and training." },
      { q: "What is the DoH AI Clinician Framework?", a: "Published in October 2026, it sets out how AI clinician systems may eventually be authorised to perform clinical activities that would otherwise require a licensed clinician. It starts with governed research and requires physician oversight; later policies will define permitted activities and evidence thresholds." },
      { q: "Does Dubai have an AI policy for healthcare?", a: "Yes. DHA launched an AI policy for healthcare in September 2021. It covers AI used by facilities, specialists, drug manufacturers, insurers, public health centres and researchers, and requires AI to be safe, secure and supervised by professional users." },
      { q: "Can UAE hospitals use AI tools hosted outside the UAE?", a: "Only with care. Federal Law No. 2 of 2019 restricts storing or processing health data outside the UAE except in permitted cases. Sending identifiable patient data to a model abroad is a cross-border transfer and should be reviewed against the law and the emirate's rules." },
    ],
    cta: {"title":"Building AI for a UAE hospital or clinic?","text":"We build governed AI features and hospital systems with UAE hosting, exchange integration and clinician review built in.","href":"/healthcare/ai-agents-in-healthcare"},
  },
  {
    slug: "seha-virtual-hospital-virtual-care-model",
    title: "Seha Virtual Hospital: Lessons From Saudi Arabia's Virtual Care Model",
    metaTitle: "Seha Virtual Hospital: Lessons for Hospital Groups",
    description: "How Saudi Arabia's Seha Virtual Hospital supports 242+ hospitals with tele-ICU, telestroke and virtual tumour boards, and what hospital groups can copy.",
    excerpt: "Seha Virtual Hospital is the world's largest virtual healthcare provider by Guinness record. Its service lines and operating model offer a practical blueprint for hospital groups in India and the Gulf.",
    category: "Hospital Management",
    tags: ["Virtual Hospital","Saudi Arabia","Tele-ICU","GCC"],
    keywords: ["seha virtual hospital","virtual hospital model","saudi virtual hospital","tele icu virtual rounds","telestroke program","virtual care command centre","gcc digital health","virtual hospital for hospital groups"],
    date: "2026-11-06",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=1600&q=80",
    imageAlt: "Stethoscope next to a laptop, representing remote specialist care delivered through a virtual hospital",
    content: `Seha Virtual Hospital (SVH), run by Saudi Arabia's Ministry of Health, is the clearest working example of what a "virtual hospital" actually is. It is not an app for video consultations. It is a central team of specialists who deliver care into physical hospitals across the country: running daily ICU rounds remotely, responding to stroke codes, joining tumour boards and reading scans.

It launched in February 2022 with a live network of 130 connected hospitals. Today the Ministry's own page describes support for more than 242 hospitals, 48 main specialties and 68 subspecialties, recognition by Guinness World Records as the world's largest virtual healthcare provider, and Diamond-level accreditation from Accreditation Canada, a first for a virtual hospital ([Saudi MoH](https://www.moh.gov.sa/en/Ministry/Projects/Pages/Seha-Virtual-Hospital.aspx)).

For hospital groups in India and the Gulf, SVH is a useful benchmark because its model works at smaller scale too. A five-hospital group with one strong tertiary centre faces the same problem Saudi Arabia did: specialists concentrated in one place, patients spread everywhere.

## What Seha Virtual Hospital actually does

The Ministry groups SVH services into seven pathways:

| Pathway | Services |
|---|---|
| Virtual critical care | Daily virtual rounds for intensive care units |
| Virtual urgent care | Telestroke, virtual emergency medicine and rapid response |
| Virtual scheduled specialty care | Specialty clinics for children and adults, virtual health navigator |
| Virtual multidisciplinary teams | Cardiac teams, oncology teams for GI, breast, gynaecological and urological cancers |
| Virtual allied health | Teleradiology, remote EEG |
| Virtual home care | Remote monitoring for heart failure, home care clinic |
| Virtual medical consultations | Instant consultations through the 937 line and the Sehhaty app, inpatient consults |

Notice how much of this is clinician-to-clinician. The patient is usually in a real hospital bed with real nurses. The virtual hospital supplies scarce expertise: an intensivist for a district ICU, a stroke neurologist at 2 a.m., an oncologist for a multidisciplinary meeting.

> **Key takeaway:** A virtual hospital is a specialist service delivered into physical hospitals. The patient-facing app is the smallest part of it.

## Why this model works

Three structural reasons explain SVH's growth:

1. **It solves a real scarcity problem.** Intensivists, stroke neurologists and sub-specialist oncologists are scarce everywhere. Centralising them and sharing their time across many sites uses that scarcity better than spreading them thin.
2. **It works inside existing workflows.** ICU rounds, stroke codes and tumour boards are established clinical routines. SVH plugs into them rather than inventing new ones.
3. **It is accountable like a hospital.** Seeking hospital-grade accreditation forces the clinical governance, documentation and quality monitoring a real hospital needs.

The Ministry has also built an Innovation Empowerment Center alongside SVH, with a sandbox for health innovations and a clinical research centre, so new virtual services can be tested before scaling. In September 2025 SVH and that centre won an excellence award for virtual healthcare solutions ([MoH news](https://www.moh.gov.sa/en/ministry/mediacenter/news/pages/news-2025-09-18-001.aspx)).

## Four lessons hospital groups can copy

SVH runs at national scale, but four of its service lines translate well to a private hospital group.

### Lesson 1: start with tele-ICU rounds

Of all SVH's pathways, daily virtual ICU rounds are the easiest to copy and have some of the clearest benefits. Many secondary hospitals run ICUs without an intensivist on site around the clock. A remote intensivist doing structured daily rounds, with on-call support for deterioration, raises the standard of care without hiring at every site.

What you need:

- **A camera and screen at each ICU bed or a mobile cart,** good enough to see the patient, monitors and ventilator settings.
- **Live access to vitals, labs, medications and imaging** for the remote intensivist, through your hospital system, not over WhatsApp.
- **A structured rounding template** so every patient gets the same review: lines, ventilation, sedation, nutrition, infection, plan.
- **Clear responsibility.** Who writes the orders, the remote intensivist or the bedside doctor? Decide and document it.

Our [IPD and bed management guide](/blogs/ipd-and-bed-management-software) and [nursing management system guide](/blogs/nursing-management-system) cover the inpatient data a remote team needs to see.

### Lesson 2: telestroke needs a protocol before technology

Telestroke is listed among SVH's urgent care services because stroke is time-critical and stroke neurologists are scarce. A remote neurologist can examine the patient by video, review the CT scan and advise on thrombolysis.

The technology is the easy part. The hard part is the protocol:

1. A stroke code that triggers at the spoke hospital's emergency department.
2. CT imaging done immediately and pushed to the remote neurologist's screen.
3. A video assessment within minutes, with a nurse or doctor at the bedside.
4. A documented decision, and a transfer pathway if the patient needs thrombectomy at the hub.

> **Watch out:** A telestroke service with slow image transfer is worse than useless, because it creates false confidence. Test the time from scan to neurologist's screen before you go live.

### Lesson 3: virtual tumour boards scale specialist opinion

SVH runs virtual multidisciplinary teams for cardiac and several cancer types. For hospital groups, virtual tumour boards are a high-value, low-risk starting point: no emergency, structured cases, specialists who already meet weekly.

The software requirement is a case presentation workspace: pathology, imaging, staging and history in one place, with the board's recommendation recorded back into the patient's record. That is a clinical data and workflow problem, which is where most of the build effort goes.

### Lesson 4: teleradiology and remote EEG as utility services

Teleradiology and remote EEG are "allied" services in SVH's model. They do not need a patient on video at all, just images or signals and a reporting workflow. Many hospital groups already outsource night radiology. Bringing it inside a group-level virtual service gives control over quality and turnaround.

## What to adapt for India and the UAE

Seha is a national programme with a single ministry behind it. Private hospital groups operate differently, and some adaptations matter:

| Seha feature | Adaptation for a private group |
|---|---|
| National network of 242+ hospitals | Group of 3-10 hospitals plus partner nursing homes |
| Ministry-funded specialists | Hub specialists with defined virtual sessions in their roster |
| National consultation line (937) | Group helpline integrated with appointment and WhatsApp |
| Accreditation Canada | NABH (India) or JCI / DoH / DHA requirements (UAE) for clinical governance |
| Single government data platform | Group-wide HMS with shared patient index, plus ABDM or Malaffi/NABIDH integration |

In the UAE, data residency rules mean the virtual hospital's systems must keep health data in the country. In India, consent and record sharing should run through ABDM where patients have ABHA numbers. For both, see our [multi-specialty hospital software guide](/blogs/multi-specialty-hospital-management-software) for what a group-wide system needs.

## The technology stack, in plain terms

- **A shared patient record across sites,** or at least a shared patient index and real-time access to each site's records.
- **Clinical video** that is reliable, secure and launched from inside the patient record.
- **Device and monitor data** from ICUs, streamed or at least visible in near real time.
- **PACS access** for imaging across sites.
- **Scheduling and rostering** for virtual sessions, so specialists' virtual time is planned, not squeezed in.
- **Documentation and audit:** every virtual consultation recorded in the patient's chart, with who advised what and when.

At Algon we design hospital systems for multi-site groups so that a "virtual" encounter is just another encounter type in the same record, which makes this kind of service much easier to add later. See our [hospital management system](/healthcare/hospital-management-system) work for how we approach shared records.

## How to start: a 6-month roadmap

1. **Month 1:** Pick one pathway, usually ICU rounds or tumour boards. Agree clinical governance and responsibilities.
2. **Month 2:** Make sure the hub team can see spoke data: vitals, labs, medications, imaging.
3. **Month 3:** Equip spokes with cameras and carts, train nurses, test connectivity and image transfer.
4. **Months 4-5:** Go live with daily rounds or weekly boards, measure and adjust.
5. **Month 6:** Review outcomes (transfers avoided, length of stay, protocol adherence) and decide on the next pathway.

> **Tip:** Measure what your clinicians already care about, such as avoidable transfers and ICU length of stay, rather than "number of video calls". That is how a virtual service earns its budget.

## Effort and cost drivers

Virtual care budgets are easy to underestimate because the visible items, cameras and software licences, are the cheap part. Indicative drivers for a group-level virtual service:

| Driver | Pushes cost up | Keeps cost down |
|---|---|---|
| Specialist time | Dedicated 24x7 virtual specialists from day one | Scheduled virtual sessions first, 24x7 cover later |
| Spoke readiness | Every bed equipped, new monitors | Mobile carts, reuse of existing monitors with data access |
| Data integration | Separate systems per site, manual exports | Shared HMS or a shared patient index with live views |
| Connectivity | Single link per site, poor redundancy | Dual links, quality-of-service for clinical video |
| Governance | Ad hoc responsibility agreements | Written protocols per pathway, signed off by medical leadership |

Integration usually dominates the software effort. If each hospital in the group runs a different system, the remote specialist ends up with five logins and no single view. Solving that, through a shared record or an integration layer that pulls the essentials into one screen, is the real project.

## Mistakes to avoid

- **Starting with a patient app.** Direct-to-patient video is the least differentiated piece. Start where specialist scarcity hurts most.
- **Leaving responsibility vague.** If the remote specialist and bedside doctor both think the other wrote the order, patients get hurt. Document it per pathway.
- **Ignoring nurses.** Virtual rounds depend on bedside nurses presenting patients well. Train them and give them a template.
- **Measuring activity instead of outcomes.** Video minutes say nothing about whether patients did better.

## Conclusion

Seha Virtual Hospital shows that a virtual hospital is an operating model, not a gadget: scarce specialists organised centrally, delivering care into physical hospitals through structured pathways, with the governance of a real hospital. Its scale is national, but its building blocks, tele-ICU rounds, telestroke, virtual tumour boards and teleradiology, work for any hospital group with one strong centre and several smaller sites.

Start with one pathway, make the data visible across sites, and measure clinical outcomes. If you are planning a group-level virtual care service, [talk to us](/contact) about building it into your hospital system rather than bolting it on.`,
    faq: [
      { q: "What is Seha Virtual Hospital?", a: "Seha Virtual Hospital is a virtual hospital run by Saudi Arabia's Ministry of Health that delivers specialist care remotely into physical hospitals. The Ministry says it supports more than 242 hospitals across 48 main specialties and 68 subspecialties." },
      { q: "When did Seha Virtual Hospital launch?", a: "It launched in February 2022 with a live network of 130 connected hospitals and has expanded since. Guinness World Records recognises it as the largest virtual healthcare provider in the world." },
      { q: "What services does a virtual hospital provide?", a: "Seha Virtual Hospital's services include daily virtual ICU rounds, telestroke, virtual emergency support, specialty clinics, virtual cardiac and oncology multidisciplinary teams, teleradiology, remote EEG and remote monitoring for heart failure." },
      { q: "Can a private hospital group build a virtual hospital?", a: "Yes, at smaller scale. A group with one tertiary hub and several smaller sites can start with one pathway, such as virtual ICU rounds or tumour boards, using a shared patient record, clinical video and access to vitals, labs and imaging across sites." },
      { q: "What is tele-ICU?", a: "Tele-ICU means intensivists reviewing and advising on ICU patients remotely, typically through daily structured rounds and on-call support, using video and live access to monitors, labs, medications and imaging." },
      { q: "Is Seha Virtual Hospital accredited?", a: "Yes. The Saudi Ministry of Health states that it was the first virtual hospital to receive Diamond-level accreditation from Accreditation Canada." },
    ],
    cta: {"title":"Plan a virtual care service for your hospital group","text":"We build shared records, clinical video workflows and cross-site data access so hub specialists can care for patients at every site.","href":"/healthcare/hospital-management-system"},
  },
  {
    slug: "tefca-smart-on-fhir-cms-interoperability-rules",
    title: "US Interoperability in 2026: TEFCA, SMART on FHIR and CMS Payer APIs",
    metaTitle: "TEFCA, SMART on FHIR and CMS-0057-F Explained (2026)",
    description: "What US interoperability requires in 2026: TEFCA and its 11 QHINs, SMART on FHIR app launch, CMS-0057-F payer APIs due 2027 and CMS Aligned Networks.",
    excerpt: "TEFCA has moved from pilot to hundreds of millions of documents, CMS-0057-F sets FHIR API deadlines for January 2027, and SMART on FHIR is the way apps plug in. A practical guide for builders.",
    category: "Healthcare IT",
    tags: ["TEFCA","SMART on FHIR","CMS","Interoperability"],
    keywords: ["tefca","tefca qhin","smart on fhir","cms-0057-f","cms interoperability and prior authorization final rule","prior authorization api 2027","cms aligned networks","fhir payer api requirements"],
    date: "2026-11-06",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1600&q=80",
    imageAlt: "Source code on a screen, representing FHIR APIs and interoperability integrations for US healthcare",
    content: `US healthcare interoperability changed more between 2024 and 2026 than in the decade before. TEFCA, the national framework for exchanging records between networks, went from five designated networks to eleven and from a few million documents to hundreds of millions. CMS's Interoperability and Prior Authorization Final Rule (CMS-0057-F) set hard dates for payer FHIR APIs. And a July 2025 White House initiative created "CMS Aligned Networks" and a pledge to "kill the clipboard".

If you build software that touches US providers or payers, from an Indian or Gulf development centre or from inside the US, these three threads decide what your product must support. SMART on FHIR is the thread that ties them together for app developers.

This guide explains each piece as of late 2026, what is live versus planned, and what product teams should build. For FHIR fundamentals, see our [HL7 FHIR integration guide](/blogs/hl7-fhir-integration-guide).

## TEFCA: from launch to real volume

The Trusted Exchange Framework and Common Agreement (TEFCA) was called for in the 21st Century Cures Act of 2016. The Common Agreement was published in January 2022 and exchange went live on 12 December 2023 with the first designated Qualified Health Information Networks (QHINs).

According to the [ASTP/ONC TEFCA history page](https://healthit.gov/resources/data-liquidity-affordability-and-access-the-history-growth-of-tefca/):

- There are now **11 QHINs:** CommonWell Health Alliance, eClinicalWorks, eHealth Exchange, Epic Nexus, Health Gorilla, Kno2, KONZA, MedAllies, Netsmart, Oracle Health Information Network and Surescripts. Oracle's designation came on 28 November 2025.
- About **10 million documents** were exchanged before 2025, rising to **464 million by the end of 2025.**
- **Over 71,000 sites or organisations** participate through the QHINs.
- There are **six exchange purposes:** Treatment, Payment, Health Care Operations, Public Health, Government Benefits Determination and Individual Access Services (IAS).

| TEFCA concept | What it means in practice |
|---|---|
| QHIN | A network designated to exchange with other QHINs under common rules |
| Participant / Subparticipant | Organisations that connect through a QHIN, such as health systems or vendors |
| Exchange purpose | The legal reason for a query, which controls who must respond |
| IAS | Patients requesting their own records through an app they choose |

Most TEFCA exchange today still uses document-based IHE profiles under the hood. FHIR-based exchange is on the roadmap, and individual access through apps has been the hardest exchange purpose to scale; industry coverage in 2026 describes ongoing work and provider concerns about it.

> **Key takeaway:** For most vendors, the practical route to TEFCA is through a QHIN, not becoming one. Pick a QHIN partner whose technical model and pricing fit your product.

## CMS-0057-F: the payer API deadlines

CMS finalised the Interoperability and Prior Authorization rule in January 2024. It applies to Medicare Advantage organisations, state Medicaid and CHIP programmes (fee-for-service and managed care) and qualified health plans on the federally facilitated exchanges. Traditional Medicare fee-for-service is not covered, and drugs are excluded from the prior authorisation API requirements.

The timeline has two stages:

| Date | Requirement |
|---|---|
| 1 January 2026 | Prior authorisation decisions within 72 hours for expedited and 7 calendar days for standard requests; specific denial reasons |
| 31 March 2026 | First public reporting of prior authorisation metrics (for calendar year 2025) |
| 1 January 2027 | Patient Access API enhancements, Provider Access API, Payer-to-Payer API and Prior Authorization API, all FHIR-based |

The 2027 APIs are where product work concentrates:

- **Provider Access API:** in-network providers can retrieve claims, encounter and clinical data for attributed patients.
- **Payer-to-Payer API:** when a patient changes plans, the new payer can retrieve data from the old one, with patient permission.
- **Prior Authorization API:** providers can learn whether authorisation is required, what documentation is needed, submit the request and receive the decision, through FHIR.

The prior authorisation API is built around the HL7 Da Vinci implementation guides (Coverage Requirements Discovery, Documentation Templates and Rules, and Prior Authorization Support). For EHR and practice management vendors, supporting these on the provider side is how your users benefit from what payers are being required to build.

## The CMS Health Tech Ecosystem and Aligned Networks

On 30 July 2025, CMS and the White House launched the Health Tech Ecosystem initiative. Twenty-one networks pledged to meet the CMS Interoperability Framework criteria to become **CMS Aligned Networks**, seven EHR vendors pledged to help "kill the clipboard", and eleven health systems and providers committed to take part ([CMS EHR early adopters](https://www.cms.gov/health-tech-ecosystem/early-adopters/ehrs)).

Key ideas in the framework:

- **Kill the clipboard:** providers accept patient data electronically, for example through QR codes, SMART Health Cards or SMART Health Links carrying FHIR bundles, instead of making patients fill forms with their history.
- **Self-attestation:** networks attest that they meet the criteria and agree to review if they do not.
- **Payer data:** payers make claims data available to aligned networks, consistent with the Patient and Provider Access API standards.
- **CMS participation:** CMS planned to respond to patient and provider queries and share Blue Button claims data through aligned networks from early 2026.

This is voluntary, pledge-based policy rather than regulation, but it signals clearly where federal pressure is going: patient-mediated, FHIR-based exchange.

## SMART on FHIR: how apps plug in

SMART on FHIR is the standard that lets an app launch inside an EHR (or standalone), authenticate with OAuth 2.0 and OpenID Connect, and read or write FHIR data with scoped permissions. It is what makes the APIs above usable by third-party apps.

What changed recently:

- The ONC HTI-1 final rule adopted **SMART App Launch v2** for certified health IT, with v1 no longer accepted for certification from 1 January 2026. Version 2 brings granular scopes, PKCE and other security improvements.
- **US Core 6.1.0** is the HTI-1 baseline for the data profiles certified APIs must support.
- Version 2.2 of SMART App Launch has been proposed for future certification requirements.

For app developers, the practical consequences:

1. Support **SMART v2 scopes** (for example patient/Observation.rs) and fall back sensibly where an EHR still offers v1 behaviour.
2. Use **PKCE** and handle token refresh properly; many production failures are auth issues, not data issues.
3. Map to **US Core profiles** and test against real EHR sandboxes, because each vendor's implementation differs in the details.
4. For population-level data, use **Bulk FHIR (Flat FHIR)** with backend services authorisation rather than per-patient calls.

> **Tip:** Test early with the ONC Inferno test kits and at least two major EHR sandboxes. Passing one vendor's sandbox does not mean you will pass the other's.

## What this means if you build healthcare software

| If you build... | Priority work for 2026-27 |
|---|---|
| Patient-facing apps | SMART v2 standalone launch, Patient Access APIs, SMART Health Links, IAS via a QHIN partner |
| Provider-side apps (clinical, RCM) | SMART EHR launch, US Core 6.1.0, Da Vinci prior auth support |
| Payer systems | CMS-0057-F APIs by 1 January 2027, metrics reporting, aligned network participation |
| EHR or practice management | Certification to HTI-1, clipboard-free intake, TEFCA connectivity through a QHIN |
| Analytics / population health | Bulk FHIR, Provider Access API consumption, data quality pipelines |

## Building for the US from India

Many US health IT products are built by teams in India, including ours in Kochi. The standards work is the same wherever you sit, but a few practical points matter:

- **HIPAA obligations travel with the data.** If your team accesses PHI, a Business Associate Agreement and HIPAA-grade controls apply, regardless of location. Most offshore teams should work with synthetic or de-identified data and US-hosted environments.
- **Use public sandboxes heavily.** EHR vendor sandboxes, Inferno and synthetic data generators let you build and test most functionality without touching real PHI.
- **Design for certification from the start.** Retrofitting SMART v2, audit logging and US Core conformance late is far more expensive than building it in.

Our [healthcare integration](/healthcare/healthcare-integration) and [healthcare software development](/healthcare/healthcare-software-development) teams build FHIR APIs and SMART apps this way, and the same patterns serve ABDM and UAE exchange work, since all three are converging on FHIR R4.

> **Watch out:** "FHIR-enabled" on a vendor slide can mean anything from a full US Core server to a single read-only Patient endpoint. Ask for the capability statement.

## Common mistakes when building for US interoperability

- **Building against the spec, not the implementations.** The FHIR and SMART specifications leave room for interpretation. Real EHR implementations differ in supported scopes, search parameters and extensions. Plan time for each target EHR.
- **Ignoring app registration and review.** Getting your SMART app registered and approved in an EHR vendor's marketplace or with each health system can take longer than building it. Start those conversations early.
- **Treating prior authorisation as a payer-only problem.** The 2027 Prior Authorization API helps providers only if their EHR or practice management system can call it. Provider-side vendors have as much work to do as payers.
- **Pulling everything, every time.** Per-patient API calls for population analytics are slow and fragile. Use Bulk FHIR for population data and cache sensibly.
- **No plan for data quality.** Data arriving through TEFCA or payer APIs is only as good as its source. Deduplication, code mapping and provenance tracking are part of the job; our guide to [healthcare data analytics](/blogs/healthcare-data-analytics-for-hospitals) covers the basics.
- **Hard-coding today's versions.** US Core, SMART and the Da Vinci guides are versioned and will move. Keep version-specific mapping in a separate layer so an upgrade is a change, not a rewrite.

## Lessons for India and the Gulf

The US experience is worth watching from India and the UAE for two reasons. First, the direction is the same: national networks, FHIR APIs and patient-mediated sharing. ABDM's consent manager and NHCX, and the UAE's connected exchanges, follow a similar logic. Second, the US shows that deadlines and certification drive adoption far more than voluntary standards. The jump in TEFCA volume followed years of regulatory groundwork.

## Conclusion

US interoperability in 2026 rests on three pillars: TEFCA for network-to-network exchange, now at hundreds of millions of documents across 11 QHINs; CMS-0057-F for payer FHIR APIs, with the main API deadline on 1 January 2027; and SMART on FHIR as the way apps connect, with v2 now the certification baseline. The voluntary CMS Aligned Networks layer adds pressure towards patient-mediated, clipboard-free exchange.

For builders, the to-do list is concrete: SMART v2, US Core 6.1.0, Da Vinci prior authorisation, Bulk FHIR and a QHIN partner. If you need a team to build or extend FHIR capabilities for the US market, [contact us](/contact).`,
    faq: [
      { q: "What is TEFCA?", a: "TEFCA, the Trusted Exchange Framework and Common Agreement, is the US national framework for exchanging health information between networks. Exchange went live on 12 December 2023, and there are now 11 designated QHINs." },
      { q: "How much data has been exchanged through TEFCA?", a: "According to ASTP/ONC, about 10 million documents were exchanged before 2025 and 464 million by the end of 2025, with over 71,000 sites or organisations participating through the QHINs." },
      { q: "What are the CMS-0057-F deadlines?", a: "Prior authorisation decision timeframes of 72 hours for expedited and 7 calendar days for standard requests applied from 1 January 2026. The Patient Access, Provider Access, Payer-to-Payer and Prior Authorization FHIR APIs are due by 1 January 2027." },
      { q: "Who must comply with CMS-0057-F?", a: "Medicare Advantage organisations, state Medicaid and CHIP programmes, and qualified health plans on the federally facilitated exchanges. Traditional Medicare fee-for-service is not covered, and drugs are excluded from the prior authorisation API requirements." },
      { q: "What is SMART on FHIR?", a: "SMART on FHIR is a standard that lets apps launch inside or alongside an EHR, authenticate with OAuth 2.0 and OpenID Connect, and access FHIR data with scoped permissions. The ONC HTI-1 rule made SMART App Launch v2 the certification baseline, with v1 no longer accepted from 1 January 2026." },
      { q: "What are CMS Aligned Networks?", a: "They are networks that pledged, under the CMS Health Tech Ecosystem initiative launched on 30 July 2025, to meet the CMS Interoperability Framework criteria. Twenty-one networks made the initial pledge, alongside EHR vendors committing to clipboard-free patient data intake." },
    ],
    cta: {"title":"Build FHIR and SMART apps for the US market","text":"We build SMART on FHIR apps, FHIR APIs and payer and provider integrations, with testing against real EHR sandboxes.","href":"/healthcare/healthcare-integration"},
  },
  {
    slug: "hospital-ransomware-protection-lessons",
    title: "Hospital Ransomware Protection: Lessons From Change Healthcare and AIIMS",
    metaTitle: "Hospital Ransomware Protection: Lessons and Controls",
    description: "What Change Healthcare, Synnovis and AIIMS Delhi teach about hospital ransomware: how attacks spread, controls that matter, CERT-In duties and a 90-day plan.",
    excerpt: "Three ransomware attacks, three lessons: missing MFA, flat networks and no manual fallback. A practical control list and 90-day plan for hospitals in India and the Gulf.",
    category: "Healthcare IT",
    tags: ["Ransomware","Cybersecurity","CERT-In","Hospital IT"],
    keywords: ["hospital ransomware protection","ransomware attack on hospitals","change healthcare ransomware lessons","aiims delhi ransomware","hospital cybersecurity controls","cert-in 6 hour reporting hospital","healthcare cyber resilience","hospital downtime procedures"],
    date: "2026-11-06",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80",
    imageAlt: "Digital padlock over network graphics, representing ransomware protection for hospital IT systems",
    content: `Hospital ransomware protection used to be filed under IT hygiene. Three incidents changed that. In November 2022, AIIMS Delhi lost its digital services for about two weeks. In February 2024, the attack on Change Healthcare disrupted claims and pharmacy processing across the US and eventually affected the data of 192.7 million people. In June 2024, the attack on Synnovis, a pathology provider to London hospitals, disrupted blood testing and was later linked by the NHS as a contributing factor in a patient's death.

None of these attacks used exotic techniques. They exploited missing multi-factor authentication, networks where one compromise could spread everywhere, and hospitals without a tested way to keep working when systems went dark.

This guide draws the practical lessons from each, sets out the controls that matter most for hospitals, and gives a 90-day plan. It complements our [DPDP Act data security checklist](/blogs/hospital-data-security-dpdp-act), which focuses on privacy obligations rather than attack resilience.

## Three incidents, three lessons

| Incident | What happened | Core lesson |
|---|---|---|
| AIIMS Delhi, Nov 2022 | Ransomware on e-Hospital servers; about 1.3 TB encrypted across five servers; online registration resumed on 6 December | Segment the network; flat networks let one infection reach critical systems |
| Change Healthcare, Feb 2024 | Attackers used a remote access portal without MFA, moved laterally for about nine days, exfiltrated data, then deployed ransomware | MFA everywhere remote; detect lateral movement early |
| Synnovis, June 2024 | Pathology systems hit; blood tests and transfusions disrupted across South East London | Third-party failure is your failure; manual fallback must be real |

### AIIMS Delhi: segmentation

When staff found the e-Hospital server down on 23 November 2022, the hospital had to revert to manual registration, sample collection and billing. CERT-In's preliminary findings reportedly attributed the spread to improper network segmentation, which let the infection reach critical applications. Recovery took about two weeks and involved new servers, isolation of infected systems, and work with CERT-In and NIC.

The lesson for Indian hospitals is direct: if your HMIS database, PACS, lab analysers and office PCs sit on one flat network, a single phishing click can reach everything.

### Change Healthcare: identity

The ALPHV/BlackCat group entered through a Citrix remote access portal that lacked multi-factor authentication, then moved through the network for nine days before deploying ransomware. In July 2025, the breach total reported to the US Office for Civil Rights was revised to 192.7 million individuals ([Becker's](https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/change-healthcare-data-breach-toll-reaches-192-7-million)), the largest healthcare breach reported in the US.

The lesson: every remote access path, including vendor support accounts, needs MFA, and nine days of undetected movement means nobody was watching the logs.

### Synnovis: dependency and fallback

The Qilin group's attack on Synnovis disrupted blood tests and transfusions at multiple NHS hospitals. The South East London integrated care board reported 170 cases of patient harm, two classified as severe, and in 2025 the NHS confirmed that delays in blood test results were among the contributing factors in a patient's death at King's College Hospital ([The Record](https://therecord.media/ransomware-attack-contributed-patient-death-uk-nhs)).

The lesson: your resilience is only as good as your critical suppliers', and paper fallback must be planned and practised before it is needed.

> **Key takeaway:** None of these attacks needed a zero-day. Missing MFA, flat networks and untested fallbacks were enough.

## The controls that matter most

Hospitals cannot do everything at once. These controls address the failure points in all three incidents, roughly in order of impact for effort:

1. **MFA on every remote and privileged access path.** VPNs, remote desktop gateways, email, cloud consoles, vendor support accounts and administrator logins.
2. **Network segmentation.** Separate clinical systems (HMIS, LIS, PACS), medical devices, administrative PCs, guest Wi-Fi and servers. Allow only the flows each system needs.
3. **Immutable, offline-tested backups.** At least one backup copy that ransomware cannot reach or alter, with documented restore tests of the HMIS database at least quarterly.
4. **Endpoint detection and response (EDR)** on servers and workstations, with someone actually reviewing alerts, in-house or through a managed service.
5. **Centralised logging** from firewalls, servers, Active Directory and key applications, kept long enough to investigate.
6. **Patch and remove exposed services.** Internet-facing remote access, old VPN appliances and unpatched servers are the usual entry points.
7. **Privileged access management.** Separate admin accounts, no shared passwords, and vendor accounts disabled when not in use.
8. **Third-party risk.** Know which suppliers can take you down (lab, PACS, cloud HMIS, payment) and what their resilience and notification commitments are.
9. **Downtime procedures.** Paper forms, read-only record access and manual workflows for registration, lab, pharmacy and billing, rehearsed with staff.

> **Tip:** Run a two-hour downtime drill in one department each quarter. You will discover missing forms, unclear responsibilities and printers that do not work, at a time when it does not matter.

## Regulatory obligations to plan for

| Jurisdiction | Requirement | Practical impact |
|---|---|---|
| India | CERT-In directions (April 2022, effective 27 June 2022): report specified incidents within 6 hours of noticing them; keep ICT logs for 180 days | Have the reporting contact, template and log retention ready in advance |
| India | DPDP Act 2023 and Rules 2025: personal data breaches reported to the Data Protection Board and affected individuals | Breach response plan must cover patient notification |
| UAE | Federal health data law and emirate-level health authority policies | Coordinate with DoH or DHA requirements for incidents involving health data |
| US | HIPAA Breach Notification Rule; a proposed overhaul of the HIPAA Security Rule would make MFA, encryption and asset inventories mandatory | US-facing systems should already meet the proposed controls |

The [CERT-In directions](https://khaitanco.com/thought-leaderships/Indian-Computer-Emergency-Response-Team-Direction-Paradigm-Shift-in-Cyber-Incident-Reporting) apply widely, and six hours is short. If your first conversation about who reports to CERT-In happens during an attack, you will miss the window.

## Where hospital software design helps

Some resilience comes from how clinical software is built, not only from security tools. When we build hospital systems at Algon, we design for:

- **Role-based access with MFA** for remote and privileged users, built into the application, not bolted on.
- **Read-only downtime views:** a local, regularly refreshed export of key patient data (active inpatients, medication charts, allergies) that clinicians can use if the main system is unavailable.
- **Audit logs** for every access and change, retained and exportable for investigations.
- **Clean separation** between the application, database and integration layers, so the [integration engine](/healthcare/healthcare-integration) and external connections do not expose the core database.
- **Tested restore paths:** database backups and infrastructure as code so an environment can be rebuilt quickly. Our [DevOps in healthcare](/healthcare/devops-in-healthcare) work covers this.

Cloud hosting changes the shape of the risk rather than removing it. Our [cloud vs on-premise HMS comparison](/blogs/cloud-vs-on-premise-hospital-management-system) discusses the trade-offs, including backup and recovery.

## A 90-day plan for a 100-300 bed hospital

| Days | Actions |
|---|---|
| 1-15 | Inventory internet-facing systems and remote access paths; enable MFA on all of them; disable unused vendor accounts |
| 16-30 | Verify backups: confirm one immutable or offline copy; perform a full HMIS restore test and time it |
| 31-45 | Draw the network; separate medical devices, clinical servers and guest Wi-Fi as a first segmentation step |
| 46-60 | Deploy or review EDR and central logging; set 180-day log retention; agree who reviews alerts |
| 61-75 | Write the incident response plan: CERT-In reporting, DPDP notifications, communications, decision rights |
| 76-90 | Run a downtime drill in OPD and lab; run a tabletop exercise with management; fix the gaps found |

Expect resistance on MFA and segmentation, usually from vendors with remote support access and from departments with old devices. Those are the exact paths attackers use.

> **Watch out:** Many hospitals discover during their first restore test that backups are incomplete, untested or encrypted with keys stored on the same server. Test before you need it.

## Questions the board should ask

Ransomware resilience fails most often for governance reasons, not technical ones. Hospital boards and owners do not need to understand firewalls, but they should ask these questions every quarter and expect clear answers:

1. **Is MFA enabled on every remote access path, including vendor accounts?** The answer should be "yes, all of them", with a list of exceptions and a date to close each.
2. **When did we last restore the HMIS from backup, and how long did it take?** If nobody knows, the backups are an assumption, not a control.
3. **If the HMIS went down at 9 a.m. on a Monday, what would OPD, lab, pharmacy and billing do?** Ask to see the downtime forms and the date of the last drill.
4. **Which three suppliers could stop us working, and what do their contracts say about security and notification?** Lab, PACS, cloud and payment providers are typical answers.
5. **Who reports to CERT-In within six hours, and who decides on patient notification?** Named people, not departments.
6. **What did the last security review find, and what has been fixed?** Progress against findings matters more than the number of findings.

These questions fit naturally into NABH-style quality and risk reviews. Treat cyber risk the way you treat infection control: as a patient safety risk with an owner, metrics and regular reporting. Our [hospital KPIs dashboard guide](/blogs/hospital-kpis-dashboard) shows how to put operational risk measures alongside clinical and financial ones.

## Indicative effort and cost drivers

Costs depend heavily on size, existing infrastructure and whether you use managed services. The biggest drivers are: the number of sites and network complexity; whether EDR and log monitoring are handled in-house or through a managed security provider; the age of servers and medical devices that cannot be patched; and staff time for drills and training. Many of the most effective steps, MFA, disabling unused accounts, restore testing and downtime drills, cost more in attention than in money.

## Conclusion

AIIMS Delhi, Change Healthcare and Synnovis show that hospital ransomware is a patient safety problem, not only an IT problem. The fixes are known: MFA on every remote path, segmented networks, immutable backups that have actually been restored, monitored endpoints and logs, managed third-party risk, and downtime procedures staff have practised.

Start with the 90-day plan, give someone senior ownership, and report progress to the board like any other clinical risk. If you want help designing resilience into your hospital systems, [contact us](/contact).`,
    faq: [
      { q: "How do ransomware attacks get into hospitals?", a: "Common entry points are remote access portals without multi-factor authentication, phishing emails, unpatched internet-facing systems and vendor support accounts. In the Change Healthcare attack, attackers used a remote access portal that lacked MFA." },
      { q: "What happened in the AIIMS Delhi ransomware attack?", a: "In November 2022, ransomware hit AIIMS Delhi's e-Hospital servers. About 1.3 TB of data on five servers was reported encrypted, digital services were disrupted for about two weeks, and online registration resumed on 6 December 2022. Improper network segmentation was reported as a factor in the spread." },
      { q: "How many people were affected by the Change Healthcare breach?", a: "The total reported to the US Office for Civil Rights was revised to 192.7 million individuals in July 2025, making it the largest healthcare data breach reported in the US." },
      { q: "Do Indian hospitals have to report cyber incidents to CERT-In?", a: "CERT-In's April 2022 directions require covered entities to report specified cyber incidents within six hours of noticing them and to retain ICT system logs for 180 days. Hospitals should confirm how the directions apply to them and prepare reporting procedures in advance." },
      { q: "What is the most important ransomware control for a hospital?", a: "There is no single control, but multi-factor authentication on every remote and privileged access path, combined with immutable backups that have been restore-tested, addresses the most common failure points seen in major incidents." },
      { q: "What are hospital downtime procedures?", a: "Downtime procedures are planned manual workflows for registration, orders, lab, pharmacy, medication administration and billing that let a hospital keep operating safely when its systems are unavailable. They should include paper forms, read-only access to key patient data and regular drills." },
    ],
    cta: {"title":"Build resilience into your hospital systems","text":"We design hospital software and infrastructure with MFA, audit logging, tested backups and downtime views built in.","href":"/healthcare/devops-in-healthcare"},
  },
  {
    slug: "health-data-residency-india-uae-cloud",
    title: "Cloud Computing in Healthcare: Benefits, Use Cases, Compliance and Cost",
    metaTitle: "Cloud Computing in Healthcare: Benefits, Compliance, Cost",
    description: "Cloud computing in healthcare: benefits, use cases, healthcare cloud solutions, HIPAA, UK, UAE and India data residency rules, real costs and migration steps.",
    excerpt: "What cloud computing in healthcare really involves: where it helps, which healthcare cloud solutions fit, the data residency rules in the US, UK, UAE and India, and what it costs.",
    category: "Healthcare IT",
    tags: ["Cloud","Data Residency","HIPAA","UAE Health Data Law"],
    keywords: ["cloud computing in healthcare","healthcare cloud solutions","benefits of cloud computing in healthcare","cloud computing in healthcare examples","hipaa compliant cloud","healthcare cloud migration","health data residency india","uae health data law","is cloud hosting less expensive than on premise for hospitals"],
    date: "2026-11-06",
    updated: "2026-11-19",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80",
    imageAlt: "Rows of servers in a data centre, representing cloud computing and in-country hosting for healthcare data",
    content: `**Cloud computing in healthcare** means running clinical and business systems, such as the hospital management system, EHR, imaging archive, patient apps and analytics, on infrastructure rented from a cloud provider instead of servers in the hospital. Done well, it gives hospitals and clinics better uptime, off-site backups, faster rollouts and access from anywhere. Done carelessly, it moves patient data to the wrong country or leaves it badly configured.

The deciding questions are rarely technical. They are where the data is allowed to live, who is responsible for which security controls, and whether the total cost really beats a server room. Those answers differ in the United States, the United Kingdom, the UAE and India.

This guide covers what healthcare cloud solutions look like in 2026, the main use cases, security and compliance by region including data residency, honest cost comparisons and a migration plan. If you only need to decide between a cloud and an on-premise hospital system, our [cloud vs on-premise hospital management system](/blogs/cloud-vs-on-premise-hospital-management-system) comparison is the shorter read.

## What is cloud computing in healthcare?

> **Definition:** Cloud computing in healthcare is the use of remotely hosted, on-demand computing, storage and software services to store, process and share health data and run healthcare applications, paid for by use or subscription rather than owned hardware.

Healthcare cloud services come in three main forms:

| Model | What you rent | Healthcare examples |
|---|---|---|
| SaaS (software as a service) | A finished application | Cloud HMS or EHR, telemedicine platform, cloud PACS |
| PaaS (platform as a service) | Managed databases, runtimes, AI services | Managed PostgreSQL for a hospital app, FHIR server, model hosting |
| IaaS (infrastructure as a service) | Virtual servers, storage, networks | Hosting a custom hospital system, imaging storage, backups |

Most hospitals use all three at once, often without a clear map: the billing system is SaaS, the custom patient app runs on PaaS, and backups go to IaaS storage.

## Benefits of cloud computing in healthcare

The benefits are real, but each has a condition attached.

- **Availability and backups.** Cloud regions offer multiple data centres, automated backups and point-in-time restore. The condition: someone must configure and test them.
- **Access across sites.** Multi-branch groups, visiting consultants and telemedicine all work from one system without site-to-site VPN projects.
- **Faster rollout and updates.** A new clinic can be live in days, and updates reach every site at once.
- **Scalable storage.** Imaging, scanned records and audit logs grow every year; cloud storage grows with them and can tier older data to cheaper archive classes.
- **Security tooling.** Encryption at rest, key management, identity controls and audit logs are built in. They still have to be switched on and monitored.
- **Access to AI and analytics.** Managed AI services, data warehouses and FHIR servers are far easier to adopt on a cloud platform.
- **Less hardware risk.** No server room to cool, no failed disks at 2 a.m., no five-year hardware refresh.

> **Key takeaway:** The cloud removes hardware problems, not responsibility. Configuration, access control and data location remain the hospital's job.

## Cloud computing in healthcare: examples and use cases

| Use case | What runs in the cloud | Watch for |
|---|---|---|
| Hospital management system / EHR | The full HIS as SaaS or self-hosted | Internet dependency at wards; offline fallback |
| Imaging (PACS/VNA) | Image archive, viewer, sharing with referrers | Upload bandwidth and storage growth |
| Telemedicine and patient apps | Video, booking, portals | Consent, identity, data location |
| Analytics and dashboards | Data warehouse fed by the HMS | De-identification, access control |
| AI and LLM features | Transcription, summarisation, chatbots | Where inference runs; residency rules |
| Backup and disaster recovery | Copies of on-premise systems | Restore testing, encryption |
| Integration engine | HL7/FHIR interfaces between systems | Monitoring and retry logic |
| Research and genomics | Large datasets and compute | Consent scope and governance |

For patient-facing builds, see [patient portal development](/blogs/patient-portal-development); for AI, the residency question below is the one most hospitals miss.

## Types of healthcare cloud solutions

"Healthcare cloud solutions" covers four quite different things:

1. **Hyperscale cloud platforms** (AWS, Microsoft Azure, Google Cloud, Oracle). Raw infrastructure and managed services; you or your partner build on top.
2. **Healthcare-specific cloud offerings** from those providers or specialists, adding FHIR APIs, health data services or compliance templates.
3. **SaaS healthcare applications**, where the vendor runs the cloud for you. You choose the vendor, and the vendor chooses the region.
4. **Managed cloud and DevOps partners**, who design, run and monitor the environment for a hospital or health-tech company.

Whichever route you take, ask the same question first: in which country and region will production data, backups and logs live?

## Security, compliance and data residency by region

Every major cloud runs on a **shared responsibility model**: the provider secures the physical data centre and core platform; the customer secures accounts, configuration, access, data and applications. Most healthcare cloud breaches come from the customer side: public storage buckets, shared admin logins, missing logging.

### United States: HIPAA

Under HHS guidance, a covered entity can use a cloud provider for electronic protected health information only with a HIPAA business associate agreement (BAA) in place, and a provider that stores only encrypted data, without the key, is still a business associate ([HHS on HIPAA and cloud computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/cloud-computing)). A service level agreement does not replace the BAA. Our [HIPAA compliant app development](/blogs/hipaa-compliant-app-development) checklist covers the application side.

### United Kingdom: NHS guidance and UK GDPR

NHS and DHSC guidance published in 2018 allows health and care organisations to use public cloud, including hosting outside the UK in permitted cases, provided they assess and mitigate the risks themselves. Organisations also complete the Data Security and Protection Toolkit and follow UK GDPR for international transfers.

### UAE: localisation by default

Federal Law No. 2 of 2019 (the Health Data Law) provides in Article 13 that health data relating to health services provided in the UAE may not be stored, processed or transferred outside the country, except in cases set by the health authorities. Ministerial Resolution No. 51 of 2021 lists those exceptions, several with conditions such as encryption and keeping a copy in the UAE ([Baker McKenzie summary](https://insightplus.bakermckenzie.com/bm/data-technology/united-arab-emirates-health-data-law-permitted-transfers-of-health-data)). Abu Dhabi's Department of Health applies strict localisation to licensed entities. In practice, UAE health workloads need a UAE cloud region.

### India: permitted by default, with layers

The DPDP Act 2023 allows transfers abroad unless the government restricts a destination. The DPDP Rules were notified on 13 November 2025, with most obligations phasing in over 18 months, to around May 2027 ([AZB & Partners](https://www.azbpartners.com/bank/update-indias-digital-personal-data-protection-framework-comes-into-effect/)). On top sit CERT-In directions (incident reporting within 6 hours, 180 days of logs), MeitY empanelment for government workloads, ABDM consent rules, and insurer or government contracts that often require hosting in India. See our [DPDP Act checklist for hospitals](/blogs/hospital-data-security-dpdp-act).

| Decision | US | UK | UAE | India |
|---|---|---|---|---|
| Production hosting | Any region with a BAA | Risk-assessed; UK region simplest | UAE region required by default | Indian region recommended |
| AI inference on patient data | BAA-covered service | DPIA and transfer basis | In-country unless an exception applies | Allowed with DPDP compliance; check contracts |
| Offshore support access | Under BAA and controls | Transfer safeguards | Treated as a transfer; restrict | Processor contracts and controls |

> **Watch out:** Logs are data. Application logs carrying patient names or diagnoses, shipped to a monitoring tool in another country, can break UAE rules and complicate everywhere else. Scrub logs at source.

## Is cloud hosting less expensive than on-premise for hospitals?

Often, but not always. Cloud is usually cheaper for small and mid-size hospitals once you count everything an on-premise setup really needs: servers, storage, UPS, cooling, backup hardware, licences, annual maintenance and the IT staff time to run it, replaced every five years or so. It can be more expensive for very large, steady workloads, or when nobody manages the bill.

A worked, indicative example for a 100-bed hospital running its HMS on a cloud platform:

| Item | Indicative monthly cost |
|---|---|
| Application and database servers (production) | USD 300 to 900 |
| Backups, second-zone recovery | USD 80 to 250 |
| Imaging storage, 10 TB in standard object storage | Around USD 230 at about USD 0.023 per GB-month (less in archive tiers) |
| Monitoring, logging, security tools | USD 50 to 200 |
| Total | About USD 660 to 1,580 (roughly ₹58,000 to ₹1.4 lakh; AED 2,400 to 5,800) |

Add the people: someone must patch, monitor and review costs, whether in-house or a managed partner. Prices vary by region and provider; UAE and India regions are often priced slightly differently from US regions. The common cost mistakes are oversized servers left running, no storage lifecycle rules, and data transfer charges nobody modelled.

> **Tip:** Set budgets and alerts on day one, and review the cloud bill monthly for the first six months. Most savings come from right-sizing in that window.

## How to migrate hospital systems to the cloud

1. **Map data and flows.** List every system, what patient data it holds, and where data moves: interfaces, backups, reports, AI tools.
2. **Decide residency per country** before choosing a provider or SaaS vendor.
3. **Choose the model:** move to a SaaS product, rehost your existing system, or modernise it. See our [legacy application modernization guide](/blogs/legacy-application-modernization-guide).
4. **Design security first:** single sign-on, role-based access, encryption, private networking to lab and PACS devices, and logging.
5. **Plan connectivity:** dual internet links at each site, and an offline or downtime procedure for wards and pharmacy.
6. **Migrate in waves:** non-clinical workloads and backups first, then the main system on a low-volume weekend with a tested rollback.
7. **Run and review:** monitor uptime, restore backups quarterly, and right-size costs.

For hospitals operating in more than one country, the pattern that works is one codebase with separate in-country deployments, regional AI endpoints, de-identified data for development, and logged, time-limited support access. Monitoring and deployment pipelines can be shared as long as they carry no patient data. The governance side for AI in the Gulf is covered in our [AI in healthcare UAE](/blogs/uae-healthcare-ai-and-genomics-policy) guide.

## How Algon builds healthcare cloud solutions

Algon designs, builds and runs cloud environments for hospital systems and health-tech products on AWS and other major clouds. We start by mapping your systems and data flows and agreeing a named owner for each piece: hosting, backups, access, monitoring and cost reviews. Residency is decided per country before anything is built, so an Indian hospital runs in an Indian region and a UAE clinic in a UAE region, from the same codebase.

Work runs in short cycles: the environment, then a pilot workload, then the main system with a tested rollback. We reuse proven infrastructure templates, pipelines and monitoring from earlier healthcare builds, and the cloud accounts, code and keys are created in the client's name. Our team in Kochi, India overlaps with UAE and US working hours for go-lives and support.

The [hospital operating system we built for a specialty hospital](/work/hospital-os-billing-admin-analytics) shows the kind of system we host and support. See [AWS and cloud services](/product-engineering/aws-and-cloud) and [DevOps in healthcare](/healthcare/devops-in-healthcare) for how we work.

## Conclusion

Cloud computing in healthcare is now the default for new hospital systems, patient apps and analytics, and the benefits in uptime, backups and multi-site access are real. The work is in the details: a BAA in the US, risk assessment in the UK, in-country hosting in the UAE, and DPDP, CERT-In and contractual layers in India. Map your data, decide residency first, configure security deliberately, and manage the bill from the first month.`,
    faq: [
      { q: "What is cloud computing in healthcare?", a: "It is the use of remotely hosted, on-demand computing, storage and software to run healthcare applications and store health data, such as a cloud hospital management system, EHR, imaging archive, telemedicine platform or analytics, instead of servers owned and run by the hospital." },
      { q: "What are the benefits of cloud computing in healthcare?", a: "Better availability and off-site backups, access across sites, faster rollouts, storage that scales with imaging and records, built-in security tooling, and easier access to analytics and AI. Each depends on correct configuration; the cloud provider does not configure your security for you." },
      { q: "Is cloud hosting less expensive than on-premise for hospitals?", a: "For most small and mid-size hospitals, yes, once servers, backup hardware, power, cooling, maintenance and IT staff time are counted. For very large, steady workloads, or when nobody manages the cloud bill, on-premise can be cheaper." },
      { q: "Is cloud computing HIPAA compliant?", a: "A cloud service can be used for protected health information under HIPAA if the provider signs a business associate agreement and the customer configures the required safeguards. HHS guidance says a provider storing only encrypted data is still a business associate." },
      { q: "Can UAE health data be stored in the cloud?", a: "Yes, in a cloud region inside the UAE. Federal Law No. 2 of 2019 restricts storing or processing health data outside the country except in cases listed in Ministerial Resolution No. 51 of 2021, which often carry conditions." },
      { q: "Does India require health data to be stored in India?", a: "The DPDP Act 2023 allows transfers abroad unless the government restricts a destination, so there is no general localisation rule for private hospitals. Sector rules, government projects, CERT-In directions and contracts often require data to stay in India anyway." },
    ],
    cta: {"title":"Planning a healthcare cloud move?","text":"We map your data, decide residency per country, and build and run the cloud setup for your hospital system or health product.","href":"/product-engineering/aws-and-cloud"},
  },
  {
    slug: "medical-device-cybersecurity-iomt-hospitals",
    title: "Medical Device Cybersecurity for Hospitals: Securing IoMT in 2026",
    metaTitle: "Medical Device Cybersecurity for Hospitals (IoMT 2026)",
    description: "Medical device cybersecurity for hospitals: the Contec monitor case, FDA 524B and SBOMs, IEC 81001-5-1, MDS2 and a practical IoMT security plan.",
    excerpt: "Patient monitors, infusion pumps and PACS workstations are now the softest targets on hospital networks. What changed in regulation, what to demand from vendors, and how to secure devices you cannot patch.",
    category: "Healthcare IT",
    tags: ["IoMT","Medical Devices","Cybersecurity","SBOM"],
    keywords: ["medical device cybersecurity","iomt security hospitals","connected medical device security","fda 524b cyber device","medical device sbom","iec 81001-5-1","mds2 form","securing legacy medical devices"],
    date: "2026-11-06",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1600&q=80",
    imageAlt: "Hospital ward bed with medical equipment, representing connected patient monitors and IoMT devices",
    content: `Medical device cybersecurity has moved from a niche concern to one of the most practical problems in hospital IT. Patient monitors, infusion pumps, imaging workstations, lab analysers and nurse call systems are all networked now. Many run old operating systems that cannot be patched without the manufacturer, and some ship with flaws the hospital cannot see.

In January 2025, the US FDA and CISA warned hospitals about a patient monitor, the Contec CMS8000, whose firmware sent patient data to a hard-coded external IP address and could allow files on the device to be overwritten. The FDA's advice for affected devices was blunt: disconnect them from the network. That is the problem in one sentence: you cannot always fix a device, so you must control what it can reach.

This guide covers what changed in regulation, what hospitals should demand from device vendors, and how to secure the Internet of Medical Things (IoMT) you already have. For ransomware resilience across the wider hospital, see our [hospital ransomware protection guide](/blogs/hospital-ransomware-protection-lessons).

## Why medical devices are the soft spot

Three structural reasons:

1. **Long lifetimes.** A CT scanner or infusion pump may stay in service for many years, long after its embedded operating system stops receiving security updates.
2. **Patching is controlled by the manufacturer.** Hospitals usually cannot install updates themselves without affecting the device's regulatory status or warranty.
3. **Clinical priority.** Nobody takes a ventilator offline for a patch during a busy week.

The data supports the concern. An Armis analysis reported by TechTarget found that about 1 in 5 connected medical devices run on unsupported operating systems, that 39% of nurse call systems and 27% of infusion pumps had critical unpatched vulnerabilities, and that 32% of medication dispensing systems ran on unsupported versions of Windows ([TechTarget](https://www.techtarget.com/healthtechsecurity/news/366594354/1-in-5-Connected-Medical-Devices-Run-On-Unsupported-Operating-Systems)).

> **Key takeaway:** Assume a meaningful share of your connected devices cannot be patched. Your strategy must work anyway.

## The Contec CMS8000 case

The CMS8000 case, also sold under another brand name, is worth understanding because it shows the limits of trust in vendors. On 30 January 2025, CISA and the FDA published linked warnings ([The Record](https://therecord.media/contec-cms8000-firmware-backdoor-fda-cisa-warning)):

- The firmware made remote access requests to a hard-coded IP address, bypassing the device's network settings, which could let an attacker upload and overwrite files.
- When a patient was connected, the monitor transmitted patient data in plain text to a hard-coded public IP address.
- The FDA recommended unplugging affected devices from the network where remote monitoring was not needed.

Security researchers at Claroty later argued the behaviour was more likely an insecure design than a deliberate backdoor. For a hospital, the distinction matters little: a monitor sending patient data to an unknown external address is unacceptable either way, and the only control the hospital had was the network.

## What changed in regulation

### US: FDA Section 524B and SBOMs

Since 2023, Section 524B of the US Federal Food, Drug, and Cosmetic Act requires manufacturers of "cyber devices", devices with software that can connect to the internet, to include cybersecurity information in premarket submissions. That includes a plan to monitor and address vulnerabilities, processes to provide updates and patches, and a software bill of materials (SBOM).

The FDA finalised updated guidance, Cybersecurity in Medical Devices: Quality System Considerations and Content of Premarket Submissions, on 27 June 2025, adding a section on its 524B expectations and clarifying SBOM content. It was superseded by a further version on 3 February 2026, aligned with the FDA's new Quality Management System Regulation.

For hospitals, the practical result is that new devices cleared in the US should come with an SBOM and a defined vulnerability and patch process. You can ask for both.

### India: CDSCO's software guidance

CDSCO's October 2025 draft guidance on medical device software includes post-market obligations to report cybersecurity vulnerabilities, alongside lifecycle quality management. It is a starting point rather than a detailed cybersecurity regime, but it signals that Indian regulators expect manufacturers to own device security after sale.

### Standards: IEC 81001-5-1 and MDS2

Two documents are useful in procurement everywhere:

- **IEC 81001-5-1** sets security activities across the lifecycle of health software, including development, maintenance and vulnerability handling. Health-ISAC has encouraged hospitals to use it in medical device procurement ([Health-ISAC](https://health-isac.org/leveraging-iso-81001-5-1-amid-medical-device-procurement)).
- **The MDS2 form** (Manufacturer Disclosure Statement for Medical Device Security) is a standard questionnaire in which manufacturers describe a device's security features, such as authentication, encryption, logging and patching. The newer IEC/TS 81001-2-2:2025 guidance includes material on MDS2 and a sample SBOM.

> **Watch out:** A completed MDS2 is a disclosure, not proof. Check the device as deployed in your hospital against what the form claims.

## What to demand in procurement

| Ask | Why |
|---|---|
| Completed MDS2 form | Standard view of security features |
| SBOM in a machine-readable format | Lets you check new vulnerabilities against your fleet |
| Supported OS and end-of-support date | Tells you how long the device will receive security updates |
| Patch process and timelines | Who patches, how quickly, and whether it affects certification |
| Evidence of IEC 81001-5-1 or equivalent practices | Shows a secure development lifecycle |
| Required network ports and destinations | Lets you build tight firewall rules |
| Remote support method | Remote access should use your controlled, MFA-protected path |
| Vulnerability disclosure contact | Who you call when an advisory lands |

Put these into contracts, not only RFP questionnaires. A vendor commitment to provide patches for a defined period is worth far more than a brochure claim.

## Securing the devices you already have

Most hospitals have years of installed devices bought without any of the above. The approach is containment:

1. **Build an inventory.** List every networked device: type, manufacturer, model, software version, location, IP and MAC address, owner. Passive network monitoring tools can help discover devices you did not know were connected.
2. **Classify by risk.** Consider clinical impact (life-sustaining or not), data handled, and whether the OS is supported.
3. **Segment.** Put medical devices on dedicated network segments, separated by type where practical. Imaging modalities talk to PACS; monitors talk to their central station; neither needs the internet.
4. **Allow-list communications.** Use firewall rules so each device can only reach the specific systems it needs. Block outbound internet access by default. The Contec case is exactly what this prevents.
5. **Control remote vendor access.** Route all vendor support through a single, MFA-protected, logged access path that is enabled only when needed.
6. **Monitor.** Watch device segments for unusual traffic, such as a monitor talking to an external IP.
7. **Plan replacement.** For devices on unsupported OS with high clinical impact, budget for replacement and make cybersecurity a criterion.

> **Tip:** Start segmentation with imaging and lab, where devices are numerous, communication patterns are predictable, and PACS and LIS integration rules already define what should talk to what.

## Where the hospital system fits

Devices rarely stand alone. Monitors feed vitals into the nursing record, analysers send results to the [laboratory information system](/blogs/laboratory-information-system-for-hospitals), and modalities send images to PACS. Every one of those integrations is a network path that must be explicitly allowed and secured.

When we build integration for hospitals, through our [healthcare integration](/healthcare/healthcare-integration) layer, we route device data through an integration engine on a controlled segment rather than letting devices talk directly to the core HMS database. That gives one place to validate messages, log traffic and enforce rules, and it means a compromised device cannot reach the main database. Our [DevOps in healthcare](/healthcare/devops-in-healthcare) work extends that discipline to infrastructure.

## A 6-month IoMT security plan

| Month | Focus | Output |
|---|---|---|
| 1 | Discovery and inventory | Device register with owners |
| 2 | Risk classification | Top 20 high-risk device groups identified |
| 3 | Segmentation design | Network zones and allowed flows agreed with biomedical engineering |
| 4 | Implement for imaging and lab | Segments live, outbound internet blocked |
| 5 | Vendor remote access and monitoring | Single MFA path, alerting on device segments |
| 6 | Procurement policy and replacement plan | Security clauses in contracts, replacement budget for worst devices |

Biomedical engineering and IT must do this together. Biomedical teams know the devices and clinical constraints; IT knows the network. Hospitals that leave IoMT security to one of them alone usually stall.

## Common mistakes

- **Scanning devices aggressively.** Active vulnerability scanners can crash fragile medical devices. Use passive discovery on clinical segments, and coordinate any active testing with biomedical engineering and the manufacturer.
- **Segmenting on paper only.** Drawing VLANs is not segmentation if firewall rules between them allow everything. Verify with traffic data that blocked flows are really blocked.
- **Leaving vendor remote access always on.** Permanent VPN accounts or remote desktop tools installed by vendors are among the most common ways into device networks. Enable access per session and log it.
- **Forgetting the workstations.** Many "devices" are ordinary Windows PCs running vendor software: PACS viewers, analyser controllers, ECG management stations. They need the same attention as the device itself.
- **Ignoring advisories.** Manufacturer and regulator advisories, like the Contec warning, only help if someone reads them and checks the inventory. Assign that job explicitly.
- **Buying first, asking later.** Once a device is installed and in clinical use, your leverage over the vendor drops sharply. Security requirements belong in the purchase decision.

Indian hospitals face an extra wrinkle: many devices arrive through distributors rather than directly from manufacturers, so security documentation and patch commitments can get lost along the way. Ask the distributor to obtain MDS2 forms, SBOMs and patch policies from the manufacturer before the purchase order, and name the manufacturer's security contact in the contract. The same goes for refurbished equipment, which is common in smaller hospitals and often arrives with old firmware and no update path at all.

The cheapest moment to secure a medical device is before you buy it. The second cheapest is before you connect it.

## Conclusion

Medical device cybersecurity is now a core hospital risk. Too many devices run unsupported software, some ship with dangerous behaviour like the Contec monitors, and regulators are pushing manufacturers to take responsibility through FDA 524B, SBOMs, CDSCO's post-market expectations and standards such as IEC 81001-5-1.

Hospitals cannot patch their way out. They can inventory, segment, allow-list, control vendor access, monitor and buy better. Start with imaging and lab, write security into procurement, and make biomedical engineering and IT one team. If you want help securing device integrations around your hospital system, [contact us](/contact).`,
    faq: [
      { q: "What is IoMT security?", a: "IoMT security is the protection of networked medical devices, such as patient monitors, infusion pumps, imaging equipment and lab analysers, from cyber threats. It combines device inventory, network segmentation, controlled vendor access, monitoring and secure procurement." },
      { q: "What was the Contec CMS8000 issue?", a: "In January 2025, the FDA and CISA warned that Contec CMS8000 patient monitors made remote access requests to a hard-coded IP address and transmitted patient data in plain text to a hard-coded public IP address. The FDA advised disconnecting affected devices from networks where possible." },
      { q: "What is a medical device SBOM?", a: "A software bill of materials lists the software components in a device, including third-party and open-source components. Under FDA Section 524B, manufacturers of cyber devices must provide one in premarket submissions, which helps hospitals check devices against newly disclosed vulnerabilities." },
      { q: "What is the MDS2 form?", a: "The Manufacturer Disclosure Statement for Medical Device Security is a standard form in which manufacturers describe a device's security capabilities, such as authentication, encryption, logging and patching. It is useful in procurement but should be verified against the deployed device." },
      { q: "How do you secure medical devices that cannot be patched?", a: "Place them on segmented networks, allow only the specific connections they need, block outbound internet access, route vendor remote access through a controlled MFA path, monitor their traffic and plan replacement for the highest-risk devices." },
      { q: "What is IEC 81001-5-1?", a: "IEC 81001-5-1 is an international standard that defines security activities across the lifecycle of health software, including secure development, maintenance and vulnerability handling. Hospitals can ask vendors for evidence of conformance during procurement." },
    ],
    cta: {"title":"Secure device integrations around your hospital system","text":"We build integration layers that keep medical devices segmented, logged and away from your core hospital database.","href":"/healthcare/healthcare-integration"},
  },
]
export default posts
