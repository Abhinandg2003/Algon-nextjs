// Batch 4 healthcare infrastructure and engineering posts: healthcare DevOps pipeline, HIPAA AWS architecture, Mirth Connect alternatives, healthcare modernization guide, offshore healthcare development from India
const posts = [
  // PURPOSE: A CTO or hospital IT head searching "healthcare devops" or "hipaa ci/cd" who needs to know what to build, not what DevOps is; gives a Security Rule safeguard to pipeline stage to evidence table with eCFR citations, release gates, expand-and-contract hospital releases, DPDP Rule 6 overlap and the true status of the proposed Security Rule changes, which generic vendor posts omit or misstate.
  {
    slug: "devops-in-healthcare-hipaa-pipeline",
    title: "Healthcare DevOps: A HIPAA-Ready CI/CD Pipeline, Control by Control",
    metaTitle: "Healthcare DevOps: HIPAA-Ready CI/CD Pipeline Guide",
    description:
      "Healthcare DevOps for a HIPAA-ready CI/CD pipeline: each Security Rule safeguard mapped to a pipeline stage, a control and the evidence an auditor can pull.",
    excerpt:
      "HIPAA requires no particular pipeline, but a pipeline is the cheapest place to produce proof. A control-by-control map of safeguards, release gates, synthetic test data and hospital release windows.",
    category: "Healthcare IT",
    tags: ["Healthcare DevOps", "HIPAA", "CI/CD", "DevSecOps", "Compliance"],
    keywords: [
      "healthcare devops",
      "devops in healthcare",
      "hipaa compliant ci/cd",
      "healthcare devsecops",
      "hipaa ci cd pipeline",
      "devops for healthcare software teams",
      "synthetic test data healthcare",
      "hipaa audit evidence automation",
    ],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1600&q=80",
    imageAlt: "Lines of source code on a dark editor screen, representing code moving through a controlled build and release pipeline",
    content: `HIPAA does not require any particular CI/CD pipeline, tool or "HIPAA-certified" DevOps stack. The Security Rule is deliberately flexible about methods: 45 CFR 164.306(b) lets a covered entity or business associate use any security measures that implement the standards reasonably and appropriately. What it is not flexible about is the outcome. You must be able to show that access is controlled, activity is logged, data is protected from improper change, and systems can be recovered.

A pipeline is where change, access and evidence meet, so it is also the cheapest place to produce proof. This guide maps each [Security Rule technical safeguard](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312) to a pipeline stage, a control and the artefact an auditor or customer security team can pull without a meeting. It is written for CTOs, engineering leads and hospital IT heads who ship software that touches patient data in the US, India, the UAE and the UK.

## What HIPAA asks of a healthcare DevOps pipeline

**Healthcare DevOps** is the practice of building, testing, releasing and running software that handles patient data through an automated, reviewable pipeline, so every change is traceable and reversible and the system stays available to clinicians while it changes.

In practice HIPAA asks five things of that pipeline: a documented risk analysis, access that is controlled and attributable to a person, audit trails, protection against improper alteration and interception of data, and a tested way to recover. It does not ask for more, and it does not issue certificates. There is no HIPAA certification for a pipeline, a tool or a cloud platform; compliance is something you demonstrate, as our [HIPAA compliant app development](/blogs/hipaa-compliant-app-development) checklist explains.

## The control map: safeguard, pipeline stage, evidence

Citations are to the current eCFR text of 45 CFR Part 164, checked on 1 December 2026.

| Safeguard (45 CFR) | Pipeline stage | Control | Evidence to keep |
|---|---|---|---|
| Risk analysis and risk management, 164.308(a)(1)(ii)(A) and (B) | Plan | Threat-model changes that touch PHI flows, authentication or storage; link risks to tickets | Risk register entries linked to pull requests |
| Unique user identification and person authentication, 164.312(a)(2)(i) and (d) | Source and CI access | Single sign-on with MFA for every repository and pipeline user; no shared deploy accounts | Identity provider user export, repository audit log |
| Information access management, 164.308(a)(4) | Deploy | The pipeline assumes a narrow deploy role with short-lived credentials; people hold no standing production write access | Role policy, credential issue log |
| Emergency access, 164.312(a)(2)(ii) | Operate | A time-boxed break-glass role that alerts a named owner when used | Break-glass log with post-use review |
| Integrity, 164.312(c) | Build | Protected branches, required reviews, signed build artefacts, checksummed database migrations | Review records, signature check in the deploy log |
| Transmission security and encryption, 164.312(e) and (a)(2)(iv) | Test and deploy | Infrastructure policy checks fail the build if storage or databases are unencrypted or TLS is optional | Policy check report per release |
| Audit controls, 164.312(b), and activity review, 164.308(a)(1)(ii)(D) | Run | Tamper-evident audit logs for PHI reads and writes, plus a scheduled review job | Log integrity validation output, review sign-offs |
| Contingency plan: backup, disaster recovery, testing, 164.308(a)(7) | Operate | Automated backups and a scheduled restore test into an isolated environment | Restore job log with timings |
| Documentation kept for 6 years, 164.316(b)(2)(i) | All stages | Pipeline logs and approvals exported to retention storage | Retention policy and a sample retrieval |

Several of these specifications are addressable in the rule, including automatic logoff, encryption and the integrity mechanism. Addressable does not mean optional: you assess each one, implement it if reasonable and appropriate, and document your reasoning if you choose an equivalent measure instead.

> **Key takeaway:** Decide the artefact first. For every row, name what an auditor or a customer's security team will ask to see, then make the pipeline produce it on every release.

## Keep PHI out of development and test

The cheapest control is not having PHI where developers work. Use synthetic data by default. [Synthea](https://synthetichealth.github.io/synthea/) is an open-source generator of synthetic patient records, with encounters, medications and allergies, that exports FHIR, C-CDA and CSV, so you can seed a test database without touching a real patient.

Masked copies of production are a trap. HIPAA treats data as de-identified only if it meets 45 CFR 164.514(b): either an expert determines that the risk of identifying anyone is very small, or 18 listed identifiers are removed and you have no actual knowledge that what remains could identify a person. The list includes names, all date elements except year, telephone numbers and medical record numbers. A test database with scrambled names but real admission dates and record numbers is still PHI, and so are the logs it produces. The same discipline pays off in India, where the DPDP Act covers any digital personal data you process, test copies included.

Three habits make this stick:

- Write contract tests for every HL7 or FHIR message you send or receive, using invented patients.
- When a bug only reproduces on real data, reproduce it in the production environment through the break-glass path rather than copying data out.
- Scan non-production logs and error trackers for patterns such as record numbers, phone numbers and national ID numbers.

## Gates that should block a release

This is a starting policy. Tune the thresholds to your own risk analysis.

| Gate | Stage | Blocks the release when | Advisory only when |
|---|---|---|---|
| Secret scanning | Commit and CI | Any credential, key or token appears in the change | Never advisory; rotate the secret |
| Dependency and image scanning | CI | A critical flaw with a known fix, or one on a known-exploited list, sits in a component that handles PHI | Medium and low findings with an owner and a date |
| Static analysis | CI | New injection, hard-coded credential or unsafe deserialisation findings | Style and low-severity findings |
| Infrastructure policy check | CI | Unencrypted storage or database, public bucket, open admin port, or a resource outside the approved region | Cost tagging gaps |
| Migration test | Staging | A migration fails on a copy of the schema with synthetic data, or has no tested rollback | Never advisory |
| Integration contract tests | Staging | An HL7 or FHIR message to lab, pharmacy, payer or ABDM fails validation | Warnings on optional fields |
| Review and signature | Deploy | A production-path change lacks the required approval, or the artefact signature cannot be verified | Never advisory |

> **Tip:** Start with four gates: secret scanning, a critical-vulnerability check, an infrastructure encryption check and required review on production paths. They catch most of the damage for the least friction.

## Releasing to a hospital that never closes

A hospital cannot pause for a release, so choose release windows by workload rather than habit. Ask each department head for their quiet hours and write them into a release calendar: outpatient registration, discharge and billing peaks, and month-end runs differ by hospital. A change ships only when the calendar allows it.

Database changes are where releases hurt. The safe technique is expand and contract, described as [parallel change](https://martinfowler.com/bliki/ParallelChange.html): add the new structure beside the old one, move users across, and remove the old structure only when nothing depends on it. Suppose a single mobile number field must become a primary and an alternate phone number:

1. Expand: add the two new columns, deploy code that writes to both the old and new fields, and keep reading the old one.
2. Migrate: backfill the new columns in batches outside peak hours, then switch reads to the new columns behind a feature flag.
3. Contract: after a full business cycle, such as a month-end, with nothing reading the old field, drop it in a later release.

Steps one and two can be undone by flipping a flag or redeploying the previous version. Only step three cannot, which is why it waits. Release to one department or branch first, watch error rates and one clinical sanity measure such as orders saved per hour, then widen. Keep paper and read-only downtime procedures ready, as covered in our [hospital ransomware protection](/blogs/hospital-ransomware-protection-lessons) lessons.

> **Watch out:** A rollback that has never been rehearsed is a hope, not a control. Rehearse it on staging for every release that changes the database.

## Secrets, deploy access and break-glass

- **No long-lived cloud keys in CI.** Use short-lived credentials issued through OpenID Connect, which GitHub documents for AWS, so a leaked pipeline log cannot hand out permanent access.
- **Secrets in a secrets manager,** read by the application at start-up, rotated on a schedule and whenever someone with access leaves.
- **Read-only by default for people.** Production write access is requested, time-boxed and attached to a ticket.
- **Break-glass is the emergency access procedure made testable.** The rule requires an emergency access procedure for obtaining ePHI during an emergency (164.312(a)(2)(ii)). Implement it as a role that expires after a set time, alerts a named owner and is reviewed the next working day.
- **Remove access fast.** Run a quarterly access review and remove leavers within a day.

## One evidence set for HIPAA, DPDP and customer audits

India's [DPDP Rules, 2025](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025) ask for similar things in Rule 6: encryption, obfuscation, masking or virtual tokens; access control; logs, monitoring and review; backups for continued processing; one year of log retention; and security terms in the contract with any processor. Most of the Rules, Rule 6 included, take effect 18 months after publication on 13 November 2025, which is around 13 May 2027. MeitY consulted in January 2026 on shortening that period, and we found no notified change as of 1 December 2026, so check the Gazette.

| Artefact the pipeline keeps | HIPAA | DPDP Rules 2025 |
|---|---|---|
| Access and audit logs, reviewed on a schedule | 164.312(b), 164.308(a)(1)(ii)(D) | Rule 6(1)(c): logs, monitoring and review |
| Log and data retention policy | 164.316(b)(2)(i): 6 years for documentation | Rule 6(1)(e): retain logs and personal data for one year |
| Encryption checks per release | 164.312(a)(2)(iv), (e)(2)(ii) | Rule 6(1)(a): encryption, masking or tokens |
| Access reviews and role policies | 164.308(a)(3) and (4) | Rule 6(1)(b): control access to computer resources |
| Backup and timed restore test | 164.308(a)(7) | Rule 6(1)(d): continued processing, such as backups |
| Processor contract with security terms | 164.308(b), 164.314(a) | Rule 6(1)(f): contract with the Data Processor |

SOC 2 and ISO 27001 auditors typically sample the same kinds of records, so map by artefact, not by standard. For UAE workloads add one gate: resources may only be created in the approved UAE region, because the Health Data Law restricts storing or processing health data abroad (see [health data residency in India and the UAE](/blogs/health-data-residency-india-uae-cloud) and our [DPDP Act checklist for hospitals](/blogs/hospital-data-security-dpdp-act)). For the AWS side of these controls and what they cost, see our [HIPAA compliant AWS architecture](/blogs/hipaa-compliant-aws-architecture) reference build.

## What the proposed Security Rule changes would add

As of 1 December 2026 this is still a proposal. HHS published the notice of proposed rulemaking on 6 January 2025 (90 FR 898). The latest [Unified Agenda entry](https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=0945-AA22) for RIN 0945-AA22 lists it under Long-Term Actions, with final action in July 2027. Agenda dates are targets, and the current rule stays in force. If a source calls the overhaul final, it is wrong.

If it is finalised as proposed, the NPRM text would remove the split between required and addressable specifications and require multi-factor authentication with limited exceptions, a written technology asset inventory and network map, vulnerability scans at least every six months, penetration testing at least every 12 months, and written procedures to restore critical systems within 72 hours. A pipeline can prepare cheaply: generate the asset inventory from infrastructure code, schedule scans as a recurring job and time a restore drill.

## Working with Algon on healthcare DevOps

We set up and run the environments, pipelines and monitoring behind hospital and health-tech software, on AWS, Google Cloud, Azure or private hosting where data must stay with you. An engagement starts with a review of what runs today, covering servers, access, backups, release habits and costs, and fixes the biggest risks first: untested backups, shared logins and missing monitoring. Then we build the pipeline in GitHub Actions or GitLab CI, with separate environments, staged releases and a rollback you have seen work.

Every alert, backup and release has a named owner on your side and ours, and releases are timed around clinic hours, rounds and billing peaks that you agree with your team. Cloud accounts, repositories and keys are created in your name. Our team in Kochi overlaps with UAE and US working hours for go-lives and support. We design for HIPAA-aligned handling for US clients and for India's DPDP Act, and we confirm exactly which standards apply during planning. Our [DevOps in healthcare](/healthcare/devops-in-healthcare) page describes the service, and [AWS and cloud](/product-engineering/aws-and-cloud) covers the infrastructure side.

## What to do next

1. List your last five production releases and note who approved each, what was tested and what you could not prove afterwards. Those gaps are your backlog.
2. Replace any test database that contains real patient data with synthetic data this quarter.
3. Add the four cheapest gates first: secret scanning, a critical-vulnerability check, an infrastructure encryption check and required review on production paths.
4. Time one backup restore into an isolated environment and write the elapsed time down. That number is your baseline against a 72-hour target.
5. Agree a quiet-hours calendar with each department head and publish it.`,
    faq: [
      {
        q: "Does HIPAA require a specific CI/CD pipeline or a HIPAA-certified DevOps tool?",
        a: "No. The Security Rule is flexible about methods and issues no certification for pipelines, tools or cloud platforms. It requires outcomes such as unique user identification, audit controls, integrity protection, transmission security and a tested contingency plan, and your pipeline is how you show them.",
      },
      {
        q: "How do you keep PHI out of development and test environments?",
        a: "Use synthetic data generated by a tool such as Synthea or your own seed scripts, and write contract tests with invented patients. Data is only de-identified under HIPAA if it meets 45 CFR 164.514(b), so a masked production copy with real dates and record numbers is still PHI. Reproduce real-data bugs through a logged break-glass path in production.",
      },
      {
        q: "Which scan failures should block a release in a healthcare pipeline?",
        a: "Block on exposed secrets, critical vulnerabilities with a known fix in components that handle PHI, unencrypted storage or databases, resources outside the approved region, failed migration tests and unsigned or unreviewed production changes. Keep low-severity findings advisory with an owner and a date so the gates stay credible.",
      },
      {
        q: "How do you generate audit evidence from one pipeline for HIPAA, DPDP and SOC 2?",
        a: "Decide the artefacts first: access logs, review records, encryption and policy check results, restore test logs and processor contracts. Each one answers a HIPAA safeguard and the matching DPDP Rule 6 duty, and auditors for other standards typically sample the same records. Export them to retention storage on every release.",
      },
      {
        q: "How can a 24x7 hospital system release without downtime?",
        a: "Agree quiet hours with each department, use expand-and-contract database changes so old and new code both work during the transition, release to one department or site first and keep a rehearsed rollback. Only the final step, removing the old structure, is irreversible, so it waits for a full business cycle.",
      },
      {
        q: "Who is liable when an outsourced DevOps team runs the pipeline?",
        a: "Both sides have duties. A DevOps provider that touches PHI is a business associate, or a subcontractor of one, and the Security Rule requires a written contract in which it agrees to comply and to report incidents, including breaches (45 CFR 164.308(b) and 164.314(a)). The client still owns its own risk analysis, so the BAA does not transfer that duty.",
      },
    ],
    cta: {
      title: "Get your release process reviewed against HIPAA and DPDP",
      text: "Tell us how you release and run your systems today. We review it, show you the gaps to close first, and build the pipeline in stages around your clinic hours.",
      href: "/healthcare/devops-in-healthcare",
    },
  },
  // PURPOSE: A CTO or founder searching "hipaa compliant aws" or "aws hipaa eligible services" who needs a buildable reference design rather than "AWS is HIPAA compliant"; gives a PHI path with eligible services verified against AWS's 16 Nov 2026 list, a table of what the BAA does not cover, UAE and India region notes, and a monthly cost computed line by line from AWS's own price files in three regions, none of which the top results show.
  {
    slug: "hipaa-compliant-aws-architecture",
    title: "HIPAA Compliant AWS Architecture: Reference Build, BAA Gaps and Cost",
    metaTitle: "HIPAA Compliant AWS Architecture: Build, BAA Gaps, Cost",
    description:
      "HIPAA compliant AWS architecture for a three-tier app: PHI path, eligible services, what the AWS BAA does not cover, and monthly cost in the US, India and UAE.",
    excerpt:
      "No AWS account is HIPAA compliant by itself. A reference build, the gaps the BAA leaves, regional notes for India and the UAE, and a worked monthly cost from AWS's own price list.",
    category: "Healthcare IT",
    tags: ["AWS", "HIPAA", "Cloud Architecture", "BAA", "Data Residency"],
    keywords: [
      "hipaa compliant aws",
      "hipaa compliant aws architecture",
      "aws hipaa eligible services",
      "aws hipaa baa",
      "hipaa compliant cloud architecture",
      "aws hipaa compliance checklist",
      "hipaa compliant hosting",
      "aws mumbai uae region hipaa",
    ],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80",
    imageAlt: "Earth at night from orbit with glowing city lights, representing cloud regions and the choice of where patient data is hosted",
    content: `No AWS service, account or region is "HIPAA compliant" on its own. AWS says there is no HIPAA certification for a cloud provider. What you get is a business associate addendum (BAA), a list of HIPAA eligible services, and a shared responsibility model in which configuration, access control and logging stay with you. A HIPAA compliant AWS architecture is therefore a design: the BAA accepted, PHI only in eligible services, everything encrypted, access limited to named roles, activity logged, and backups you have actually restored.

This guide gives a reference build for a three-tier app, the gaps the BAA leaves open, notes for the India and UAE regions, and a monthly cost computed from AWS's own price list. One result is worth knowing up front: in the sample build, the controls layer is about 42 percent of the monthly bill, not a rounding error.

## What HIPAA compliant AWS means

**HIPAA compliant AWS** means an AWS environment where a covered entity or business associate has accepted AWS's BAA, processes PHI only in HIPAA eligible services, and configures those services to meet the Security Rule: encryption, access control, audit logging and recoverability.

AWS's [HIPAA Eligible Services Reference](https://aws.amazon.com/compliance/hipaa-eligible-services-reference/), last updated 16 November 2026 when we checked it on 1 December 2026, is the authoritative list. AWS's own guidance is that you may use any service in an account designated as a HIPAA account, but should process, store and transmit PHI only in eligible services. The AWS Well-Architected [Healthcare Industry Lens](https://docs.aws.amazon.com/wellarchitected/latest/healthcare-industry-lens/data-protection.html) adds that the BAA requires PHI to be encrypted at rest and in transit, and recommends designating specific accounts as health-data accounts.

One warning about sources. The older AWS whitepaper "Architecting for HIPAA Security and Compliance on AWS" now carries an [archived notice](https://docs.aws.amazon.com/whitepapers/latest/architecting-hipaa-security-and-compliance-on-aws/architecting-hipaa-security-and-compliance-on-aws.html) pointing readers to the eligible services reference. Many blog posts still quote it.

## Five decisions before you build

1. **Accept the BAA once, for the organisation.** In AWS Artifact, the management account of an AWS Organizations organisation can [accept the agreement for all accounts](https://docs.aws.amazon.com/artifact/latest/ug/accept-org-agreement.html), existing and future, provided the organisation has all features enabled. Per-account acceptance still exists, but it can leave newly created accounts uncovered.
2. **Give PHI its own account.** Put PHI workloads in one or more dedicated accounts under their own organisational unit, with logging and security tooling in separate accounts. The Healthcare Industry Lens recommends this segmentation because it makes least privilege easier to enforce.
3. **Choose regions first, then lock them.** Use service control policies, or the Control Tower Region deny guardrail, so nobody can create resources outside the approved regions.
4. **Keep PHI out of names, tags, object keys and log lines.** This is our design convention rather than an AWS rule, but identifiers leak most often through exactly these places.
5. **Decide the evidence trail up front.** CloudTrail with log file integrity validation, AWS Config rules, and a restore test you schedule rather than remember.

## The reference architecture

The PHI path in this build is: browser, then AWS WAF, then an Application Load Balancer terminating TLS, then a Fargate task in a private subnet, then RDS or S3 over private networking. PHI should appear nowhere else: not in CDN caches, queue names, tags or logs.

| Layer | AWS services | What it does | HIPAA safeguard it supports |
|---|---|---|---|
| Edge | Route 53, AWS WAF, optional CloudFront | DNS, request filtering, TLS entry | Transmission security, 164.312(e) |
| Load balancing | Application Load Balancer, ACM certificates | TLS termination and HTTP to HTTPS redirect | 164.312(e)(2)(ii) |
| Application tier | ECS on Fargate in private subnets, images in ECR | Runs containers with no public IP | Access control, 164.312(a)(1) |
| Data tier | RDS PostgreSQL Multi-AZ, S3 | Encrypted with customer-managed KMS keys, no public endpoint | 164.312(a)(2)(iv), 164.308(a)(7) |
| Private networking | VPC, VPC endpoints for S3, ECR, KMS, Secrets Manager and CloudWatch Logs | Keeps service traffic off the public internet path | 164.312(e) |
| Keys and secrets | KMS, Secrets Manager | Keys per data class, secrets out of code | 164.312(a)(2)(iv) |
| Identity | IAM Identity Center, CI roles through OpenID Connect | MFA, no long-lived keys | Authentication, 164.312(d) |
| Logging and detection | CloudTrail, CloudWatch Logs, GuardDuty, Config | Who did what, threat signals, configuration drift | Audit controls, 164.312(b) |
| Recovery | RDS automated backups, AWS Backup, S3 versioning | Point-in-time restore, separate copies | Contingency plan, 164.308(a)(7) |

Every service in this table appears in the eligible services reference as of its 16 November 2026 update (checked 1 December 2026). The footnotes beside each service matter, and the next section covers them.

## What the AWS BAA does not cover

> **Watch out:** The BAA is a contract, not a control. It makes AWS responsible for its half of the shared responsibility model. The Security Rule duty to configure, monitor and prove stays with you.

| Gap | Example | What to do |
|---|---|---|
| Services not on the list | Amazon Lightsail is not in the reference as of 16 November 2026 | Check the reference before using any service for PHI. AWS says unlisted services may sit in a HIPAA account only if they do not process or store ePHI |
| Excluded features of listed services | CloudFront Embedded Points of Presence; the voice and WhatsApp channels of Amazon Pinpoint and End User Messaging; Fargate only on ECS and EKS; RDS only for the SQL Server, MySQL, Oracle, PostgreSQL, Db2 and MariaDB engines | Read the footnote beside each service, every time |
| Third-party tools in the PHI path | Error tracking, APM, support chat, SMS and email providers, analytics SDKs | Each needs its own BAA or must never see PHI. AWS's BAA covers AWS only |
| Accounts that are not covered | A member account created outside the organisation agreement | Accept at organisation level and block account creation outside it |
| Your own configuration | Public bucket, open security group, unencrypted snapshot copy | Config rules, reviewed. AWS states customers must configure services consistent with HIPAA |
| PHI in metadata and logs | Patient names in S3 keys, tags or logged query strings | Naming rules, log scrubbing and tests that fail on patterns |
| Data location | A backup copy in another country | Decide copies per region and per law before enabling replication |

AWS Config offers a sample conformance pack mapped to the HIPAA Security Rule, but AWS's own page is explicit that conformance packs are sample templates "not designed to fully ensure compliance" and that you are responsible for assessing whether your use meets legal requirements. Use it as a drift detector, not a certificate.

## Region notes for India and the UAE

HIPAA has no data-localisation rule, so a US workload can run in any region that offers the services you need. Mumbai (ap-south-1), Hyderabad (ap-south-2) and the UAE (me-central-1) each have three Availability Zones, and Hyderabad and the UAE region must be enabled in your account before use, according to [AWS's Regions documentation](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html). Mumbai does not need opt-in.

The UAE has a stricter constraint. Federal Law No. 2 of 2019 provides that health data about services provided in the UAE may not be stored, processed or transferred outside the country except in cases the health authorities set, listed in Ministerial Resolution No. 51 of 2021 (our [residency guide](/blogs/health-data-residency-india-uae-cloud) covers the detail). AWS lists a single UAE region, so a cross-region disaster recovery copy would leave the country. Design recovery inside the region: Multi-AZ databases, and backup copies in a separate account in the same region. Take legal advice on any exception you plan to rely on.

India permits transfers abroad by default under the DPDP Act, but hospital, insurer and government contracts often require Indian hosting, and Mumbai and Hyderabad make that straightforward. Service availability differs by region, so check each service you add, especially newer ones, against AWS's regional services list. All the services in the cost model below have price listings in N. Virginia, Mumbai and the UAE.

## What the sample build costs per month

The three columns are N. Virginia (us-east-1), Mumbai (ap-south-1) and the UAE (me-central-1). Inputs: 730 hours a month; two Fargate tasks of 1 vCPU and 2 GB on x86; one Application Load Balancer averaging 1 capacity unit; RDS PostgreSQL db.t4g.medium Multi-AZ with 100 GB of gp3 storage; 500 GB in S3 Standard; four customer-managed KMS keys and 1 million requests; five secrets; one WAF web ACL with five rules and 10 million requests; five interface VPC endpoints (ECR API, ECR Docker, KMS, Secrets Manager, CloudWatch Logs) in two Availability Zones, with the S3 gateway endpoint, which has no hourly charge, left out; 30 GB of CloudWatch logs ingested a month and 360 GB stored (12 months); 1,500 Config configuration items and 10,000 rule evaluations; GuardDuty analysing 1 million CloudTrail events and 20 GB of flow and DNS logs. Prices are on-demand list prices from the AWS Price List files, published between 30 October and 30 November 2026 and checked on 1 December 2026.

| Line (USD per month) | N. Virginia | Mumbai | UAE |
|---|---|---|---|
| Load balancer | 22.27 | 23.29 | 27.14 |
| ECS Fargate | 72.08 | 75.73 | 93.73 |
| RDS PostgreSQL, Multi-AZ, 100 GB | 117.17 | 148.11 | 138.86 |
| S3, 500 GB | 11.50 | 12.50 | 12.50 |
| Application subtotal | 223.02 | 259.63 | 272.23 |
| KMS and Secrets Manager | 9.00 | 9.00 | 9.00 |
| WAF | 16.00 | 16.00 | 16.00 |
| VPC interface endpoints | 73.00 | 94.90 | 88.33 |
| CloudWatch Logs | 25.80 | 30.90 | 30.78 |
| Config | 14.50 | 14.50 | 14.50 |
| GuardDuty | 24.00 | 26.40 | 30.00 |
| Controls subtotal | 162.30 | 191.70 | 188.61 |
| Total, USD | 385.32 | 451.33 | 460.84 |
| Total, INR at about Rs 94 per USD | about Rs 36,200 | about Rs 42,400 | about Rs 43,300 |
| Total, AED at about 3.67 per USD | about AED 1,414 | about AED 1,656 | about AED 1,691 |

What the numbers say:

- Controls are 42.1 percent of the N. Virginia total, 42.5 percent in Mumbai and 40.9 percent in the UAE. Budget for them from day one.
- The same build costs 17 percent more in Mumbai and about 20 percent more in the UAE region than in N. Virginia.
- VPC endpoints are the largest control line. They keep service traffic on AWS's private network. A NAT gateway is the alternative, and it is not in this table, so price it before you compare.
- Fargate on ARM is cheaper in the same price files: 57.67, 42.41 and 74.99 USD against 72.08, 75.73 and 93.73, if your images build for ARM.

Excluded: data transfer, NAT gateways, a support plan, tax, reserved or savings plan discounts, third-party tools, a staging environment and any second-region copy. The Rs and AED figures use approximate rates.

> **Key takeaway:** Price the controls, not just the compute. In this build they are 41 to 43 percent of the monthly bill in every region, and they are the part a quote often leaves out.

## Logs, evidence and restore tests

CloudTrail log file integrity validation uses SHA-256 hashing and signed hourly digest files, so you can show that a log file was not modified or deleted after delivery. Keep CloudTrail and audit logs in a separate account's bucket with deletion controls. HIPAA's contingency plan requires a data backup plan, a disaster recovery plan and an emergency mode operation plan (164.308(a)(7)); testing is addressable. The proposed Security Rule update would add written procedures to restore critical systems within 72 hours, and it is still a proposal, as our [HIPAA pipeline guide](/blogs/devops-in-healthcare-hipaa-pipeline) explains. Whatever the rule says, schedule a quarterly restore into an isolated environment, time it and keep the log.

## How Algon builds HIPAA-ready AWS environments

We design, build and run AWS environments for hospital systems and health-tech products, and we choose the region before anything else is built: an Indian hospital in Mumbai or Hyderabad, a UAE clinic in the UAE region, a US product wherever its customers' contracts allow. Environments are written as code, with separate development, staging and production, automatic deployments, monitoring, backups and a tested restore before go-live.

Every part, from hosting and backups to access and the monthly bill review, has a named owner on your side and ours. Accounts, repositories and keys are created in your name, so the BAA relationship and the access controls are yours from the first day. We build in short cycles you can see, and reuse proven building blocks from earlier deployments instead of starting from zero. Our team in Kochi overlaps with UAE and US working hours for go-lives and support, and we confirm which standards apply, HIPAA, DPDP or the UAE rules, during planning. See [AWS and cloud services](/product-engineering/aws-and-cloud) and [DevOps in healthcare](/healthcare/devops-in-healthcare), or the wider cloud trade-offs in our [cloud vs on-premise hospital system](/blogs/cloud-vs-on-premise-hospital-management-system) comparison.

## What to do next

1. Accept the BAA at organisation level from the management account, then list every account that will hold PHI.
2. Check each service you plan to use against the eligible services reference, footnotes included, and write the result down.
3. Pick regions and lock them with service control policies or Control Tower guardrails.
4. Price your own build with the line items above, controls layer included, before you quote the project.
5. Schedule the first restore test this quarter and record how long it takes.`,
    faq: [
      {
        q: "Is AWS HIPAA compliant?",
        a: "AWS says there is no HIPAA certification for a cloud provider. It signs a BAA, publishes a list of HIPAA eligible services and operates under a shared responsibility model. Whether your workload is compliant depends on how you configure those services and run them.",
      },
      {
        q: "Which AWS services are HIPAA eligible?",
        a: "AWS publishes the list in its HIPAA Eligible Services Reference, which was last updated on 16 November 2026 when checked. It includes EC2, ECS, Fargate, EKS, Lambda, RDS for listed engines, S3, KMS, CloudTrail, CloudWatch, GuardDuty, Config, WAF and Bedrock, while Amazon Lightsail is not listed. Read the footnotes, because some services exclude specific features.",
      },
      {
        q: "How do I sign the AWS BAA?",
        a: "Accept it in AWS Artifact. If you use AWS Organizations with all features enabled, the management account can accept the agreement for every existing and future member account. Then designate the accounts that will hold PHI and use only eligible services for it.",
      },
      {
        q: "Do I need a separate AWS account for PHI?",
        a: "AWS's BAA is built around accounts you designate as HIPAA accounts, and the Healthcare Industry Lens recommends dedicated health-data accounts. In practice a separate PHI account makes least privilege, logging and region control much easier to enforce and to demonstrate.",
      },
      {
        q: "Can I keep patient data in AWS Mumbai, Hyderabad or the UAE region?",
        a: "Yes for HIPAA workloads, since the rule has no localisation requirement. Mumbai needs no opt-in, while Hyderabad and the UAE region must be enabled first. For UAE health data, design disaster recovery inside the UAE region because the Health Data Law restricts storing or processing outside the country except where the authorities allow.",
      },
      {
        q: "How much does a HIPAA-ready AWS setup cost per month?",
        a: "For the sample three-tier build in this guide, list prices come to about USD 385 in N. Virginia, USD 451 in Mumbai and USD 461 in the UAE region, with roughly 41 to 43 percent of that being security and logging controls. Your figure depends on sizing, data transfer, discounts and extra environments, so price your own design.",
      },
    ],
    cta: {
      title: "Plan a HIPAA-ready AWS environment",
      text: "Share your workload, your markets and where your data must live. We design the account structure, regions and controls, and give you a costed build before anything is deployed.",
      href: "/product-engineering/aws-and-cloud",
    },
  },
  // PURPOSE: A hospital IT head or health-tech CTO running Mirth Connect who searches "mirth connect alternatives" after the licence change and needs to know whether staying on 4.5.2 is safe and where to move; gives dated primary-source facts (NextGen policy, CISA ICSMA-26-253-01, KEV, OIE and BridgeLink release notes), a six-option table, an OIE vs BridgeLink comparison and an eight-step migration runbook, which vendor-written comparisons cannot offer neutrally.
  {
    slug: "mirth-connect-alternatives-open-source",
    title: "Mirth Connect Alternatives After 4.5.2: Forks, Engines, Migration",
    metaTitle: "Mirth Connect Alternatives After 4.5.2: Options Compared",
    description:
      "Mirth Connect alternatives after 4.5.2: compare staying put, Open Integration Engine, BridgeLink, commercial engines and FHIR-native options, with a runbook.",
    excerpt:
      "Mirth Connect 4.5.2 is the last open-source release and NextGen no longer patches it. Six options compared on licence, fixes and effort, plus an eight-step migration runbook.",
    category: "Healthcare IT",
    tags: ["Mirth Connect", "Interface Engine", "HL7", "Open Source", "Healthcare Integration"],
    keywords: [
      "mirth connect alternatives",
      "mirth connect open source alternative",
      "mirth connect license change",
      "open integration engine",
      "bridgelink vs open integration engine",
      "hl7 interface engine comparison",
      "mirth connect 4.5.2 end of life",
      "replace interface engine hospital",
    ],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1600&q=80",
    imageAlt: "Patch panel with numbered network ports and cables, representing interface connections between hospital systems",
    content: `Mirth Connect is no longer open source from version 4.6. NextGen Healthcare [announced on 19 March 2025](https://www.nextgen.com/blog/industry-news/a-new-era-for-mirth-connect-by-nextgen-healthcare) that it was moving to a single commercial, proprietary licence, and 4.5.2 is the last open-source release. Your realistic choices are to pay NextGen, to move to one of two community forks that continue the 4.5 code under the Mozilla Public License 2.0 (Open Integration Engine or BridgeLink), to buy a different commercial engine, or to replace some interfaces with FHIR-native services.

Staying put is now the option with a published security cost. In September 2026 CISA listed three flaws in Mirth Connect versions up to 4.7.1, and NextGen says it does not patch anything at 4.5.2 or below. This guide compares the six options on licence, who ships fixes, effort and cost model, then gives a migration runbook for a hospital or health-tech team. All facts were checked on 1 December 2026.

## What changed, and when

| Date | Event | Source |
|---|---|---|
| 19 Mar 2025 | NextGen announces a single commercial, proprietary licence starting with Mirth Connect 4.6 | NextGen blog |
| 13 Jun 2025 | Open Integration Engine (OIE) publishes 4.5.2 Technical Preview 1, "functionally identical" to Mirth Connect 4.5.2 and described as a drop-in replacement | OIE GitHub release notes |
| 21 Jul 2025 | Innovar Healthcare releases BridgeLink 4.5.4 | BridgeLink GitHub releases |
| 7 Sep 2026 | OIE enters incubation at the Eclipse Foundation as Eclipse Open Integration Engine | OIE website |
| 10 Sep 2026 | CISA publishes advisory ICSMA-26-253-01 on three Mirth Connect flaws | CISA |
| 16 Sep 2026 | BridgeLink 26.6.1 ships security fixes | BridgeLink GitHub releases |
| 17 Sep 2026 | NextGen's repository security policy, last updated on this date, states that 4.5.2 and lower are end-of-life, with no patches | NextGen GitHub |
| 1 Oct 2026 | BridgeLink 26.9.0 released | BridgeLink GitHub releases |
| 21 Oct 2026 | OIE 4.7.0 released with fixes for the same three CVEs | OIE GitHub release notes |

## Is it safe to keep running Mirth Connect 4.5.2?

Not without compensating controls, and no patch will come from NextGen. CISA's [advisory ICSMA-26-253-01](https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-253-01), released on 10 September 2026, covers Mirth Connect up to and including 4.7.1. It lists a SQL injection in the Database Connector API (CVE-2026-82583) and two XML external entity flaws, one in the XSLT transformer step (CVE-2026-78224) and one in XML batch processing (CVE-2026-82578). CVSS v3.1 base scores are 8.3 for the SQL injection, 8.2 for the XSLT flaw and 7.5 for the batch flaw. The SQL injection needs an authenticated user and, per the advisory, could expose stored credentials for connected systems, allow arbitrary file writes and cause denial of service. CISA reported no known public exploitation of these three at publication. NextGen's fix is version 4.7.2 or later from its customer portal.

NextGen's repository [security policy](https://github.com/nextgenhealthcare/connect/blob/development/SECURITY.md) states that open-source versions 4.5.2 and lower are end-of-life, and that NextGen does not evaluate, backport, patch or issue advisories for them. The forks did patch. BridgeLink's 26.9.0 notes say their fixes answer the CISA advisory and first shipped in 26.6.1 on 16 September 2026, and OIE's 4.7.0 notes list fixes for the same three CVE IDs plus 45 CVEs in bundled components.

This is not the first time. CVE-2023-43208, an unauthenticated remote code execution flaw fixed in 4.4.1, was added to CISA's Known Exploited Vulnerabilities catalogue on 20 May 2024, and the catalogue marks it as used in ransomware campaigns. An integration engine sits between systems that hold patient data and often stores credentials for them, so it is a high-value target.

> **Watch out:** If you must stay on 4.5.2 for a few months, treat it as a formally accepted risk. Remove any internet exposure, restrict the administrator API to a management network or VPN, delete unused users, rotate the credentials stored in channels, forward logs to monitoring and write down an exit date. CISA's own advice is to minimise network exposure of affected systems.

## Six options compared

The two forks are [Open Integration Engine](https://projects.eclipse.org/projects/technology.oie), an Eclipse Foundation project in incubation, and [BridgeLink](https://github.com/Innovar-Healthcare/BridgeLink/releases) from Innovar Healthcare. Prices and release dates below are what we could verify on 1 December 2026.

| Option | Licence | Who ships security fixes | Effort to move | Cost model | Fits when |
|---|---|---|---|---|---|
| 1. Stay on Mirth 4.5.2 | Mozilla Public License 2.0 | Nobody: NextGen says 4.5.2 and lower get no patches | None | Free, plus the risk | A short bridge, behind strict network controls, with a dated exit plan |
| 2. Mirth Connect 4.6 or later from NextGen | Commercial, proprietary (Enterprise, Gold and Platinum tiers) | NextGen; the CISA flaws are fixed in 4.7.2 and later | Low: same product, new licence | Subscription; no price on the NextGen pages we checked | You want one vendor with a contract, or rely on its extensions |
| 3. Open Integration Engine | Mozilla Public License 2.0 | Community project under the Eclipse Foundation (incubating); 4.7.0 on 21 Oct 2026 | Low: began as a drop-in for 4.5.2; run in parallel first | Free; paid support from vendors listed on the OIE site | You want neutral governance and mostly standard channels |
| 4. BridgeLink (Innovar Healthcare) | Mozilla Public License 2.0 for the core repository | Innovar; 26.9.0 on 1 Oct 2026 | Low to medium: newer Java and Jetty, stricter defaults | Free engine; commercial editions and support from Innovar, prices not published in what we checked | You want one company accountable for the fork |
| 5. Another commercial engine (Rhapsody, Cloverleaf, Iguana) | Proprietary | The vendor | High: channels are rebuilt in a different tool | Quote-based; we found no public list price | You are standardising across a hospital group and want enterprise tooling |
| 6. FHIR-native services (HAPI FHIR, Medplum, Apache Camel with a queue) | Apache-2.0 for each project | Your team and the project communities | High: you build and run it | Engineering time rather than licences | New work is mostly FHIR or REST and you have engineers to own it |

NextGen sells some capabilities as separate extensions, and its pages name SSL Manager, Channel History and a Cures Extension. List every extension your channels depend on before you choose, and check whether the fork you pick has an equivalent.

## OIE or BridgeLink: how to choose

| Criterion | Open Integration Engine | BridgeLink |
|---|---|---|
| Steward | Eclipse Foundation project in incubation, community-run | Innovar Healthcare, a company |
| Licence | Mozilla Public License 2.0 | Mozilla Public License 2.0 for the core repository; check each add-on's own terms |
| Starting point | 4.5.2 code, unchanged in the first release | Fork of the 4.5 line, then 4.5.4, 4.6.x and year.month releases 26.3 to 26.9 |
| Latest release checked | 4.7.0, 21 Oct 2026 | 26.9.0, 1 Oct 2026, with an installer update on 27 Oct 2026 |
| Java | Check each release's notes | Accepts Java 17 to 21; 21 recommended; built-in Derby database needs 21 from 26.6.1 |
| Support | Commercial support vendors listed on the OIE site | Innovar sells editions and support |
| Change risk | Closest to what you run today | Jetty 12 upgrade in 26.3.0 and stricter defaults; the 26.9.0 notes list 14 items to check before upgrading |

A decision rule that holds up:

- **Choose OIE** if neutral governance matters to your procurement, your channels are standard HL7 v2, and you will either run it yourself or buy support from a listed partner.
- **Choose BridgeLink** if you want one company to hold the contract, the support and the roadmap, and you accept a release line that is moving away from Mirth.
- **Stay with NextGen** if you depend on its extensions or need its contractual service levels.
- **Choose another engine** if you are consolidating many sites onto one tool and have the budget to rebuild channels.
- **Choose FHIR-native** when most new integrations are FHIR or REST and the HL7 v2 estate is small.

## A migration runbook in eight steps

1. **Inventory.** Export every channel, code template library, global script, alert, user and extension. Record each channel's connectors, message volume and trading partners, plus the Java version and database in use.
2. **Classify.** Mark each channel as standard (HL7 v2 over MLLP, file, database reader, HTTP), custom (Java in transformers or custom libraries) or extension-dependent. Custom and extension-dependent channels take most of the effort.
3. **Choose the target and read its compatibility notes.** Check the Java version and any removed or stricter behaviour. BridgeLink's 26.9.0 notes, for example, say that older CDA and HL7 v3 feeds carrying external DTD references now fail the XSLT step.
4. **Stand up a parallel environment with test data.** Import the channels, run a corpus of sample messages through both engines and compare acknowledgements and output messages field by field.
5. **Shadow production.** Let the new engine receive a copy of live traffic while its outbound connections point at test sinks, so nothing reaches downstream systems twice. Compare output for two weeks, including a month-end if billing feeds are involved.
6. **Cut over by trading partner, not all at once.** Move one feed at a time, for example lab, then radiology, then pharmacy, each with a rollback to the old engine that you have rehearsed.
7. **Harden.** Remove default credentials, restrict the administrator API, forward logs, and alert on failed channels and queue depth.
8. **Decommission.** Retire the old engine after a defined quiet period, keep its configuration export for your retention period and remove its network access.

> **Tip:** Build the replay corpus from invented patients. A message set is only useful if it is safe to share with a consultant, and live HL7 is not.

## When a FHIR-native replacement beats another engine

Do not rewrite hundreds of working channels for fashion. But if most of your new integrations are FHIR or REST, such as payer APIs, ABDM exchanges and patient apps, you may not need another HL7 v2 engine for them. HAPI FHIR, Medplum and Apache Camel are all Apache-2.0 licensed according to their repositories, and they give you components rather than a finished engine.

The trade is that you own the queues, retries, mapping, monitoring and replay that an engine gives you out of the box. Choose this route when the legacy HL7 v2 estate is small or shrinking, you have engineers who will own it, and you can write down the failure modes in advance. Keep an engine when you have many analysers, labs and departmental systems speaking HL7 v2 over MLLP, because that is the job engines are built for. Our [HL7 and FHIR integration guide](/blogs/hl7-fhir-integration-guide) and [interoperability standards](/blogs/healthcare-interoperability-standards) overview explain where each standard fits.

## How Algon handles interface-engine migrations

We connect hospital and health-tech systems with HL7, FHIR and ABDM-ready interfaces, and we recommend, interface by interface, whether to keep connecting it, rebuild it or retire it. We start by mapping what runs today: which systems talk, which data moves and who owns each link. Each connection gets a defined owner, a log of what moved and an alert when something fails.

We build interfaces against test data first, run old and new in parallel until the team relying on a feed trusts the new one, and hand over documentation of every data flow with a named support contact for when a vendor changes something. Code and accounts are in your name, work runs in short cycles you can inspect, and our Kochi team overlaps with UAE and US hours for cut-overs. Where connecting is cheaper than replacing, we say so. See [healthcare integration](/healthcare/healthcare-integration) for the service, our [EHR integration guide](/blogs/ehr-integration-guide) for the vendor side, and [migrating from legacy hospital software](/blogs/migrating-from-legacy-hospital-software) when the system being replaced is the hospital system itself.

## What to do next

1. Find out which Mirth version and extensions each instance runs, and who can reach its administrator port.
2. If any instance is on 4.5.2 or earlier, close internet exposure now and set a dated exit plan.
3. Count the channels and classify them as standard, custom or extension-dependent. That count decides whether a fork or a rebuild is realistic.
4. Ask NextGen, Innovar and an OIE support partner for written quotes against the same channel list.
5. Build the replay corpus with invented patients and run the first channel in shadow mode.`,
    faq: [
      {
        q: "Is Mirth Connect still open source?",
        a: "Not from version 4.6. NextGen Healthcare announced on 19 March 2025 that it was moving to a single commercial, proprietary licence, and 4.5.2 is the last open-source release. Community forks under the Mozilla Public License 2.0 continue the open-source line.",
      },
      {
        q: "What are the best open-source alternatives to Mirth Connect?",
        a: "The closest are Open Integration Engine, an Eclipse Foundation incubating project that began as a drop-in for 4.5.2, and BridgeLink from Innovar Healthcare. For FHIR-first work, HAPI FHIR, Medplum and Apache Camel are Apache-2.0 building blocks rather than finished engines.",
      },
      {
        q: "Is it safe to keep running Mirth Connect 4.5.2?",
        a: "It carries real risk. NextGen says it does not patch 4.5.2 or below, and CISA advisory ICSMA-26-253-01 lists three flaws in versions up to 4.7.1, including an authenticated SQL injection that could expose stored credentials. If you must stay temporarily, remove internet exposure, restrict the admin API and set an exit date.",
      },
      {
        q: "What is the difference between BridgeLink and Open Integration Engine?",
        a: "Both are Mozilla Public License 2.0 forks of Mirth Connect. OIE is a community project in incubation at the Eclipse Foundation, while BridgeLink is led by Innovar Healthcare, which sells editions and support. BridgeLink has moved to Java 17 or later and Jetty 12 with stricter defaults, while OIE began as an unchanged 4.5.2.",
      },
      {
        q: "How do I migrate Mirth channels to another engine without downtime?",
        a: "Export and classify the channels, stand up the new engine in parallel and replay sample messages through both. Then shadow live traffic with outbound connections pointed at test sinks, compare output for a couple of weeks and cut over one trading partner at a time with a rehearsed rollback.",
      },
      {
        q: "How do I replace a legacy interface engine in a hospital?",
        a: "Treat it as an inventory and parallel-run project, not a rewrite. Map every system and data flow, decide per interface whether to move, rebuild or retire it, build against test data, and run old and new side by side until each owning team signs off. Hospitals with many analysers and departmental systems usually keep an engine rather than going fully FHIR-native.",
      },
    ],
    cta: {
      title: "Plan your interface engine migration",
      text: "Send us your channel list and where Mirth runs today. We map what moves where, tell you which interfaces to move, rebuild or retire, and plan a parallel run before anything cuts over.",
      href: "/healthcare/healthcare-integration",
    },
  },
  // PURPOSE: A hospital owner or CTO with an ageing HIS who searches "healthcare software modernization" and is stuck on replace vs rewrite vs wrap; gives a weighted two-axis scoring method with a fully worked six-module example, platform end-of-support dates from Microsoft, a module order and numeric parallel-run exit criteria, where the top results offer only unsourced statistics and generic strategy lists.
  {
    slug: "healthcare-software-modernization-decision-guide",
    title: "Healthcare Software Modernization: Replace, Wrap or Retire, Per Module",
    metaTitle: "Healthcare Software Modernization: A Decision Guide",
    description:
      "Healthcare software modernization by module: a weighted pressure and risk score, a worked six-module example, move order and parallel-run exit criteria.",
    excerpt:
      "Do not decide for the whole system at once. Score each hospital module for pressure to change and risk of changing, then sort it into replace, strangle in stages, wrap or retire.",
    category: "Healthcare IT",
    tags: ["Application Modernization", "Legacy Systems", "Hospital IT", "Strangler Pattern"],
    keywords: [
      "healthcare software modernization",
      "legacy healthcare systems modernization",
      "modernize legacy healthcare applications",
      "legacy hospital software replacement",
      "strangler pattern healthcare",
      "build vs buy vs modernize",
      "hospital system modernization roadmap",
    ],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=1600&q=80",
    imageAlt: "Circuit board with coloured wires being reworked by hand, representing rewiring a legacy system one part at a time",
    content: `Modernize a healthcare system by module, not as one decision. Score each module twice, once for how much pressure there is to change it and once for how risky it is to touch, and the two scores sort it into four outcomes: replace now, strangle in stages behind a wrapper, retain and wrap, or retire. This guide gives the scoring method, a worked example for six hospital modules, the order to move them in and numeric exit criteria for the parallel run.

It is written for hospital owners, CTOs and IT heads in India, the UAE and the US who run an ageing hospital information system, and for health-tech teams with a legacy product. It complements our general guides to [legacy application modernization](/blogs/legacy-application-modernization-guide) and [replacing hospital software without downtime](/blogs/migrating-from-legacy-hospital-software) by supplying the part both leave open: how to decide, module by module.

## Fix the forced dates and the stack first

Some deadlines are not module decisions. They apply to the whole stack, and they come first.

- **Platform support.** Microsoft's [SQL Server 2016 lifecycle page](https://learn.microsoft.com/en-us/lifecycle/products/sql-server-2016) shows extended support ending in mid-July 2026, with paid Extended Security Updates starting the same day and running to July 2029. For Windows Server 2012 R2, [extended support](https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2012-r2) ended in October 2023, and the last year of paid Extended Security Updates listed ended in mid-October 2026. Without paid updates, a system on SQL Server 2016 now receives no security fixes, and the paid programme listed for Windows Server 2012 R2 has ended.
- **Auditability.** Can the system record which user accessed which patient record, and keep that log for a year? India's [DPDP Rule 6](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025) requires logs, monitoring and one-year retention, with most of the Rules in force around 13 May 2027, and HIPAA's audit controls standard (45 CFR 164.312(b)) applies to US data today. A system that cannot log access fails this gate however it scores below.
- **Reachability.** Can you reach the source code or the database? If not, the options narrow sharply, as the buy, build or wrap section below explains.

If the stack is the problem and the application is fine, a replatform or rehost may come first. AWS's [migration guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html) defines rehost as moving an application without changes and replatform as moving it with some optimisation, and recommends modernising after the move for large migrations. That buys time. It does not fix a workflow.

> **Key takeaway:** Platform end-of-life and missing access logs are pass or fail gates for the whole system. Module scoring decides what happens next, not whether to act.

## The scoring method: pressure versus risk

Score each module from 1 to 5 on every criterion, multiply by the weight, add up and divide by 100. Pressure measures how badly the module needs to change. Risk measures how dangerous the change is. A score of 3.5 or more counts as high on either axis.

| Axis | Criterion | Weight | 1 means | 5 means |
|---|---|---|---|---|
| Pressure | Compliance and security gap | 30 | Meets audit, consent and access needs | Cannot log access or meet ABDM, HIPAA or DPDP expectations |
| Pressure | Rate of change in rules | 25 | Rules rarely change | Tariffs, payer or TPA rules change monthly |
| Pressure | Integration pain | 25 | Connected through standard interfaces | Staff re-key data between systems |
| Pressure | Reporting and data access | 20 | Data is easy to query | Data is trapped and reports are built by hand |
| Risk | Consequence of an error | 30 | Inconvenience | Patient harm or large financial loss |
| Risk | Hidden or undocumented rules | 25 | Documented and tested | Logic lives in code and habits |
| Risk | Connected systems and devices | 20 | One or two | Many analysers, payers and modules depend on it |
| Risk | History to migrate | 15 | Little, easily archived | Years of records under legal retention |
| Risk | Downtime tolerance | 10 | Can wait a day | Used around the clock |

The weights and the 3.5 line are starting values. Change them if your hospital differs, but write the changes down before you score so the result is not reverse-engineered. Then read the outcome from the two scores:

| Pressure | Risk | Outcome | What it means |
|---|---|---|---|
| High | Low | Replace now | Buy or build a new module and migrate its data. First wave |
| High | High | Strangle in stages | Put a wrapper in front, move one function at a time with a parallel run. Second wave |
| Low | High | Retain and wrap | Leave it, connect it through an interface layer, monitor it, and revisit when pressure rises |
| Low | Low | Retain or retire | Keep it if it is used. AWS's guidance treats no inbound connection for 90 days as a retire signal |

## A worked example: six modules of a 150-bed hospital

Take a hypothetical 150-bed hospital whose HIS is over a decade old. The scores below are illustrative inputs, not benchmarks, and the arithmetic is the point. Pressure scores are listed in the order compliance, rate of change, integration, reporting. Risk scores are listed in the order consequence, hidden rules, connected systems, history, downtime.

| Module | Pressure scores | Pressure | Risk scores | Risk | Outcome |
|---|---|---|---|---|---|
| Patient portal and booking | 3-4-5-3 | 3.75 | 1-2-2-1-1 | 1.45 | Replace now |
| Reports and MIS | 3-5-3-5 | 3.90 | 2-3-4-3-1 | 2.70 | Replace now |
| Billing and TPA claims | 3-5-4-5 | 4.15 | 4-5-3-5-2 | 4.00 | Strangle in stages |
| Registration and ADT | 5-3-4-3 | 3.85 | 4-3-5-5-5 | 4.20 | Strangle in stages |
| Pharmacy | 4-2-3-3 | 3.05 | 5-3-3-3-5 | 3.80 | Retain and wrap |
| Lab and analyser interfaces | 3-2-5-3 | 3.25 | 5-2-5-4-5 | 4.10 | Retain and wrap |

For billing, pressure is (30 x 3 + 25 x 5 + 25 x 4 + 20 x 5) / 100 = 4.15 and risk is (30 x 4 + 25 x 5 + 20 x 3 + 15 x 5 + 10 x 2) / 100 = 4.00. Both are high, so billing needs a wrapper and a staged move.

Portal and reports are quick wins: strong pressure, little that can go wrong. Billing and registration are under pressure and can hurt if they go wrong, so they get the wrapper. Pharmacy and lab score lower on pressure and high on risk. Their pain is mostly integration, so connect them to the new world through an interface layer instead of replacing them. That is how lab machines and PACS are usually connected, and the choice of engine is covered in our [Mirth Connect alternatives](/blogs/mirth-connect-alternatives-open-source) guide.

> **Watch out:** Scores are for arguing with, not for hiding behind. If a result surprises the clinical lead, re-score together and write down why. The reasoning is the deliverable, and it is what you will want when a stage is questioned later.

## Buy, build or wrap: the test for each module

- **Buy** (AWS calls it repurchase) when a product meets every must-have on your list as shipped, exposes an API or standard interface, and lets you export your data in a documented format when you leave. Check that last point before you sign. It is your exit.
- **Build** when the module carries rules that differentiate you, such as your tariff and TPA logic or a specialty workflow, and no product fits without the same amount of customisation. Our [custom vs off-the-shelf hospital software](/blogs/custom-vs-off-the-shelf-hospital-software) guide covers the trade-off.
- **Wrap** when the module is high risk and low pressure, or when it must keep running while its replacement is built. The wrapper is an API or interface layer plus monitoring, not a rewrite.
- **Retire** modules with no inbound use. AWS's guidance uses no inbound connection for the last 90 days as one signal.

One more test is access. Microsoft's guidance on the [strangler fig pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig) says it can be unsuitable when requests to the back end cannot be intercepted, when you cannot access the source code or another integration point you can change, such as the database, or when the system is small and simple to replace. If you cannot reach the database or code of a legacy HIS, strangling is off the table and the choice becomes a planned replacement with a data migration project. A small clinic is usually in that second group: see [HMS for small hospitals and nursing homes](/blogs/hms-for-small-hospitals-and-nursing-homes).

## The order to move modules

The rule is edges first, core last, and within an outcome the lowest risk first. Microsoft's pattern puts a facade, a proxy, in front of the old system that routes each request to the old or the new system, and an anti-corruption layer translates between the two so the new design is not forced to copy legacy behaviour. For the example hospital the order is:

1. Integration gateway and a read replica of the legacy data. This is the layer later modules sit behind, and no clinical function moves yet.
2. Patient portal and booking. Lowest risk (1.45) and the biggest gap between pressure and risk (3.75 minus 1.45 is 2.30).
3. Reports and MIS on the replicated data, so you can measure billing leakage and turnaround before and after the later moves.
4. Billing and TPA claims (risk 4.00), once its rules have been written down using what step 3 exposed.
5. Registration and ADT (risk 4.20), last of the replaced modules because every other module keys off the patient identity.
6. Pharmacy and lab stay wrapped. Revisit them when their pressure scores reach 3.5.

For data, extract one domain at a time. Microsoft's example loads the domain's history into a new database, keeps it in sync with change data capture, validates consistency before cutover, and notes that rollback stays possible until the legacy tables and synchronisation are removed. Treat removing legacy objects as a deliberate final step for each domain.

## Parallel-run exit criteria

Exit criteria that exist only as a feeling lead to endless parallel runs. Write them as numbers before the run starts, and give each a named owner who signs. The thresholds below are examples to adapt, not standards.

| Module | Example exit criterion | Evidence | Who signs |
|---|---|---|---|
| Portal and booking | Every portal booking appears in the legacy schedule within the agreed delay for four consecutive weeks, with no lost bookings | Reconciliation report, support ticket log | Front office head |
| Reports and MIS | Totals match the legacy reports for two consecutive month-ends, with every difference explained | Side-by-side report pack | Finance head |
| Billing and TPA claims | 100 percent of invoices in an agreed sample match the legacy amounts for one full billing cycle, and rejected claims are no higher than the legacy baseline | Invoice comparison, TPA rejection log | Billing manager |
| Registration and ADT | Duplicate-record rate no higher than the legacy baseline, and ABHA or Emirates ID capture works on every registration channel | Duplicate report, test cases | Medical records head |
| Every module | Rollback rehearsed and zero unresolved severity-one defects | Rehearsal log, defect list | Project owner |

## Working with Algon on healthcare modernization

We modernize hospital and clinic software in stages, so the hospital keeps running while the new system takes over. We start with an audit of what the current system does, who relies on it and which rules live only in people's heads, and we agree the stages, the order and the cost with you before any build starts. Each stage has a named owner on your side and ours.

The new module is built alongside the old one, data is cleaned, migrated and reconciled, connections to lab, accounting, payment and partner systems are rewired, and the two run in parallel until the team that owns that work signs off. Then the next stage begins, and the old system is retired last. We work in short cycles you see early, build on proven building blocks from earlier hospital deployments, including a [hospital operating system of 50+ modules built in three months](/work/hospital-os-patient-records-opd) for a specialty mental-health hospital in Kerala, and put code and accounts in your name. Our Kochi team overlaps with UAE and US hours for cut-overs. See [application modernization](/product-engineering/application-modernization) for the service and [healthcare integration](/healthcare/healthcare-integration) for the interfaces.

## What to do next

1. Run the two gates, platform support dates and access logging, for every system you operate.
2. List the modules, usually 8 to 15, and score pressure and risk with the people who use them. Argue about the scores, not the labels.
3. Pick the first wave: modules with high pressure and low risk, and put an interface layer in front of the legacy system.
4. Write exit criteria with numbers and a named signer before any parallel run starts.
5. Before you shortlist a vendor, ask for a sample data export and an API description.`,
    faq: [
      {
        q: "How do I decide whether to modernize, replace or rebuild a legacy hospital system?",
        a: "Decide per module, not for the whole system. Score each module for pressure to change and risk of changing it, then replace the high-pressure, low-risk modules first, strangle the high-pressure, high-risk ones in stages behind a wrapper, and leave low-pressure, high-risk modules wrapped. First check the pass or fail gates: platform support and access logging.",
      },
      {
        q: "Which hospital module should be replaced first?",
        a: "Start at the edges: patient portal and booking, reports and MIS, and the integration layer. They are read-mostly or low-consequence, so mistakes are cheap. Core modules such as billing and registration move later, and registration goes last of the replaced modules because every other module depends on the patient identity.",
      },
      {
        q: "Is the strangler pattern suitable for a hospital?",
        a: "Usually, because the hospital cannot stop while systems change. It does not suit every case: Microsoft notes it fits poorly when requests cannot be intercepted, when you cannot reach the source code or database, or when the system is small enough to replace in one move.",
      },
      {
        q: "Can we just move the legacy system to the cloud?",
        a: "You can, and it can fix a stack problem such as unsupported operating systems. AWS defines rehost as moving an application without changes, which means workflow, integration and reporting problems move with it. Treat it as a way to buy time before module-level modernization.",
      },
      {
        q: "How do we keep data consistent while old and new run in parallel?",
        a: "Extract one domain at a time, load its history into the new database and keep it in sync with change data capture. Validate that both sides agree before cutover, and remove the legacy tables only after the new system is trusted, because rollback stays possible until then.",
      },
      {
        q: "How long can a legacy system keep running on unsupported Windows or SQL Server?",
        a: "There is no safe duration without support, because unsupported software receives no free security fixes. Microsoft lists SQL Server 2016 extended support as ended in mid-July 2026 with paid Extended Security Updates running to July 2029, and Windows Server 2012 R2 extended support ended in October 2023. Paid updates are a bridge, not a plan.",
      },
    ],
    cta: {
      title: "Score your modules and plan the first wave",
      text: "Tell us which system is holding you back and what it can no longer do. We audit what it does today, score the modules with your team and agree the stages before any build starts.",
      href: "/product-engineering/application-modernization",
    },
  },
  // PURPOSE: A US, UAE or UK healthcare buyer (or a US health-tech founder) searching "offshore healthcare software development" who needs to know whether HIPAA allows India, where payer, state and DOJ rules still restrict it, who must sign what, how engineers work without live PHI and what to ask a vendor; gives a restriction table with primary-source citations, a BAA chain table, a 15-document due-diligence pack and SOW terms, which self-promotional vendor lists omit.
  {
    slug: "offshore-healthcare-software-development-india",
    title: "Offshore Healthcare Software Development in India: BAAs, PHI and SOWs",
    metaTitle: "Offshore Healthcare Software Development India Guide",
    description:
      "Offshore healthcare software development from India: what HIPAA allows, where payer and state contracts restrict it, BAA flow-down, PHI access and SOW terms.",
    excerpt:
      "HIPAA does not ban offshore development, but payer contracts, some states and your own risk appetite can. The BAA chain, engineering without live PHI, a 15-document vendor pack and SOW terms.",
    category: "Product Engineering",
    tags: ["Offshore Development", "HIPAA", "India", "Outsourcing", "Healthcare Software"],
    keywords: [
      "offshore healthcare software development",
      "healthcare software outsourcing india",
      "hipaa offshore restrictions",
      "hipaa compliant offshore development",
      "offshore development business associate agreement",
      "healthcare it outsourcing",
      "offshore phi access",
      "fixed scope healthcare software contract",
    ],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&q=80",
    imageAlt: "Overhead view of several people working on laptops around a shared table, representing a distributed software engineering team",
    content: `Yes, HIPAA permits a US healthcare company to use a development team in India. Nothing in the rule bans offshore work, but three layers decide whether you can: HIPAA itself, which demands a business associate agreement chain and security safeguards; your customers' contracts, since Medicare Advantage plans, some state Medicaid programmes and some health-system customers restrict offshore access or storage; and your own risk appetite. The safest pattern is a signed BAA chain, engineers working on synthetic data by default, and production access that is narrow, logged and time-boxed.

This guide is for US buyers and health-tech founders, and for UAE and UK buyers who ask the same questions. It covers what HIPAA says, where other rules bite, who must sign what, how engineers work without live patient data, a 15-document due-diligence pack and the terms a healthcare statement of work needs.

## Is offshore development allowed under HIPAA?

HIPAA is silent on location. A business associate may let a subcontractor create, receive, maintain or transmit ePHI only if it obtains satisfactory assurances that the subcontractor will safeguard it (45 CFR 164.308(b)(2)). The contract must say the subcontractor will comply with the Security Rule, ensure that its own subcontractors agree to do the same, and report any security incident, including breaches (45 CFR [164.314(a)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.314)). Breach notice to the covered entity must be given without unreasonable delay and no later than 60 calendar days after discovery (164.410), which is a ceiling, not a target.

What the rule does not give you is easy recourse. A [law-firm survey of US healthcare offshoring](https://www.mcdermottlaw.com/insights/us-healthcare-offshoring-patient-data-privacy-laws-regulations/) from July 2025 notes that HIPAA does not prohibit PHI being accessed or stored outside the US, and that recourse against a foreign vendor can be limited unless the contract provides for binding arbitration or the vendor has a substantial US presence. That is a contract-design problem you can solve, covered below.

## Where offshore is restricted even though HIPAA allows it

| Rule or contract | Who it binds | What it says | What to do |
|---|---|---|---|
| Medicare Advantage and Part D (CMS) | Plan sponsors and their downstream vendors | Plans must obtain details about offshore subcontractors that handle beneficiary PHI and a signed attestation, and pass attestation forms down the vendor chain | Ask whether your customer is, or serves, a plan, and expect an offshore attestation |
| State Medicaid managed-care contracts | MCOs and their subcontractors | Several states restrict offshore performance or require data to stay in the US. The July 2025 survey cites Texas, Wisconsin and others, and Texas's uniform managed care terms include a prohibition on performance outside the US | Read the clause in the customer's state contract rather than relying on HIPAA |
| Florida Statutes 408.051(3) | Providers using certified EHR technology | [Patient information stored offsite](https://www.flsenate.gov/Laws/Statutes/2025/408.051), physical or virtual, including through third-party or cloud providers, must be physically maintained in the continental US, its territories or Canada | Keep production data in a US region. This concerns storage location, so confirm with counsel how remote engineer access is treated |
| DOJ Data Security Program, 28 CFR Part 202 | US persons handling bulk sensitive data, including personal health data on more than 10,000 US persons | Restricts vendor and employment agreements with covered persons tied to China, Cuba, Iran, North Korea, Russia or Venezuela. [India is not on the list](https://www.ecfr.gov/current/title-28/chapter-I/part-202) | Ask the vendor about its ownership, subcontractors and staff residency, and take legal advice above the threshold |
| Your customer's contract and security questionnaire | You | Can be stricter than any statute and is often the real gate | Get it before you design the architecture |

On the Indian side, the [DPDP Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf) exempts, under section 17(1)(d), the processing of personal data of people outside India under a contract with a person outside India from most of Chapters II and III. Sections 8(1) and 8(5), which cover responsibility for compliance and reasonable security safeguards, are not exempted. So Indian law adds few notice and consent duties for foreign patient data, and the weight sits on HIPAA and your contract. This is a reading of the text, not legal advice.

> **Watch out:** Offshore attestations and state clauses attach to your customers' contracts, not to your vendor. A vendor can be perfectly HIPAA-aligned and still be barred by a plan or a state contract you signed.

## The BAA chain: who signs what

| Party pair | Document | What it must cover |
|---|---|---|
| Covered entity and you | Business associate agreement | Permitted uses, safeguards, breach reporting, subcontractor flow-down, return or destruction of PHI |
| You and the Indian vendor | Subcontractor BAA plus a master services agreement | Compliance with the Security Rule, incident reporting including breaches, terms no weaker than yours, audit rights, where and how staff may access data |
| The vendor and its staff | Employment terms, confidentiality undertaking, signed policies | Acceptable use, sanctions, training records |
| The vendor and its tools or cloud | BAAs with any service that touches PHI, or technical separation so none do | Ticketing, chat, AI assistants and monitoring are the usual leaks |
| You and your cloud provider | A BAA in your own name | The PHI environment lives in your account, not the vendor's |

HIPAA applies the same requirements to a subcontractor's contract as to a first-level business associate contract (164.314(a)(2)(iii)), so the chain must be unbroken. Contract for incident notice in hours or days, because the 60-day legal ceiling will not satisfy your customers.

## Engineering without live PHI

The best control is that offshore engineers never see real patient data. HIPAA treats data as de-identified only through expert determination or by removing 18 listed identifiers (45 CFR 164.514(b)), so a masked production copy that keeps real dates and record numbers is still PHI. Use synthetic data instead, for example from the open-source Synthea generator of synthetic patient records.

| Task | Data | Access pattern |
|---|---|---|
| Feature development and unit tests | Synthetic | Vendor laptops, no PHI anywhere |
| Integration testing with a lab, payer or ABDM sandbox | Partner sandbox or synthetic messages | Sandbox credentials only, never production endpoints |
| Performance and migration rehearsal | Synthetic at scale, or de-identified to the HIPAA standard | Inside the client's cloud account |
| Production incident | Live PHI possible | Break-glass: named engineer, MFA, recorded session, time limit, ticket reference, review afterwards |
| Data migration cutover | Live PHI | Run scripts inside the client's environment. Counts and reconciliation reports leave, patient rows do not |

Our [HIPAA-ready pipeline guide](/blogs/devops-in-healthcare-hipaa-pipeline) explains the gates and break-glass mechanics behind this table.

> **Tip:** Write the rule "no PHI in non-production" as a test that fails the build, not as a sentence in a policy. A rule nobody can fail is a rule nobody follows.

## The vendor due-diligence pack: 15 documents to request

| # | Document | What to look for |
|---|---|---|
| 1 | Company registration and ownership structure | Who owns it, and any ownership or staff ties that matter under the DOJ rule |
| 2 | Sample subcontractor BAA | Willingness to sign yours without weakening it |
| 3 | Security policies | Dated, owned and actually used: access, incident response, continuity |
| 4 | ISO 27001 certificate or SOC 2 Type II report | Scope that covers the delivery centre doing your work, and a current period |
| 5 | Latest penetration test summary | Findings and proof of fixes for their own environment |
| 6 | Background checks, confidentiality terms, security training records | Records you can sample, not a policy statement |
| 7 | Remote access design | VDI or jump host, MFA, logging, personal-device rules |
| 8 | List of subcontractors and tools | Anyone and anything else that could touch your data, AI assistants included |
| 9 | Incident history and notification procedure | Honest answers and a defined clock |
| 10 | Data handling practice | Synthetic data by default, retention and destruction |
| 11 | Cyber and professional liability insurance | Limits that are meaningful for your data volume |
| 12 | Named team and attrition terms | Who is proposed, and what happens if they leave |
| 13 | Sample SOW with acceptance criteria | Security controls written as tests |
| 14 | Code, account and key ownership terms | Everything in your name from day one, plus exit assistance |
| 15 | Healthcare references | Regulated clients you can call, and what they did about PHI |

Verify certificates with the issuing certification body rather than trusting a PDF, and check the scope statement. A certificate for a head office says nothing about the team working on your product. Our [offshore development center](/blogs/offshore-development-center) guide covers how larger setups are structured.

## SOW and contract terms that matter in healthcare

- **Security controls as acceptance tests.** For example, every PHI read is written to the audit log, MFA is enforced for all administrator accounts, and no PHI exists in non-production. These become release gates, not promises.
- **An incident clock.** Notify within a stated number of hours or days, with a named contact on each side.
- **Change control for regulatory change.** Say who pays when a rule changes mid-project. HHS lists final action on the proposed Security Rule overhaul for July 2027, and most of India's DPDP Rules take effect around May 2027.
- **Return and destruction.** Data returned or destroyed at exit, with written confirmation.
- **Ownership.** Code, repositories, cloud accounts and keys in your name from the first commit.
- **No onward subcontracting** without written consent and the same flow-down terms.
- **Audit rights.** The right to review access logs, training records and control evidence, at least annually.
- **Named people.** Key roles named, with notice and handover if someone is replaced.

## Fixed scope or dedicated team for healthcare work?

Use a fixed scope when the requirement is stable and acceptance can be written as tests: a defined FHIR API, an ABDM integration, a data migration, or a compliance deliverable. Use a dedicated team when the roadmap will move, the product is yours for years and you want engineers who learn your domain. A common hybrid is a short fixed-price discovery followed by a dedicated team. Our guides to [fixed price vs time and material](/blogs/fixed-price-vs-time-and-material) and to [hiring dedicated developers in India](/blogs/hire-dedicated-developers-in-india) cover the contract mechanics.

Two practical points. First, in US procurement India is offshore, not nearshore, which usually means Latin America or Canada, so answer questionnaires accordingly. Second, time zones matter most for incidents: 2 pm US Eastern is 23:30 IST in summer and 00:30 IST in winter, so name who is on call in India during US hours. Our [outsourcing guide](/blogs/outsourcing-software-development-to-india) has the full overlap table.

## Working with Algon on offshore healthcare development

Algon is an engineering team in Kochi, India, building software for hospitals, clinics and health-tech companies for clients in the US, the UAE and India. We work around a named owner for every step and hand-off, in short cycles you see early, and we build on proven building blocks from earlier hospital deployments, including a [hospital operating system of 50+ modules delivered in three months](/work/hospital-os-patient-records-opd) for a specialty mental-health hospital in Kerala.

Code and cloud accounts are in your name from the first day, so access is something you grant, scope and can revoke. We overlap with US and UAE working hours on an agreed window and design for HIPAA-aligned handling for US clients. The pack above is the right list to hold us to: ask us for all 15 items and we will answer each one plainly. See [healthcare software development](/healthcare/healthcare-software-development) for what we build and [dedicated teams](/product-engineering/hire-dedicated-teams) for how teams are shaped, reviewed by you before work starts.

## What to do next

1. Ask your largest customers, plans and health systems for any offshore or storage clauses before you shortlist a vendor.
2. Draw your PHI data flow and mark every place an offshore engineer would need to touch it. Aim for none.
3. Send the 15-document request to two or three vendors and compare their answers, not their brochures.
4. Make the first engagement a small fixed-scope piece on synthetic data, and use it to test the vendor's security practice.
5. Put security acceptance tests, an incident clock and account ownership into the SOW before signing.`,
    faq: [
      {
        q: "Is offshore development of healthcare software allowed under HIPAA?",
        a: "Yes. HIPAA does not prohibit offshore access or storage of PHI, but a business associate may only use a subcontractor that signs a compliant contract. Payer contracts, some state Medicaid programmes and certain state laws can still restrict offshore work, so check them as well.",
      },
      {
        q: "Do offshore developers and subcontractors need a business associate agreement?",
        a: "If they create, receive, maintain or transmit PHI, yes. The business associate must obtain satisfactory assurances through a written contract that requires the subcontractor to comply with the Security Rule and to report incidents and breaches. A vendor that never touches PHI, because it works only on synthetic data, may not need one, but confirm that with your counsel and customers.",
      },
      {
        q: "Can offshore engineers see real patient data, and how do teams avoid it?",
        a: "They can if access is granted, but it is better avoided. Work on synthetic data by default, use partner sandboxes for integration tests, and run migrations inside the client's own environment. When production access is unavoidable, use a named engineer, MFA, a recorded session, a time limit and a review afterwards.",
      },
      {
        q: "Which US contracts require offshore attestations or bar offshore work?",
        a: "Medicare Advantage and Part D plans collect offshore attestations from vendors that handle beneficiary PHI, and several state Medicaid managed-care contracts restrict offshore work or require data to stay in the US. Florida also requires certain stored patient information to stay in the US, its territories or Canada. Read the specific contract, because it can be stricter than any law.",
      },
      {
        q: "What types of providers build custom healthcare platforms through fixed-scope engagements?",
        a: "Healthcare-focused software firms, general product engineering companies and managed engineering teams all take fixed-scope work. Judge them by evidence rather than label: a signed BAA chain, security controls written as acceptance tests, healthcare references and code and accounts in your name.",
      },
      {
        q: "Is India nearshore or offshore for US healthcare buyers, and when does the time-zone gap matter?",
        a: "India is offshore for US buyers; nearshore usually means Latin America or Canada. The gap matters most for production incidents and live collaboration, since US Eastern business hours fall late at night in India. Agree an overlap window, name the on-call person and keep hand-offs written.",
      },
    ],
    cta: {
      title: "Talk to us about your healthcare build",
      text: "Share what you are building, which markets and contracts apply, and how you want the team set up. We will answer the 15-item pack plainly and scope a first piece you can test us on.",
      href: "/healthcare/healthcare-software-development",
    },
  },
]
export default posts
