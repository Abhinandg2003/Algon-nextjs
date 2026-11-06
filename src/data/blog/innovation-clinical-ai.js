// Batch 2: clinical AI innovations (radiology, pathology, LLM evaluation, regulation, sepsis, ECG, retina, language, governance, wearables)
const posts = [
  {
    slug: "generative-ai-radiology-report-drafting",
    title: "Generative AI in Radiology: Report Drafting, Triage and What Is Cleared",
    metaTitle: "Generative AI in Radiology: Report Drafting and Triage",
    description:
      "Generative AI in radiology in 2026: what report-drafting and foundation-model triage tools are cleared, what the evidence shows, and how hospitals can start.",
    excerpt:
      "Radiology is where clinical AI is most mature. Here is what generative report drafting and foundation-model triage actually do in 2026, what the FDA has cleared, and how to start safely.",
    category: "Healthcare AI",
    tags: ["Radiology AI", "Generative AI", "Foundation Models", "PACS"],
    keywords: [
      "generative ai in radiology",
      "ai radiology report generation",
      "radiology foundation model",
      "ai chest x-ray report drafting",
      "ai triage radiology",
      "fda cleared radiology ai",
      "radiology ai india",
      "ai for radiologists",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1631563019676-dade0dbdb8fc?w=1600&q=80",
    imageAlt: "Grid of brain scan images on a lightbox, representing generative AI in radiology reporting",
    content: `Generative AI in radiology has moved from research demos to the first real deployments. Hospitals are now using models that read an image and draft the report, and the FDA has cleared triage tools built on large foundation models instead of one narrow algorithm per finding. At the same time, no generative tool that writes a full diagnostic report on its own has been cleared in the US as of late 2026.

That gap matters if you run a radiology department, a diagnostic centre or a teleradiology service. The useful question is not "will AI replace radiologists" but "which parts of the reporting workflow can AI take on today, with what evidence, and under what rules".

This guide covers what has changed in 2025-2026, what the evidence shows, the regulatory status, and a practical way to start.

## What changed in radiology AI in 2025-2026

For most of the last decade, radiology AI meant single-purpose detectors: one algorithm for intracranial haemorrhage, another for pulmonary embolism, another for lung nodules. Each needed its own validation, integration and contract. That is still most of the market. Independent trackers that count the FDA's list put radiology at roughly three quarters of all AI-enabled devices the agency has authorised.

Three things are different now.

- **Foundation models for triage.** In January 2026 Aidoc received [FDA 510(k) clearance for an abdominal CT triage tool](https://radiologybusiness.com/topics/artificial-intelligence/fda-clears-first-its-kind-comprehensive-ai-triage-solution-aidoc) built on its CARE foundation model, combining 11 newly cleared indications with three earlier ones in one workflow. One model, many findings.
- **Report drafting in production.** Northwestern Medicine built a generative model in-house that drafts radiograph reports for radiologists to edit, and published results in JAMA Network Open in June 2025.
- **Breakthrough designations for draft reports.** In 2026 the FDA gave Breakthrough Device designation to chest X-ray report-drafting systems from Mosaic Clinical Technologies (part of Radiology Partners) in March and from Aidoc in June. Breakthrough status speeds up review; it is not clearance.

The FDA has also said, on its [AI-enabled medical device list](https://www.fda.gov/medical-devices/artificial-intelligence-enabled-medical-devices/list-artificial-intelligence-enabled-medical-devices), that it will explore ways to tag devices that use foundation models and LLM-based functions. That is a signal the agency expects many more of them.

## How generative report drafting works

A report-drafting system is a vision-language model. It takes the image (and ideally prior studies and the clinical indication) and produces structured text: findings, then an impression. The radiologist opens the study, sees the draft, edits it and signs.

| Step | Traditional workflow | With a drafting model |
|---|---|---|
| Study arrives | Worklist ordered by time or manual priority | Triage model can re-order by suspected urgency |
| Reading | Radiologist reviews images | Radiologist reviews images and a pre-filled draft |
| Reporting | Dictation or template, typed or voice | Edit the draft, accept or rewrite sections |
| Sign-off | Radiologist signs | Radiologist signs; the draft is never final on its own |
| Learning | Peer review samples | Peer review plus edit-distance tracking on drafts |

The key design choice is that the draft is a starting point, not an answer. The radiologist still owns the read. That is also how the FDA designations are framed: drafts for radiologist review.

> **Key takeaway:** In 2026 generative AI shortens the reporting step; it does not remove the radiologist. Plan around faster signing, not fewer readers.

## What the evidence shows so far

The strongest published deployment evidence is the [Northwestern study](https://www.mccormick.northwestern.edu/news/articles/2025/06/new-ai-transforms-radiology-with-speed-accuracy-never-seen-before/). Across its 11-hospital network, the team analysed roughly 24,000 radiograph reports over five months in 2024. Report completion efficiency improved by 15.5% on average, with some radiologists seeing gains of up to 40%, and peer review found no loss of clinical accuracy. The model was built on Northwestern's own data rather than adapted from a general chatbot.

Read the numbers carefully:

- It was radiographs (X-rays), the highest-volume and simplest modality. CT and MRI reports are longer and harder.
- 15.5% is a productivity gain on report completion, not a diagnostic accuracy gain.
- The model was trained on the same institution's reports and style. A model trained elsewhere may need adaptation to your templates and terminology.

For triage tools, vendors report fewer false alerts with foundation models than with older point solutions. Those are company claims; ask for the validation data behind them.

## Regulatory status: US and India

Different parts of the radiology AI stack sit in different regulatory places.

| Function | US status (late 2026) | India |
|---|---|---|
| Single-finding detection and triage | Many 510(k) clearances | Medical device software under CDSCO rules |
| Foundation-model multi-finding triage | Cleared (e.g. abdominal CT, Jan 2026) | Same; classify by intended use |
| Generative report drafting | Breakthrough designations, not cleared | Would be medical device software if it informs diagnosis |
| Dictation and speech recognition | Generally not a device | Generally outside device rules |

In India, CDSCO's guidance on medical device software classifies standalone software by the condition it addresses and how much its output drives clinical decisions, and it asks AI developers to describe training data and bias across Indian sub-populations. We cover both regimes in our guide to [AI medical device regulation under FDA and CDSCO](/blogs/ai-medical-device-regulation-fda-cdsco).

> **Watch out:** A vendor demo that writes a full report is not the same as a cleared product. Ask exactly which indications are cleared, in which country, on which modalities and scanner types.

## Where generative radiology AI fits in an Indian hospital

Indian imaging departments face the same pressure as everywhere else: rising CT and MRI volumes, too few radiologists outside big cities, and heavy reliance on teleradiology at night. That makes three use cases attractive.

- **Night and weekend triage.** Flagging suspected bleeds, free air or pneumothorax so the on-call radiologist reads those first.
- **X-ray report drafting for high-volume OPD and health-check work.** Normal and near-normal chest X-rays dominate volume; drafts help most here.
- **Structured reporting.** Even without full drafting, an LLM can turn dictated free text into a structured template and check that required fields are present.

All three depend on plumbing more than on the model. The AI needs DICOM images from your PACS, the order and clinical indication from your HIS or RIS, prior reports for comparison, and a way to send results back. If orders still arrive on paper slips, fix that first. Our [HL7 FHIR integration guide](/blogs/hl7-fhir-integration-guide) explains the standards involved, and our [diagnostic centre software guide](/blogs/diagnostic-centre-management-software) covers the RIS side.

## Costs and effort

Pricing for radiology AI varies widely: per study, per scanner, per site per year, or bundled into a platform fee. What drives the real cost is usually not the licence.

- **Integration:** connecting PACS, RIS and HIS, routing studies, returning results to the worklist. Often weeks of work per site.
- **Validation:** running the tool silently on your own studies before go-live, with radiologists grading the output.
- **Change management:** radiologists need time to calibrate trust in drafts and triage flags.
- **Monitoring:** tracking performance after go-live, because scanner upgrades and protocol changes can shift accuracy.
- **Data infrastructure:** storage and compute if you host anything on-premise.

For a mid-sized Indian hospital, the integration and validation effort is often larger than year-one licence cost. Budget for it explicitly.

## How to evaluate a radiology AI vendor

Use this checklist in vendor conversations.

1. Which indications are cleared or approved, in which countries, and for which modalities and scanner makes?
2. What was the validation population? Does it include Indian patients and the scanner types you run?
3. Can you run it in shadow mode on your own studies for four to eight weeks before go-live?
4. How does it integrate: DICOM routing, HL7 or FHIR results, worklist re-prioritisation, report templates?
5. What happens when the model is updated? Is there a predetermined change control plan, and will you be told?
6. What does it log? Can you audit which drafts were accepted, edited or rejected?
7. Where is data processed and stored, and how does that fit the DPDP Act and your contracts?

> **Tip:** Track edit distance between the AI draft and the signed report. It is the most honest everyday measure of whether drafting is helping.

## A practical way to start

1. **Pick one modality and one problem.** Chest X-ray turnaround in OPD, or CT triage at night. Not "AI for radiology".
2. **Measure the baseline.** Turnaround time, reports per radiologist hour, critical-finding notification time, discrepancy rate.
3. **Fix the data path.** Orders, indications and priors must reach the AI digitally.
4. **Run in shadow mode.** The tool reads in parallel; radiologists grade its output without it touching patient care.
5. **Go live with guardrails.** Drafts clearly marked as AI-generated, radiologist sign-off required, easy feedback buttons.
6. **Monitor monthly.** Accuracy samples, edit distance, turnaround, and any missed findings reviewed in your quality meeting.

If you need custom pieces, such as structured reporting on top of your existing PACS or a small model to route studies, that is ordinary [healthcare software development](/healthcare/healthcare-software-development) and [machine learning](/ai-development/machine-learning) work. At Algon we build those integration layers for hospitals; the cleared clinical models themselves should come from vendors who carry the regulatory responsibility.

### What to measure after go-live

| Metric | Why it matters |
|---|---|
| Report turnaround time by modality | The main productivity signal |
| Critical-finding notification time | Shows whether triage is changing care |
| Edit distance on AI drafts | Shows how much radiologists rely on or rewrite drafts |
| Discrepancy rate on peer review | Guards against quality slipping as speed rises |
| AI flag override rate | High rates suggest poor calibration or poor fit |

Review these monthly with your radiology lead. If turnaround improves but discrepancies rise, slow down and re-check the workflow.

## Common mistakes

- Buying a tool for a finding you rarely see, while the real bottleneck is routine X-ray volume.
- Skipping local validation because the vendor has an FDA clearance from another population.
- Letting AI flags live in a separate viewer nobody opens during a busy shift.
- Treating a breakthrough designation or CE mark as proof the tool works on your scanners.
- No plan for what happens when the vendor updates the model.

## Conclusion

Generative AI in radiology is real in 2026, but in specific forms: foundation-model triage that is cleared and in use, and report drafting that has published productivity results and is moving through regulatory review. The gains come from faster, better-prioritised reporting with the radiologist firmly in charge.

Start with one modality, validate on your own studies, wire it properly into PACS and HIS, and measure. That approach works whether you buy a cleared product or build supporting tools around one. For a wider view of where AI helps a hospital beyond imaging, see [AI in hospital management](/blogs/ai-in-hospital-management).`,
    faq: [
      {
        q: "Can AI write radiology reports on its own?",
        a: "Not as a cleared product in the US as of late 2026. Report-drafting systems have FDA Breakthrough Device designation, which speeds review, but drafts are intended for radiologist review and sign-off. Published deployments use AI drafts that radiologists edit.",
      },
      {
        q: "How much time does AI report drafting save radiologists?",
        a: "Northwestern Medicine reported a 15.5% average improvement in radiograph report completion efficiency, with some radiologists gaining up to 40%, and no loss of accuracy on peer review. Results for CT and MRI, and at other hospitals, may differ.",
      },
      {
        q: "What is a radiology foundation model?",
        a: "A large model trained on very large imaging datasets that can be adapted to many findings, instead of one narrow algorithm per finding. In January 2026 the FDA cleared an abdominal CT triage tool built on such a model, covering 14 indications in one workflow.",
      },
      {
        q: "Is radiology AI regulated in India?",
        a: "Yes. Software intended to support diagnosis is medical device software under India's Medical Devices Rules, 2017, and CDSCO has issued guidance on how it is classified and what AI developers must disclose, including training data and bias across Indian sub-populations.",
      },
      {
        q: "What do I need before deploying radiology AI?",
        a: "Digital orders and clinical indications, DICOM routing from your PACS, a way to return results to the worklist or RIS, a local shadow-mode validation, and a monitoring plan. Integration and validation often cost more effort than the licence.",
      },
      {
        q: "Will AI replace radiologists?",
        a: "Current evidence points to AI shortening reporting time and prioritising urgent studies, not replacing radiologists. Regulators and vendors frame these tools as aids that require radiologist review.",
      },
    ],
    cta: {
      title: "Connect radiology AI to your hospital systems",
      text: "We build the PACS, RIS and HIS integration, structured reporting and monitoring that make imaging AI usable day to day.",
      href: "/healthcare/healthcare-integration",
    },
  },
  {
    slug: "ai-digital-pathology-whole-slide-imaging",
    title: "AI in Digital Pathology: Whole Slide Imaging, Cleared Tools and Costs",
    metaTitle: "AI in Digital Pathology: Whole Slide Imaging Guide",
    description:
      "AI in digital pathology explained: how whole slide imaging works, which AI tools are FDA authorised, what foundation models change and how Indian labs start.",
    excerpt:
      "Pathology AI is real but narrower than radiology AI. Here is what whole slide imaging involves, which tools are authorised, and a sensible path for Indian hospital labs.",
    category: "Healthcare AI",
    tags: ["Digital Pathology", "Whole Slide Imaging", "Pathology AI", "Laboratory"],
    keywords: [
      "ai in digital pathology",
      "whole slide imaging",
      "digital pathology india",
      "pathology ai fda approved",
      "computational pathology",
      "pathology foundation model",
      "ai prostate biopsy",
      "digital pathology scanner",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1600&q=80",
    imageAlt: "Fluorescent microscopy image of cells, representing AI analysis in digital pathology",
    content: `AI in digital pathology is one of the most talked-about areas of clinical AI, and one of the most misunderstood. The models are impressive, and a handful of tools are authorised for clinical use. But pathology AI depends on something most labs, in India and the US, still have not done: digitising glass slides at scale.

This guide explains how whole slide imaging works, which AI tools are actually authorised, what the new pathology foundation models change, and what a hospital lab in India should do first.

The short answer: digitise a focused workflow first, prove the scanning and storage, and add AI where it saves pathologist time on high-volume, well-validated tasks such as prostate biopsies.

## What digital pathology and whole slide imaging are

In a traditional lab, a pathologist reads a stained glass slide under a microscope. In digital pathology, a whole slide imaging (WSI) scanner photographs the entire slide at high magnification and stitches it into one very large image, often several gigabytes per slide. The pathologist then reads it on a screen.

Once slides are digital, three things become possible:

- **Remote reading.** Pathologists can report from another site, which matters for hospital groups and for districts without a resident pathologist.
- **Sharing and second opinions.** Slides can be sent for review without couriering glass.
- **AI analysis.** Algorithms can scan every square millimetre for suspicious regions, count cells or grade tumours.

## Which pathology AI tools are authorised

The list is shorter than many expect. An April 2026 analysis by regulatory consultancy [Innolitics](https://innolitics.com/articles/ai-ml-in-digital-pathology-and-the-software-as-an-ivd-paradigm-snapshot/) counted 51 AI-flagged FDA authorisations in pathology-related panels, but only seven that analyse whole slide images, and four of those are older image-analysis systems for HER2 scoring.

| Tool | Company | FDA route and date | What it does |
|---|---|---|---|
| Paige Prostate | Paige (now Tempus) | De Novo, Sep 2021 | Flags suspicious foci on prostate biopsy slides |
| Galen Second Read | Ibex Medical Analytics | 510(k), Jan 2025 | Second-read for prostate biopsies |
| ArteraAI Prostate | Artera | De Novo, Jul 2025 | Predicts benefit of hormone therapy from a biopsy slide plus clinical data |
| Genius Cervical AI | Hologic | De Novo, Jan 2024 | Cervical cytology screening |

Since then, more has happened. Artera received clearance for a breast cancer risk-stratification tool in May 2026, PathAI's AISight Dx platform is cleared for primary diagnosis, and in February 2026 [Labcorp announced it would deploy AISight Dx](https://ir.labcorp.com/news-releases/news-release-details/labcorp-expands-collaboration-pathai-deploy-fda-cleared-digital) across its anatomic pathology labs.

The pattern: prostate is the most mature use case, and many newer tools are prognostic (predicting outcomes or treatment benefit) rather than diagnostic.

> **Key takeaway:** Pathology AI is authorised for a few specific tasks, mostly prostate biopsy and some prognostic uses. It is not a general "AI pathologist".

## What the evidence looks like

The clearest early evidence came from Paige's FDA submission: 16 pathologists read 527 prostate biopsy slides, and their sensitivity for cancer rose from 89.5% to 96.8% when assisted by the AI. That is the typical value of pathology AI: it helps pathologists miss less on tedious, high-volume reads.

Two things to keep in mind:

- Authorised tools are tied to specific scanners and staining conditions. Change the scanner, and the evidence may not carry over.
- The Innolitics analysis notes that most US labs still use glass for primary diagnosis. The bottleneck is digitisation, not algorithms.

## Pathology foundation models: what they change

The biggest technical shift is foundation models trained on millions of slides. Paige built Virchow, described as the first million-slide foundation model for cancer. In August 2025, [Tempus acquired Paige for about $81 million](https://www.fiercehealthcare.com/medtech/tempus-claims-ai-pathology-developer-paige-81m-deal), gaining a dataset of almost 7 million digitised slides, and launched Paige Predict, which estimates biomarker presence from standard H&E slides.

Why this matters:

- **One model, many tasks.** Instead of building a new algorithm per cancer type, developers fine-tune a foundation model with far fewer labelled examples.
- **Biomarkers from routine slides.** Predicting molecular features from H&E could, in time, help decide who needs expensive molecular testing.
- **Lower cost to build new tools.** Useful for academic centres and startups, including in India.

What has not happened yet: as of late 2026 we found no FDA clearance for a pathology foundation model as a general diagnostic. These models power research and specific products; each clinical claim still needs its own validation.

## The Indian context

Indian hospitals are starting to digitise pathology, mostly at large centres. KIMS in Bhubaneswar commissioned a high-throughput scanner in November 2025, AIG Hospitals in Hyderabad installed one in 2023, and Bengaluru-based Morphle makes whole slide scanners locally. Most district hospitals and smaller labs remain fully glass-based.

The case for digital pathology in India is strong for specific reasons:

- **Pathologist shortage outside cities.** Remote reading lets a hub pathologist report for spoke hospitals.
- **Cancer volume.** Oncology centres handle large biopsy workloads where AI assistance helps.
- **Hospital groups.** Multi-site groups can centralise subspecialty reporting.

Regulation applies too. Under CDSCO's guidance on medical device software, AI that analyses slides to support diagnosis is device software, and IVD software has its own licensing route. Our post on [AI medical device regulation under FDA and CDSCO](/blogs/ai-medical-device-regulation-fda-cdsco) explains the classification.

## Costs and infrastructure

Digital pathology is infrastructure-heavy. Indicative cost drivers:

| Component | What drives cost |
|---|---|
| Scanner | Throughput (slides per hour), magnification, fluorescence support |
| Storage | Gigabytes per slide times daily volume times retention period |
| Viewer and image management | Licences, integration with your LIS |
| Network | Bandwidth for remote reading across sites |
| AI modules | Per slide, per case or annual licence |
| Validation | Pathologist time to compare digital and glass reads |

Storage surprises most buyers. A lab scanning a few hundred slides a day generates terabytes a month. Decide early what you keep online, what you archive, and for how long, in line with your record retention policy.

> **Watch out:** Do not buy a scanner before you have a storage plan and an LIS integration plan. Images nobody can find from the patient record are a cost, not an asset.

### Integration with your LIS and HIS

Digital slides only help if they connect to the case. That means:

- Barcoded slides linked to the specimen and patient ID in your laboratory information system.
- The viewer opening the right case from the LIS worklist.
- AI results (flags, scores, heatmaps) returned to the case and visible at reporting.
- The signed report flowing back to the HIS and EMR, and on to ABDM-linked records where applicable.

Our guide to [laboratory information systems for hospitals](/blogs/laboratory-information-system-for-hospitals) covers barcoding and analyser integration, and [HL7 FHIR integration](/blogs/hl7-fhir-integration-guide) covers how results move between systems.

## How to start: a phased plan

1. **Pick one workflow.** Remote reading for one spoke hospital, or prostate biopsies at your main lab.
2. **Validate digital against glass.** Have pathologists read the same cases both ways and compare agreement before relying on digital reads.
3. **Build the plumbing.** Barcodes, LIS integration, storage tiers, user access controls and audit logs.
4. **Add AI on one task.** Choose an authorised or well-validated tool for that workflow, run it in shadow mode, measure time per case and discordance.
5. **Expand by evidence.** Add sites or tissue types only when the first workflow is stable.

> **Tip:** Measure turnaround time and pathologist minutes per case before and after. Those two numbers decide whether digital pathology pays for itself.

## Where AI helps pathologists most today

Pathology AI earns its keep on tasks that are high-volume, tedious and well defined. In practice that means four kinds of work.

- **Screening and second reads.** Flagging suspicious regions on prostate biopsies so the pathologist looks there first, or acting as a safety net after the pathologist's own read.
- **Counting and quantifying.** Mitotic counts, Ki-67 and HER2 scoring, tumour percentage for molecular testing. Manual counting is slow and varies between readers.
- **Quality control.** Detecting blur, folds, pen marks and poor staining before a slide reaches the pathologist. Leica received FDA clearance for an AI quality-control tool for digital pathology in 2026.
- **Case triage.** Ordering the worklist so likely-malignant cases are read first.

What AI does not do well yet: rare tumours, unusual stains, frozen sections and the integrated judgement that combines morphology with clinical history. Those stay firmly with the pathologist.

### Questions to ask a digital pathology vendor

1. Which scanners and file formats does your viewer support, and can we export slides in an open format if we change vendors?
2. Which AI modules are authorised, in which countries, and on which scanner and stain combinations?
3. Has the AI been validated on Indian patient samples and on slides prepared in Indian labs?
4. How does the system integrate with our LIS: barcodes, worklists, result return?
5. What are the storage requirements per slide at our magnification, and what compression is used?
6. How are model updates handled, and will we be notified before an update changes outputs?
7. What audit logs exist for who viewed, annotated and signed each case?

Proprietary slide formats are a real lock-in risk. Insist on export paths before you sign.

## Mistakes to avoid

- Treating digital pathology as a scanner purchase rather than a workflow and data project.
- Assuming an AI tool validated on one scanner works on another.
- Ignoring storage growth until disks fill up.
- Locking slides into a proprietary format with no export path.
- Forgetting pathologist training on screen-based reading, which takes time to feel natural.
- Skipping the digital-versus-glass validation step.
- Running AI outputs in a separate system that pathologists do not open during sign-out.

## Conclusion

AI in digital pathology is real, but narrower than the headlines. A small number of tools are authorised, prostate biopsy is the most proven use, and foundation models are changing how quickly new tools can be built. For most Indian hospitals the first job is not AI at all: it is digitising a focused workflow, connecting it to the LIS and proving that remote reading works.

At Algon we build the integration and [health data](/healthcare/health-data-analysis) layers around lab systems; the cleared AI models come from specialist vendors. Get the foundation right and adding validated AI later becomes a manageable step.`,
    faq: [
      {
        q: "What is whole slide imaging in pathology?",
        a: "Whole slide imaging uses a scanner to photograph an entire glass slide at high magnification and stitch it into one large digital image. Pathologists read it on screen, can report remotely, and AI can analyse it.",
      },
      {
        q: "Which pathology AI tools are FDA approved?",
        a: "Few. Authorised whole-slide AI includes Paige Prostate (De Novo, 2021), Ibex Galen Second Read (510(k), 2025) and ArteraAI Prostate (De Novo, 2025), plus Hologic's cervical cytology AI and newer clearances such as PathAI's AISight Dx and Artera's breast tool.",
      },
      {
        q: "What is a pathology foundation model?",
        a: "A large model trained on millions of slides that can be adapted to many tasks with fewer labelled examples. Paige's Virchow is an example. As of late 2026 they mostly power research and specific products rather than general diagnosis.",
      },
      {
        q: "How much storage does digital pathology need?",
        a: "Each slide can be several gigabytes, so a lab scanning hundreds of slides a day can generate terabytes a month. Plan online and archive tiers and retention rules before buying scanners.",
      },
      {
        q: "Is digital pathology used in India?",
        a: "Yes, mainly at large hospitals and cancer centres, with examples in Hyderabad, Bhubaneswar and elsewhere, and at least one Indian scanner maker. Most smaller labs are still glass-based.",
      },
      {
        q: "Does pathology AI need CDSCO approval in India?",
        a: "AI that analyses slides to support diagnosis is medical device or IVD software under the Medical Devices Rules, 2017, and CDSCO guidance sets out how it is classified and what developers must show, including training data and bias.",
      },
    ],
    cta: {
      title: "Plan your digital pathology integration",
      text: "We connect scanners, viewers and AI results to your LIS and HIS so digital slides fit the way your lab already works.",
      href: "/healthcare/healthcare-integration",
    },
  },
  {
    slug: "evaluating-clinical-llms-in-hospitals",
    title: "Evaluating Clinical LLMs: Accuracy, Hallucination and Hospital Testing",
    metaTitle: "Evaluating Clinical LLMs: How Hospitals Should Test",
    description:
      "How to evaluate clinical LLMs: what HealthBench, MedHELM and real-user studies show about accuracy and hallucination, plus a practical hospital testing plan.",
    excerpt:
      "Benchmarks say LLMs know a lot of medicine. Real-world studies show where they still fail. Here is how a hospital should test a clinical LLM before trusting it.",
    category: "Healthcare AI",
    tags: ["LLM", "Clinical Decision Support", "AI Evaluation", "Patient Safety"],
    keywords: [
      "clinical llm evaluation",
      "llm hallucination in healthcare",
      "how to evaluate medical ai",
      "llm clinical decision support",
      "healthbench",
      "medhelm",
      "medical llm accuracy",
      "testing ai in hospitals",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&q=80",
    imageAlt: "Abstract AI illustration representing evaluation of clinical large language models",
    content: `Clinical LLMs now score very well on medical exams, and many doctors already use general-purpose chatbots for quick questions. But exam scores are not evidence that a model is safe in your hospital. Studies in 2025 and 2026 show a consistent pattern: models that look excellent in isolation can fail when real people use them, and errors in summaries are rare but clinically serious.

If you are a CMIO, medical director or hospital CTO evaluating an LLM for summaries, decision support or patient-facing answers, this guide covers what the latest evidence says and how to test a model on your own work before it touches patients.

The short version: test the full workflow with real users and real records, measure hallucinations and omissions separately, and keep monitoring after go-live.

## Why exam scores are not enough

Medical licensing exam questions are multiple choice, self-contained and have one right answer. Clinical work is none of those. Stanford's MedHELM project made this point directly: it built a clinician-validated taxonomy of real tasks, grouped into five categories, 22 subcategories and 121 tasks, from clinical note generation to patient communication to administrative work. The [MedHELM paper](https://arxiv.org/html/2505.23802v2) found large gaps between exam performance and readiness for these tasks, and the work was later published in Nature Medicine.

OpenAI's [HealthBench](https://www.openai.com/index/healthbench/), released in May 2025, took a different route: 5,000 multi-turn health conversations graded against rubrics written by 262 physicians from 60 countries, with 48,562 unique criteria. On its hardest subset, no model scored above 32% at release. Rubric-based tests like this get closer to real conversations, but they are still simulations.

## What real-user studies show

The most important study of 2026 for anyone deploying patient-facing AI came from Oxford. Published in Nature Medicine in February 2026, it randomised 1,298 members of the public to use GPT-4o, Llama 3, Command R+ or any source they liked for ten medical scenarios.

| Measure | Models alone | People using models |
|---|---|---|
| Identified the relevant condition | 94.9% | Under 34.5% |
| Chose the right next step (disposition) | 56.3% | Under 44.2% |

People using the models did no better than the control group. The [study authors](https://ora.ox.ac.uk/objects/uuid:ccb8b891-c738-4890-a4d5-45959d0e04d9) found that users left out key symptoms and misread answers, and that standard benchmarks and simulated patients did not predict these failures.

> **Key takeaway:** A model's accuracy in isolation tells you little about the accuracy of the human plus model system. Test the system.

At the other end, clinician-facing tools look more promising when built into the record. Stanford's ChatEHR, an LLM tool embedded in Epic that lets clinicians ask questions of a patient's chart, went through a pilot and then wider rollout, and the team adapted its VeriFact tool to measure unsupported statements in summaries after deployment.

Vendor benchmarks deserve caution. Microsoft reported in June 2025 that its MAI-DxO orchestrator solved 85.5% of 304 complex NEJM cases versus 20% for 21 physicians, but that is a company-constructed test, not a clinical deployment.

## Hallucinations and omissions: measure both

For documentation and summaries, the useful frame comes from a [2025 npj Digital Medicine framework](https://www.medrxiv.org/content/10.1101/2024.09.12.24313556.full.pdf) by Asgari and colleagues. Clinicians checked 12,999 sentences from LLM-generated clinical notes against the source consultation. They found a 1.47% hallucination rate and a 3.45% omission rate, and classified each error by potential harm.

Three lessons:

- **Omissions are more common than hallucinations.** A summary that leaves out an allergy can be as dangerous as one that invents a symptom.
- **Error rates depend on the pipeline.** Prompting, retrieval and model choice changed rates substantially across configurations.
- **Grade by harm, not just count.** A wrong date of a past admission is not the same as a wrong drug dose.

Adversarial testing matters too. A 2025 Communications Medicine study planted fabricated details in clinical prompts and found models repeated or elaborated on them in 50% to 82% of cases, depending on model and prompt. Real records contain errors; your model must not amplify them.

## A hospital evaluation framework

Use a tiered approach that matches effort to risk.

| Use case | Risk | Minimum evaluation before go-live |
|---|---|---|
| Policy and SOP search for staff | Low | Answer accuracy on 100+ real questions, citations checked |
| Discharge summary or referral letter drafts | Medium | Sentence-level review for hallucination and omission on 50-100 real cases |
| Chart summarisation for clinicians | Medium-high | As above, plus timing study and clinician trust survey |
| Patient-facing symptom or medication answers | High | Real-user testing, escalation testing, language testing, red-teaming |
| Diagnostic or treatment suggestions | High | Likely medical device software; regulatory review plus prospective study |

For anything that suggests a diagnosis or treatment, check whether it becomes regulated device software. The FDA updated its clinical decision support guidance in January 2026, and India's CDSCO now has guidance on medical device software. See our post on [AI medical device regulation under FDA and CDSCO](/blogs/ai-medical-device-regulation-fda-cdsco).

## Building your test set

Public benchmarks such as HealthBench and MedHELM are useful for shortlisting models. They tell you which models handle medical language and conversation well in general. They cannot tell you how a model handles your templates, your abbreviations or your patients. Benchmarks are a starting filter. Your own test set is what decides.

1. **Collect real inputs.** De-identified notes, discharge summaries, lab panels and patient questions from your hospital, in the languages you actually use.
2. **Include hard cases.** Multiple comorbidities, conflicting notes, abbreviations, Malayalam or Hindi mixed with English, scanned documents.
3. **Write expected outputs or rubrics.** Clinicians define what a good answer must include and must never say.
4. **Plant traps.** Wrong values, outdated medications, contradictory history, to see whether the model notices.
5. **Score independently.** Two reviewers per output, with disagreements resolved by a third.
6. **Freeze the set.** Re-run it every time the model, prompt or retrieval changes.

> **Tip:** Keep 20% of your test set hidden from the team tuning prompts. Otherwise you will overfit to your own exam.

### What to measure

- **Factual accuracy:** statements supported by the source record.
- **Hallucination rate:** statements not supported by any source.
- **Omission rate:** clinically important facts left out.
- **Harm grading:** for each error, could it change care?
- **Abstention:** does the model say "not in the record" rather than guess?
- **Time saved:** minutes per task with and without the tool.
- **User behaviour:** do clinicians actually check drafts, or rubber-stamp them?

The last point matters most. If users stop reading drafts, a low error rate still reaches patients.

## Design choices that reduce errors

Evaluation and design go together. In our experience building [LLM applications](/ai-development/llm-development-services), these choices reduce clinical errors more than switching models:

- **Retrieval grounding.** Answer from the patient's own record and approved sources, with citations to the exact note or result. See our [RAG development](/ai-development/rag-development-services) work.
- **Structured outputs.** Ask for fixed sections (medications, allergies, pending results) so omissions are visible.
- **Refusal rules.** Explicit instructions to say "not found" and to escalate clinical questions.
- **Source display.** Show clinicians where each statement came from so checking is fast.
- **Logging.** Keep inputs, outputs, model version and user edits for audit.

## Monitoring after go-live

Models change, prompts drift and data shifts. Plan for:

- Monthly sampled review of outputs with harm grading.
- Tracking of user edits and rejections as a signal of quality.
- Re-running your frozen test set after any vendor model update.
- A simple incident form for clinicians to report bad outputs.

This is the same lifecycle thinking behind hospital AI governance frameworks; our guide to [hospital AI governance](/blogs/hospital-ai-governance-framework) covers committees, inventories and monitoring.

## Worked example: testing a discharge summary drafter

Suppose a 200-bed hospital in Kerala wants an LLM to draft discharge summaries from the IPD record for doctors to edit. A sensible evaluation looks like this.

1. **Sample 80 recent discharges** across medicine, surgery, obstetrics and paediatrics, including ten complex stays with ICU transfers and several medication changes.
2. **Define required sections:** diagnosis, procedures, key investigations, medications at discharge with changes highlighted, follow-up and warning signs.
3. **Generate drafts** with the candidate pipeline, using only data from the record.
4. **Two doctors review each draft** sentence by sentence, marking unsupported statements, missing required facts and any error that could change care.
5. **Time the work.** Doctors write ten summaries from scratch and edit ten AI drafts, and you compare minutes.
6. **Decide with thresholds agreed in advance.** For example: zero high-harm errors in the sample, omissions of discharge medications below an agreed level, and a meaningful time saving.

If the pipeline fails on medication changes, which is common, fix the design (for example, pull medications from the pharmacy and eMAR tables rather than from free text) and re-test. Our guide on [reducing discharge time](/blogs/discharge-process-in-hospitals) explains where summaries fit in the discharge workflow.

### Testing for Indian clinical context

Most benchmarks are built on US and European data. Indian hospitals should add their own checks:

- **Mixed-language notes.** English notes with Malayalam, Hindi or Tamil phrases, and transliterated drug names.
- **Local brand names.** Indian brand names for common generics, and combination products.
- **Local practice.** Tropical infections such as dengue, leptospirosis and scrub typhus, and local referral patterns.
- **Abbreviations.** Hospital-specific shorthand that a general model may misread.
- **Scanned inputs.** Referral letters and old reports that arrive as images and need OCR first.

> **Watch out:** A model that performs well on English benchmarks can stumble on transliterated drug names. Include them deliberately in your test set.

## Common mistakes

- Choosing a model based on a leaderboard and skipping local testing.
- Measuring only accuracy and ignoring omissions.
- Letting the team that tunes prompts also grade the outputs.
- Testing with clean data, then deploying on messy, real records.
- No re-test after the vendor silently upgrades the underlying model.
- Rolling out to every department at once instead of one ward or one document type.
- Forgetting consent and privacy: check where patient data goes and how the vendor uses it.

## Conclusion

Evaluating clinical LLMs in 2026 means moving past exam scores. The evidence shows models know a lot of medicine, but the human plus model system can fail in ways benchmarks miss, and summary errors are rare but serious. Build a local test set, measure hallucinations and omissions separately, test with real users, and keep monitoring.

Start with lower-risk, clinician-reviewed tasks such as summaries and drafts, as covered in our [AI medical scribe guide](/blogs/ai-medical-scribe-clinical-documentation), before considering anything patient-facing or diagnostic.`,
    faq: [
      {
        q: "How accurate are LLMs at medical questions?",
        a: "On exams and benchmarks they score highly, but real-user studies are less encouraging. In a 2026 Oxford study, models alone identified the right condition in 94.9% of scenarios, but members of the public using them did so in under 34.5%, no better than a control group.",
      },
      {
        q: "What is the hallucination rate of LLMs in clinical notes?",
        a: "It depends on the pipeline. One 2025 study of 12,999 clinician-checked sentences found a 1.47% hallucination rate and a 3.45% omission rate. Rates vary widely by model, prompt and task, so measure on your own data.",
      },
      {
        q: "What is HealthBench?",
        a: "An open benchmark released by OpenAI in May 2025 with 5,000 multi-turn health conversations graded against rubrics written by 262 physicians. It tests conversational behaviour, not just exam knowledge.",
      },
      {
        q: "What is MedHELM?",
        a: "A Stanford framework that evaluates LLMs on real clinical tasks, organised into five categories, 22 subcategories and 121 tasks, rather than only on exam questions.",
      },
      {
        q: "How should a hospital test an LLM before using it?",
        a: "Build a local test set from real de-identified cases, include hard cases and planted errors, have clinicians grade outputs for hallucination, omission and harm, test with real users, and re-run the set after every model or prompt change.",
      },
      {
        q: "Is a clinical LLM a medical device?",
        a: "It can be. If it suggests diagnoses or treatments it may be regulated software under FDA rules in the US or CDSCO rules in India. Administrative and documentation drafting tools reviewed by clinicians are generally lower risk.",
      },
    ],
    cta: {
      title: "Test your clinical LLM properly",
      text: "We build grounded LLM tools for hospitals with local test sets, citation display, logging and monitoring built in from day one.",
      href: "/ai-development/llm-development-services",
    },
  },
  {
    slug: "ai-medical-device-regulation-fda-cdsco",
    title: "AI Medical Device Regulation: FDA PCCP, CDS Rules and CDSCO Guidance",
    metaTitle: "AI Medical Device Rules: FDA PCCP and CDSCO Guide",
    description:
      "AI medical device regulation in 2026: FDA's PCCP guidance, the January 2026 CDS update and CDSCO software rules in India, explained for hospitals and builders.",
    excerpt:
      "Which health AI is regulated, and how? A plain guide to FDA's PCCP and CDS rules and CDSCO's medical device software guidance for hospitals and product teams.",
    category: "Healthcare IT",
    tags: ["Regulation", "CDSCO", "FDA", "SaMD"],
    keywords: [
      "ai medical device regulation",
      "fda pccp guidance",
      "predetermined change control plan",
      "cdsco software as medical device",
      "samd india",
      "fda clinical decision support guidance 2026",
      "medical device software india",
      "ai medical device approval india",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80",
    imageAlt: "Team reviewing documents and plans, representing regulatory planning for AI medical devices",
    content: `AI medical device regulation changed meaningfully between late 2024 and 2026. The US FDA finalised how AI devices can be updated without a new submission each time, loosened its stance on some clinical decision support and wellness software, and is still finalising its lifecycle guidance. In India, CDSCO moved from a draft to a final guidance on medical device software, with specific expectations for AI.

If you build health software, or buy AI tools for a hospital, you need to know which side of the line a product falls on. This guide explains the rules in plain terms. It is not legal advice; for a specific product, work with a regulatory specialist.

The short version: what the software is intended to do decides whether it is a device. Administrative and data-management software usually is not; software that informs diagnosis or treatment usually is.

## The core idea: intended use decides

Both the FDA and CDSCO regulate software based on its intended medical purpose, not its technology. The same LLM can be unregulated when it drafts an appointment reminder and regulated when it suggests a diagnosis.

| Software example | Usually a medical device? |
|---|---|
| Hospital billing, inventory, HR, ERP | No |
| Appointment booking and reminders | No |
| EMR storing and displaying records | Generally no |
| AI drafting a clinical note for doctor sign-off | Depends on claims; often treated as lower risk |
| AI flagging suspected stroke on CT | Yes |
| AI risk score for sepsis or deterioration | Often yes, depending on how it is presented |
| Smartwatch estimating blood pressure for wellness only | US: may fall under wellness policy |

## FDA: the predetermined change control plan (PCCP)

The classic problem with AI devices is that every model update could require a new FDA submission. The PCCP fixes that. On 4 December 2024 the FDA issued [final guidance on PCCPs for AI-enabled device software functions](https://akingump.com/en/insights/blogs/eye-on-fda/fda-finalizes-pccp-guidance-for-ai-enabled-medical-devices), grounded in section 515C of the FD&C Act added by FDORA.

A PCCP is submitted with the original 510(k), De Novo or PMA and describes:

- **Planned modifications:** for example, retraining on new data or extending to a new scanner model.
- **Modification protocol:** how each change will be developed, validated and rolled out.
- **Impact assessment:** benefits and risks of the planned changes.

If the FDA authorises the PCCP, the manufacturer can make those specific changes without a new submission, as long as it follows the protocol. The final guidance covers changes made manually, automatically or both.

> **Key takeaway:** For hospitals, ask every AI vendor whether their product has an authorised PCCP and what changes it covers. It tells you how the model will evolve after you buy it.

### FDA: lifecycle guidance and what is still pending

In January 2025 the FDA issued draft guidance on lifecycle management and marketing submissions for AI-enabled device software functions, covering documentation, data management, bias, transparency and performance monitoring. As of the [FDA device centre's FY2027 guidance agenda](https://www.raps.org/resource/fda-s-device-center-releases-guidance-agenda-for-fy-2027.html), published in October 2026, finalising that lifecycle guidance is listed as a priority, so it remains a draft. The agenda also lists a broader PCCP guidance for all devices.

The FDA also keeps a public list of AI-enabled devices it has authorised and has said it plans to tag devices that use foundation models and LLM functions.

## FDA: the January 2026 CDS and wellness updates

On 6 January 2026 the FDA issued revised guidances on clinical decision support (CDS) software and general wellness products, effective immediately. According to [Orrick's analysis](https://orrick.com/en/Insights/2026/01/FDA-Eases-Oversight-for-AI-Enabled-Clinical-Decision-Support-Software-and-Wearables):

- The FDA will apply enforcement discretion to a broader set of CDS functions, including some single-output software where only one clinically appropriate recommendation exists.
- The 2022 language that excluded risk scores from non-device CDS was removed.
- The wellness guidance now covers more non-invasive wearables that estimate values such as blood pressure, oxygen saturation or glucose, as long as outputs are framed for wellness rather than clinical use.
- The FDA still signalled priority attention for higher-risk uses, especially where AI outputs guide care without adequate human oversight.

For builders, this widens what can ship without clearance in the US, but the conditions matter: transparency about the basis for recommendations, intended users being clinicians who can review the reasoning, and no time-critical directives. Read the guidance itself before relying on it.

## India: CDSCO's medical device software guidance

India regulates medical devices under the Medical Devices Rules, 2017, with a four-class risk system (A lowest to D highest). Software was always covered in principle, but how was unclear. CDSCO issued a draft guidance on medical device software on 21 October 2025, and [Emergo by UL reported in July 2026](https://www.emergobyul.com/news/india-cdsco-finalizes-guidance-medical-device-software) that the final guidance was issued.

Key points as reported:

- **Scope:** software with a medical purpose, including SaMD, software in a device (SiMD), AI-enabled software and some mobile apps.
- **Excluded:** software without a medical purpose, such as quality system or ERP software, general wellness apps and data management software.
- **Classification:** software that drives or influences a device's hardware takes that device's class. Standalone software is classified by the condition it addresses and how significant its output is for healthcare decisions.
- **AI-specific expectations:** describe training, validation and test data composition, including demographic, geographic and clinical diversity; disclose bias, generalisability and robustness across sub-populations relevant to India; state whether training data is real-world or synthetic.
- **Other areas:** design, cybersecurity, labelling, clinical evidence and post-market surveillance.

> **Watch out:** The India-specific bias disclosure is significant. A model validated only on US or European data will need evidence that it works for Indian patients.

## What this means for hospital management software

Most hospital management system modules are outside device rules: registration, billing, inventory, scheduling, bed management, dashboards. CDSCO's exclusion of ERP and data management software is consistent with that. Our guide to [HMS modules](/blogs/hospital-management-system-modules-list) lists what typically sits in an HMS.

The line gets closer when you add clinical AI:

- A drug interaction alert based on a published rule set: lower risk, but check claims.
- An early warning score that tells nurses a patient is deteriorating: may be device software, depending on intended use and how it is presented.
- An AI that reads ECGs or X-rays: device software.

If you are building such features into a hospital platform, decide early whether you will seek approval, integrate an approved third-party product, or limit the feature's claims. That choice shapes architecture, documentation and cost.

## What a regulatory-ready AI product needs

Whether in the US or India, the expectations overlap:

1. A clear intended use statement: condition, population, users, setting.
2. A quality management system (ISO 13485 is the common reference) and software lifecycle processes.
3. Risk management across the product lifecycle.
4. Documented training and test data, with demographic breakdowns.
5. Clinical or performance evidence in the intended population.
6. Cybersecurity controls and a vulnerability process.
7. Labelling that explains limitations.
8. Post-market monitoring and a plan for model updates (a PCCP in the US).

> **Tip:** Even if your product is not a device, documenting intended use, data and validation this way makes hospital procurement and audits far easier.

## How the US and Indian approaches compare

| Topic | FDA (US) | CDSCO (India) |
|---|---|---|
| Legal basis | FD&C Act, with FDORA adding PCCP authority | Medical Devices Rules, 2017 |
| Risk classes | Class I, II, III | Class A, B, C, D |
| Main AI routes | 510(k), De Novo, PMA | Test, manufacturing and import licences by class |
| Planned model updates | PCCP authorised up front | Change handling per licence conditions; check the guidance |
| Data and bias | Lifecycle draft asks for data and subgroup analysis | Explicit disclosure for Indian sub-populations |
| Non-device carve-outs | CDS criteria, general wellness policy | No medical purpose, wellness, ERP, data management |

The two systems are converging on the same ideas: intended use, documented data, subgroup performance, and monitoring after launch. A product built to satisfy both from the start avoids expensive rework later.

## Worked example: an early warning feature in an HMS

Imagine a hospital software team wants to add a deterioration score to its nursing module. There are three realistic paths.

1. **Rule-based score with clear labelling.** Calculate a published early warning score from vitals, show the inputs and the published rule, and leave decisions to clinicians. Lower risk, though claims still matter.
2. **Integrate an approved third-party model.** The vendor holds the regulatory responsibility; your team handles data feeds, display and logging.
3. **Build and register your own ML model.** Highest effort: quality system, clinical evidence, India-relevant validation, post-market surveillance, and in the US a PCCP if you expect to retrain.

Most hospital software teams should start with path one or two. Path three makes sense only when the model is a core product with a long life, and when the team is ready to carry the documentation and surveillance load for years, not months.

## Checklist for hospitals buying AI

- What is the product's regulatory status in India, and in which other markets?
- What is the stated intended use, and does your planned use match it?
- What data was it trained and validated on? Any Indian validation?
- How are updates handled, and will you be notified?
- What post-market monitoring does the vendor do, and what do they expect from you?
- Where is data processed, and how does that fit the DPDP Act? See our [DPDP checklist for hospitals](/blogs/hospital-data-security-dpdp-act).

## Conclusion

AI medical device regulation in 2026 is clearer than it was two years ago. The FDA has a working mechanism for updating AI devices, has loosened some CDS and wellness rules, and is finalising lifecycle guidance. India now has CDSCO guidance that treats AI explicitly and asks for India-relevant validation.

For builders, decide intended use early and document as if you will be audited. For hospitals, ask vendors the right questions. At Algon we help teams design [healthcare software](/healthcare/healthcare-software-development) with clean boundaries between administrative features and regulated clinical functions, and integrate approved clinical AI where it fits. For how governance works inside the hospital, read our [hospital AI governance framework](/blogs/hospital-ai-governance-framework).`,
    faq: [
      {
        q: "What is a predetermined change control plan (PCCP)?",
        a: "A plan submitted with an FDA marketing submission that describes specific future changes to an AI device, how they will be validated and their impact. If authorised, the manufacturer can make those changes without a new submission. The FDA finalised its AI PCCP guidance on 4 December 2024.",
      },
      {
        q: "Is software a medical device in India?",
        a: "It can be. Under the Medical Devices Rules, 2017, software with a medical purpose is regulated and classified from Class A to D. CDSCO guidance excludes software without a medical purpose such as ERP, wellness apps and data management software.",
      },
      {
        q: "Does hospital management software need CDSCO approval?",
        a: "Typically no for administrative modules such as billing, scheduling, inventory and records. Clinical AI features that inform diagnosis or treatment may be device software and need review against CDSCO rules.",
      },
      {
        q: "What changed in the FDA's January 2026 CDS guidance?",
        a: "The FDA broadened enforcement discretion for some clinical decision support functions, including some single-output recommendations, removed language excluding risk scores, and widened the general wellness policy for non-invasive wearables.",
      },
      {
        q: "What does CDSCO require for AI medical software?",
        a: "As reported, applicants must describe training, validation and test data composition, disclose bias, generalisability and robustness across Indian sub-populations, and state whether data is real-world or synthetic, alongside design, cybersecurity, labelling and post-market requirements.",
      },
      {
        q: "Is the FDA's AI lifecycle guidance final?",
        a: "Not as of late 2026. The January 2025 draft lifecycle guidance is listed as a priority to finalise in the FDA device centre's FY2027 guidance agenda.",
      },
    ],
    cta: {
      title: "Build clinical features with clear regulatory boundaries",
      text: "We design hospital software that separates administrative features from regulated clinical functions and integrates approved AI cleanly.",
      href: "/healthcare/healthcare-software-development",
    },
  },
  {
    slug: "ai-sepsis-early-warning-systems",
    title: "AI Sepsis Early Warning Systems: What Worked, What Failed and Why",
    metaTitle: "AI Sepsis Early Warning Systems: Lessons and Evidence",
    description:
      "AI sepsis early warning systems: lessons from the Epic sepsis model, TREWS and COMPOSER, new 2026 validation data, alert fatigue and how hospitals deploy them.",
    excerpt:
      "Sepsis AI has both the best-known failure and some of the best outcome evidence in clinical AI. Here is what separates the two, and how to deploy one well.",
    category: "Healthcare AI",
    tags: ["Sepsis", "Early Warning", "Clinical Decision Support", "Patient Safety"],
    keywords: [
      "ai sepsis early warning system",
      "sepsis prediction model",
      "epic sepsis model",
      "trews sepsis",
      "early warning score hospital",
      "clinical deterioration ai",
      "sepsis alert fatigue",
      "sepsis ai india",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1600&q=80",
    imageAlt: "Hospital ward bed with monitoring equipment, representing AI early warning for sepsis",
    content: `AI sepsis early warning systems are the best case study in clinical AI, because they include both a widely publicised failure and some of the strongest outcome evidence any clinical AI has produced. The difference between the two is rarely the algorithm alone. It is validation, alert design and the clinical workflow behind the alert.

Sepsis is a good target for AI: it is common, deadly, time-sensitive and often recognised late. But a sepsis alert that fires on a fifth of all inpatients and still misses most cases does harm, by burning out nurses and teaching everyone to ignore alerts.

This guide covers what happened with the major systems, what new 2026 data shows, and how a hospital in India or elsewhere should approach a sepsis or deterioration model.

## The cautionary tale: Epic Sepsis Model version 1

Epic's original sepsis model was deployed at hundreds of US hospitals. In 2021, Michigan Medicine published an external validation in JAMA Internal Medicine. As [reported at the time](https://www.healthcareitnews.com/news/research-suggests-epic-sepsis-model-lacking-predictive-power):

- The hospitalisation-level AUC was 0.63, well below the 0.76 to 0.83 the vendor had reported.
- At the alert threshold used, it missed 67% of sepsis patients.
- It generated alerts for 18% of all hospitalised patients.
- It identified only 7% of the sepsis cases clinicians had missed.

Epic disputed the methods, including the threshold and how sepsis onset was defined. But the lesson stuck: a proprietary model deployed widely without independent validation can perform very differently in your hospital than in the vendor's slides.

## What changed: Epic Sepsis Model version 2

Epic rebuilt the model, and version 2 is trained on each health system's own data. In February 2026 a [multicentre prospective validation in JAMA Network Open](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2845595) evaluated it across 227,091 adult inpatient encounters at four US health systems between August 2023 and March 2025.

| Site | AUROC | PPV at 60% sensitivity | Median lead time before clinician recognition |
|---|---|---|---|
| Michigan | 0.82 | 0.13 | 7.1 hours |
| OHSU | 0.85 | 0.26 | 3.4 hours |
| Emory | 0.90 | 0.25 | 1.4 hours |
| MetroHealth | 0.92 | 0.20 | 3.2 hours |

Version 2 beat version 1 on every metric at every site. But positive predictive value stayed low: at the thresholds used, most alerts were still false positives, and performance varied considerably between hospitals. The authors recommended local validation before deployment and workflows to manage false positives.

> **Key takeaway:** Even a much better model produces many false alerts for a condition as common and fuzzy as sepsis. Alert handling is part of the design, not an afterthought.

## The success stories: TREWS and COMPOSER

Two systems have published outcome improvements, not just accuracy.

**TREWS (Johns Hopkins / Bayesian Health).** A [prospective multi-site study in Nature Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC9512693) in July 2022 covered 590,736 encounters at five hospitals. Among 6,877 sepsis patients flagged before antibiotics, when providers confirmed the alert within three hours, median time to first antibiotic order was 1.85 hours shorter, and adjusted in-hospital mortality was 3.3 percentage points lower (an 18.7% relative reduction). The design was observational, not randomised.

**COMPOSER (UC San Diego).** A before-and-after study in two emergency departments, published in npj Digital Medicine in 2024, covered 6,217 septic patients. Deployment was associated with a 1.9 percentage point absolute (17% relative) reduction in in-hospital sepsis mortality and a 5 percentage point increase in sepsis bundle compliance.

Both share features worth copying:

- The alert went to a clinician who had to evaluate and confirm or dismiss it.
- The alert sat inside the clinical workflow, not in a separate dashboard.
- The teams measured process outcomes (time to antibiotics, bundle compliance), not just AUC.

There is also a regulated product: in April 2024 the FDA authorised Prenosis's Sepsis ImmunoScore through the De Novo route, an AI tool that uses 22 parameters to estimate sepsis risk within 24 hours and outputs a risk score and category.

## Rule-based scores versus machine learning

Before buying a model, it helps to compare it with what you can build yourself.

| Approach | Strengths | Weaknesses |
|---|---|---|
| Manual screening by nurses | Cheap, uses clinical judgement | Inconsistent, depends on workload |
| Rule-based score (NEWS2, qSOFA) | Transparent, published, easy to audit | Many false positives, misses subtle trends |
| Vendor ML model | Uses more variables and trends | Opaque, needs local validation, licence cost |
| Locally trained ML model | Fits your population and data | Needs data science skill and governance |

For most Indian hospitals the sensible order is manual screening to rule-based score to ML. Each step should beat the previous one on your own data before you switch, and the rule-based score gives you the comparison baseline.

### Why sepsis AI is hard

- **No clean definition.** Sepsis-3, SIRS-based definitions and billing codes label different patients. A model trained on one may look poor on another.
- **Label leakage.** Models can learn from clinicians' actions (ordering a lactate or blood culture) and appear to "predict" sepsis that clinicians already suspected.
- **Low prevalence.** In the 2026 study, sepsis occurred in 3.3% of encounters, so even good models produce many false positives.
- **Drift.** Changes in lab panels, documentation templates or patient mix shift performance.

## Lessons for Indian hospitals

Indian hospitals face extra constraints: vitals often documented on paper or entered late, lab results not always timestamped accurately, and nurse ratios that cannot absorb a flood of alerts. Before any model:

1. **Get vitals into the system on time.** A model fed vitals entered at end of shift cannot warn early. Our guide to [nursing management systems](/blogs/nursing-management-system) covers electronic vitals and charting.
2. **Start with a rules-based early warning score.** NEWS2 or a modified version, calculated automatically from electronic vitals, is transparent and well understood. It gives you the workflow and baseline before adding ML.
3. **Define escalation.** Who receives the alert, how quickly, and what they must do. A rapid response team or senior resident review is common.
4. **Then consider ML.** Validate locally on your own historical data, compare against your rule-based score, and only switch if it is clearly better.

> **Watch out:** An early warning model that is not tied to a defined escalation pathway will not change outcomes, no matter how accurate it is.

## How to deploy a sepsis or deterioration model

| Phase | What to do | What to measure |
|---|---|---|
| Data readiness | Electronic vitals, timestamped labs, medication administration | Timeliness and completeness of vitals |
| Retrospective validation | Run the model on 12-24 months of your own data | AUROC, PPV and alerts per 100 patient-days at candidate thresholds |
| Silent mode | Model runs live, alerts not shown | Real-time performance and lead time |
| Pilot | Alerts shown on one or two wards with defined response | Alert burden, response time, time to antibiotics |
| Scale | Roll out with training and feedback | Mortality, ICU transfers, bundle compliance |
| Monitor | Monthly review | Drift, alert fatigue, overrides |

Choose the threshold based on alert volume your nurses can handle, not on the best statistical cut-off. Then decide how repeat alerts are suppressed and how dismissals are documented.

## Regulatory and governance notes

Whether a sepsis model is regulated depends on intended use and presentation. In the US, the FDA's January 2026 CDS guidance changed the treatment of some risk scores; in India, CDSCO's medical device software guidance classifies standalone software by condition severity and how much its output drives decisions. Sepsis is severe and time-critical, so assume scrutiny. See our [AI medical device regulation guide](/blogs/ai-medical-device-regulation-fda-cdsco) and our [hospital AI governance framework](/blogs/hospital-ai-governance-framework).

## Building the data pipeline

The engineering work is usually larger than the modelling. You need near-real-time vitals, labs and medication data, a scoring service, an alert channel that reaches the right person (EMR banner, nurse station screen, mobile notification), and an audit log. That is classic [health data analysis](/healthcare/health-data-analysis) and [machine learning](/ai-development/machine-learning) engineering, and it sits on top of a reliable [hospital management system](/healthcare/hospital-management-system).

> **Tip:** Log every alert with its inputs, the response and the outcome. That single table will answer most questions your quality committee asks.

## Designing the alert itself

How the alert looks and behaves decides whether anyone acts on it. Good designs share a few traits.

- **Show the why.** List the inputs that drove the score (rising heart rate, falling blood pressure, new lactate) so the nurse or doctor can judge it quickly.
- **Require a response.** Confirm and start the sepsis pathway, or dismiss with a reason. TREWS outcomes were strongest when providers confirmed alerts within three hours.
- **Suppress sensibly.** Do not re-fire every hour for a patient already on the sepsis pathway; do re-fire if the picture worsens.
- **Route to a person.** An alert that goes to a shared screen with nobody responsible is the same as no alert.
- **Link to the order set.** One click from alert to cultures, lactate and antibiotics shortens time to treatment.

### Questions to ask a sepsis AI vendor

1. Has the model been validated outside the vendor's own sites, and are the results published?
2. Can it be trained or calibrated on our data, and how much history is needed?
3. What sepsis definition was used for training and validation?
4. What is the expected number of alerts per 100 patient-days at the proposed threshold?
5. Can we run it silently for two to three months before showing alerts?
6. What is its regulatory status in India and elsewhere?
7. How will updates be handled, and how will we be told?

## Conclusion

AI sepsis early warning systems show both what goes wrong and what goes right with clinical AI. The failures came from deploying unvalidated models with high alert burden. The successes came from validated models wired into clear clinical workflows with measured outcomes. New 2026 evidence shows better models still produce many false alerts and vary by hospital.

Start with timely electronic vitals and a transparent early warning score, define the response, validate any ML model on your own data, and monitor it like any other clinical intervention.`,
    faq: [
      {
        q: "Do AI sepsis prediction models work?",
        a: "Some do, in the right workflow. TREWS was associated with an 18.7% relative reduction in adjusted mortality in a five-hospital observational study, and COMPOSER with a 17% relative reduction in sepsis mortality. Others, like the original Epic model, performed poorly on external validation.",
      },
      {
        q: "What went wrong with the Epic sepsis model?",
        a: "A 2021 Michigan Medicine study found version 1 had an AUC of 0.63, missed 67% of sepsis cases and alerted on 18% of patients. Version 2, trained on local data, performed better in a 2026 four-site study but still had low positive predictive value.",
      },
      {
        q: "What is alert fatigue in sepsis AI?",
        a: "When most alerts are false positives, staff start ignoring them, including the true ones. Because sepsis affects a small share of inpatients, even accurate models generate many false alerts, so thresholds and response workflows must be designed around nurse capacity.",
      },
      {
        q: "Should Indian hospitals use AI for sepsis?",
        a: "Start with electronic, timely vitals and a rules-based early warning score such as NEWS2 with a clear escalation pathway. Add a machine learning model only after validating it on your own data and showing it beats the rule-based score.",
      },
      {
        q: "Is there an FDA-authorised AI sepsis tool?",
        a: "Yes. In April 2024 the FDA authorised Prenosis's Sepsis ImmunoScore through the De Novo pathway. It uses 22 parameters to estimate the risk of sepsis within 24 hours.",
      },
      {
        q: "What data does a sepsis early warning model need?",
        a: "Timely vital signs, timestamped lab results, medication administration records and demographics, delivered in near real time. Late or missing vitals are the most common reason early warning systems fail in practice.",
      },
    ],
    cta: {
      title: "Build an early warning pipeline that works",
      text: "We build electronic vitals, scoring services and alert routing on top of your hospital systems, with logging for quality review.",
      href: "/healthcare/health-data-analysis",
    },
  },
  {
    slug: "ai-ecg-heart-failure-screening",
    title: "AI ECG Screening: Detecting Heart Failure Early From a Routine ECG",
    metaTitle: "AI ECG Screening for Heart Failure: Evidence and Setup",
    description:
      "AI ECG screening explained: how AI finds low ejection fraction in a routine ECG, which tools are FDA cleared, what trials show and how Indian hospitals start.",
    excerpt:
      "A standard 12-lead ECG can now flag a weak heart pump that a doctor cannot see by eye. Here is the evidence, the cleared tools and what it takes to use AI-ECG in practice.",
    category: "Healthcare AI",
    tags: ["Cardiology AI", "ECG", "Heart Failure", "Screening"],
    keywords: [
      "ai ecg",
      "ai ecg heart failure",
      "ai ecg low ejection fraction",
      "ecg ai screening",
      "artificial intelligence electrocardiogram",
      "ai stethoscope heart failure",
      "ai ecg india",
      "fda cleared ai ecg",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1600&q=80",
    imageAlt: "Anatomical model of the human heart, representing AI ECG screening for heart failure",
    content: `AI ECG screening is one of the clearest examples of clinical AI doing something humans cannot. A deep learning model reading a standard 12-lead ECG can flag a weak left ventricle, low ejection fraction, that a cardiologist cannot reliably see by eye. In 2025 the FDA cleared two more AI-ECG tools for this purpose, and a large UK trial published in 2026 tested AI stethoscopes in routine primary care.

This matters because left ventricular systolic dysfunction is often silent until a patient presents with breathlessness or swelling. Echocardiography confirms it, but you cannot echo everyone. An ECG is cheap, fast and already done in every OPD, emergency room and health check.

This guide explains how AI-ECG works, what the evidence shows, which tools are cleared, and what an Indian hospital needs to put it into practice.

## How AI ECG works

A conventional ECG reading looks for patterns cardiologists have defined: ST elevation, bundle branch block, atrial fibrillation. AI-ECG models are trained differently. Researchers pair hundreds of thousands of ECGs with an echocardiogram done around the same time, then train a neural network to predict the echo result from the ECG alone.

The model learns subtle combinations of waveform features that correlate with a weak heart, features no human rule describes. The output is usually a probability or a positive/negative flag: "ECG suggests possible low ejection fraction; consider echocardiography".

Key points:

- It is a screening and triage tool, not a diagnosis. Echo confirms.
- It needs the raw digital waveform, not a photo of a paper printout.
- Performance depends on the population it was trained and validated on.

## The evidence: from EAGLE to TRICORDER

The landmark trial is EAGLE, published in [Nature Medicine in 2021](https://www.nature.com/articles/s41591-021-01335-4). It cluster-randomised 120 primary care teams from 45 clinics and hospitals in the US to have access to AI-ECG results or usual care. Across 22,641 adults without known heart failure:

- New diagnoses of low ejection fraction rose from 1.6% in the control arm to 2.1% with AI (odds ratio 1.32).
- That is about five additional diagnoses per 1,000 patients screened.
- When the AI was positive, clinicians with access ordered echocardiograms more often (49.6% vs 38.1%).

The lesson is twofold. The AI found real disease, and its impact depended on clinicians acting on it. Half of AI-positive patients still did not get an echo.

The AI stethoscope is a related approach. Eko's stethoscope records a single-lead ECG and heart sounds during a routine exam, and received FDA clearance for low ejection fraction detection in April 2024 using an algorithm developed with Mayo Clinic. In January 2026, the [TRICORDER trial](https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(25)02156-7/fulltext) from Imperial College London was published in The Lancet. It was a cluster-randomised trial across 205 NHS general practices, and its primary result was negative: simply offering practices the AI stethoscope did not significantly increase heart failure detection at 12 months, largely because clinicians used it at their discretion and not very often. Among patients who were actually examined with it, detection was higher; [Eko's summary](https://www.ekohealth.com/blogs/newsroom/tricorder-study-in-the-lancet) reports 2.3 times more heart failure, 3.5 times more atrial fibrillation and 1.9 times more valvular disease. Coverage of the trial also noted that about two-thirds of patients flagged for suspected heart failure did not have it on confirmatory testing. The lesson is the same as for any AI screening tool: the algorithm can work and the programme still fail if it is not built into routine workflow.

> **Key takeaway:** AI-ECG finds heart failure that would otherwise be missed, but only if positive results reliably lead to an echo and a cardiology review.

## Cleared AI-ECG tools

| Tool | Clearance | Input | Target |
|---|---|---|---|
| Tempus ECG-Low EF | FDA 510(k), Jul 2025 | Resting 12-lead ECG, adults 40+ at risk of heart failure | LVEF 40% or below |
| Anumana ECG-AI LEF | FDA 510(k), Jul 2025 | 12-lead ECG | Low ejection fraction |
| Eko Low EF | FDA, Apr 2024 | AI stethoscope with single-lead ECG | Low ejection fraction |

[Tempus's clearance](https://www.tempus.com/news/pr/tempus-receives-u-s-fda-510k-clearance-for-tempus-ecg-low-ef-software/) is typical of the labelling: for ECGs recorded in a healthcare facility, not a stand-alone diagnostic, not for patient monitoring, and not for paced rhythms. Anumana's algorithm, originally developed at Mayo Clinic, was cleared under a product code for reduced ejection fraction machine learning-based notification software. For its original October 2023 clearance, Anumana reported a sensitivity of 84.5% and specificity of 83.6% in a retrospective validation of about 16,000 patients, for detecting an ejection fraction of 40% or less. The July 2025 clearance of its 12-lead version also included a Predetermined Change Control Plan, which lets the company update the model within pre-agreed limits.

Cardiology is one of the busiest areas of AI clearances: one regulatory analysis counted roughly 90 AI/ML cardiology devices cleared in 2025 alone, spanning ECG, echo and imaging tools.

### Beyond low ejection fraction

AI-ECG research has gone well beyond heart failure. Published models target atrial fibrillation risk from a sinus rhythm ECG, hypertrophic cardiomyopathy, cardiac amyloidosis, valvular disease, and even estimates of age and sex from the ECG. Most of these are research tools or have limited clearances. Treat them as promising rather than ready.

The most practical near-term targets for a hospital remain:

- Low ejection fraction screening in at-risk adults.
- Faster triage of ECGs that need urgent cardiology review.
- Rhythm interpretation support for non-cardiologists.

## The Indian context

India has a large and young burden of cardiovascular disease, uneven access to cardiologists outside cities, and enormous ECG volumes in OPDs, emergency departments, health checks and pre-operative assessments. That combination suits AI-assisted ECG reading.

AI-assisted ECG interpretation is already in use in India. Bengaluru-based Tricog, for example, offers ECG interpretation combining AI with remote cardiologists, and says it serves around 2,000 diagnosis points across Indian clinics, hospitals and diagnostic centres. Most such services focus on rhythm and acute findings (such as STEMI) for quick triage, rather than low ejection fraction prediction.

Two practical obstacles stand out:

- **Paper ECGs.** Many machines print and the paper goes in the file. AI needs digital waveforms, so the machine must export data (often a vendor XML, PDF with embedded data, or DICOM waveform format).
- **Validation in Indian patients.** The cleared low-EF models were mostly developed on US populations. Indian patients differ in age profile, body habitus and disease mix. Ask vendors for Indian validation data, and CDSCO's medical device software guidance now asks AI developers to disclose performance across Indian sub-populations.

> **Watch out:** Before buying any AI-ECG service, check whether your ECG machines can export raw digital data. Photographing printouts gives poorer results and is often not what the tool was validated on.

## What it takes to deploy AI-ECG

| Step | What to do |
|---|---|
| Inventory machines | List ECG carts by make, model and export capability |
| Connect them | Send ECGs digitally to a central store, linked to patient ID and encounter |
| Choose the use case | Low EF screening in at-risk OPD patients, or triage for emergency ECGs |
| Validate locally | Run the AI on past ECGs with matching echos and compare |
| Define the pathway | Who sees a positive result, and how an echo is booked |
| Monitor | Positive rate, echo completion, confirmed diagnoses |

The pathway is the part most often skipped. EAGLE showed that even in a trial, many AI-positive patients did not get an echo. In an Indian hospital, the simplest fix is to generate an echo booking suggestion automatically in the HIS when the AI is positive, with the doctor confirming. Our guide to [OPD management systems](/blogs/opd-management-system) covers how orders and follow-ups flow in a busy OPD.

### Who should be screened

AI-ECG works best where the chance of hidden disease is meaningful and an ECG is already being done. Sensible starting groups:

- Adults over 40 with diabetes, hypertension or chronic kidney disease attending OPD.
- Patients with unexplained breathlessness, fatigue or ankle swelling before echo is available.
- Pre-operative assessments in older adults.
- Patients with prior heart attack or known coronary disease who have not had a recent echo.

Screening low-risk young adults adds false positives and echo load for little gain. Tempus's clearance, for example, is limited to adults 40 and over at risk of heart failure.

## Integration architecture

A practical setup has four parts:

1. **Acquisition.** ECG carts export to a network folder or send data directly to an ECG management system.
2. **Normalisation.** A service converts vendor formats into a standard representation and links each ECG to the patient's UHID and encounter.
3. **AI scoring.** The ECG is sent to the AI service (cloud or on-premise) and the result is stored with the ECG.
4. **Results and workflow.** The result appears in the EMR or HIS alongside the ECG, triggers suggested orders, and is logged for audit.

Standards matter here. HL7 v2 and FHIR can carry results and orders, and DICOM has a waveform format some machines support. Our [HL7 FHIR integration guide](/blogs/hl7-fhir-integration-guide) explains these. At Algon this kind of device-to-record plumbing is routine [healthcare integration](/healthcare/healthcare-integration) work; the cleared AI model comes from a specialist vendor.

## Costs

Indicative cost drivers, which vary widely by vendor and scale:

- **Per-ECG or subscription fees** for the AI service.
- **Hardware upgrades** where older carts cannot export digital data.
- **Integration effort** to connect carts, the AI service and the HIS.
- **Echo capacity.** More positive screens mean more echocardiograms. Plan cardiology capacity before you switch it on.
- **Clinical time** to review and act on results.

The last two are frequently forgotten. A screening programme that finds patients but cannot echo them within weeks creates risk and frustration.

## Questions to ask an AI-ECG vendor

1. What exactly is cleared or approved, in which countries, and for which ECG machines?
2. What population was it validated on, and is there any Indian data?
3. What are sensitivity, specificity and positive predictive value at the threshold you recommend?
4. What input format does it require, and can our machines provide it?
5. How are results delivered: API, HL7, FHIR, PDF?
6. What happens to ECG data after scoring, and where is it stored?
7. How are model updates communicated?

## Mistakes to avoid

- Screening everyone, including low-risk young adults, which raises false positives.
- No echo pathway for positives.
- Using photos of paper ECGs when the tool needs digital waveforms.
- Treating a negative AI result as ruling out heart failure in a symptomatic patient.
- Not measuring how many positives were confirmed.

## Conclusion

AI ECG screening for low ejection fraction is backed by a randomised trial, has several FDA-cleared tools, and fits naturally into the ECG volumes Indian hospitals already handle. The hard parts are digital ECG capture, local validation and a dependable pathway from positive result to echocardiogram.

Start with one at-risk group, such as diabetic or hypertensive OPD patients over 40, connect your ECG machines, and measure confirmed diagnoses. For a related screening programme with strong Indian evidence, see our guide to [AI diabetic retinopathy screening in India](/blogs/ai-diabetic-retinopathy-screening-india), and for broader data work see [healthcare data analytics for hospitals](/blogs/healthcare-data-analytics-for-hospitals).`,
    faq: [
      {
        q: "Can AI detect heart failure from an ECG?",
        a: "AI can flag a likely low ejection fraction from a standard 12-lead ECG, which suggests possible systolic heart failure. It is a screening tool; echocardiography confirms the diagnosis.",
      },
      {
        q: "How accurate is AI ECG for low ejection fraction?",
        a: "Reported performance varies by tool and population. For its 2023 clearance, Anumana reported 84.5% sensitivity and 83.6% specificity in a retrospective validation of about 16,000 patients. In the EAGLE trial, AI-ECG increased new low-EF diagnoses from 1.6% to 2.1%.",
      },
      {
        q: "Which AI ECG tools are FDA cleared?",
        a: "Examples include Tempus ECG-Low EF and Anumana ECG-AI LEF, both cleared in July 2025 for 12-lead ECGs, and Eko's low EF algorithm for its AI stethoscope, cleared in April 2024.",
      },
      {
        q: "What is the TRICORDER trial?",
        a: "A UK study led by Imperial College London and published in The Lancet in January 2026 that tested AI stethoscopes in 205 NHS general practices. Its primary result was negative: offering the device did not significantly raise heart failure detection at 12 months, mainly because use was low. Patients actually examined with it had higher detection rates.",
      },
      {
        q: "Can AI ECG be used in India?",
        a: "Yes, AI-assisted ECG interpretation services already operate in India. For low-EF screening, check whether the tool has been validated on Indian patients, its CDSCO status, and whether your ECG machines can export digital waveforms.",
      },
      {
        q: "What do I need to start AI ECG screening?",
        a: "ECG machines that export digital data, integration linking each ECG to the patient record, a chosen at-risk population, local validation, and a clear pathway from positive result to echocardiogram.",
      },
    ],
    cta: {
      title: "Connect your ECG machines to your records",
      text: "We integrate ECG carts, AI scoring services and your HIS so results reach the right doctor with a clear next step.",
      href: "/healthcare/healthcare-integration",
    },
  },
  {
    slug: "ai-diabetic-retinopathy-screening-india",
    title: "AI Diabetic Retinopathy Screening in India: Evidence and Rollout",
    metaTitle: "AI Diabetic Retinopathy Screening in India: A Guide",
    description:
      "AI diabetic retinopathy screening in India: results from Aravind and Kerala's Nayanamritham, how the AI works, costs, referral pathways and how hospitals start.",
    excerpt:
      "India has some of the world's best real-world evidence for AI eye screening. Here is what the programmes show and how a hospital or diabetes clinic can run one well.",
    category: "Healthcare AI",
    tags: ["Diabetic Retinopathy", "Ophthalmology AI", "Screening", "Kerala"],
    keywords: [
      "ai diabetic retinopathy screening",
      "diabetic retinopathy screening india",
      "ai retinal screening",
      "fundus camera ai",
      "nayanamritham kerala",
      "automated retinal disease assessment",
      "ai eye screening diabetes",
      "retinopathy screening program",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80",
    imageAlt: "Doctor using a tablet in a clinic, representing AI diabetic retinopathy screening in India",
    content: `AI diabetic retinopathy screening is the most mature clinical AI use case in India, and one of the few anywhere with large-scale real-world evidence. An AI model reads a photograph of the retina and decides whether the patient needs to see an eye specialist. It has been used for hundreds of thousands of patients at Aravind Eye Hospital, and Kerala's government programme now uses AI-enabled cameras across public hospitals.

Diabetic retinopathy causes preventable blindness, and early stages have no symptoms. Annual screening is recommended for people with diabetes, but there are not enough ophthalmologists to examine everyone. AI moves the first read to the point of care: an optometrist or trained technician takes the photo, the AI grades it, and only referable cases go to the specialist.

This guide covers the evidence, how the technology works, what it costs and how a hospital, diabetes clinic or diagnostic centre can start.

## How AI retinal screening works

1. **Capture.** A fundus camera photographs the back of each eye. Some are desktop units; others are handheld or smartphone-based.
2. **Quality check.** The software checks whether the image is gradable. Poor images are retaken.
3. **AI grading.** The model classifies the image, typically as referable or non-referable diabetic retinopathy, sometimes with a severity grade and a flag for macular oedema.
4. **Decision.** Non-referable patients are booked for rescreening; referable or ungradable patients are referred to an ophthalmologist.
5. **Record.** Images, grades and referrals are stored with the patient record.

Some systems run in the cloud; others run offline on the device, which matters in clinics with patchy internet.

## The evidence from India

**Aravind and Google's ARDA.** Aravind Eye Hospital partnered with Google and Verily in 2018 to use the Automated Retinal Disease Assessment (ARDA). A [post-deployment study in JAMA Network Open](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2831702), published in March 2025, evaluated performance after more than 600,000 patients had been screened in India. On a random sample of 4,537 patients:

| Measure | Result for severe NPDR or PDR |
|---|---|
| Sensitivity | 97.0% |
| Specificity | 96.4% |
| Positive predictive value | 50.7% |
| Negative predictive value | 99.9% |

The study reported no clinically important misses for severe disease; the misses were generally graded by ARDA as moderate retinopathy, which would still trigger referral. Google licenses ARDA to commercial partners including Forus Health, AuroLab and Perceptra rather than running screening itself.

**Kerala's Nayanamritham.** Kerala ran the first phase at family health centres in Thiruvananthapuram, with images graded remotely. A published evaluation of 5,307 people screened found 85.3% had gradable images in at least one eye, and an age- and gender-standardised prevalence of 17.4% for any diabetic retinopathy and 3.3% for sight-threatening disease. In February 2025 the state [launched Nayanamritham 2.0 with Remidio](https://biospectrumindia.com/news/90/25690/kerala-government-announces-first-ai-powered-screening-programme-for-chronic-eye-diseases.html), using AI-enabled fundus cameras operated by optometrists at community health centres, taluk hospitals and district hospitals, and adding glaucoma and age-related macular degeneration to the screen.

**Smartphone-based offline AI.** Studies of Remidio's offline AI on its smartphone-based fundus camera have reported high sensitivity for referable retinopathy, with specificity varying between studies; a community screening study in JAMA Ophthalmology reported 100% sensitivity and 88.4% specificity for referable disease.

> **Key takeaway:** In India, AI retinal screening is not experimental. The open questions are about coverage, image quality and whether referred patients actually reach treatment.

### Autonomous AI in the US

In the US, LumineticsCore (formerly IDx-DR) was the first autonomous AI diagnostic system authorised by the FDA, meaning it gives a result without a clinician interpreting the image. It is cleared with a specific camera. [Banner Health rolled it out](https://www.digitaldiagnostics.com/fda-permits-marketing-of-lumineticscore-formerly-known-as-idx-dr-for-automated-detection-of-diabetic-retinopathy-in-primary-care/) to 24 primary care locations in Arizona in September 2025. Other systems, including EyeArt, have since received authorisations for autonomous screening with their own specified cameras.

Autonomous use changes the model of care: the screening happens in the diabetes or primary care clinic, with no eye specialist involved unless the result is positive.

### Reading the numbers correctly

Two points trip up many buyers.

- **Positive predictive value is often modest.** In the Aravind study, about half of severe-disease flags were confirmed as severe. That is acceptable for screening, because the cost of a false referral is an eye examination, while a miss can mean vision loss.
- **Ungradable images are a real category.** Small pupils, cataract and inexperienced operators produce images the AI cannot read. In the Kerala pilot, nearly 15% of people lacked a gradable image in either eye. Your programme needs a plan for them, such as dilation or direct referral.

## Where AI screening fits in a hospital or clinic

| Setting | Who captures | Who acts on results |
|---|---|---|
| Diabetes clinic or endocrinology OPD | Trained technician or nurse | Endocrinologist refers to ophthalmology |
| Multi-specialty hospital with eye department | Optometrist | In-house ophthalmologist same day or next visit |
| Diagnostic centre or health-check package | Technician | Report to patient and referring doctor |
| Primary care network or camps | Health worker with portable camera | Hub ophthalmologist via referral |

For a multi-specialty hospital, the simplest high-value setup is to screen every diabetic patient attending medicine or endocrinology OPD once a year, with same-visit referral to the eye OPD when positive. Our guide to [multi-specialty hospital management software](/blogs/multi-specialty-hospital-management-software) covers cross-department referrals.

## Costs and what drives them

Indicative cost drivers:

- **Camera:** desktop, handheld or smartphone-based; non-mydriatic models avoid dilation in most patients.
- **AI licence:** per-screen fees or bundled with the camera.
- **Staff time:** a technician can learn image capture in days, but quality improves with practice.
- **Connectivity:** offline AI avoids dependence on internet at the point of capture.
- **Integration:** linking images and grades to the patient record and generating referrals.
- **Follow-up capacity:** laser and anti-VEGF treatment capacity for referred patients.

## Building the workflow into your HIS

Screening fails most often at the hand-offs, so build them into the system:

1. **Identify eligible patients.** Flag patients with a diabetes diagnosis or on diabetes medication who have no retinal screen in the last 12 months.
2. **Order the screen** at registration or consultation, with a token for the screening room.
3. **Capture and grade.** Images and AI results return to the record automatically.
4. **Auto-refer positives and ungradables** to the eye OPD, with a booked slot where possible.
5. **Recall negatives** for rescreening in a year, using SMS or WhatsApp reminders.
6. **Track the loop.** Report how many referred patients were seen and treated.

Reminders and recalls can run on the same messaging stack you use for appointments; see our guide to [WhatsApp automation for hospitals and clinics](/blogs/whatsapp-automation-for-hospitals-and-clinics). Algon builds this kind of screening workflow and dashboard inside [hospital management systems](/healthcare/hospital-management-system).

> **Tip:** Measure "referred and seen within 30 days" as your main programme metric. Screening numbers alone hide the patients who were found and then lost.

## Beyond diabetic retinopathy: glaucoma and macular degeneration

The same fundus photograph can be screened for more than diabetic retinopathy. Kerala's Nayanamritham 2.0 added glaucoma and age-related macular degeneration, and Google's ARDA programme and Remidio's offline AI have both been studied on multiple conditions. Multi-disease screening raises the value of every photograph, especially for older diabetic patients who carry risk for all three.

It also raises the stakes. Each condition has its own sensitivity and specificity, and glaucoma in particular usually needs pressure measurement and visual fields to confirm. Treat multi-disease AI as a way to find patients who need a full eye examination, not as a replacement for one.

### Questions to ask a retinal AI vendor

1. Which conditions are graded, and what are the published sensitivity and specificity for each?
2. Has the system been validated in Indian patients, on the camera we will use?
3. What share of images is ungradable in typical use, and how does the system handle them?
4. Does the AI run offline on the device, in the cloud, or both?
5. What is the regulatory status in India for the AI and the camera?
6. How do results reach our HIS: API, HL7, FHIR or PDF?
7. Where are retinal images stored, for how long, and are they used to train models?

Ask to see a live screening session with your own staff operating the camera. Image quality in a busy OPD is different from a vendor demo.

## Regulation and data

In India, AI that grades retinal images to support diagnosis is medical device software, and CDSCO's guidance asks developers to show performance across Indian sub-populations. Check the regulatory status of any product you buy. Retinal images are health data under the DPDP Act, so consent, purpose and storage location matter, especially if images go to a vendor cloud. See our [DPDP Act checklist for hospitals](/blogs/hospital-data-security-dpdp-act) and our guide to [AI medical device regulation](/blogs/ai-medical-device-regulation-fda-cdsco).

## How to start

1. **Count your diabetic patients** and how many had a retinal exam last year. This is your gap.
2. **Pick a camera and AI combination** with published validation, ideally including Indian data, and an offline option if connectivity is unreliable.
3. **Train two or three technicians** and audit image quality weekly at first.
4. **Run a parallel phase:** an ophthalmologist grades a sample alongside the AI for a few weeks.
5. **Wire up referrals and recalls** in your HIS before going live.
6. **Report monthly:** screened, gradable, referred, seen, treated.

## Mistakes to avoid

- Buying cameras without a referral pathway or treatment capacity.
- Ignoring ungradable images, which then fall through the cracks.
- Paper-based recall lists that are never worked.
- Screening the same patients repeatedly while unscreened patients are missed.
- No audit of image quality by operator.

## Conclusion

AI diabetic retinopathy screening in India has moved past pilots. The Aravind data show high sensitivity at very large scale, and Kerala's programme puts AI cameras into public hospitals. For a hospital or clinic, the technology is the easy part. The work is in finding eligible patients, capturing good images, and making sure every referred patient is seen and treated.

Start with your own diabetic population, wire screening into the OPD flow, and measure the full loop. For another screening use of AI that fits the same OPD model, see our guide to [AI ECG screening for heart failure](/blogs/ai-ecg-heart-failure-screening).`,
    faq: [
      {
        q: "How accurate is AI for diabetic retinopathy screening?",
        a: "In a 2025 post-deployment study at Aravind Eye Hospital, Google's ARDA had 97.0% sensitivity and 96.4% specificity for severe non-proliferative or proliferative retinopathy. Results vary by system, camera and population.",
      },
      {
        q: "What is Nayanamritham?",
        a: "Kerala's government programme for diabetic retinopathy screening. Its second phase, launched in February 2025 with Remidio, uses AI-enabled fundus cameras operated by optometrists in public hospitals and adds glaucoma and macular degeneration screening.",
      },
      {
        q: "Can AI screen for diabetic retinopathy without an eye doctor?",
        a: "Yes, in some systems. In the US, autonomous systems such as LumineticsCore are authorised to give results without a clinician reading the image. Positive cases are still referred to an eye specialist.",
      },
      {
        q: "What equipment is needed for AI retinal screening?",
        a: "A fundus camera, desktop, handheld or smartphone-based, with compatible AI software, a trained operator, and a way to send results and referrals to the patient record.",
      },
      {
        q: "What happens if the AI cannot read the image?",
        a: "Ungradable images, often due to small pupils or cataract, should be retaken, possibly after dilation, or referred directly to an ophthalmologist. Programmes need an explicit plan for this group.",
      },
      {
        q: "How often should people with diabetes be screened?",
        a: "Annual retinal screening is the usual recommendation for people with diabetes without retinopathy, with closer follow-up when disease is found, as advised by the treating ophthalmologist.",
      },
    ],
    cta: {
      title: "Build a screening workflow that closes the loop",
      text: "We build eligibility flags, referrals, recalls and programme dashboards into your hospital system so screened patients reach treatment.",
      href: "/healthcare/hospital-management-system",
    },
  },
  {
    slug: "ai-discharge-instructions-indian-languages",
    title: "AI Discharge Instructions in Indian Languages: Safe Ways to Do It",
    metaTitle: "AI Discharge Instructions in Indian Languages",
    description:
      "Using AI to write patient-friendly discharge instructions in Malayalam, Hindi and other Indian languages: evidence, Bhashini, risks and a safe review workflow.",
    excerpt:
      "Generative AI can turn a dense discharge summary into plain instructions in a patient's own language. The evidence shows real gains and real risks. Here is a safe way to do it.",
    category: "Healthcare AI",
    tags: ["Generative AI", "Indian Languages", "Patient Communication", "Bhashini"],
    keywords: [
      "ai discharge instructions",
      "patient friendly discharge summary",
      "medical translation indian languages",
      "bhashini healthcare",
      "ai translation malayalam medical",
      "discharge instructions in hindi",
      "generative ai patient education",
      "multilingual patient communication",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1600&q=80",
    imageAlt: "Assorted medicines on a table, representing discharge medication instructions in Indian languages",
    content: `AI discharge instructions in a patient's own language are one of the most practical uses of generative AI for Indian hospitals. Most discharge summaries are written in English, in medical shorthand, for other doctors. Many patients and families in Kerala, Tamil Nadu, Uttar Pradesh or anywhere else read them poorly or not at all, and what they miss (a changed dose, a warning sign, a follow-up date) is exactly what brings them back.

Large language models can rewrite a summary in plain language, and translation models can render it in Malayalam, Hindi, Tamil and other Indian languages. Studies from 2024 and 2025 show big gains in readability, alongside omissions, occasional hallucinations and uneven translation quality. India's national language platform, Bhashini, is also being connected to public health platforms.

This guide covers what the evidence shows, what is happening in India, and a review workflow that captures the benefit without putting patients at risk.

## The problem with discharge summaries

A typical Indian discharge summary contains diagnoses, procedures, investigation results, a medication list and follow-up advice, written for clinicians. Patients need something different:

- What happened to me, in two or three sentences.
- Which medicines to take, when, and which ones changed or stopped.
- What I should and should not do at home.
- Which symptoms mean I must come back or call.
- When and where my follow-up is.

Our guide on [reducing discharge time](/blogs/discharge-process-in-hospitals) covers the discharge process; this post focuses on the patient-facing document.

## What the evidence shows

**Plain language works, but accuracy needs review.** A 2024 [NYU Langone study in JAMA Network Open](https://pmc.ncbi.nlm.nih.gov/articles/PMC10928500) used GPT-4 to convert 50 inpatient discharge summaries into patient-friendly versions.

| Measure | Original summary | AI version |
|---|---|---|
| Reading grade level (Flesch-Kincaid) | 11.0 | 6.2 |
| Understandability (PEMAT) | 13% | 81% |

But physician review found problems: in 100 reviews, 54 gave the top accuracy score, 18 raised safety concerns, mainly omissions with some hallucinations, and summaries were rated fully complete in only 56% of reviews. The authors concluded physician review is still required.

**Machine translation is uneven by language.** A September 2025 [study in JAMA Network Open](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12444566/) compared AI translation with professional translation for 34 paediatric discharge instructions (148 sections) at Seattle Children's in Spanish, Chinese, Somali and Vietnamese. Overall, AI scored lower than professional translators on fluency, adequacy and meaning; Spanish was roughly comparable, Chinese consistently worse. Earlier UCSF work on emergency discharge instructions found Google Translate 92% accurate for Spanish and 81% for Chinese, with errors linked to jargon and long sentences.

None of these studies covered Indian languages. The pattern is consistent, though: quality is better for languages with more training data and worse for others, and medical jargon is where translation breaks.

> **Key takeaway:** Generative AI can make discharge information far easier to read, but every version that reaches a patient needs a clinical check, and translation quality varies by language.

## What is happening in India

India has invested heavily in language technology:

- **Bhashini**, the government's language platform under the Digital India Bhashini Division, provides translation and speech services. In January 2026 the National Health Authority [signed an MoU with Bhashini](https://www.digitalhealthnews.com/bhashini-partners-with-nha-to-deploy-multilingual-voice-enabled-ai-across-ayushman-bharat-platforms) to bring multilingual, voice-enabled AI to PM-JAY and ABDM platforms. The Ministry of Ayush signed a similar MoU in May 2026.
- **eSanjeevani**, the national telemedicine service, crossed 50 crore teleconsultations in 2026 and supports 15 languages.
- **Open models.** AI4Bharat's [IndicTrans2](https://arxiv.org/abs/2305.16307v1) supports all 22 scheduled Indian languages and is released under a permissive licence, so hospitals and vendors can run it themselves.
- **Indian LLMs.** Companies such as Sarvam have released models trained for Indian languages.

What we did not find is published evidence on the accuracy of AI-translated discharge instructions in Indian languages. Until it exists, hospitals should generate their own.

## Where AI goes wrong in this task

- **Omissions.** Dropping a medication change or a warning sign while simplifying.
- **Hallucinations.** Adding advice that is not in the record, such as a diet restriction.
- **Dose and timing errors.** "1-0-1" becoming the wrong schedule; "before food" and "after food" confused.
- **Drug names.** Brand names transliterated wrongly, or generic and brand names mixed up.
- **Register.** Translations too formal or too literal, so patients still do not understand.
- **Numbers and units.** mg and ml confused, decimal points lost.

## A safe workflow

The safest approach separates the steps and keeps a clinician in the loop.

| Step | Who or what | Safeguard |
|---|---|---|
| 1. Source data | HIS record: diagnosis, procedures, discharge medications, follow-up | Pull medications from pharmacy and eMAR data, not free text |
| 2. Plain English draft | LLM with a fixed template | Required sections; "not found" rather than guessing |
| 3. Clinical review | Treating doctor or trained nurse | Edits and approves the English version |
| 4. Translation | Translation model or LLM | Fixed phrase library for medication timing and warning signs |
| 5. Language check | Bilingual staff member | Spot-check or full check, depending on risk |
| 6. Delivery | Printed sheet, WhatsApp, voice note | Patient or family confirms understanding at the bedside |

Three design choices do most of the safety work:

- **Structured medication tables, not prose.** Build the medication section from structured pharmacy data and show it as a table with fixed, pre-translated phrases for timing. Do not let the model rewrite doses.
- **Pre-approved phrase libraries.** Warning signs, activity advice and common instructions translated once by professionals and reviewed by clinicians, then reused.
- **Back-translation for checking.** Translate the output back to English automatically and show both to the reviewer to catch meaning changes.

> **Watch out:** Never let a model translate or rewrite numeric dosing. Generate the medication table from structured data with pre-translated labels.

### Voice and WhatsApp delivery

Many patients and caregivers prefer listening to reading. Text-to-speech in Malayalam, Hindi and other languages is now usable, and Bhashini offers speech services. A short voice note on WhatsApp explaining medicines and warning signs, alongside the printed sheet, can help families who care for elderly patients.

Keep delivery tied to the hospital record: log what was sent, when and in which language. Our guide to [WhatsApp automation for hospitals and clinics](/blogs/whatsapp-automation-for-hospitals-and-clinics) covers templates, consent and opt-outs, and our [patient engagement](/healthcare/patient-engagement) work covers follow-up journeys.

## Worked example: a cardiac discharge in Malayalam

Consider a 68-year-old patient in Kochi discharged after an angioplasty, cared for at home by a daughter who reads Malayalam comfortably and English less so. Here is how the workflow above plays out.

1. **Source data.** The HIS supplies diagnoses, the procedure note, discharge medications from the pharmacy module (with new, changed and stopped flags), follow-up appointment and wound care orders.
2. **Plain English draft.** The LLM produces a one-page summary in fixed sections: what happened, your medicines, caring for the wrist or groin site, activity, warning signs, follow-up. It is told to write at a simple reading level and to say "not in record" for anything missing.
3. **Clinical review.** The resident reviews the draft in two to three minutes, corrects anything wrong and approves. The medication table is not editable here; it comes from pharmacy data.
4. **Translation.** Free-text sections are translated to Malayalam. The medication table uses pre-translated labels: drug name, strength, morning-afternoon-night pattern, before or after food, and duration. Warning signs such as chest pain, breathlessness and bleeding from the puncture site come from the approved phrase library.
5. **Language check.** A Malayalam-speaking nurse reads the translated sheet alongside the back-translation and confirms it says the same thing.
6. **Delivery and teach-back.** The nurse goes through the sheet with the daughter, asks her to explain the medicines back, and sends a copy and a short voice note on WhatsApp.

The model is doing useful work, but every safety-critical part (doses, warning signs, approval) is either structured data, a pre-approved phrase or a human check.

## Measuring whether it works

Choose a few measures before you start:

- Time doctors spend on discharge documentation.
- Errors found during review (omissions, hallucinations, translation issues), tracked by type.
- Patient or caregiver understanding, using teach-back at discharge.
- Calls to the hospital with questions after discharge.
- Seven- and 30-day readmissions and emergency visits for relevant conditions.

### Data protection and consent

Discharge information is sensitive health data under the DPDP Act. If you use a cloud LLM or translation API, know where data is processed, whether it is retained, and whether it is used for training. Running open models such as IndicTrans2 on your own infrastructure is an option when data residency matters. Our [DPDP Act checklist for hospitals](/blogs/hospital-data-security-dpdp-act) covers consent and processor contracts.

## How to start

1. **Pick one ward and two languages.** For a Kochi hospital, perhaps general medicine in Malayalam and Hindi (for migrant workers).
2. **Build the template** with your clinicians: sections, reading level, medication table format.
3. **Create the phrase library** for timing, warning signs and common advice, translated professionally.
4. **Test on 50 past discharges.** Doctors and bilingual staff grade English and translated versions for omissions, errors and readability.
5. **Pilot with review.** Every patient version is approved before release.
6. **Measure and expand.** Add languages and wards once error rates and review time are acceptable.

At Algon we build this kind of pipeline using [natural language processing](/healthcare/natural-language-processing) on top of the hospital's own records, with review screens built into the discharge workflow.

## Mistakes to avoid

- Translating the clinician-facing summary directly instead of first creating a patient version.
- Letting the model invent advice that is not in the record.
- No bilingual review for languages where machine translation is weaker.
- Delivering only on paper to patients who cannot read the script well.
- No logging of what was sent to whom.

## Conclusion

AI discharge instructions in Indian languages can close a real gap between what doctors write and what patients understand. The evidence shows large readability gains, alongside omissions and uneven translation, and India's language infrastructure, from Bhashini to open models, is ready to build on. The safe pattern is structured data for medicines, an LLM for plain language, clinician approval, pre-approved phrases for critical instructions, and bilingual checks.

Start small, measure errors and understanding, and expand by evidence. For related patient-facing AI, see our guide to the [AI chatbot for hospitals](/blogs/ai-chatbot-for-hospitals).`,
    faq: [
      {
        q: "Can AI write discharge instructions for patients?",
        a: "AI can draft patient-friendly versions of discharge summaries. A 2024 study found GPT-4 versions dropped reading level from grade 11.0 to 6.2, but reviewers found omissions and some hallucinations, so a clinician must approve each version.",
      },
      {
        q: "Is AI translation accurate for medical instructions?",
        a: "It varies by language. A 2025 study found AI translation of discharge instructions roughly comparable to professional translation for Spanish but worse for Chinese and overall lower quality. No published studies yet cover Indian languages.",
      },
      {
        q: "What is Bhashini and how does it apply to healthcare?",
        a: "Bhashini is India's government language technology platform for translation and speech. In January 2026 the National Health Authority signed an MoU with Bhashini to add multilingual, voice-enabled AI to PM-JAY and ABDM platforms.",
      },
      {
        q: "How do I keep medication instructions safe in translation?",
        a: "Generate the medication table from structured pharmacy data and use pre-translated, clinician-reviewed phrases for timing and warnings. Do not let a language model rewrite or translate doses.",
      },
      {
        q: "Which Indian languages can AI translate?",
        a: "Open models such as AI4Bharat's IndicTrans2 support all 22 scheduled Indian languages, and Bhashini offers translation and speech services. Quality varies by language and domain, so test medical content in each language you use.",
      },
      {
        q: "Can discharge instructions be sent on WhatsApp?",
        a: "Yes, with patient consent and proper logging. Many hospitals send instructions or voice notes on WhatsApp alongside the printed sheet, using approved templates.",
      },
    ],
    cta: {
      title: "Build multilingual discharge instructions safely",
      text: "We build discharge pipelines with structured medication tables, clinician review and translation into Malayalam, Hindi and more.",
      href: "/healthcare/natural-language-processing",
    },
  },
  {
    slug: "hospital-ai-governance-framework",
    title: "Hospital AI Governance: A Practical Framework for Safe Clinical AI",
    metaTitle: "Hospital AI Governance: A Practical Framework",
    description:
      "A practical hospital AI governance framework: committee, AI inventory, risk tiers, validation, monitoring and incident reporting, aligned with ICMR, SAHI, CHAI.",
    excerpt:
      "Hospitals are adopting AI faster than they are governing it. Here is a practical framework, aligned with ICMR, India's SAHI strategy and the Joint Commission-CHAI guidance.",
    category: "Healthcare AI",
    tags: ["AI Governance", "Patient Safety", "ICMR", "Compliance"],
    keywords: [
      "hospital ai governance",
      "ai governance in healthcare",
      "responsible ai in hospitals",
      "icmr ai guidelines",
      "sahi ai strategy india",
      "ai model validation hospital",
      "ai bias audit healthcare",
      "clinical ai monitoring",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=1600&q=80",
    imageAlt: "Medical team in discussion, representing a hospital AI governance committee",
    content: `Hospital AI governance has gone from a nice-to-have to an expectation. AI now arrives through many doors: ambient scribes, radiology triage, sepsis scores, chatbots, vendor features switched on in an EMR update, and doctors using general chatbots on their phones. Without governance, a hospital cannot answer basic questions: which AI tools are we using, who approved them, how do we know they work, and what happens when they fail?

Frameworks are now available. In India, ICMR published ethical guidelines for AI in healthcare in 2023, and in February 2026 the Ministry of Health launched SAHI, a national strategy for AI in healthcare, which recommends dedicated AI units in institutions. In the US, the Joint Commission and the Coalition for Health AI (CHAI) released joint guidance on responsible AI use in September 2025.

This guide turns those documents into a practical framework a hospital of any size can run.

## What the main frameworks say

| Framework | Who | Year | Key asks of hospitals |
|---|---|---|---|
| ICMR Ethical Guidelines for AI in Biomedical Research and Healthcare | ICMR, India | 2023 | Ten ethical principles, ethics review, validation before use, accountability |
| SAHI (Strategy for AI in Healthcare for India) | MoHFW, India | Feb 2026 | AI units in institutions, defined human-AI roles, risk-proportionate validation, post-deployment monitoring |
| BODH (Benchmarking Open Data Platform for Health AI) | NHA and IIT Kanpur | Feb 2026 | Third-party benchmarking of AI models before deployment |
| Responsible Use of AI in Healthcare (RUAIH) | Joint Commission and CHAI, US | Sep 2025 | Seven elements from governance to training |

The [ICMR guidelines](https://www.icmr.gov.in/ethical-guidelines-for-application-of-artificial-intelligence-in-biomedical-research-and-healthcare) set out ten principles, including autonomy, safety and risk minimisation, data privacy, accountability and liability, and non-discrimination and fairness, and call for clinical validation before deployment.

[SAHI](https://www.medianama.com/2026/02/223-explained-sahi-bodh-ai-use-india-healthcare/) has 32 recommendations across five pillars. For institutions it recommends dedicated AI units or nodal cells to lead use-case selection, tool assessment, deployment oversight and lifecycle management; clear definitions of human and AI roles with escalation; and role-based AI training. It calls for post-deployment monitoring for performance, bias and drift, and points to the DPDP Act, NHA's Health Data Management Policy and ICMR's guidelines as the legal and ethical base.

The [Joint Commission and CHAI guidance](https://natlawreview.com/article/joint-commission-and-coalition-health-ai-release-first-its-kind-guidance) lists seven elements: AI policies and governance structures; patient privacy and transparency; data security and data use protections; ongoing quality monitoring; voluntary, blinded reporting of AI safety events; risk and bias assessment; and education and training. It is voluntary, but commentators expect it to shape future accreditation, and the Joint Commission has announced plans for follow-on playbooks and a voluntary certification.

> **Key takeaway:** Indian and US frameworks converge on the same core: a responsible group, an inventory, risk-based validation, monitoring, incident reporting and training.

## The framework: seven building blocks

### 1. An AI governance group

Form a small, multi-disciplinary group with authority. In a 100-300 bed hospital this might be the medical director (chair), a senior nurse, the quality and patient safety lead, the IT head, a data or analytics lead, a legal or compliance representative and a clinician who uses AI. Larger groups can follow SAHI's suggestion of a dedicated AI unit.

It meets monthly, approves new AI uses, reviews monitoring reports and incidents, and reports to the hospital's quality committee or board.

### 2. An AI inventory

You cannot govern what you cannot see. List every AI tool in use or in pilot, including AI features inside vendor products.

| Field | Example |
|---|---|
| Tool and vendor | Chest X-ray triage, Vendor X |
| Intended use | Prioritise suspected critical findings on the worklist |
| Users | Radiologists, night shift |
| Data used | DICOM images, order details |
| Regulatory status | CDSCO status, FDA or CE if any |
| Risk tier | High |
| Owner | Head of radiology |
| Validation date and result | Local shadow study, date |
| Monitoring | Monthly discrepancy review |

Ask department heads directly about informal use, such as staff pasting patient notes into public chatbots. That is a privacy issue under the DPDP Act and needs a clear policy, not just a ban.

### 3. Risk tiering

Not every tool needs the same scrutiny. A simple three-tier model works:

| Tier | Examples | Approval and validation |
|---|---|---|
| Low | Policy search, rostering, inventory forecasting | IT and department head approval, basic testing |
| Medium | Clinical documentation drafts, discharge summaries, coding suggestions | Governance group approval, local test set with clinician review |
| High | Diagnostic support, triage, risk scores, patient-facing clinical advice | Full review, regulatory check, shadow-mode validation, defined escalation |

SAHI treats diagnosis, triage, clinical decision-making and treatment as high-risk, which matches this split.

### 4. Validation before go-live

For medium and high tiers, require local evidence:

1. A test set from your own patients, including subgroups that matter (age, sex, language, common comorbidities).
2. Shadow-mode running where possible, with no effect on care.
3. Agreed pass criteria set before the test.
4. A bias check: does performance differ across groups?
5. A sign-off memo stored with the inventory entry.

Our guide to [evaluating clinical LLMs](/blogs/evaluating-clinical-llms-in-hospitals) covers language model testing in detail, and the [sepsis early warning guide](/blogs/ai-sepsis-early-warning-systems) shows why local validation matters for predictive models.

### 5. Monitoring after go-live

Models drift as patients, practices and data change. For each medium or high-risk tool, define:

- What is measured: accuracy samples, override rates, alert volumes, edit rates on drafts.
- How often: monthly for high risk, quarterly for medium.
- Who reviews: the tool owner, then the governance group.
- Triggers: thresholds that prompt investigation or suspension.

Vendor updates are a special risk. Require vendors to notify you before model changes and re-run your test set afterwards. In the US, devices with an authorised predetermined change control plan describe planned changes up front; see our [AI medical device regulation guide](/blogs/ai-medical-device-regulation-fda-cdsco).

### 6. Incident reporting

Add AI to your existing incident reporting system rather than building a new one. Add a category for AI-related events (wrong output, missed finding, misleading summary, privacy breach) and a field naming the tool. The Joint Commission-CHAI guidance encourages confidential, blinded reporting of AI safety events, similar to other patient safety reporting.

> **Tip:** Put a one-click "report a problem with this AI output" button in every AI interface. Most issues are spotted by frontline users, who will not fill in long forms.

### 7. Training and transparency

- **Staff:** role-based training on what each tool does, its limits, and how to override and report. SAHI recommends training scaled to decision-making authority.
- **Patients:** tell patients when AI is used in ways that affect them, such as ambient recording or AI-drafted messages, and obtain consent where needed.
- **Documentation:** keep a plain-language fact sheet for each tool.

## Vendor contracts

Governance is much easier if contracts support it. Ask for:

- Clear intended use and regulatory status.
- Validation evidence and subgroup performance.
- Advance notice of model updates.
- Access to logs and outputs for audit.
- Data processing terms consistent with the DPDP Act: purpose, retention, location, no training on your data without consent.
- Support for incident investigation.

## The data foundation

Every governance step depends on data: logs of inputs and outputs, user actions, outcomes. If your hospital systems cannot record which AI output was shown to whom and what they did, monitoring is guesswork. Building that logging into your [hospital management system](/healthcare/hospital-management-system) and AI integrations is a core part of governance, not an afterthought. Algon designs AI features with audit logs and monitoring dashboards from the start; see our [AI development services](/ai-development/ai-development-services).

## Worked example: approving an ambient scribe

Say the cardiology department asks to pilot an ambient AI scribe that listens to consultations and drafts notes. The governance group would work through it like this.

1. **Inventory entry.** Tool, vendor, intended use (draft OPD notes for doctor sign-off), users, data (consultation audio, patient context), storage location.
2. **Risk tier.** Medium: it touches clinical records, but every note is reviewed and signed by a doctor.
3. **Privacy review.** Where is audio processed and stored, and for how long? Is it used for model training? How is patient consent captured, and in which languages? Does the contract meet DPDP Act requirements?
4. **Validation plan.** Two cardiologists use it on 50 consultations, including Malayalam and mixed-language conversations. Each note is checked for hallucinations and omissions, especially medications and plans, and time per note is compared with the current method.
5. **Pass criteria.** No high-harm errors, acceptable omission rate, real time saving, and patients rarely declining consent.
6. **Go-live conditions.** Consent script, visible indicator when recording, one-click problem reporting, monthly sample review for the first six months.
7. **Review date.** Formal review after three months before expanding to other departments.

Our [AI medical scribe guide](/blogs/ai-medical-scribe-clinical-documentation) explains how these tools work and where they fail.

## A 90-day starting plan

| Weeks | Actions |
|---|---|
| 1-2 | Appoint the governance group, agree terms of reference |
| 3-5 | Build the AI inventory, including vendor features and informal use |
| 6-7 | Assign risk tiers and owners, write the AI use policy |
| 8-10 | Validate or retrospectively review the highest-risk tools |
| 11-12 | Set up monitoring reports and the incident category, run staff briefings |

## Mistakes to avoid

- A committee with no authority to pause or stop a tool.
- Governing only new purchases and ignoring AI features switched on in existing software.
- Banning public chatbots without offering a safe internal alternative.
- Validation done once, never repeated after updates.
- Monitoring reports that nobody reads.

## Conclusion

Hospital AI governance does not need a large bureaucracy. It needs a group with authority, an honest inventory, risk tiers, local validation, monitoring, incident reporting and training. ICMR's guidelines, India's SAHI strategy and the Joint Commission-CHAI guidance all point the same way, and following them now prepares a hospital for whatever accreditation and regulatory expectations follow.

Start with the inventory. Most hospitals find more AI in use than they expected. For where AI delivers value first, see our guide to [AI in hospital management](/blogs/ai-in-hospital-management).`,
    faq: [
      {
        q: "What is AI governance in a hospital?",
        a: "The policies, people and processes a hospital uses to decide which AI tools to adopt, validate them, monitor their performance, handle incidents and train staff, so AI use is safe, fair and accountable.",
      },
      {
        q: "What are the ICMR guidelines for AI in healthcare?",
        a: "ICMR's 2023 Ethical Guidelines for Application of AI in Biomedical Research and Healthcare set out ten principles, including autonomy, safety, data privacy, accountability and fairness, and call for ethics review and clinical validation before deployment.",
      },
      {
        q: "What is SAHI in Indian healthcare?",
        a: "SAHI, the Strategy for Artificial Intelligence in Healthcare for India, was launched by the Ministry of Health on 17 February 2026. It has 32 recommendations, including dedicated AI units in institutions, risk-proportionate validation and post-deployment monitoring.",
      },
      {
        q: "What is the Joint Commission and CHAI AI guidance?",
        a: "Guidance released in September 2025 on the Responsible Use of AI in Healthcare, with seven elements: governance, privacy and transparency, data security, quality monitoring, safety event reporting, risk and bias assessment, and training.",
      },
      {
        q: "Who should be on a hospital AI committee?",
        a: "Typically the medical director, nursing leadership, quality and patient safety, IT, data or analytics, legal or compliance, and frontline clinicians who use AI tools. It needs authority to approve, pause or stop tools.",
      },
      {
        q: "How do hospitals monitor AI after deployment?",
        a: "By sampling outputs for accuracy, tracking overrides, alert volumes and edit rates, reviewing incidents, re-testing after vendor updates, and setting thresholds that trigger investigation or suspension.",
      },
    ],
    cta: {
      title: "Put AI governance on a solid data foundation",
      text: "We build AI features with audit logs, monitoring dashboards and incident hooks so your governance group has real data to work with.",
      href: "/ai-development/ai-development-services",
    },
  },
  {
    slug: "wearables-cgm-remote-monitoring-ai",
    title: "Wearables, CGM and AI for Remote Monitoring: What Hospitals Can Use",
    metaTitle: "Wearables, CGM and AI Remote Monitoring for Hospitals",
    description:
      "Wearables, CGMs and AI for remote patient monitoring in 2026: OTC glucose sensors, FDA wellness rules, smartwatch alerts, ward wearables and how to start.",
    excerpt:
      "Continuous glucose monitors are over the counter, smartwatches flag hypertension, and ward wearables feed AI models. Here is what is real and how a hospital can use it.",
    category: "Healthcare IT",
    tags: ["Wearables", "CGM", "Remote Monitoring", "Healthcare AI"],
    keywords: [
      "wearables remote patient monitoring",
      "continuous glucose monitoring ai",
      "remote patient monitoring india",
      "cgm for hospitals",
      "smartwatch hypertension alert",
      "ai remote monitoring",
      "wearable vital signs monitoring",
      "over the counter cgm",
    ],
    date: "2026-11-06",
    author: "ai",
    image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=1600&q=80",
    imageAlt: "Person checking a smartwatch on their wrist, representing wearables for remote patient monitoring",
    content: `Wearables and continuous glucose monitors have changed quickly. In the US, CGMs are now sold without a prescription, smartwatches carry FDA-cleared hypertension notifications, and in January 2026 the FDA loosened its rules for wellness wearables. In hospitals, chest patches and wrist sensors stream vital signs to AI models that try to spot deterioration hours before it is obvious.

For hospitals and clinics, the question is practical: which of these data streams can improve care, and what does it take to use them without drowning staff in alerts? This guide covers what is new in 2025-2026, what the evidence says, and how to design a remote monitoring programme that works in India.

The short version: start with a clear clinical question, a defined patient group and a team that will act on the data. The device is the easy part.

## What changed in 2024-2026

- **Over-the-counter CGMs.** In March 2024 the FDA cleared [Dexcom's Stelo](https://businesswire.com/news/home/20240305044213/en/5609239/Stelo-by-Dexcom-First-Glucose-Biosensor-to-be-Cleared-by-FDA-as-Over-the-Counter) as the first glucose biosensor sold without a prescription, and in June 2024 Abbott received clearance for its Lingo and Libre Rio over-the-counter systems.
- **AI features on CGM apps.** Dexcom has added generative AI features to Stelo, including AI-assisted food logging and daily insights, with further updates announced in February 2026. Oura added glucose tracking with Stelo pairing in 2025.
- **Smartwatch hypertension alerts.** Apple's hypertension notification feature was cleared by the FDA in September 2025.
- **FDA wellness and CDS updates.** On 6 January 2026 the FDA revised its general wellness guidance to cover more non-invasive wearables that estimate values such as blood pressure, oxygen saturation or glucose, provided outputs are framed for wellness rather than clinical use, according to [Foley's analysis](https://www.foley.com/insights/publications/2026/01/digital-health-policy-fda-relaxes-restrictions-over-wearables-and-ai-decision-ma/). Commentators linked the change to a 2025 FDA warning letter to WHOOP over an uncleared blood pressure feature.
- **AI on ward wearables.** Northwell Health researchers reported in Nature Communications in November 2025 that an AI model using data from clinical wearables flagged at-risk inpatients an average of about 17 hours before deterioration.

## Consumer versus clinical devices

This is the most important distinction for a hospital.

| Device type | Examples | Accuracy and claims | Hospital use |
|---|---|---|---|
| Consumer wellness wearables | Fitness bands, smartwatches (general features) | Wellness claims; not for diagnosis | Engagement, activity, sleep trends |
| Cleared consumer features | Smartwatch ECG or hypertension notifications | Specific cleared claims with known limits | Prompts to see a doctor, not diagnosis |
| OTC CGMs | Stelo, Lingo | Glucose data for non-insulin users | Lifestyle programmes, prediabetes |
| Prescription CGMs | Libre, Dexcom G-series | Clinical glucose management | Diabetes care, insulin titration |
| Clinical wearables | Chest patches, medical-grade wrist sensors | Cleared vital-sign monitoring | Ward monitoring, post-discharge, hospital at home |

Do not build clinical decisions on wellness data. Use it for engagement and prompts; use cleared clinical devices for monitoring that drives care.

### Reading smartwatch alerts correctly

Apple's hypertension feature illustrates the limits well. According to the validation data summarised by the [American Academy of Family Physicians](https://www.aafp.org/pubs/afp/afp-community-blog/entry/smartwatch-screening-for-hypertension.html), the feature had a sensitivity of 41.2% and a specificity of 92.3%. In plain terms, most people with undiagnosed hypertension will not get an alert, and a small share of people without it will.

For clinics this means:

- An alert is a reason to measure blood pressure properly, not a diagnosis.
- No alert does not mean normal blood pressure. Keep routine screening.
- Expect patients to arrive with smartwatch data. Have a simple protocol for it.

> **Watch out:** Low-sensitivity consumer alerts can create false reassurance. Make sure patients and staff know a silent watch is not a clean bill of health.

## CGMs in clinical practice

CGMs give a continuous glucose profile instead of occasional finger-stick readings. Metrics such as time in range, glucose variability and patterns around meals or overnight give doctors far more to work with.

Practical uses for Indian hospitals and diabetes clinics:

- **Diabetes clinics:** 10-14 day sensor wear before a review visit, then adjust treatment based on the pattern.
- **Insulin initiation and titration:** fewer missed hypoglycaemia episodes.
- **Gestational diabetes:** closer monitoring where clinically indicated.
- **Inpatients:** some hospitals use CGMs on wards to reduce finger sticks; check device labelling and local protocols for inpatient use.
- **Lifestyle and prediabetes programmes:** OTC-style sensors combined with coaching.

The AI layer is mostly pattern detection and summarisation: highlighting nocturnal lows, post-meal spikes or adherence gaps, and drafting a summary for the doctor. Keep dosing decisions with clinicians.

## Ward wearables and AI deterioration models

Ward patients typically get vital signs every four to eight hours. Continuous wearables fill the gaps, and AI models look for trends.

Evidence is promising but still maturing. The Northwell study is a model development and validation study, not a trial of patient outcomes. Randomised trials of continuous ward monitoring with alerting are under way, including a UK trial in post-operative patients that completed recruitment in December 2025. Meanwhile the lesson from sepsis AI applies: alerts only help if they reach someone who acts, and false alarms are a real cost. Our guide to [AI sepsis early warning systems](/blogs/ai-sepsis-early-warning-systems) covers alert design in detail.

## Designing a remote monitoring programme

| Element | Questions to answer |
|---|---|
| Clinical goal | What outcome are we trying to change: readmissions, hypoglycaemia, early deterioration? |
| Patient group | Who qualifies, and who does not? |
| Devices | Cleared for this use? Patient can wear and charge it? |
| Data flow | Device to app to vendor cloud to our system: how and how often? |
| Thresholds | What triggers review? Who set them? |
| Response team | Who watches, during which hours, and what do they do? |
| Escalation | When does a nurse call the patient, a doctor review, or the patient come in? |
| Documentation | Where are readings, alerts and actions recorded? |
| Consent and privacy | What has the patient agreed to? Where is data stored? |
| End point | When does monitoring stop? |

The response team is where most programmes struggle. A nurse-led monitoring desk working defined hours, with clear escalation to doctors, is more sustainable than sending alerts to busy ward staff.

## Integration and data

Most device vendors provide their own app and cloud, and many offer APIs. For a hospital, the goal is to bring the relevant data into the patient's record, not to make clinicians log into five portals.

A practical architecture:

1. **Vendor APIs or device gateways** pull readings at agreed intervals.
2. **An integration service** maps readings to the patient (UHID, ABHA where linked) and normalises units.
3. **Rules or AI models** compute summaries and flag readings needing review.
4. **A monitoring dashboard** shows the nurse desk a prioritised list.
5. **The HIS or EMR** stores summaries, alerts and actions, with FHIR Observation resources a natural fit for vitals and glucose.

Our [HL7 FHIR integration guide](/blogs/hl7-fhir-integration-guide) explains Observation resources, and our [telemedicine software guide](/blogs/telemedicine-software-development) covers the video and messaging side. Algon builds this kind of [healthcare integration](/healthcare/healthcare-integration) and dashboard layer for hospitals.

> **Tip:** Store daily summaries in the record, not every raw reading. Clinicians need trends and exceptions; raw streams belong in a data store for analytics and audit.

## Indian considerations

- **Cost.** Sensors are a recurring cost, often paid out of pocket. Programmes must show clear value to patients.
- **Connectivity and phones.** Many devices depend on a smartphone app. Check whether elderly patients have, and can use, a compatible phone, or whether a caregiver will.
- **Language.** Instructions and alerts in Malayalam, Hindi or other local languages improve adherence. See our guide to [AI discharge instructions in Indian languages](/blogs/ai-discharge-instructions-indian-languages).
- **Regulation.** Wearables that measure or interpret clinical values may be medical devices under CDSCO rules. India's guidance excludes general wellness apps, but clinical claims change that.
- **Privacy.** Continuous health data is personal data under the DPDP Act and deserves extra care; consent should be specific and data flows documented.

### Costs

Indicative cost drivers for a hospital programme:

- Devices or sensors, often recurring.
- Vendor platform or API fees.
- Integration and dashboard development.
- Monitoring staff time, the largest ongoing cost.
- Patient onboarding and support.

How these add up depends mostly on programme length and monitoring hours. A two-week CGM review before a diabetes clinic visit is a small, bounded cost. A 24x7 monitoring desk for post-discharge heart failure patients is a staffed service with salaries, shift cover and escalation rotas. Decide which model you are building before you price devices.

## How to start

1. **Pick one programme** with a clear outcome, such as post-discharge monitoring for heart failure patients or CGM-guided review for poorly controlled diabetes.
2. **Choose cleared devices** suited to that use and your patients.
3. **Define thresholds and escalation** with clinicians before enrolling anyone.
4. **Staff a monitoring desk** with set hours and backup.
5. **Integrate summaries into the record** so doctors see data at the next visit.
6. **Measure outcomes** for 3-6 months against a comparison group, then decide whether to scale.

Our [patient engagement](/healthcare/patient-engagement) work covers onboarding and reminders that keep patients wearing and charging devices.

## Mistakes to avoid

- Buying devices before defining who will watch the data and when.
- Sending raw alerts to ward phones with no triage, creating alarm fatigue within weeks.
- Treating wellness readings as clinical measurements.
- Enrolling patients indefinitely with no end point or review.
- Ignoring device adherence: a sensor that is not worn or charged produces silence, which can look like stability.
- Keeping data in the vendor portal only, so doctors never see it at the next visit.

> **Key takeaway:** Remote monitoring is a staffed clinical service supported by devices, not a device purchase. Budget and plan for the people first.

## Conclusion

Wearables, CGMs and AI give hospitals more data about patients between visits and between nursing rounds than ever before. In 2026 the technology is accessible: OTC glucose sensors, cleared smartwatch features, clinical-grade ward wearables and AI models that read trends. The evidence is strongest for CGM in diabetes care and still building for AI-driven ward monitoring.

The programmes that work start with a clinical goal, use cleared devices for clinical decisions, bring data into the record, and staff a team to act on it. Start with one patient group and measure.`,
    faq: [
      {
        q: "What is remote patient monitoring with wearables?",
        a: "Using devices such as CGMs, chest patches, blood pressure cuffs and smartwatches to collect health data outside regular visits or between nursing rounds, with a care team reviewing trends and alerts and acting when needed.",
      },
      {
        q: "Are over-the-counter CGMs accurate enough for diabetes care?",
        a: "OTC CGMs such as Dexcom Stelo and Abbott Lingo are intended mainly for people not using insulin. Patients on insulin or with complex diabetes should use prescription CGMs under clinical supervision.",
      },
      {
        q: "Can a smartwatch detect high blood pressure?",
        a: "Apple's FDA-cleared hypertension notification had 41.2% sensitivity and 92.3% specificity in validation. An alert should prompt proper blood pressure measurement; no alert does not rule out hypertension.",
      },
      {
        q: "What changed in FDA rules for wearables in 2026?",
        a: "In January 2026 the FDA updated its general wellness guidance to cover more non-invasive wearables that estimate values such as blood pressure or glucose, as long as outputs are framed for wellness and not for specific clinical use.",
      },
      {
        q: "Can AI predict deterioration from ward wearables?",
        a: "Research is promising. A Northwell Health study reported an AI model flagging at-risk inpatients about 17 hours before deterioration on average, but randomised trials of patient outcomes are still under way.",
      },
      {
        q: "How do hospitals integrate wearable data into records?",
        a: "Through vendor APIs or gateways feeding an integration service that maps data to the patient, computes summaries and alerts, and stores results in the HIS or EMR, often as FHIR Observation resources.",
      },
    ],
    cta: {
      title: "Bring wearable data into your hospital record",
      text: "We integrate CGMs and wearables with your HIS, build monitoring dashboards and design alert workflows your team can sustain.",
      href: "/healthcare/healthcare-integration",
    },
  },
]
export default posts
