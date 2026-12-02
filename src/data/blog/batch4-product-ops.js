// Batch 4 product-engineering and AI posts: OWASP Top 10:2025 buyer checklist, DevOps as a service, AI proof of concept.
const posts = [
  // PURPOSE: A founder, hospital owner or ops head who must accept a build searches "owasp top 10" or "web application security checklist" and gets security-engineer pages; this gives the 2025 list built from OWASP's own text, an evidence-to-request column they can test in 30 minutes, the "no such thing as OWASP compliant" rule, and sourced pen-test price bands for the US, India and the UAE.
  {
    slug: "owasp-top-10-web-app-security-checklist",
    title: "OWASP Top 10:2025 Checklist: What to Make Your Developer Prove",
    metaTitle: "OWASP Top 10:2025 Checklist for App Owners",
    description:
      "OWASP Top 10:2025 as a buyer's checklist: ten categories, the evidence to ask your developer for, and what penetration tests cost in the US, India and the UAE.",
    excerpt:
      "Ten OWASP categories turned into evidence you can ask to see, a 30-minute acceptance session, and published penetration-test prices for the US, India and the UAE.",
    category: "Product Engineering",
    tags: ["OWASP", "Web Security", "Penetration Testing", "Web Application Development"],
    keywords: [
      "owasp top 10",
      "owasp top 10 2025",
      "web application security checklist",
      "owasp top 10 checklist",
      "what changed in owasp top 10 2025",
      "penetration testing cost",
      "penetration testing cost in india",
      "owasp compliance",
      "vapt vs sast vs dast",
    ],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=1600&q=80",
    imageAlt: "A red padlock resting on a laptop keyboard, representing security checks on a web application before launch",
    content: `The current list is the **OWASP Top 10:2025**, the eighth edition, and OWASP has not published a 2026 edition. It is a ranked list of ten web application risk categories, not a certificate, so the practical way to use it is to ask your developer for evidence against each category. The table below turns all ten into things you can ask to see, followed by a 30-minute session to check them.

This is written for the person who has to accept a build, not for a security engineer: a founder, hospital owner or operations head in India, the UAE, the UK or the US. It also covers when a paid penetration test is worth it and what published prices look like.

## What is the OWASP Top 10, and what changed in 2025?

The OWASP Top 10 is a ranked list of the ten most critical web application security risk categories, built from data OWASP says covers over 2.8 million applications plus a community survey. OWASP calls it a standard awareness document for developers and web application security. On 1 December 2026, [OWASP's Top 10 site](https://top10.owasp.org/2025/) lists the 2025 edition as the current release.

Compared with 2021, OWASP's own text records these changes:

- **A03 Software Supply Chain Failures is new.** It widens 2021's "Vulnerable and Outdated Components" to dependencies, build systems and distribution infrastructure.
- **A10 Mishandling of Exceptional Conditions is new.** It covers poor error handling, logical errors and systems that fail open.
- **SSRF is folded into A01 Broken Access Control.**
- **Security Misconfiguration rises from fifth to second.** Cryptographic Failures falls from second to fourth, Injection from third to fifth and Insecure Design from fourth to sixth.
- **Two renames:** A07 Authentication Failures and A09 Security Logging & Alerting Failures, which stresses alerting.

OWASP's pages call 2025 the current version but give no single publication date; secondary sources place the launch in November 2025 and a final text in early 2026. Many articles still use the 2021 order, so check any checklist you download against the IDs below.

## The checklist: what to make your developer show you

The evidence column follows the prevention guidance OWASP publishes for each category; the last column is our reading of what a failure looks like. "Show" means a screen share or a file, not a description.

| ID and name | In plain words | Make your developer show you | Worry if |
|---|---|---|---|
| A01 Broken Access Control | A user can see or change what they should not, such as another customer's record | Log in as user A, change the record ID in the URL or API call to user B's: the server must refuse. One automated access test per role | Checks live only in the browser or one gate; access is not denied by default |
| A02 Security Misconfiguration | Defaults, debug modes and open storage left on in production | Production settings compared with staging; debug off; no default accounts; storage not public; security headers in a live response | Environments set up by hand and different; no review date |
| A03 Software Supply Chain Failures | A library, build tool or package source you rely on is outdated or compromised | Lockfile in the repository; dependency audit output from the pipeline; component list; who approves new dependencies | Dependencies float to "latest" on every build; shared pipeline passwords |
| A04 Cryptographic Failures | Sensitive data unencrypted, or passwords hashed weakly | HTTPS with HSTS (show a scan); encryption at rest; Argon2, scrypt or PBKDF2 password hashing (ask which); keys outside the code | MD5 or SHA-1 hashes; secrets committed to the repository |
| A05 Injection | Untrusted input runs as a query or command | Parameterised queries or an ORM; server-side validation; an injection attempt that fails in the test suite | Queries built by joining strings; validation only in the browser |
| A06 Insecure Design | The flaw is in the idea: nothing stops a use the business never intended | A short threat model for login, payments and each role; misuse tests such as redeeming one voucher 100 times; tenant isolation by design | No written list of what can go wrong; limits like refund caps exist only in a policy |
| A07 Authentication Failures | Weak login, session or password-reset handling | MFA required for admins; rate limit on failed logins; one message for every login and reset outcome; sessions end on logout | Hand-built login without a rate limit; default admin password; reset form reveals which emails exist |
| A08 Software or Data Integrity Failures | Code or data is trusted without checking its source | Releases built and deployed by a pipeline; reviewed changes; locked-down pipeline access; verified updates | Anyone can push to production from a laptop |
| A09 Security Logging & Alerting Failures | Attacks happen and nobody notices or can reconstruct them | Log entries for a failed login and a denied access; where logs live and for how long; one alert that has fired and who received it | Logs nobody reads; no alert on repeated failed logins; editable logs |
| A10 Mishandling of Exceptional Conditions | The app fails badly: crashes open, leaks errors, leaves half-done transactions | A global error handler; error pages without stack traces; a test where an interrupted payment or upload rolls back completely | Raw database errors on screen; a failed step leaves an order paid but unrecorded |

> **Tip:** Ask for each item as a screen share or a file with a date on it. Anything your developer can only describe has not been tested.

## A 30-minute acceptance session you can run yourself

You do not need to read code. Put the developer, you and your named reviewer in one call, use the staging site and ask for five demonstrations:

1. **Two test accounts.** Open account B's record from account A, in the browser and through the API (A01).
2. **The pipeline run.** Test results, dependency audit and lockfile for the last release (A03, A08).
3. **The live site.** An online TLS and security-header scanner against production, and production settings against staging (A02, A04).
4. **Five wrong logins.** The log entry, the alert and who received it (A07, A09).
5. **A deliberate failure.** Interrupt a test payment or upload: nothing half-done and no stack trace on screen (A10).

Mark each row pass, fail or not tested, date it, and have a named person on each side sign. A05 and A06 need the test suite and the threat model on screen rather than a live demo.

## Why nobody can sell you "OWASP compliance"

There is no certificate for the Top 10. In its guidance on [establishing an application security programme](https://top10.owasp.org/2025/0x03_2025-Establishing_a_Modern_Application_Security_Program/), OWASP calls the list "the bare minimum and just a starting point" and says it "discourages any claims of full coverage of the OWASP Top 10, because it's simply untrue". It also notes that some risks, Insecure Design among them, are beyond what most testing can reach.

> **Key takeaway:** A vendor who says "we are OWASP compliant" is describing a hope. A vendor who hands you a dated, signed table of evidence is describing something you can check.

For something testable to put in a contract, OWASP recommends its Application Security Verification Standard (ASVS) because the requirements are verifiable and testable. ASVS 5.0.0 was published on 30 May 2025. Agree the chapters and level with your developer, and ask for the verification report.

## Two 2025 framework flaws that show how the table works

**Next.js middleware bypass (CVE-2025-29927).** An undocumented internal header could make Next.js skip its middleware, exposing apps that used it as their only login check when self-hosted with the standard server or standalone output; Vercel-hosted apps were not affected. It was reported on 27 February 2025 and patched in 14.2.25 and 15.2.3 in March, per [Vercel's postmortem](https://vercel.com/blog/postmortem-on-next-js-middleware-bypass). The lesson sits under A01: check permission where data is read, not only at a gate.

**React Server Components (CVE-2025-55182).** The React team's advisory of 3 December 2025 rates it CVSS 10.0: a crafted request could run code on the server without a login. It affected the react-server-dom packages in React 19.0 to 19.2.0 and the frameworks that include them, Next.js among them. This is A03 in practice.

So ask who watches security advisories for your stack and what patch window to expect. If your backend lives inside a front-end framework, patching that framework is backend security; our guide on [whether Next.js is a frontend or a backend](/blogs/nextjs-frontend-or-backend) covers where the line falls.

## Do you need a penetration test before launch, and what does it cost?

A penetration test is a paid, time-boxed attempt to break into your running application. Commission one before launch when any of these is true:

- The app holds health, payment or identity data. For health systems, see [HIPAA compliant app development](/blogs/hipaa-compliant-app-development) and the [DPDP Act checklist for hospitals](/blogs/hospital-data-security-dpdp-act). HHS's January 2025 proposal to update the HIPAA Security Rule would require periodic penetration testing by a qualified person; we could not confirm it has been finalised.
- Users have different roles or belong to different customers. Access control is where most failures hide, and A01 ranks first.
- A customer, regulator or insurer asks for a report.
- The app was rewritten recently or built with AI tools.

A static brochure site with no login rarely needs one. OWASP's guidance is to test at least annually, depending on the assurance level you need.

Published prices differ widely, and every publisher below sells testing, so read them as asking prices (USD at about ₹94 and AED 3.67, approximate):

| Market | Published range for one web application | Source and date | What the source flags |
|---|---|---|---|
| US | $3,500-$6,000 for a simple static site; $8,000-$15,000 with login; $15,000-$35,000 and up for multiple roles, APIs and integrations | [Compass IT Compliance](https://www.compassitc.com/blog/how-much-does-penetration-testing-cost), 3 June 2025 | A standalone retest costs $2,000-$5,000; many vendors include a limited retest within 30 to 90 days |
| India | ₹40,000-₹1.5 lakh for a typical SaaS-scale app (about $425-$1,600). Astra Security's page, updated February 2026, gives ₹40,000-₹2.5 lakh for a manual single-app test | [TCSA](https://www.tcsa.in/resources/vapt-cost-india-2026), 10 June 2026 | A full-app quote under about ₹25,000 is almost always an automated scan export |
| UAE | AED 15,000-30,000 (about $4,100-$8,200) for a web application | Qualysec, updated 30 October 2026 | The same page lists far wider bands for black-box and white-box tests and does not itemise deliverables |

The gap comes from scope, not geography. Before comparing quotes, check that:

- Manual testing is named, with the approach, not just "scan".
- The scope is counted: roles, endpoints, pages and forms, integrations.
- One retest after fixes is included, within 30 to 90 days.
- The report has severities, reproduction steps and fix advice, and you have seen a sample.
- Every vendor quoted the same scope.

> **Watch out:** A very cheap penetration test is often an automated scan export with a cover page. Ask who does the manual testing and how many person-days the quote assumes.

## VAPT, SAST and DAST: what each one finds

| Method | What it does | When it runs | Finds well | Misses |
|---|---|---|---|---|
| VAPT or penetration test | People attack the running app as an attacker would | Before launch, yearly and after big changes | Access-control and business-logic flaws, chained weaknesses | Anything outside the agreed scope; it is a snapshot |
| SAST | Scans source code without running it | Every code change, in the pipeline | Injection patterns, hard-coded secrets, unsafe functions | Misconfiguration and logic flaws |
| DAST | Automated attacks on a running test site | Each release, on staging | Missing headers, some injection and scripting flaws | Flaws that depend on who is logged in |
| Dependency audit | Compares your libraries with known vulnerabilities | Every build | A03 issues in packages you use | Unknown or newly malicious packages |


## AI-generated code and AI features: same table, two extras

OWASP's Next Steps page adds three issues beyond the ten, including "Inappropriate Trust in AI Generated Code", and recommends policies, secure code review and training for AI-assisted development. A prototype from an AI app builder gets the same ten rows; see where [low-code and AI app builders break](/blogs/low-code-ai-app-builders-limits) and how to take a [vibe-coded app to production](/blogs/vibe-coded-app-to-production-audit). If the product includes an AI agent, add prompt injection with our [prompt injection defence guide](/blogs/prompt-injection-defence-for-ai-agents).

## How Algon builds web applications against this list

We build web applications as operations platforms: the system a growing business runs orders, tasks and approvals on. Every step has a named owner, we release in short cycles so you see working software early, and code, cloud accounts and repositories sit in your name from day one. That last point makes the evidence column checkable: you can open the repository, the pipeline and the logs yourself.

In practice that means role-based access, established sign-in providers where the project allows rather than hand-built login, input validation on APIs, separate development, staging and production environments, secrets kept out of code and backup restores tested before go-live. You can run the same table against our work at hand-over. Where the stakes call for an independent penetration test, we expect you to commission one from a specialist, and we fix what it finds.

If you already have an application, including one started in an AI builder, we take over existing systems through our [application modernisation](/product-engineering/application-modernization) work. For new builds, see our [web application development](/product-engineering/web-application-development) service.

## What to do next

1. Copy the table into a shared document and add two columns: status and date.
2. Run the 30-minute session on your staging site this week and record pass, fail or not tested for every row.
3. Decide your penetration-test trigger from the list above and, if it applies, request quotes against one written scope.
4. Ask who watches security advisories for your framework and what patch window to expect.
5. Write the dated table into your acceptance terms; our [software development agreement checklist](/blogs/software-development-agreement-ip-ownership) shows where it fits.`,
    faq: [
      {
        q: "What is the OWASP Top 10 for 2025?",
        a: "It is OWASP's eighth edition of the ten most critical web application security risk categories, from A01 Broken Access Control to A10 Mishandling of Exceptional Conditions. OWASP describes it as a standard awareness document and builds it from data on over 2.8 million applications plus a community survey.",
      },
      {
        q: "What changed between OWASP Top 10:2021 and 2025?",
        a: "Software Supply Chain Failures (A03) and Mishandling of Exceptional Conditions (A10) are new, and SSRF was merged into Broken Access Control. Security Misconfiguration rose from fifth to second, and two categories were renamed Authentication Failures and Security Logging & Alerting Failures.",
      },
      {
        q: "How do I know if my web app is OWASP compliant?",
        a: "You cannot, because no certificate exists, and OWASP itself discourages claims of full coverage of the Top 10. Ask for dated evidence against each category, as in the table above, and commission a penetration test where the stakes justify one.",
      },
      {
        q: "How much does a web application penetration test cost, and what does it cost in India?",
        a: "Vendor-published ranges for one web app are about $3,500 to $35,000 and up in the US, ₹40,000 to ₹1.5 lakh for a typical SaaS-scale app in India, and AED 15,000 to 30,000 in the UAE. All are asking prices from sellers, and scope (roles, endpoints, manual testing, retest) explains most of the gap.",
      },
      {
        q: "Do I need a penetration test before launch?",
        a: "Usually yes if the app holds health, payment or identity data, has several roles or tenants, or a customer or regulator asks for a report. A static site with no login rarely needs one. OWASP's guidance is to test at least annually, depending on the assurance level you need.",
      },
      {
        q: "What is the difference between VAPT, SAST and DAST?",
        a: "VAPT is a human-led attack on the running app, SAST scans the source code without running it, and DAST runs automated attacks against a running test site. Use SAST and DAST continuously in the pipeline and a penetration test at launch and yearly, because each finds different problems.",
      },
      {
        q: "Is there an OWASP Top 10 for 2026?",
        a: "Not as of 1 December 2026: OWASP's site lists the 2025 edition as the current release. Check top10.owasp.org before relying on any checklist that claims a newer edition.",
      },
    ],
    cta: {
      title: "Have your application checked against this table",
      text: "Tell us what you have built or are about to launch. We will review it, tell you what we found and say what to fix first. We do not replace an independent penetration test.",
      href: "/product-engineering/web-application-development",
    },
  },

  // PURPOSE: A small-team CTO or founder searching "devops as a service" or "devops outsourcing" finds definitions and single-vendor price lists with no scope matrix and no exit terms; this gives eight jobs against three tiers described by hours and response time, the price-per-included-hour method with sourced vendor anchors, the 24x7 staffing arithmetic, a testable handover list and the five DORA metrics to judge the vendor.
  {
    slug: "devops-as-a-service-small-teams",
    title: "DevOps as a Service for Small Teams: Scope, Cost and How to Exit",
    metaTitle: "DevOps as a Service for Small Teams: Scope and Cost",
    description:
      "DevOps as a service for small teams: an eight-job scope matrix, retainer tiers by hours and response time, vendor price anchors and the handover list you need.",
    excerpt:
      "What a DevOps retainer should cover, how to compare quotes by price per included hour, and the handover list that lets you leave without losing your own infrastructure.",
    category: "Product Engineering",
    tags: ["DevOps", "AWS", "Managed Services", "Cloud Costs"],
    keywords: [
      "devops as a service",
      "devops as a service pricing",
      "devops outsourcing",
      "managed devops services",
      "devops retainer cost",
      "outsourced devops vs in-house",
      "devops vs sre",
      "devops services india",
      "devops handover checklist",
    ],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1550439062-609e1531270e?w=1600&q=80",
    imageAlt: "A person at a desk facing three bright monitors in a dark room, representing the engineer watching production systems on call",
    content: `DevOps as a service means an outside team runs your release pipeline and production infrastructure for a monthly fee, usually set by included engineering hours and response times. For a small team it is often cheaper than one senior hire for a simple reason: a pager that covers nights and weekends needs several people, and one hire is one person.

Published vendor prices run from about ₹75,000 a month to about $18,000 a month, and the number means nothing until you know the hours, the hours of cover and what is in scope. This guide gives you a scope matrix to quote against, a way to compare prices per included hour, a handover list so you can leave, and the metrics to judge the vendor. Every price below is a single-vendor claim from a company that sells the service.

## What DevOps as a service covers, and how it differs from SRE

DevOps as a service is an ongoing arrangement in which a vendor builds and runs the delivery pipeline, cloud environments, monitoring, backups, patching and cost control for your product, for a fixed monthly number of engineering hours. Consulting is a project that ends; a retainer is hours that renew every month.

Site reliability engineering (SRE) is one way to staff the same work: software engineers run operations, and [Google's SRE book](https://sre.google/sre-book/being-on-call/) keeps at least half of each engineer's time for engineering rather than operational work. In practice the label tracks the pager: one vendor's [published plans](https://palark.com/pricing/) are named "DevOps as a Service" for the 8x5 tiers and "SRE as a Service" from the first 24/7 tier.

## When it fits a small team, and when it does not

It fits when one person's hands are needed for every release, nobody has restored a backup in the last 90 days, the cloud bill is not explained line by line, or developers answer alerts at night. It also fits when a customer or auditor asks for evidence you cannot produce.

It does not fit when your product runs on a managed platform such as Vercel or Supabase with a deployment every week or so; the platform already does most of the job. It also does not fit once you employ two or more platform engineers.

The 24x7 arithmetic is the reason to buy rather than hire. A week has 168 hours; one engineer works about 40, so continuous cover needs 168 ÷ 40 = 4.2 people before leave, illness or handovers. Google's SRE book sets the minimum for a single-site 24/7 rotation at eight engineers, and six per site when two sites share it. A retainer shares that rota across clients.

> **Key takeaway:** A 24x7 pager is a team, not a person. If a quote for one engineer promises round-the-clock cover, ask who answers when that engineer is asleep.

## The scope matrix: eight jobs, three tiers

Use this matrix to write the scope you ask vendors to quote. The tiers are illustrative bands modelled on published plans (about 40 to 200 included hours, 10 to 15 minute reaction, 8x5 against 24/7), not any firm's price list. RPO is how much data you can afford to lose; RTO is how long you can be down.

| Job | Tier 1: keep it healthy | Tier 2: operate it | Tier 3: operate it with a pager |
|---|---|---|---|
| Included hours a month | 20 to 40 | 60 to 100 | 120 to 200 |
| Response to "production is down" | Acknowledged within 4 business hours | Within 1 business hour, 8x5 | Within 15 minutes, 24x7 |
| CI/CD | Failed builds and deploys fixed; pipeline documented | Build, test and deploy for every service; rollback in one step; release notes | Staged or canary releases, agreed release windows, DORA metrics reported |
| Infrastructure as code | Existing setup documented | All infrastructure in code in your repository; changes by pull request | Drift detection; staging rebuilt from code on a schedule |
| Monitoring and alerting | Uptime and error tracking | Dashboards for latency, traffic, errors and saturation; each alert routed to a named owner | Service targets, alert-noise review, written incident reports |
| Backups and recovery | Backups confirmed daily | Restore test every quarter, timed and recorded | Monthly restore test; written RTO and RPO; yearly recovery exercise |
| Patching | OS and runtime patches monthly | Plus dependency updates; critical advisories fixed within a stated window | Emergency patching for actively exploited flaws, outside business hours |
| Cost control | Monthly bill reviewed | Budgets and anomaly alerts, tagged resources, right-sizing proposals | Commitment reviews and a per-environment cost report |
| Security | MFA on every console, repository and admin account | Secrets out of code; dependency and image scanning in the pipeline; quarterly access review | Log retention and audit trail, incident drill, evidence for audits |
| On-call | None; tickets and email | Business-hours pager | 24x7 rota shared across a team, with an escalation path |

Tick the rows you need now and ask every vendor to quote hours for exactly those rows. The patching and dependency rows map to A03 in our [OWASP Top 10:2025 checklist](/blogs/owasp-top-10-web-app-security-checklist).

## What it costs, and how to compare two quotes

Compare quotes on price per included hour and hours of cover. A headline monthly fee without hours hides most of the difference.

| Vendor and date | Listed price | What the page ties to it | Per included hour |
|---|---|---|---|
| [Palark](https://palark.com/pricing/), pricing page, checked 1 December 2026 | $4,100 a month (XS) to $18,000 (XL); €3,200 to €14,300 on the same page | XS: 40 hours, 8x5 on-call. XL: 200 hours, 24/7 on-call. 10-minute reaction time on every plan | $102.50 (XS) down to $90.00 (XL) |
| [ZenoCloud](https://zenocloud.io/blog/devops-as-a-service-india/), India, 29 July 2026 | From ₹75,000 (about $800) a month, then ₹1.5 lakh and ₹3 lakh for higher tiers | 24/7 monitoring; engineer response to P1 incidents in under 15 minutes; hours not stated; taxes and servers extra | Cannot be computed |
| [CloudHouse Technologies](https://cloudhousetechnologies.com/blog/devops-support-cost-pricing-2026), US, updated 20 November 2026 | $3,500-$8,000 a month for small to mid environments; $10,000-$18,000 for larger stacks | Hours and response times not specified per tier; also lists $35-$75 an hour offshore and $150-$220 onshore | Cannot be computed |

The formula is monthly fee ≈ included hours × effective hourly rate. Take 80 hours, a Tier 2 amount. At CloudHouse's offshore rates that is $2,800 to $6,000 a month (about ₹2.6 to 5.6 lakh). Palark's S plan lists 80 hours at $7,800, which is $97.50 an hour and includes a technical lead and project manager. At CloudHouse's onshore senior rates it would be $12,000 to $17,600. The numbers do not reconcile because seniority, scope and cover differ, which is why quotes without hours cannot be compared.

On the in-house side, ZenoCloud estimates a senior DevOps hire in India at ₹25-40 lakh a year in salary and ₹37.5-67 lakh all-in with recruitment, tooling, management time and backup cover, or roughly ₹3.1-5.6 lakh a month (about $3,300-$5,900). That comes from a seller of the alternative, and it buys one person without night cover. Use it as a prompt to price your own hire, not as proof.

When you compare quotes, ask:

- How many hours are included, and what happens to unused hours?
- Which hours are covered by people at their desks and which by a pager?
- Is the quoted time a reaction time or a resolution time?
- Are monitoring and scanning licences and the cloud bill inside the fee?
- Who is the named lead, and what are the minimum term and exit notice?

For how retainers differ from hiring individuals, see our comparison of [staff augmentation vs managed services](/blogs/staff-augmentation-vs-managed-services), and for the application side of recurring work our guide to [software maintenance cost and support plans](/blogs/software-maintenance-cost-support-plan).

## The handover list: what you must hold so you can leave

Whatever you sign, keep these in your own hands from the first month. Each has a quick test.

1. **Cloud accounts in your name.** You hold the root user with MFA and the billing; the vendor works through named roles you can disable.
2. **Infrastructure as code in your repository.** Test: ask someone who did not build it to rebuild staging from the repository.
3. **Pipeline definitions in your repository.** Secrets live in a vault you control, not in the vendor's tools.
4. **Runbooks.** Deploy, roll back, restore, rotate secrets and handle the five most common alerts.
5. **Monitoring and alert routing in your accounts.** Dashboards, alert rules and the on-call schedule are exportable.
6. **Backup and restore evidence.** The date and result of the last restore test, with written RTO and RPO. AWS's disaster recovery whitepaper says a backup strategy must include testing, and notes that copying backups to a separate account protects against account compromise.
7. **An inventory.** Every service, domain, certificate expiry date, third-party tool and who owns each licence.
8. **A cost report.** Monthly spend by environment, with budget alerts you can see.
9. **Exit terms.** Notice period, transition hours at the normal rate, and no tooling that only the vendor can run.

> **Watch out:** If backups, state files or credentials live only in the vendor's accounts, you have not bought a service, you have rented your own infrastructure. Check this in month one, not at renewal.

## How to judge the vendor: five delivery metrics and four operating checks

[DORA's guide](https://dora.dev/guides/dora-metrics/), last updated 5 January 2026, lists five software delivery metrics. Three measure throughput: change lead time, deployment frequency and failed deployment recovery time (the older "mean time to recovery", renamed). Two measure instability: change fail rate and deployment rework rate. Ask the vendor to baseline them in month one and report quarterly. Compare against your own earlier numbers, not against a league table.

Add four operating checks that a non-engineer can read:

- **Age of the last successful restore test,** against the interval in your plan.
- **Patch age:** days between a critical advisory and the fix, against the window you agreed.
- **Alerts per on-call shift.** Google's SRE book sets a maximum of two incidents per 12-hour shift.
- **Cloud spend against budget,** with variances explained.

> **Tip:** Put these nine numbers on one page and review them monthly with a named person from the vendor. Trends matter more than single readings.

## Healthcare and regulated systems

If the system holds patient data, the scope changes: audit logging, access control, cloud agreements, data residency and downtime procedures move from optional to required. Our [DevOps in healthcare](/healthcare/devops-in-healthcare) page covers the healthcare version. The guide to a [HIPAA-ready DevOps pipeline](/blogs/devops-in-healthcare-hipaa-pipeline) covers what to test, and [hospital ransomware protection lessons](/blogs/hospital-ransomware-protection-lessons) explains why backups must sit out of an attacker's reach.

## How Algon runs cloud and DevOps for small teams

We set up and run the environments our systems live in: separate development, staging and production, automatic deployments with GitHub Actions or GitLab CI, monitoring and alerts that go to the person who owns the fix, scheduled backups with a tested restore before go-live, least-privilege access and secrets kept out of code. Accounts are in your name, every environment is documented and handed over with runbooks, and you get a named support contact.

We work across AWS, Google Cloud and Azure and do not resell any of them. For simpler products we recommend managed platforms such as Vercel or Supabase, and we suggest Kubernetes only when the size of the system justifies it, because the cheapest operations are the ones you do not need.

There are three ways to work with us: a fixed-fee review of what runs where, how releases happen, what it costs and what would hurt most if it failed; a defined build or migration against agreed milestones; or a managed team billed monthly for the composition you need. We quote after a first conversation, once we know the scope. Read more on our [AWS and cloud services](/product-engineering/aws-and-cloud) page or our [managed engineering services](/product-engineering/managed-engineering-services).

## What to do next

1. Tick the rows of the scope matrix you need today and write them as one page.
2. Test your own handover: can you produce items 1 to 9 now? Fix the gaps before you sign anything new.
3. Ask each vendor for hours, hours of cover, response time and exit terms, and compare price per included hour.
4. Run a timed restore test before the contract starts.
5. Record your five DORA metrics for the last quarter so the vendor has a baseline to beat.`,
    faq: [
      {
        q: "What is DevOps as a service?",
        a: "It is an ongoing arrangement where an outside team builds and runs your release pipeline, cloud environments, monitoring, backups, patching and cost control for a monthly fee, usually tied to included engineering hours and response times. It differs from consulting, which is a one-off project.",
      },
      {
        q: "How much does outsourced DevOps cost per month?",
        a: "Published single-vendor prices range widely: from about ₹75,000 a month at one Indian vendor, $3,500-$8,000 for small to mid environments at one US vendor, and $4,100-$18,000 across one vendor's tiers. Compare by price per included hour and hours of cover, because scope explains most of the spread.",
      },
      {
        q: "Is DevOps outsourcing a good idea for a startup?",
        a: "Often, if releases depend on one person, backups are untested or the bill is a mystery, because round-the-clock cover needs several people and one hire cannot provide it. It is less useful if you run on a managed platform with simple weekly releases, or already employ two or more platform engineers.",
      },
      {
        q: "What is the difference between DevOps and SRE?",
        a: "DevOps is the practice of joining development and operations so software ships and runs reliably. SRE is one way to staff the operations side, with software engineers running production and spending at least half their time on engineering. Vendors often use the SRE label for plans that include a 24/7 pager.",
      },
      {
        q: "Should DevOps be a separate team?",
        a: "In a small company, usually not a permanent in-house team: developers own their code in production and a retainer or one engineer carries the shared tooling. A separate team makes sense when many product teams share a platform and the cover needs to be continuous.",
      },
      {
        q: "What should a DevOps handover contain?",
        a: "Cloud accounts and billing in your name, infrastructure as code and pipeline definitions in your repository, runbooks, monitoring and alert routing in your accounts, the date and result of the last restore test, an inventory of services and licences, a cost report and written exit terms. Test it by having someone else rebuild staging from the repository.",
      },
      {
        q: "Do we need 24/7 on-call?",
        a: "Only if an outage at night costs more than the pager does. Continuous cover needs about 4.2 people just to fill 168 hours, and Google's SRE book recommends eight engineers for a single-site rotation, so a shared vendor rota is usually the cheaper way. If an overnight failure can wait until morning, an 8x5 tier is enough.",
      },
    ],
    cta: {
      title: "Get your hosting and releases reviewed",
      text: "Tell us how a release works today, what the cloud bill pays for and when a backup was last restored. We will tell you what to fix first.",
      href: "/product-engineering/aws-and-cloud",
    },
  },

  // PURPOSE: A buyer in India, the UAE or the US who is told to "start with a POC" searches "ai proof of concept" and gets vendor sales pages; this gives a week-by-week 4-week plan, pass marks that account for small-sample noise (interval and rule-of-three arithmetic), a token-cost worked example that splits the tiny POC bill from the monthly run bill using dated Anthropic list prices, sourced US/UAE/India price bands and the contract terms that make a POC end in a decision.
  {
    slug: "ai-proof-of-concept-plan-cost",
    title: "AI Proof of Concept: A 4-Week Plan, Pass Marks and Real Cost",
    metaTitle: "AI Proof of Concept: 4-Week Plan, Cost and Pass Marks",
    description:
      "An AI proof of concept plan: a 4-week schedule, pass marks set before building, a worked token-cost example and price bands for the US, UAE and India.",
    excerpt:
      "How to run a 4-week AI proof of concept that ends in a decision: one question, a locked test set, written pass marks, the build-versus-run cost split and price bands.",
    category: "AI & Automation",
    tags: ["AI Proof of Concept", "AI Costs", "LLM Evaluation", "AI Strategy"],
    keywords: [
      "ai proof of concept",
      "ai poc",
      "ai poc cost",
      "ai pilot vs poc",
      "ai proof of concept uae",
      "fixed fee ai poc",
      "ai poc success criteria",
      "ai poc plan",
      "why ai pocs fail",
    ],
    date: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1600&q=80",
    imageAlt: "A person writing a plan on paper at a desk, representing writing the pass mark before an AI proof of concept begins",
    content: `An AI proof of concept (POC) is a four-week, fixed-scope test of one question: can this model do this one job well enough, on your real data, to justify building it? It ends in a yes, a no or a change of approach, decided against a pass mark written down before anyone builds. Its cost has two parts that people mix up: the build, at roughly $15,000 to $50,000 in published US agency ranges, and the running cost, which the POC's own bill (about $30 in the worked example below) says almost nothing about.

This guide gives you the week-by-week plan, pass marks that account for small samples, what you provide, what a POC cannot prove, the token arithmetic, price bands for the US, the UAE and India, and the contract terms that make a POC end in a decision. Every price comes from a page we opened and is a seller's list or asking price.

## What a 4-week AI POC contains, week by week

A POC tests technical risk only: can it work on your data? That separates it from a prototype, which tests whether people understand the design, and from a pilot, a limited live deployment with real users. Our guide to [POC vs prototype vs MVP](/blogs/poc-vs-prototype-vs-mvp) covers the vocabulary.

| Week | Work | What you should receive |
|---|---|---|
| 1 | Fix the single question, the owner and the data access. Collect and mark the evaluation set. Write the pass marks. Score the current process on the same set | A signed one-page brief, a locked test set, a baseline score |
| 2 | Build the thinnest version: prompt, retrieval over your approved content, structured output. Run the first evaluation | Scorecard v1 with every failure listed |
| 3 | Fix the biggest failure patterns. Compare two or three model and prompt options. Measure cost per task and response time | Scorecard v2, option comparison, cost per task |
| 4 | One final run on the locked test set. Review failures with your named reviewer. Decide go, change or stop | Final report: scores against pass marks, cost per task, production gaps, the decision |

## Write the question, the pass mark and the test set before anyone builds

**One question, with a number in it.** "Can the model sort inbound enquiries into our eight categories and draft a reply that a reviewer accepts without edits at least 85% of the time, with zero invented prices?" That sentence has a job, a measure, a threshold and a hard stop.

**20 to 100 real samples.** Pull them from the last few months of real cases, including the ugly ones. [Anthropic's evaluation guidance](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) says to mirror the real task distribution, include ambiguous cases and make criteria specific and measurable; its example evaluations use test sets of 50 to 1,000 items. Mark the right answer for each, mask personal data, and keep about 30% for tuning and a locked 70% that nobody looks at until week 4. Our [LLM evaluation guide](/blogs/llm-evaluation-and-observability) covers the mechanics.

**A baseline.** Score your current process, human or rules, on the same set. A pass mark means little without it.

**Small samples are noisy.** A 95% Wilson interval, a standard way to put error bars on a pass rate, shows how much:

| Result | Share correct | 95% interval for the true rate |
|---|---|---|
| 18 of 20 | 90% | 70% to 97% |
| 45 of 50 | 90% | 79% to 96% |
| 90 of 100 | 90% | 83% to 94% |

To be 95% sure the true accuracy is at least 80%, you need 88 of 100 right, or 46 of 50. With 20 samples only a perfect 20 of 20 gets there. For hard stops, the rule of three applies: zero failures in n trials means the true failure rate could still be about 3 ÷ n, so 3% after 100 clean cases and 15% after 20.

> **Key takeaway:** Set the pass mark on the lower end of the interval you can live with, not on the score you hope to see. Twenty samples can show that something fails; they can rarely show that it passes.

## What you provide, and what the vendor provides

| You provide | The vendor provides |
|---|---|
| A named business owner with the power to say go or stop | A named lead and a short written scorecard every week |
| A named reviewer, a few hours a week, who marks outputs against the pass marks | An evaluation harness that re-runs the whole set in minutes, with a failure list |
| 20 to 100 real cases with right answers marked and personal data masked | Two or three model and prompt options compared on your set |
| Your approved content: policies, price lists, FAQs | Cost per task measured from real token counts |
| Read-only access to the system the AI would use, or an export | A list of what production needs that the POC skipped |

If the sample contains personal data you cannot mask, settle the legal route first; our guide to the [DPDP Act and AI chatbots](/blogs/dpdp-act-ai-chatbots-llm-compliance) covers sending data to an LLM provider.

## What a POC does not prove

A passing POC shows the model can do the job on a sample. It does not show:

- **Production cost.** The next section shows why.
- **The long tail.** Thousands of real cases hold situations a set of 100 never will.
- **Drift.** Your products and policies change, and model providers retire or replace models; Anthropic's model deprecations page lists several as retired.
- **Adoption.** Whether staff will review outputs and act on them.
- **Security.** Prompt injection and data handling need their own testing.
- **Integration effort** with live systems.

The wider record is sobering. Gartner forecast in July 2024 that at least 30% of generative AI projects would be abandoned after proof of concept by the end of 2025, citing poor data quality, inadequate risk controls, escalating costs or unclear business value. An S&P Global Market Intelligence survey of more than 1,000 respondents in North America and Europe, [reported by CIO Dive](https://www.ciodive.com/news/ai-project-fail-data-spglobal/742590/) in March 2025, found the average organisation scrapped 46% of AI proofs of concept before production, with cost, data privacy and security risks the top obstacles. Neither says why your POC would fail. Both say the demo is the easy part.

## The cost split: what the POC costs to run, and what the result costs to run

Cost per task = (input tokens × input price + output tokens × output price) ÷ 1,000,000. Assume a job that sorts an inbound email and drafts a reply from a policy pack: 3,000 input tokens (instructions, retrieved policy passages and the email) and 350 output tokens, in one model call. These are planning figures; count real tokens with the provider's counter, since newer Claude models use a tokenizer that produces about 30% more tokens for the same text than older ones.

The POC makes 3,000 calls: 100 samples × 3 repeat runs × 6 configurations is 1,800 evaluation calls, plus 1,200 for building and debugging. List prices are from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing), checked on 1 December 2026; other providers publish their own and the same formula applies.

| Model (input / output per million tokens) | Cost per task | POC bill (3,000 calls) | 20,000 tasks a month | 200,000 tasks a month |
|---|---|---|---|---|
| Claude Haiku 5.5 ($0.10 / $0.50) | $0.000475 | $1.43 | $9.50 | $95 |
| Claude Sonnet 5.5 ($2 / $10) | $0.0095 | $28.50 | $190 | $1,900 |
| Claude Opus 5.5 ($4 / $20) | $0.019 | $57 | $380 | $3,800 |

Sonnet's line works out as 3,000 × $2 ÷ 1,000,000 = $0.006 plus 350 × $10 ÷ 1,000,000 = $0.0035, so $0.0095. The POC bill is under $60 on every model. Now change the design: an agent that makes six model calls per task, at 200,000 tasks a month, costs 200,000 × 6 × $0.0095 = $11,400 a month on Sonnet 5.5 (about ₹10.7 lakh or AED 41,800) and $22,800 on Opus 5.5. Same job, same POC result, and a monthly bill about 400 times the entire POC bill.

> **Watch out:** A POC that costs $30 in API calls says nothing about a monthly bill that can reach five figures. Ask for cost per task in the week-4 report and multiply it by your real volume and calls per task.

Two levers move the number. The smallest model that passes your test set comes first: Haiku 5.5 costs one-twentieth of Sonnet 5.5 per task here. Caching is second: if 2,000 of the 3,000 input tokens are a stable prefix read from a warm cache at $0.10 per million, Sonnet's cost per task falls from $0.0095 to $0.0057, before the small cost of writing the cache. Our [LLM cost optimisation guide](/blogs/llm-cost-optimization-caching-routing) covers both.

## What a 4-week POC costs in the US, the UAE and India

These are sellers' asking prices from pages we opened. They are not independent market data, and the scopes behind them differ.

| Market | Published asking price | Source and date | Reading |
|---|---|---|---|
| US | $15,000-$50,000 in its tier table, 3 to 6 weeks, 2 to 3 engineers; $15,000-$30,000 for a sprint | [Netguru](https://www.netguru.com/blog/ai-development-cost-guide), updated 27 November 2026 | A summary table on the same page says up to $60,000. SFAI Labs (28 February 2026) lists $15,000-$40,000 for basic AI projects and does not define a POC |
| UAE | AED 70,000-150,000 (about $19,000-$41,000) for "small-scale (labeled PoC or MVP)" | [Code Brew Labs](https://www.code-brew.com/ai-software-development-cost-in-dubai-uae), 15 October 2025 | Mixes POC and MVP; no weeks stated |
| India | "Low single-digit lakhs" for a POC; ₹1-10 lakh for discovery that includes a POC | Opsio, 14 June 2026; Secuodsoft, post dated 30 May | Neither states scope or hours, so the bands cannot be checked |

The spread is three to ten times because scope, data work and seniority differ. Convert any quote into hours. As an illustration, take 240 hours: one engineer full-time plus a lead at half time for four weeks is 60 hours a week. Netguru's published senior AI and ML rates are $30-$75 an hour for South and Southeast Asia and $150-$280 for North America. That gives 240 × $30 = $7,200 to 240 × $75 = $18,000 (about ₹6.8 to 16.9 lakh or AED 26,400 to 66,100) in the first case, and $36,000 to $67,200 in the second. This is a market-rate illustration, not a quote, and not Algon's rates.

**Fixed fee, then time and material.** A POC suits a fixed fee because the scope is small and the exit criterion is the pass mark. Once it passes, requirements change with what you learned, so build on time and material or short milestones; our guide to [fixed price vs time and material](/blogs/fixed-price-vs-time-and-material) covers the trade-offs. Tie the last POC payment to the scored report, not to a demo.

## Contract terms that protect a buyer

- **Ownership.** You own the evaluation set, the right answers, the prompts, the scoring scripts and the report. The vendor keeps its pre-existing tools.
- **Acceptance by metric.** Delivery means a scorecard on the locked set against the agreed pass marks, not a demo.
- **Model pinning.** Record the model and version tested, and agree what happens if the provider changes or retires it mid-project: a re-run of the final test at a stated price.
- **Data.** Name what leaves your environment, to which provider, under what retention terms, and how it is returned or deleted at the end.
- **Cost visibility.** API usage runs on your account, so you see the bill, with a cap agreed in advance.
- **A stop rule.** Either side may stop after week 2 if the baseline shows the data cannot support the job; you pay for work done.
- **Exit.** Code, prompts, harness and report are handed over with no lock-in.

## When the right result is "do not build"

There are three honest outcomes. **Pass:** build, with the scorecard as the acceptance test and cost per task as the budget. **Close:** change the data, the process or the scope and re-run once, not an open-ended extension. **Fail:** stop. A clear no is a deliverable, and it just saved the build budget.

Check two things before you accept a fail. If the failures trace to messy records or unclear policy, fix those first and re-run, because AI on top of a broken process only speeds up the mess. And if the job is standard, buying may beat building; our [build vs buy AI framework](/blogs/build-vs-buy-ai-decision-framework) sets out the cost model.

## How Algon scopes AI work

We start with a bottleneck review: the one task that costs the most time, and whether the process and data under it are ready for AI. We name the person who signs off AI output before anything is built, agree the use case, the data and the cost with you in writing, and build in short cycles so you see output on your own examples early. AI drafts run alongside the manual way until your team trusts them.

When we built the [AI admissions assistant](/work/admissions-ai-assistant) for a study-abroad consultancy, it answered from an approved knowledge base, and its answers were tested against real student questions before anything went live. The [follow-up automation](/work/admissions-follow-up-automation) behind it replaced about four hours a day of manual chasing. If AI is the wrong fix for your task, we say so in the first conversation. Read more about our [AI development services](/ai-development/ai-development-services).

## What to do next

1. Pick one task and write the question as one sentence with a number in it.
2. Collect 50 to 100 real cases, mask personal data, mark the right answers and lock 70% as the test set.
3. Score your current process on the same set to get the baseline.
4. Ask any vendor to quote in weeks, hours and cost per task, with a week-4 report scored against your pass marks.
5. Hold the go, change or stop decision on the day, in writing, with your named owner present.`,
    faq: [
      {
        q: "What is an AI proof of concept and how long does it take?",
        a: "It is a small, fixed-scope test that answers one question: can an AI model do one specific job well enough on your real data to justify building it? A focused POC takes about four weeks and ends in a go, change or stop decision against pass marks written before the build starts.",
      },
      {
        q: "How much does an AI POC cost in India, the UAE and the US?",
        a: "Seller-published asking prices are about $15,000-$50,000 in the US, AED 70,000-150,000 for a PoC or MVP in the UAE and low single-digit lakhs in India. These come from vendor pages with different scopes, so convert any quote into engineer hours and compare those.",
      },
      {
        q: "What is the difference between an AI POC, a pilot and an MVP?",
        a: "A POC tests whether the technology can do the job on your data. A pilot is a limited live deployment with real users over a set period, and an MVP is the smallest working product people can use and pay for. The order is usually POC, then pilot or MVP.",
      },
      {
        q: "What success criteria should an AI POC have before it starts?",
        a: "One question with a number in it, a test set of 20 to 100 real cases with the right answers marked, a baseline from your current process and written pass marks, including hard stops such as zero invented prices. Set the pass mark on the lower end of the confidence interval, since 20 samples are too few to certify a pass.",
      },
      {
        q: "Should an AI POC be fixed-fee or time-and-materials?",
        a: "Fixed fee for the POC, because the scope is small and the exit criterion is clear. Move to time and material or short milestones for the build, because what the POC finds changes the requirements. Tie the final POC payment to a scored report, not a demo.",
      },
      {
        q: "Why do most AI POCs never reach production?",
        a: "Common causes are poor data quality, weak risk controls, escalating costs and unclear business value. Gartner forecast that at least 30% of generative AI projects would be abandoned after POC by the end of 2025, and an S&P Global survey found the average organisation scrapped 46% of POCs. A POC that checks only accuracy and ignores cost per task and ownership repeats the pattern.",
      },
    ],
    cta: {
      title: "Scope one AI task before you fund a build",
      text: "Tell us which job takes the most manual effort. We will tell you whether a four-week POC, a simpler automation or nothing at all is the right first step.",
      href: "/ai-development/ai-development-services",
    },
  },
]

export default posts
