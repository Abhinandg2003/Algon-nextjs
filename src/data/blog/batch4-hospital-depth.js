// Batch 4 hospital depth posts: psychiatric hospital software (MHCA 2017), PACS/RIS cost, hospital data warehouse design, master patient index (UHID and ABHA).
const posts = [
  // PURPOSE: A psychiatric hospital owner or medical director in India who cannot tell what the Mental Healthcare Act 2017 actually obliges their software to do; the top results are vendor feature lists with no section numbers, this gives a section-cited duty-to-feature table, a statutory clock table, and an honest account of what Algon built for a mental-health hospital in Kerala.
  {
    slug: "psychiatric-hospital-management-software-india",
    title: "Psychiatric Hospital Management Software in India: The MHCA Map",
    metaTitle: "Psychiatric Hospital Software India: MHCA 2017 Map",
    description: "Psychiatric hospital management software in India must record admission categories, restraint and Review Board deadlines set by the Mental Healthcare Act 2017.",
    excerpt: "A section-by-section map from the Mental Healthcare Act 2017 and its rules to the records, clocks and registers a psychiatric hospital's software has to hold.",
    category: "Hospital Management",
    tags: ["Psychiatric hospital", "Mental Healthcare Act", "HMS", "IPD", "Compliance"],
    keywords: ["psychiatric hospital management software", "mental health hospital software india", "mental healthcare act 2017 software", "psychiatry ipd software", "behavioral health ehr", "restraint register software", "psychiatric emr india", "mental health review board reporting"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=1600&q=80",
    imageAlt: "Two hands reaching toward each other, representing support and care for patients in mental healthcare",
    content: `**Psychiatric hospital management software** is a hospital management system (OPD, IPD, pharmacy, lab and billing) that also records what India's Mental Healthcare Act 2017 regulates: how each patient was admitted, who their nominated representative is, whether an advance directive exists, every restraint, and the reports owed to the Mental Health Review Board. The Act never mentions software. Every duty below falls on the hospital; the software's job is to make each one easy to carry out and easy to prove.

The psychiatry software pages we reviewed for India are feature lists with no section numbers. This guide starts from the statute and its rules instead, cites a section for each duty, and marks what is law and what is our design advice. US readers know the category as a "behavioral health EHR"; the Indian Act and its deadlines are what make this version different.

> **Key takeaway:** The Act does not require you to use software. The Rules even describe the outpatient basic record "in hard copy format". What it requires is that the records, clocks and reports exist and can be produced on demand, which paper struggles to do at volume.

## Where the Mental Healthcare Act touches your software

Section numbers refer to the [Mental Healthcare Act, 2017](https://qps.nhsrcindia.org/sites/default/files/2022-01/THE%20MENTAL%20HEALTHCARE%20ACT%2C%202017.pdf), in force since 29 May 2018. "Rules" means the [Mental Healthcare (Rights of Persons with Mental Illness) Rules, 2018](https://mphc.gov.in/PDF/web_pdf/JJC/LAW%20%26%20POLICY/ACT%20%26%20RULES/Other%20Child%20related%20Legislations/The%20Mental%20Healtcare%20%28Rights%20of%20Persons%20with%20Mental%20Illness%29%20Rules%2C%202018.pdf); "CMHA Regulations" means the Central Mental Health Authority Regulations, 2020.

| Duty | Source | What the software should hold |
|---|---|---|
| Admission category | ss. 85 to 90; Rules, Form-B | A required field: independent (s. 86), minor (s. 87), supported up to 30 days (s. 89) or beyond 30 days (s. 90). Form-B asks for the section of admission. Each category switches on its own rules and clocks. |
| Nominated representative | ss. 14, 17; Form-B | A linked person record showing how they became the representative: appointed in writing, deemed by order of precedence (relative, then care-giver), or appointed by the Board (s. 14(2), (4)). |
| Advance directive | ss. 5, 10, 11; CMHA Regulations, reg. 3 | A yes/no flag with salient features (both are in Form-B), a scanned copy and a banner on the chart. It applies only when the person lacks capacity (s. 5(3)); a clinician who does not want to follow it must apply to the Board (s. 11(1)). |
| Consent and capacity | ss. 4, 89(7)-(8), 90(12)-(13) | Where a representative consents for the patient, the consent is recorded and capacity reviewed every 7 days (s. 89) or every fortnight (s. 90). |
| Restraint | s. 97; CMHA Regulations, reg. 18 and Form-E | Authorising psychiatrist, method, justification and duration recorded at once (s. 97(1), (3)); representative told within 24 hours (s. 97(5)); every instance in a monthly Board report (s. 97(7)). Seclusion and solitary confinement are not permitted (s. 97(1)). |
| ECT and prohibited procedures | ss. 94(3), 95, 96 | Hard stops: no ECT without muscle relaxants and anaesthesia (s. 95(1)(a)); none for minors unless the guardian consents and the Board permits first (s. 95(1)(b), (2)); none as emergency treatment (s. 94(3)). Psychosurgery needs informed consent and Board approval (s. 96). |
| Access to records | s. 25; Rules, r. 6 | A request workflow: written request in Form-A, basic inpatient record in Form-B within 15 days. Anything withheld is logged with the reason, and the patient is told they can ask the Board (s. 25(2), (3)). |
| Confidentiality | ss. 23, 24 | Role-based access. Confidentiality covers information in electronic form (s. 24(2)); only the exceptions in s. 23(2) allow release, and nothing goes to the media without consent (s. 24(1)). |
| Discharge planning | s. 98 | A plan record showing consultation with the patient, representative, family and next psychiatrist, on every discharge. |
| Public website | s. 72(1) | Display the Board's contact details at a conspicuous place, including on your website. |
| Insurance | s. 21(4) | Insurers must cover mental illness on the same basis as physical illness, so pre-authorisation and claims for psychiatric IPD use the normal billing flow. |

The Rules' Form-B also lists the fields of the basic inpatient record: hospital registration number, nominated representative, advance directive, mode of admission by section, course in hospital, condition at discharge and follow-up advice. Use it as the minimum schema for the discharge summary.

## The statutory clocks a deadline tracker must count

Paper registers lose deadlines first. A tracker only needs the admission timestamp, the category and the table below.

| Trigger | Clock | Source |
|---|---|---|
| Independent patient asks to leave but may need supported admission | Held up to 24 hours, then admitted under s. 89 or discharged | s. 88(3), (4) |
| Minor admitted | Tell the Board within 72 hours, and again at 30 days; the Board must review within 7 days of that notice, then every 30 days | s. 87(9), (11), (12) |
| Supported admission (up to 30 days) | Report to the Board within 3 days for a woman or minor, 7 days for anyone else | s. 89(2), (9) |
| Beyond 30 days | Two psychiatrists examine within the previous 7 days; report within 7 days; Board decides within 21 days; admission runs 90 days first, then 120, then 180 each time | s. 90(2), (3), (4), (8), (9) |
| Readmission after supported discharge | Not under s. 89 within 7 days; it goes to s. 90 | s. 89(15), (16) |
| Restraint | Representative told within 24 hours; monthly report to the Board in the first week of the next month | s. 97(5); CMHA Regulations, reg. 18 |
| Emergency treatment | Ends at 72 hours or on assessment at a mental health establishment, whichever is earlier (up to 7 days in a declared disaster) | s. 94(4) |
| Record request | 15 days | Rules, r. 6(3) |

> **Watch out:** Check your own State Mental Health Authority. Most private hospitals register with it (s. 65), and the Act lets it set record-keeping and reporting conditions (s. 65(4)(c)). Kerala's authority publishes its [registration procedure and forms](https://ksmha.org/Regofmentalhealthes.html). The CMHA Regulations' record rule (reg. 12) is written for establishments under the Central Government, so do not assume it is your only format.

## Can a general hospital system do this?

Often yes, if it can be configured rather than customised. Run five tests in a demo, using your last quarter's data.

1. Admission category is a required field that changes what the screen asks for, not a free-text note.
2. Clocks run from system timestamps and show "Board report due" on a worklist.
3. A restraint register with required fields produces the monthly report without re-typing.
4. Psychiatric notes are role-restricted, and every view and every change is logged.
5. A 90-day stay produces a correct running bill, with interim invoices and deposit top-ups.

Tests 4 and 5 separate systems fastest. Tests 1 to 3 depend on ward-side basics: timestamped state changes, medication rounds and observation records, covered in our guides to [IPD and bed management software](/blogs/ipd-and-bed-management-software) and [nursing management software](/blogs/nursing-management-system). If a vendor fails test 3, the register stays on paper beside the system and you keep two records of the same event.

## Long-stay billing, pharmacy and nursing rounds

Under s. 90 a supported admission can run 90 days, then extend by 120 days and then by 180 days at a time, each subject to the Board. A bill rebuilt from paper slips at discharge cannot survive a stay that long. Bed-days, consultations, medicines and tests need to post as charges when they happen, with interim invoices and deposit top-ups. Because insurers must cover mental illness on the same basis as physical illness (s. 21(4)), the pre-authorisation and enhancement flow in our [hospital billing software guide](/blogs/hospital-billing-software-india) applies unchanged.

Residential patients also make pharmacy and nursing the busiest, least forgiving part of the system. The requirements are the ordinary ones, done strictly: prescriptions that flow from the consultation to a dispensing queue, batch and expiry tracking with first-expiry-first-out picking, and medication rounds recorded against the patient and the nurse who gave each dose.

## AI and confidentiality in a psychiatric record

Section 23 gives every patient a right to confidentiality about their mental health and treatment, s. 24(2) extends it to information stored in electronic form, and s. 23(2) lists the only permitted releases. Our reading, not legal advice: an AI summariser should run under the same role-based access as the chart, stay inside the hospital's data boundary, and leave the clinician as the author of the record. Take legal advice before any psychiatric note goes to a third-party model.

## If you searched for "behavioral health EHR"

In the US, psychiatric and substance-use providers buy behavioral health EHRs. The workflow overlap with the above is real: assessments, treatment plans, medication, group notes, billing. The legal layer differs. Under HIPAA, with few exceptions, psychotherapy notes kept separate from the record need a specific authorisation to disclose, even to another treating provider (45 CFR 164.508(a)(2); see the [HHS FAQ](https://www.hhs.gov/hipaa/for-professionals/faq/2088/does-hipaa-provide-extra-protections-mental-health-information-compared-other-health.html)). This guide does not cover US law beyond that pointer.

## What we built for a specialty mental-health hospital in Kerala

We built a hospital operating system of 50+ modules for a specialty mental-health hospital in Kerala; the full build took three months. The four case studies describe it:

- [Records and OPD](/work/hospital-os-patient-records-opd): one patient registry with a system-generated UHID, server-side duplicate checks on name, date of birth and phone, a merge path for colliding records, doctor-wise slot calendars, a token queue and structured consultation records designed for psychiatric follow-ups.
- [Inpatient, pharmacy and lab](/work/hospital-os-ipd-pharmacy-lab): admission against the UHID, bed allocation on a live ward map, transfers and discharge logged with who made each change and when, nursing task lists for medication rounds, batch-level pharmacy stock and electronic lab orders and results.
- [Billing, admin and analytics](/work/hospital-os-billing-admin-analytics): charges raised at the point of care, treatment packages, role-based access, an append-only audit log of creates, updates and cancellations, and management dashboards.
- [Patient portal and AI](/work/hospital-os-patient-portal-ai): 24/7 booking written into the same schedule the front desk uses, plus AI that supports staff, such as summarising patient history, with a clinician reviewing the output under the same role-based permissions.

Those case studies do not claim an MHCA restraint register or a Board-report generator, and we are not claiming one here. The tables above are the specification we would write against. The foundation matters because every row depends on it: state changes with who and when, role-based access, structured records and an audit trail.

## Working with Algon on psychiatric hospital software

We build hospital management systems around how a hospital's wards actually run. The first step is a walk through the admission-to-discharge path with the ward in-charge and the front desk. We name an owner for every hand-off, ship in short cycles you see early, fix process and data before adding AI, and build on proven blocks from earlier deployments instead of from zero. The code and accounts are in your name.

For a psychiatric hospital we would take the duties and clocks above as the specification, then test each against your own last quarter's admissions, restraint records and Board reports. Our team is based in Kochi and works with clients in India, the UAE and the USA. See our [hospital management system](/healthcare/hospital-management-system) service for how a build runs.

## What to do next

1. Download your State Mental Health Authority's registration conditions and Board reporting format, and list the fields they need.
2. Pull last quarter's admissions and restraint records and time how long the monthly Board report takes to assemble.
3. Run the five tests above in your current system or in each vendor demo, using real records.
4. Decide whether you need configuration of a general system or a specialty build, and write the clock table into the requirement.
5. Read the Act's chapters on admission (ss. 85 to 98) with your medical director before you finalise scope.`,
    faq: [
      { q: "What does the Mental Healthcare Act 2017 require in patient records?", a: "The Act gives patients a right to access their basic medical records (s. 25). Rule 6 of the 2018 Rules sets the process: a written request in Form-A and the basic inpatient record in Form-B within 15 days. Form-B lists the minimum fields, including the nominated representative, advance directive and mode of admission by section. The Act does not prescribe software." },
      { q: "What features does a psychiatric hospital management system need?", a: "Beyond OPD, IPD, pharmacy, lab and billing, it needs admission categories that drive rules, a nominated representative record, an advance directive flag, a restraint register, an ECT register with hard stops, a Board-report deadline tracker, role-restricted notes with an audit log, and billing that survives stays of 90 days or more." },
      { q: "How should restraint and seclusion be documented in software?", a: "Seclusion and solitary confinement are not permitted (s. 97(1)). Restraint needs the psychiatrist's authorisation, and the method, nature, justification and duration must be recorded immediately (s. 97(3)). The nominated representative is told within 24 hours and every instance goes in a monthly Board report (s. 97(5), (7)). Build a register with those fields required and a monthly export matching Form-E of the 2020 CMHA Regulations." },
      { q: "Can a general HMS be used in a psychiatric hospital?", a: "Often, if it can be configured for admission categories, statutory clocks, a restraint register, role-restricted notes and long-stay billing. If it cannot, you will keep the registers on paper beside the system and maintain two records of the same event. Test the five checks in this guide in a demo with your own records." },
      { q: "What is a behavioral health EHR and how is it different?", a: "It is the US name for software used by psychiatric, therapy and substance-use providers. It covers assessments, treatment plans, medication and billing like any EHR. The difference is the legal layer: HIPAA gives psychotherapy notes extra protection, and in India the Mental Healthcare Act adds admission categories, restraint rules and Review Board reporting." },
      { q: "How is billing handled for long-stay psychiatric patients?", a: "Supported admissions can run for months under s. 90, so charges should post as they happen rather than at discharge, with interim invoices and deposit top-ups. Insurers must cover mental illness on the same basis as physical illness (s. 21(4)), so pre-authorisation and enhancement requests follow the normal claims flow." },
    ],
    cta: {
      title: "Planning software for a psychiatric hospital?",
      text: "Tell us how your wards run today and we will map the Act's duties to your admission-to-discharge path.",
      href: "/healthcare/hospital-management-system",
    },
  },

  // PURPOSE: A hospital owner or IT head with a CT and MRI who has a PACS/RIS quote and no way to judge it; no public price list exists in India and the top results never do the storage arithmetic, so this gives cited study sizes, a worked five-year storage bill from AWS Mumbai list prices, a bandwidth table and a quote-itemisation checklist, without inventing vendor prices.
  {
    slug: "pacs-ris-cost-india-hospitals",
    title: "PACS Software Cost in India: Storage Maths for a 100-Bed Hospital",
    metaTitle: "PACS Software Cost India: 100-Bed Storage Maths",
    description: "PACS software cost in India has no public price list. Here is the storage arithmetic for a 100-bed hospital with CT and MRI, and what a PACS quote must itemise.",
    excerpt: "No public price list exists for hospital PACS in India, so this works out what can be calculated: study sizes, five-year storage and bandwidth for a 100-bed hospital, and the quote lines that matter.",
    category: "Hospital Management",
    tags: ["PACS", "RIS", "Radiology", "DICOM", "Hospital IT"],
    keywords: ["pacs software cost in india", "how much does a pacs system cost", "ris pacs for small hospital", "cloud pacs vs on premise", "dicom storage calculation", "pacs storage requirements hospital", "ris pacs hms integration", "pacs cost 100 bed hospital"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1516069677018-378515003435?w=1600&q=80",
    imageAlt: "A shoulder and chest X-ray radiograph, representing the images a PACS stores and displays",
    content: `There is no public price list for hospital-scale PACS in India, and any single figure quoted online is a vendor's listing or opening position, not a benchmark. What you can calculate is the storage line, and it is smaller than most buyers expect. A 100-bed hospital with CT and MRI, at the illustrative volumes below, creates about 2 TB of images a year uncompressed and pays roughly ₹2 to 4 lakh for five years of cloud storage at published AWS Mumbai list prices. The money in a PACS quote sits in other lines.

This guide shows the arithmetic with sources and assumptions visible, then lists the quote lines that move the price and the questions that expose gaps. Dollar prices are converted at about ₹94 per USD.

## PACS, RIS and the HMS: who holds what

A **PACS** (picture archiving and communication system) stores and displays DICOM images. A **RIS** (radiology information system) manages each study's order, scheduling, tracking and report. The HMS holds patient identity, orders from OPD and wards, and the bill. A vendor guide from [Mach7](https://www.mach7t.com/hubfs/resource-library/Mach7_ImagingInformatics101_Guide.pdf) puts the split simply: images are DICOM, and the orders, results and identity around them travel as HL7 or FHIR messages.

The [IHE Scheduled Workflow profile](https://wiki.ihe.net/index.php/Scheduled_Workflow) defines how the pieces connect, bridging HL7 systems with DICOM devices. In plain steps:

1. The HMS registers the patient and places the radiology order.
2. The RIS schedules the exam and issues the order identifier (the DICOM accession number).
3. The scanner pulls patient and order details through the DICOM Modality Worklist, so the radiographer never retypes a name.
4. After the scan the scanner reports progress (MPPS) and hands custody of the images to the PACS (Storage Commitment).
5. The radiologist reads in the viewer and signs the report in the RIS.
6. An HL7 result message returns the report to the HMS, the charge posts, and the clinician opens the images from the patient chart through a viewer link.

## How big is one study?

| Modality | Published range | Used below |
|---|---|---|
| X-ray (CR/DX) | 10 to 50 MB (Mach7 guide); 15 MB (Bhutan PACS paper) | 15 MB |
| CT | 100 MB to 1 GB+ (Mach7); 250 MB (Bhutan) | 250 MB |
| MRI | 100 MB to 1 GB (Mach7); 40 MB (Bhutan) | 100 MB |
| Ultrasound (selected images and clips) | 10 to 500 MB (Mach7) | 50 MB |

The Bhutan figures come from a 2016 paper in Insights into Imaging describing an [open-source PACS built for a national referral hospital](https://pmc.ncbi.nlm.nih.gov/articles/PMC5028341). They are uncompressed, and the authors note that lossless compression can halve them; the European Society of Radiology's position paper puts normal lossless ratios at 1:2 to 1:3. You can sanity-check any size yourself: rows x columns x bytes per pixel x images. A 512 x 512 CT slice stored at 16 bits is 0.5 MB, so a 500-slice study is about 250 MB before compression.

> **Watch out:** Thin-slice CT and multi-sequence MRI sit at the upper end of vendor ranges. Before sizing anything, pull the average bytes per study for each scanner from your own DICOM store over three months and replace the "used" column.

## The arithmetic: a 100-bed hospital with CT and MRI

These volumes are illustrative assumptions, not benchmarks. Replace them with the counts from your RIS.

| Modality | Studies a year | MB per study | GB a year, uncompressed |
|---|---|---|---|
| CT | 5,000 (about 14 a day) | 250 | 1,250 |
| MRI | 2,000 (about 5 or 6 a day) | 100 | 200 |
| X-ray | 18,000 (about 49 a day) | 15 | 270 |
| Ultrasound | 8,000 (about 22 a day) | 50 | 400 |
| Total | 33,000 | | 2,120 (about 2.1 TB) |

Add two more assumptions: volume grows 10% a year, and the archive uses lossless compression at 2:1. Five years then leave about 6.5 TB stored, or 12.9 TB without compression.

| Year | New data, uncompressed (GB) | Stored at 2:1, cumulative (GB) |
|---|---|---|
| 1 | 2,120 | 1,060 |
| 2 | 2,332 | 2,226 |
| 3 | 2,565 | 3,509 |
| 4 | 2,822 | 4,919 |
| 5 | 3,104 | 6,471 |

## Cloud versus on-premise: the five-year storage bill

AWS publishes its rates in a public price list. These are the S3 rates for Asia Pacific (Mumbai) as published in late November 2026 (see [AWS S3 pricing](https://aws.amazon.com/s3/pricing/)). They are on-demand list prices before GST and request charges, and 1 TB is counted as 1,000 GB.

| Storage class | USD per GB-month | One TB held for 5 years | Retrieval fee |
|---|---|---|---|
| S3 Standard | 0.025 | $1,500 (about ₹1.41 lakh) | None |
| S3 Standard-Infrequent Access | 0.0138 | $828 (about ₹0.78 lakh) | $0.01 per GB |
| S3 Glacier Instant Retrieval | 0.005 | $300 (about ₹0.28 lakh) | $0.03 per GB |

Internet data transfer out of Mumbai is $0.1093 per GB for the first 10 TB a month, after the free tier. Applied to the hospital above, month by month with growth and 2:1 compression:

| Storage policy | Five-year storage bill | In rupees |
|---|---|---|
| All S3 Standard | $4,566 | about ₹4.3 lakh |
| Standard for 12 months, then Standard-IA | $3,294 | about ₹3.1 lakh |
| Standard for 12 months, then Glacier Instant Retrieval | $2,296 | about ₹2.2 lakh |

Sensitivity on the all-Standard case: no compression doubles it to $9,132, and 3:1 cuts it to $3,044. Pulling every CT study out of the cloud once a year (1.25 TB) would add at most about $137 in transfer fees.

For on-premise, the comparison is not the price of a server. Price two copies (primary plus backup or disaster recovery), five years of support, power and cooling, disk replacement and the admin time to run it. If your integrator's all-in five-year figure is above roughly ₹2 to 4 lakh for this volume, cloud wins on storage alone; if below, the margin is small either way. We have no sourced on-premise price, so get yours in writing. For scale, the Bhutan hospital's archive ran on a single server with eight 2 TB disks (six in a RAID-5 array plus two hot spares) and was installed in under 48 hours.

A third route is a managed cloud PACS that bundles software, users and storage. PostDICOM, for example, publishes plans from 100 GB with one user up to 2,000 GB with six users and sells HL7/FHIR integration as an optional extra on its largest plan (vendor-reported; its page shows euro symbols while stating USD, so confirm currency). Compare such plans on features and support, not per-GB price.

> **Key takeaway:** At this size the storage bill is not what makes a PACS quote large or small. It is the one line you can price from public rates; demand every other line itemised.

## Retention: how long you keep studies

The 2002 Indian Medical Council professional conduct regulations (clause 1.3.1, copy on the [NMC website](https://nmc.org.in/page/rules-regulations-rules-regulations-of-erstwhile-mci-code-of-medical-ethics-regulations-2002), amended to October 2016) ask physicians to keep indoor patient records for three years from the start of treatment. Check whether newer rules have replaced them. Hospitals often keep images longer, so write a policy by modality and patient age, then size to it.

| Keep everything for | Stored at the end (2:1) | Total storage spend, all Standard | Standard then Standard-IA |
|---|---|---|---|
| 3 years | 3.5 TB | $1,556 (about ₹1.5 lakh) | $1,251 (about ₹1.2 lakh) |
| 5 years | 6.5 TB | $4,566 (about ₹4.3 lakh) | $3,294 (about ₹3.1 lakh) |
| 10 years | 16.9 TB | $21,626 (about ₹20.3 lakh) | $14,054 (about ₹13.2 lakh) |

Ten years costs far more than double five because volume compounds and every old terabyte keeps billing, which is why a tiering and deletion policy matters more than the headline rate.

## Bandwidth: how long a study takes to move

A cloud archive makes your internet link part of the radiology workflow. Times below ignore protocol overhead and compression; use your upstream speed.

| Study | 10 Mbps | 20 Mbps | 100 Mbps |
|---|---|---|---|
| X-ray, 15 MB | 12 s | 6 s | 1.2 s |
| CT, 250 MB | 200 s | 100 s | 20 s |
| Large CT or MRI, 1 GB | 800 s | 400 s | 80 s |

Fourteen CT studies a day at 250 MB is about 3.5 GB of outbound data: easy on 100 Mbps, noticeable on 10. Keep recent studies on a local cache so the radiologist never waits on the internet, and use the cloud for the long tail.

## What a PACS and RIS quote should itemise

| Line item | Why prices vary | What to ask |
|---|---|---|
| Archive and PACS licence | Priced by modality count, studies a year, terabytes or site | Which metric, and what happens when volume doubles? |
| Modality connections | Each scanner needs DICOM store, worklist and progress set-up, and some scanner vendors charge for it | Is worklist and MPPS included per modality, and who configures it? |
| Viewers | Diagnostic and web viewers are licensed differently; diagnostic monitors are hardware | Concurrent or named users? Can ward doctors open images from the HMS chart without another login? |
| RIS and HMS interface | Registration, orders and results over HL7, as a one-off build or a per-interface fee | Who maintains it when either side upgrades? |
| Storage and disaster recovery | The arithmetic above | Where is the second copy? Which region? Retrieval fees? |
| Support contract | Response times and scope differ | What is the response time when scanners stop sending? |
| Exit | Archives can hold you in | Can every study be exported as DICOM with metadata, and by DICOMweb? At what cost? |

Open-source building blocks exist: Orthanc is a free open-source DICOM server, and the OHIF viewer is MIT-licensed and works with DICOMweb archives. The Bhutan project used the dcm4che archive with the Weasis and OsiriX viewers. Free software still needs someone to run it, back it up and answer when a scanner stops sending, and for primary diagnosis you should ask whoever supplies the viewer to state its regulatory status.

## Working with Algon on PACS and RIS integration

Our work is on the hospital-system and integration side rather than the image archive. Our healthcare integration service connects lab machines, PACS, insurance portals, accounting and messaging, using HL7 or FHIR where the systems support it, so staff stop typing the same data twice. For radiology, the hand-offs to map are orders flowing from OPD and wards into the RIS, patient details reaching the scanner worklist, results returning to the patient record, a charge posted at the point of care and a viewer link on the chart.

We work around a named owner for every hand-off, ship in short cycles, and fix the process and data before adding AI. The code and accounts stay in your name, so the PACS you choose is not locked behind your HMS vendor. If you are comparing quotes, we can read the interface lines with you. See our [healthcare integration](/healthcare/healthcare-integration) service, our [HL7 and FHIR integration guide](/blogs/hl7-fhir-integration-guide) and the charge-at-source design in our [hospital billing, admin and analytics](/work/hospital-os-billing-admin-analytics) case study.

## What to do next

1. Export 12 months of study counts by modality from the RIS or scanner logs, and the average bytes per study from the DICOM store.
2. Rerun the tables in this guide with your numbers and your retention policy.
3. Ask each vendor to itemise the seven lines above in one table, including who owns the HMS interface.
4. Decide hosting with our guides to [cloud versus on-premise hospital systems](/blogs/cloud-vs-on-premise-hospital-management-system) and [health data residency in India and the UAE](/blogs/health-data-residency-india-uae-cloud).
5. When reporting is the bottleneck rather than storage, read what [generative AI can and cannot do in radiology](/blogs/generative-ai-radiology-report-drafting) before buying anything.`,
    faq: [
      { q: "How much does a PACS cost in India?", a: "There is no public price list for hospital-scale PACS in India, and quotes vary with modality count, studies a year, storage, viewers and HMS integration. What can be priced from public rates is storage: about ₹2 to 4 lakh over five years for the 100-bed example here. Ask vendors to itemise every other line." },
      { q: "What is the difference between RIS and PACS?", a: "PACS stores and displays the images in DICOM format. RIS manages the radiology order, scheduling, tracking and report for each study. The HMS holds patient identity and the bill. The three exchange registration, orders, images and results using HL7 messages and DICOM." },
      { q: "How much storage does a 100-bed hospital need for PACS?", a: "With CT, MRI, X-ray and ultrasound at the illustrative volumes in this guide, about 2.1 TB a year uncompressed, or roughly 6.5 TB after five years with 10% growth and 2:1 lossless compression. Your numbers will differ, so measure average study sizes from your own scanners." },
      { q: "Is cloud PACS cheaper than on-premise over five years?", a: "For storage alone, cloud object storage in Mumbai costs about ₹2 to 4 lakh over five years in the example. On-premise wins only if its all-in five-year cost for two copies, support, power and admin time is below that. The decision usually turns on bandwidth, downtime tolerance and data residency instead." },
      { q: "Can PACS integrate with my HMS and lab?", a: "Yes. The HMS and RIS exchange registration, orders and results over HL7, and the RIS drives the scanner worklist over DICOM. The lab information system connects to the HMS separately, so results from both reach the same patient record. Ask who builds and maintains each interface." },
      { q: "Is there a free PACS viewer I can use safely?", a: "Open-source tools such as Orthanc and the OHIF viewer exist and are widely used. For patient data, you still need access control, encrypted storage, backups and audit logs. For primary diagnosis, ask whoever supplies the viewer to state its regulatory status." },
    ],
    cta: {
      title: "Comparing PACS and RIS quotes?",
      text: "We can read the interface and integration lines with you and map how orders, images and results should reach your HMS.",
      href: "/healthcare/healthcare-integration",
    },
  },

  // PURPOSE: A hospital CTO, analyst or HMS builder who must model OPD, IPD, billing and lab data for KPIs; the top results are generic warehouse or claims/EHR designs, this gives an HMS-native star schema (grain, keys, measures, conformed dimensions) as tables, five KPI definitions in plain-language logic, refresh rules and a decision rule for when a warehouse is needed at all, grounded in how Algon's own hospital dashboards run.
  {
    slug: "hospital-data-warehouse-design",
    title: "Hospital Data Warehouse Design: Star Schema for OPD, IPD, Billing",
    metaTitle: "Hospital Data Warehouse Design: A Worked Star Schema",
    description: "Hospital data warehouse design with a worked star schema: fact and dimension tables for OPD, IPD, billing, lab and pharmacy, five KPIs and refresh rules.",
    excerpt: "A worked star schema for a hospital: grain, fact and dimension tables for OPD, IPD, charges, lab, pharmacy and claims, five KPI definitions and how often to refresh.",
    category: "Healthcare IT",
    tags: ["Data warehouse", "Star schema", "Hospital analytics", "KPIs", "PostgreSQL"],
    keywords: ["hospital data warehouse design", "healthcare data warehouse star schema", "hospital data model", "hospital analytics architecture", "hospital reporting database", "bed day fact table", "hospital kpi sql logic", "do hospitals need a data warehouse"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=1600&q=80",
    imageAlt: "Wall screens showing dashboard charts and percentage metrics, representing reporting built on a hospital data warehouse",
    content: `A **hospital data warehouse** is a separate reporting database in which the hospital system's operational records are reshaped into fact tables (one row per event: a visit, a bed-day, a charge, a lab test, a dispense) and dimension tables (patient, doctor, department, payer, date) that every fact shares. You need one when reports slow the live system, or when KPIs need history that live tables overwrite. Before that, views on a copy of the live database are enough.

This guide gives a worked star schema for OPD, IPD, charges, lab, pharmacy and claims, five KPI definitions written as plain-language logic, and refresh rules. It is built for a hospital management system's data, not for claims or EHR data, which is where many published designs start.

## Do you need a warehouse yet?

Start with the smallest design that answers your questions. In the hospital operating system we built for a specialty mental-health hospital in Kerala, the management dashboards query the same PostgreSQL data the departments work from, with no separate reporting process. For one hospital on one system, that is a sound stage one.

| Stage | Setup | Move on when |
|---|---|---|
| 1 | Reporting views on a read copy of the HMS database | A report slows registration, or managers need figures "as they were then" |
| 2 | A separate reporting database loaded nightly with the star schema below | You add a second source (lab analyser system, PACS, TPA portal) or a second branch |
| 3 | A dedicated analytics engine with a managed load pipeline | Query times or volume outgrow stage 2; measure before you buy |

## Four design rules before any table

These come from dimensional modelling, as described in the [Kimball Group's technique list](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) and the book it comes from.

1. **Declare the grain first.** Say in one sentence what one row means (for example, one bed on one day). Every measure and key must be true at that grain.
2. **Share dimensions across facts.** Patient, doctor, department, payer and date are defined once, so "revenue by department" means the same thing for OPD and IPD.
3. **Keep history in dimensions.** When a doctor changes department or a bed changes category, add a new row with validity dates (a type 2 change) so old facts keep their old context.
4. **Add up only what adds up.** Store amounts, minutes and flags in facts; keep ratios and averages for the query.

## The shared dimensions

| Dimension | Business key | Attributes worth keeping | History kept? |
|---|---|---|---|
| Date | Calendar date | Week, month, quarter, financial year (April to March), weekday, holiday flag | No |
| Patient | UHID | Gender, birth year or age band, area (PIN or district), registration date | Corrections overwrite; retired UHIDs map to the surviving one |
| Doctor | Doctor ID (and HPR ID if held) | Specialty, employment type (staff or visiting), department | Yes |
| Department | Department code | Name, clinical or support, cost centre | Yes |
| Payer | Payer ID | Type (cash, insurer, TPA, government scheme, corporate), tariff class | Yes, when contracts change |
| Service | Tariff item code | Category (consultation, bed, procedure, lab, pharmacy, consumable), department | Yes; the price lives in the fact, not here |
| Bed | Bed ID | Ward, floor, category (general, semi-private, private, ICU), tariff class | Yes |
| Diagnosis | ICD-10 code | Chapter, block | No |
| Test | Test code | Name, section, specimen, turnaround target | Yes, when targets change |

The patient dimension is only as good as your duplicate control: if one person holds two UHIDs, every per-patient figure splits. Our guide to the [master patient index, UHID and ABHA](/blogs/master-patient-index-uhid-abha) covers that.

## The fact tables

Each fact carries keys to date, patient, doctor, department and payer, plus its own dimension (bed, service or test).

| Fact table | One row is | Type | Measures |
|---|---|---|---|
| OPD visit | One OPD visit, registration to exit | Accumulating snapshot (milestone times filled in as the visit progresses) | Wait minutes, consultation minutes, new-patient flag, billed amount |
| IPD stay | One admission, admit to exit | Accumulating snapshot | Length of stay, minutes from discharge order to exit, minutes from discharge order to final bill, net charges |
| Bed-day | One bed on one day (midnight census) | Periodic snapshot | Occupied flag, available flag (0 when blocked for maintenance), stay key when occupied |
| Charge | One charge line | Transaction | Quantity, gross, discount, net, tax, billed flag, invoice number |
| Lab test | One test on one order | Accumulating snapshot | Minutes from order to collection and from collection to authorisation, rerun flag, abnormal flag |
| Pharmacy dispense | One dispensed line | Transaction | Quantity, net amount, returned quantity, batch expiry date |
| Claim | One insurance claim | Accumulating snapshot | Claimed, approved and deducted amounts, days from discharge to submission and from submission to settlement |

Two details save pain later. Keep the visit or stay number as a degenerate dimension (a plain column on the fact) so a charge can be tied back to its OPD visit or IPD stay. And never delete: a cancelled charge becomes a negative row, so yesterday's totals can be reproduced.

## Five KPIs as plain-language logic

Definitions matter more than charts; our [hospital KPIs guide](/blogs/hospital-kpis-dashboard) explains why. Here each KPI is written the way you would describe the query to an analyst.

| KPI | Logic | Tables | Common trap |
|---|---|---|---|
| Bed occupancy | Count bed-day rows with the occupied flag in the period, divide by bed-day rows with the available flag, multiply by 100 | Bed-day | Decide once whether ICU and day-care beds count, and that a 10 am discharge does not count as occupied that midnight |
| Average length of stay | For stays whose discharge date falls in the period, add up the midnights stayed and divide by the number of discharges | IPD stay | Use discharge date, not admission date, and treat day-care the same way as in occupancy |
| OPD wait | For each visit with a consultation start, subtract the later of registration time and booked slot time; report the median and the 90th percentile by department and hour | OPD visit | Averages hide the long tail; two timestamps captured by the system, never typed |
| Revenue leakage candidates | List every performed service (authorised lab test, dispensed item, occupied bed-day) with no charge line for the same visit or stay and service; value them at tariff; divide by the value of all performed services | Lab test, pharmacy dispense, bed-day, charge | Package-covered services have no line by design; flag packages so they do not count as leaks |
| Claim turnaround | For each submitted claim, days from submission to settlement; report median and 90th percentile by payer, plus count and value of claims unsettled after 30 days | Claim | Keep the first submission date and a resubmission count |

The bed-day and turnover definitions follow standard hospital statistics; for example, the NHS Wales data dictionary defines [bed turnover interval](https://www.datadictionary.wales.nhs.uk/WordDocuments/bedturnoverinterval.htm) as average unoccupied beds times days in the period, divided by deaths and discharges. If your quality team already uses NABH indicator definitions, use theirs.

> **Tip:** The leakage KPI is an anti-join: performed services on one side, charge lines on the other, and you list the services with no match. Start with a one-week sample and check each listed service by hand before drawing conclusions. Our [billing guide](/blogs/hospital-billing-software-india) and [revenue leakage audit](/blogs/hospital-revenue-leakage-audit) cover what to do with the list.

## Refresh and design rules

| Need | Refresh | How |
|---|---|---|
| Bed board, queues, token screens | Seconds | Read from the live system, not the warehouse |
| Owner dashboard (occupancy, collections, pending bills) | Every 15 to 60 minutes | Load rows changed since the last run, or stream changes using PostgreSQL logical replication |
| Monthly and historical KPIs | Nightly | Rebuild the last 7 to 14 days of facts, load older data incrementally |
| Dimensions with history | Nightly | Compare to yesterday's rows and add new versions |

PostgreSQL's [logical replication](https://www.postgresql.org/docs/current/logical-replication.html) can send changes from chosen tables to another database, which fits stage 2 when your HMS runs on PostgreSQL. Beyond refresh timing, five rules keep a warehouse trusted:

- **Reconcile daily.** Total net charges by invoice date in the warehouse must equal the billing system's. Alert on any difference.
- **Keep a staging layer** with raw copies of loaded rows for at least a month so you can replay a bad load.
- **Pseudonymise by default.** Use a hashed patient key in analytics tables and keep names in a restricted drill-down.
- **Write definitions once**, in one document the dashboards and the finance team both use.
- **Use India time and the April to March year** in the date dimension from day one.

> **Watch out:** Back-dated entries break yesterday's numbers. A discharge entered the next morning changes last night's occupancy. Rebuild the last week of facts every night, and show users the "as of" time on every dashboard.

## Working with Algon on hospital data and dashboards

We start with an audit of which timestamps your hospital system captures automatically, because no schema fixes events nobody records. We fix capture at the source, then build the views, the star schema if you need one, and the questions on top. In our hospital operating system, charges are raised at the point of care and management dashboards for occupancy, revenue, pending bills and delays query the same PostgreSQL data, with filters by department, doctor and date range.

We work around a named owner for every hand-off and build in short cycles, so the first dashboard is in front of you early. The code and accounts stay in your name. Where an AI assistant is useful, it answers from your own records with the source rows shown beside the answer. See our [health data analysis](/healthcare/health-data-analysis) service and the [billing, admin and analytics case study](/work/hospital-os-billing-admin-analytics). For a comparison of dashboard tools, read our [hospital analytics guide](/blogs/healthcare-data-analytics-for-hospitals).

## What to do next

1. List the timestamps your system captures automatically: registration, consultation start, admission, bed change, discharge order, final bill, claim submission.
2. Pick the five KPIs above and write each definition, including exclusions, in one page.
3. Decide your stage from the table. Most single hospitals begin at stage 1.
4. Build the dimensions and one fact first (bed-day is the highest value), and reconcile it against a manual count for a month.
5. Add the remaining facts one at a time, each with a daily reconciliation check.`,
    faq: [
      { q: "What is a star schema in a hospital data warehouse?", a: "It is a design with fact tables in the middle, one row per event such as a visit, bed-day or charge, linked to dimension tables such as patient, doctor, department, payer and date. It makes KPI queries short, fast and consistent because every fact shares the same definitions." },
      { q: "Do small hospitals need a data warehouse?", a: "Not at first. For a single hospital on one system, reporting views on a read copy of the database are often enough. Move to a separate warehouse when reports slow the live system, you need history as it was, or you add sources and branches." },
      { q: "How do you model bed occupancy in a data warehouse?", a: "Use a periodic snapshot fact with one row per bed per day, taken at midnight, with an occupied flag and an available flag. Occupancy is occupied rows divided by available rows. It also gives you bed-days for revenue per occupied bed." },
      { q: "How often should a hospital data warehouse refresh?", a: "Live screens such as the bed board should read from the live system. Owner dashboards can refresh every 15 to 60 minutes, and historical KPIs nightly, rebuilding the last one to two weeks because discharges and charges are often entered late." },
      { q: "How do you handle changes such as a doctor moving department?", a: "Keep history in the dimension: add a new row with validity dates instead of overwriting the old one. Facts then keep the department the doctor belonged to when the event happened, so past reports do not change." },
      { q: "How do you calculate revenue leakage in a hospital?", a: "List services that were performed, such as authorised lab tests, dispensed items and occupied bed-days, that have no matching charge line, value them at tariff and divide by the value of all performed services. Exclude services covered by a package." },
    ],
    cta: {
      title: "Want reports your team trusts?",
      text: "We audit which events your system records, fix capture at the source and build the dashboards on top.",
      href: "/healthcare/health-data-analysis",
    },
  },

  // PURPOSE: A hospital IT head or medical records head fighting duplicate UHIDs and unsure how ABHA fits; the top results are patents, US vendor posts and generic MPI explainers, this gives UHID issue logic, the official ABDM statement of how ABHA relates to UHID, a deterministic vs probabilistic decision table with a scored example, India-specific failure modes, a merge/unmerge policy with standards references and sourced (US) duplicate-rate evidence with an honest note that no Indian benchmark was found.
  {
    slug: "master-patient-index-uhid-abha",
    title: "Master Patient Index for Indian Hospitals: UHID, ABHA, Duplicates",
    metaTitle: "Master Patient Index India: UHID, ABHA, Duplicates",
    description: "A master patient index issues one UHID per person, links ABHA and merges duplicates safely. UHID rules, matching, shared phones, merge and unmerge, audit trail.",
    excerpt: "How a hospital's master patient index should issue UHIDs, link ABHA, match records despite spelling drift and shared phones, and merge or unmerge without losing history.",
    category: "Hospital Management",
    tags: ["Master patient index", "UHID", "ABHA", "Duplicate records", "ABDM"],
    keywords: ["master patient index", "uhid abha linking", "duplicate patient records", "patient matching algorithm", "mpi healthcare", "patient deduplication", "uhid generation logic", "merge patient records hospital"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?w=1600&q=80",
    imageAlt: "Tall curved library shelves, representing a large archive of patient records that an index must keep matched and unduplicated",
    content: `A **master patient index (MPI)** is the registry that answers "is this person already our patient?" before a new record is created. It issues one UHID per person, links other identifiers such as ABHA to that UHID, and merges or splits records when it was wrong. ABHA does not replace the UHID: ABDM's own Scan and Share manual tells hospital systems to link the existing UHID with ABHA for follow-up patients, and to auto-assign a new UHID and link it to ABHA for new patients.

This guide covers the parts that decide whether your records stay clean: UHID issue rules, matching, the Indian-specific problems (spelling drift, shared phones, estimated ages), merge and unmerge policy, and the audit trail. Duplicate-rate evidence is from US studies; we found no published Indian benchmark, so measure your own.

## What each identifier is for

| Identifier | Issued by | What it identifies | Limits |
|---|---|---|---|
| UHID | The hospital's own system | A person within this hospital or group | Means nothing elsewhere; one person can hold several if the front desk misses a match |
| ABHA number | The National Health Authority under ABDM | A person across facilities, if the patient chose to create one | A random 14-digit number, voluntary to create; not every patient has one |
| ABHA address | ABDM | A handle used for consent and sharing records | Chosen by the patient |
| Insurer, TPA or scheme ID | The payer | A policy or beneficiary | Changes with the policy year or scheme |
| Phone number | The patient | A way to contact someone | Shared by families; not an identifier |

The [ABDM Scan and Share manual](https://abdm.gov.in/strapicms/uploads/ABDM_Scan_and_Share_Onboarding_Manual_18_01_2023_1_0600fe7747.pdf) describes ABHA as a "voluntarily generated random 14-digit unique identification number" that works as the common identifier across facilities to which records can be linked. A [PIB release](https://pib.gov.in/PressReleasePage.aspx?PRID=2003068) from February 2024 repeats that creation is voluntary. So never gate care on ABHA, and never use it as your only key. Our [ABDM integration guide](/blogs/abdm-integration-hospital-software) covers the M1 to M3 milestones.

## UHID issue logic

Registration is where identity errors start: the ONC report cites a 2008 study in which most patient-identification errors in an emergency department traced back to registration. Put the controls in the minute before a UHID is issued.

1. **Search before you create.** Do not let staff open a new record without running a search. The 2014 [ONC patient matching report](https://www.healthit.gov/sites/default/files/patient_identification_matching_final_report.pdf) found most health systems require registrars to search for an existing record first, and one system trained staff to search on a few letters of the first or last name to catch nicknames and misspellings.
2. **Ask for ABHA first.** Use Scan and Share or an ABHA lookup. A verified ABHA gives name, gender, year of birth and mobile; if that ABHA is already linked to a UHID, open that record.
3. **Run exact checks.** An exact ABHA or UHID match ends the search.
4. **Score candidates** with the method below and show the top matches with the fields that matched, not just names.
5. **Let staff decide with a reason.** Open the existing record, or create a new one and record why.
6. **Issue the UHID.** System-generated, never typed. Use a sequence or random number plus a check digit (such as Luhn) so a mistyped UHID fails at entry. Put no name, birth date or phone inside the number, add a branch prefix for multi-branch groups, and never reuse a retired UHID.
7. **Link identifiers.** Store the ABHA number and address against the patient, not against a visit.

In the hospital operating system we built for a specialty mental-health hospital in Kerala, every patient gets a system-generated UHID, with server-side duplicate checks on name, date of birth and phone and a merge path for records that do collide; see the [records and OPD case study](/work/hospital-os-patient-records-opd).

> **Tip:** Disable the "create new patient" button until the candidate list has been shown. It adds a moment at the desk and closes the easiest route to a duplicate.

## Deterministic, weighted and probabilistic matching

The ONC report describes three approaches in use: pure deterministic (exact match on chosen fields), weighted deterministic (exact match with some fields counting more), and probabilistic (weights and thresholds that tolerate transposed characters and misspellings).

| Method | How it decides | Strength | Where it fails |
|---|---|---|---|
| Deterministic | All chosen fields identical | Simple, explainable, no false merges | One typo creates a new record |
| Weighted deterministic | Exact match per field, with field weights | Better ranking of candidates | Still breaks on spelling drift |
| Probabilistic | Fuzzy field comparisons scored and compared with thresholds | Catches spelling and format drift | Needs tuning and staff time to review the middle band |

A worked example with illustrative weights. Replace them by reviewing a few hundred real pairs from your own data.

| Field | Record A | Record B | Result | Points |
|---|---|---|---|---|
| Name | Mohammed Ashraf K | Muhammad Asharaf | Close spelling | 4 |
| Father's name | Kunjumon | Kunju Mon | Close after removing spaces | 3 |
| Year of birth | 1984 | 1984 | Agree | 3 |
| Gender | Male | Male | Agree | 1 |
| Phone | Same number | Same number | Agree, but the number sits on 4 UHIDs | 0.5 |
| Total | | | | 11.5 |

Illustrative policy: 14 or more links automatically, 8 to 14 goes to a reviewer, below 8 is a new patient. This pair scores 11.5, so a reviewer sees it; even with the phone at full weight (2 points) it would reach 13 and still need review. The ONC report adds a safety principle: matching methods are set to produce duplicates rather than overlays (two people in one record), and that is the right bias for a hospital.

## Indian failure modes

| Problem | Example | What to do |
|---|---|---|
| Spelling and transliteration drift | Mohammed, Muhammad, Mohd; Sreekumar, Sree Kumar | Normalise case, spaces and honorifics, then compare with edit distance and a phonetic key; test any key on your own names rather than assuming one designed for English will fit |
| Shared phone numbers | A whole family on one mobile | Use phone as a scoring field, never a key, and cut its weight when the same number sits on several UHIDs |
| Age without a date of birth | Patient knows age, not birth date | Store an estimated flag and compare year of birth with a tolerance |
| Name order and initials | K. Suresh and Suresh Kumar | Store given name, family name and father's or husband's name as separate fields |
| Unknown patients | Unconscious or unidentified arrival | Issue a flagged temporary UHID, attach care, merge after identification |
| No ID, no ABHA | Walk-in without documents | Register on name, age and phone; invite ABHA later; never refuse care |

ABDM's own patient discovery follows similar logic. A community-maintained mirror of the ABDM documentation describes it as checking ABHA address first, then mobile, then the facility's registration number, and then requiring a gender match, age within five years and a phonetically similar name. That mirror is not an official source, and other community notes give an age tolerance of two years, so confirm the thresholds in the ABDM sandbox before building to them.

## Merge and unmerge policy

Most hospitals can merge; few can unmerge. Design both.

- **Merge links, it does not delete.** Pick a surviving UHID. The retired UHID stays as an alias that resolves to the survivor.
- **Require two people** when either record has an admission, bill or lab result, or when gender or year of birth differ.
- **Save a reason code and a before-and-after snapshot,** so unmerge restores exactly what was there.
- **Make unmerge a first-class action** for a named role, because overlays are found months later.
- **Tell connected systems.** In HL7 v2 the merge event is [ADT A40, merge patient identifier list](https://www.hl7.eu/HL7v2x/v25/hl7v25eventA40.htm). In FHIR, link the records with [Patient.link](https://hl7.org/fhir/R4/patient.html) types replaced-by and replaces, and mark the retired patient inactive.
- **Check ABDM linkage first.** Before merging UHIDs whose records are already linked to an ABHA, test in the sandbox what happens to those linked records. We have not found official guidance on this, so treat it as a risk to test.

> **Watch out:** An overlay is worse than a duplicate. A duplicate hides history; an overlay shows one patient's allergies, results or bills on another. Send any pair that differs in gender or year of birth to review, however high the score.

## Audit trail and the DPDP Act

Log every search that ends in "create new", every override of a suggested match, and every merge and unmerge: who, when, which terminal, why, and both UHIDs. In our hospital operating system, every create, update and cancellation is written to an append-only audit log, and access runs on roles.

Section 8(3) of the Digital Personal Data Protection Act, 2023 requires a data fiduciary to ensure the completeness, accuracy and consistency of personal data that is likely to be used for a decision affecting the person or disclosed to another fiduciary. A wrong merge shared through ABDM is exactly that risk. The main fiduciary duties were scheduled to start in May 2027 under the November 2025 notifications, and MeitY has proposed an earlier date, so confirm the current commencement. Check the statute and rules with your counsel, and see our [DPDP guide for hospitals](/blogs/hospital-data-security-dpdp-act).

## Measure your duplicate rate

US figures give a sense of scale. The ONC report cites a study of 112 master patient indexes with a mean duplication rate of 8%, a quarter of them above 10%. It also describes a children's hospital that cut duplicates from 22% to 0.14% over a 10-month clean-up, after estimating each duplicate cost $96 and affected care in 4% of cases. These are US numbers from before 2014; they show what is possible, not what you have.

Measure yours:

- **Duplicate rate:** review 500 random UHIDs, search for a second record for each person, and divide those with a second record by 500.
- **Monthly:** auto-link rate, age of the review queue, and merges later reversed.
- **At registration:** share of registrations where search was run, and share created with a reason.

## Working with Algon on patient identity and registration

We design the registration flow and the identity model together, because a clean index is mostly a front-desk problem. For hospitals we build, that means a system-generated UHID, server-side duplicate checks, a merge path with an audit trail, and, where it is in scope, ABDM-ready ABHA flows designed against your existing patient master instead of bolted on. We start by walking the registration desk with your staff, name an owner for every hand-off, and build in short cycles.

If you are replacing a legacy system, the identity clean-up belongs in the migration plan, and we scope it with you. Our team is based in Kochi and works with clients in India, the UAE and the USA, and the code and accounts stay in your name. See our [hospital management system](/healthcare/hospital-management-system) service.

## What to do next

1. Measure your duplicate rate with the 500-UHID sample above.
2. Add search-before-create, with the candidate list shown, to your registration screen.
3. Write the merge and unmerge policy, including who approves and what is logged.
4. Link ABHA to existing UHIDs rather than issuing new ones; start at one counter, as in our [patient onboarding workflow](/blogs/patient-onboarding-digital-intake-workflow).
5. If you are moving systems, clean the index before migrating; see [migrating from legacy hospital software](/blogs/migrating-from-legacy-hospital-software).`,
    faq: [
      { q: "What is a master patient index?", a: "A master patient index is the registry a hospital uses to decide whether a person is already a patient. It issues one unique identifier (the UHID), links other identifiers such as ABHA and insurer IDs, and handles matching, merging and splitting of records. Its audit trail shows who changed what." },
      { q: "Is ABHA the same as UHID?", a: "No. The UHID is issued by your hospital and identifies a person within it. ABHA is a voluntary 14-digit number issued under ABDM that works as a common identifier across facilities. ABDM's Scan and Share manual says to link existing UHIDs with ABHA and to issue new UHIDs linked to ABHA for new patients." },
      { q: "How do you find duplicate patient records?", a: "Score pairs of records on name, father's name, year of birth, gender and phone using fuzzy comparisons, send the middle band to a reviewer, and measure the result with a manual review of a random sample of 500 UHIDs. Run the check at registration and as a weekly batch." },
      { q: "Should shared phone numbers be used to match patients?", a: "Only as a scoring field with a low weight. Families often share one phone, so the same number appears on several real people. Reduce the weight when a number is linked to several UHIDs, and never treat a phone match alone as a merge." },
      { q: "How do you merge two patient records safely?", a: "Pick a surviving UHID, keep the retired one as an alias, require two approvers for records with admissions or bills, save a reason and a snapshot, and notify connected systems. Keep unmerge available, because overlays are often found months later." },
      { q: "How many duplicate records should a hospital expect?", a: "We found no published Indian benchmark. US data cited by the ONC in 2014 showed a mean duplication rate of 8% across 112 master patient indexes, with a quarter above 10%. Measure your own by reviewing 500 random UHIDs." },
    ],
    cta: {
      title: "Cleaning up duplicate patient records?",
      text: "We design the registration flow, matching rules and merge policy together, and link ABHA to your existing UHIDs.",
      href: "/healthcare/hospital-management-system",
    },
  },
]
export default posts
