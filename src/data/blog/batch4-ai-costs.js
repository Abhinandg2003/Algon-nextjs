// Batch 4: five AI & Automation cost and decision posts (n8n pricing, agency pricing, ROI payback, build vs buy, AI readiness).
const posts = [
  // PURPOSE: Owners and ops leads pricing n8n for India/UAE/US who need the real bill, not the plan names: it reads n8n's own page on the day (euros, converted), defines what counts as an execution from the docs, and runs three workloads through Cloud, self-hosted (AWS Mumbai/UAE list prices plus upkeep hours) and Zapier so the break-even is a number they can re-run.
  {
    slug: "n8n-pricing-cloud-vs-self-hosted",
    title: "n8n Pricing in 2026: Cloud vs Self-Hosted, With a Worked Break-Even",
    metaTitle: "n8n Pricing 2026: Cloud vs Self-Hosted Break-Even",
    description:
      "n8n pricing checked 1 December 2026: Cloud, Business and free Community costs in EUR, USD, INR and AED, with a worked break-even for self-hosting.",
    excerpt:
      "What n8n really costs: plan prices checked on 1 December 2026, what counts as an execution, and three workloads priced on Cloud, self-hosted and Zapier.",
    category: "AI & Automation",
    tags: ["n8n", "Pricing", "Self-Hosting", "Workflow Automation"],
    keywords: [
      "n8n pricing",
      "n8n cost",
      "n8n cloud pricing",
      "n8n self hosted cost",
      "how much does n8n cost",
      "n8n pricing india",
      "n8n enterprise pricing",
      "n8n vs zapier pricing",
    ],
    date: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1600&q=80",
    imageAlt: "Laptop on a sofa showing charts and dashboards, representing comparing n8n Cloud and self-hosted costs",
    content: `n8n Cloud costs €20 a month for Starter (2,500 executions) and €50 a month for Pro (10,000 executions) on annual billing. The Business plan is €667 a month and runs only on your own server, and the Community edition is free to self-host for your own internal use. We read these figures from [n8n's pricing page](https://n8n.io/pricing/) on 1 December 2026. Plans change, so check the page again before you buy.

Free software still has a cost. In the worked example below, n8n Cloud Pro is cheaper than running your own server at 9,000 executions a month at every labour rate we tried. Self-hosting starts to win above Pro's 10,000 executions at India and UAE labour rates, and is the only self-serve route past 50,000.

n8n quotes in euros. Its own overage line pairs €4,000 with $4,800, so we convert at $1.20 to the euro. At about Rs 94 and AED 3.67 to the US dollar (all approximate), one euro is roughly Rs 113 and AED 4.40. For what n8n is and where it fits, see our [n8n workflow automation guide](/blogs/workflow-automation-with-n8n).

## What n8n charges, plan by plan (checked on 1 December 2026)

| Plan | Runs on | Per month, annual billing | Per month, monthly billing | Executions a month | Notable limits and features |
|---|---|---|---|---|---|
| Community | Your own server | Free | Free | Set by your hardware | Almost the full product; no SSO, environments, Git version control, shared projects or external secrets |
| Starter | n8n Cloud | €20 (about $24, Rs 2,256, AED 88) | €24 | 2,500 | 5 concurrent executions, 1 shared project, 5-minute execution limit |
| Pro | n8n Cloud | €50 (about $60, Rs 5,640, AED 220) | €60 | 10,000, or 50,000 for €1,450 a year (€145 on monthly billing) | 3 shared projects, global variables, admin roles, 20 concurrent executions (50 on the 50,000 tier), 40-minute execution limit |
| Business | Self-hosted only | €667 (about $800, Rs 75,200, AED 2,936) | €800 | 40,000, with tiers up to 500,000 | SSO and LDAP, environments, Git version control, 6 shared projects; the pricing page also lists queue mode here, though n8n's docs put it in Community |
| Enterprise | Cloud or self-hosted | Quote | Quote | Quote | 200+ concurrent executions, external secrets, log streaming, audit logging, SLA support |

Four details most pricing guides skip. First, Business is not on n8n Cloud: n8n's FAQ says it is self-hosted only for now. Second, self-hosted Business and Enterprise keys must contact n8n's licence server daily, and Business overage is €4,000 ($4,800) per extra 300,000 executions. Third, companies with under 20 employees can apply for n8n's Startup plan, which takes 50% off Business. Fourth, hosted plans keep data in Frankfurt, Germany. If a client contract or a sector rule needs data in India or the UAE, that settles hosting before price does.

> **Watch out:** SSO and environments are not sold on the self-serve Cloud plans. The only listed route to them without a sales call is the self-hosted Business licence.

## What counts as one n8n execution?

n8n defines an execution as one run of an entire workflow, however many steps it has and however much data it processes. Per [n8n's docs](https://docs.n8n.io/build/understand-workflows/understand-executions), only production executions count towards your quota. Manual runs while you build, sub-workflow runs (only the parent counts), error-workflow runs, polls that find nothing and malformed webhook calls that fail before the workflow starts are not counted. The docs do not say how automatic retries of a failed step are counted, so ask n8n if retries are frequent in your workflows.

Three sizing traps follow from that definition:

1. **Schedules add up.** A schedule every 5 minutes is 288 runs a day, about 8,640 a month. One such workflow uses most of Pro's 10,000.
2. **Chat agents run once per inbound message.** n8n's own FAQ tells you to multiply conversations by messages per conversation. 200 conversations a day at 6 messages each is 1,200 runs a day, or 36,000 a month, which needs the 50,000 tier. Our [WhatsApp AI agent guide](/blogs/whatsapp-ai-agent-for-business-india) covers the messaging fees on top.
3. **One event per run is the expensive design.** 50,000 events a day handled in batches of 100 is 500 runs a day, 15,000 a month. That fits the 50,000 tier instead of needing an enterprise quote.

> **Key takeaway:** Design moves the bill more than hosting does. Batch whatever can wait a few minutes before you compare plans.

## Three workloads, priced on Cloud and self-hosted

Inputs, so you can swap in your own:

- **Plans and licences:** n8n's page, as in the table above.
- **Server:** AWS on-demand list prices for Linux at 730 hours a month, read from [AWS's public price list](https://aws.amazon.com/ec2/pricing/on-demand/) on 1 December 2026. Mumbai: t3.medium (2 vCPU, 4 GiB) $0.0448 an hour, $32.70 a month; t3.large (8 GiB) $0.0896, $65.41; m6i.large $0.101, $73.73. The UAE region's t3.medium is $0.0502 an hour, $36.65 a month, about 12% more. Reserved pricing is lower.
- **Upkeep** (patching, upgrades, backup checks, alerts): our planning assumption, not a measurement. 3 hours a month for workload A, 8 for B, 20 for C.
- **Loaded cost of an engineer's hour:** illustrative, $15 India, $35 UAE, $75 US. Use your own.

| Workload | n8n Cloud | Self-hosted Community: server + upkeep (India / UAE / US labour) | Business licence instead |
|---|---|---|---|
| A: 300 runs a day (9,000 a month) | Pro 10,000: $60 a month | One t3.medium + 3 h: $77.70 / $137.70 / $257.70 | Not needed |
| B: 5,000 a day (150,000 a month) | Above self-serve Cloud (Pro stops at 50,000): Enterprise quote | Main and worker on two t3.large + 8 h: $250.82 / $410.82 / $730.82 | About $2,189 a month on top (150,000 tier: €21,890 a year on annual billing, or €2,189 a month on monthly billing) |
| C: 50,000 a day (1.5 million a month) | Enterprise quote | One main and three workers on m6i.large + 20 h: $594.92 / $994.92 / $1,794.92 | Tiers end at 500,000, then Enterprise quote |
| C batched 100 to a run (15,000 a month) | Pro 50,000 tier: about $145 a month | As workload A | Not needed |

How to read it:

- **A:** self-hosting saves $27.30 a month on the server. That is under two hours of upkeep at $15 and under one hour at $35 or $75. Cloud wins unless a residency rule or company policy forces self-hosting.
- **C batched:** Pro's 50,000 tier is about $145 a month. A server like workload A's is cheaper at India ($77.70) and UAE ($137.70) labour rates and dearer at US rates ($257.70), so run this row with your own upkeep hours.
- **B and C:** Pro Cloud stops at 50,000 executions, so you either self-host or talk to sales. Per [n8n's edition docs](https://docs.n8n.io/hosting/community-edition-features/), queue mode (executions spread across worker processes) is included in the free Community edition. So at B the Business licence buys governance, not capacity: SSO, environments, Git version control and shared projects.
- **Sizing for B and C** is our planning assumption, not a benchmark. Load-test with your real workflows before you commit.

## When is Zapier or Make cheaper than n8n?

Zapier counts every successful action step as a task and does not count triggers, per [its pricing page](https://zapier.com/pricing). The same three workloads, with one trigger and four action steps per run, priced from the plan selector on that page on 1 December 2026:

| Workload | Zapier tasks a month | Zapier Professional, annual billing | n8n for comparison |
|---|---|---|---|
| A | 36,000 | 50,000-task tier: $3,468 a year, $289 a month | Cloud Pro: $60 a month |
| B | 600,000 | 750,000-task tier: $23,988 a year, $1,999 a month | Community from $251 a month; Business licence about $2,189 |
| C | 6,000,000 | Above the 2,000,000-task self-serve ceiling: enterprise | Community from $595 a month |

Zapier is cheaper only at very small volumes. 100 runs a month of that four-step workflow is 400 tasks. That fits Zapier's 750-task Professional entry tier at $19.99 a month on annual billing, against €20 (about $24) for n8n Starter. Beyond that, per-run counting favours n8n, and every extra step per run widens the gap.

Make bills in credits: most actions use one credit, and routers and error handlers use none. Its plan prices would not load for us on the day, so we do not quote them. Price your own workload on Make's page before ruling it in or out. Our [workflow automation tools comparison](/blogs/ai-workflow-automation-tools) covers the non-price differences.

## The costs that are not on the pricing page

- **Upkeep hours.** Upgrades, backups with a tested restore, monitoring and alerts on failed executions. Our [n8n production-readiness checklist](/blogs/n8n-production-readiness-checklist) lists what that work is.
- **Queue-mode parts.** Queue mode needs Redis and PostgreSQL alongside n8n, and n8n's docs say SQLite is not supported with it.
- **What Community leaves out.** No SSO, environments, Git version control, external secrets, log streaming, or sharing of workflows and credentials between users. A team of five builders usually outgrows it.
- **Execution history.** Starter keeps 2,500 saved executions and 7 days of logs; Pro keeps 25,000 and 30 days. If you need a longer audit trail, that decides the plan.
- **Licence terms.** The Sustainable Use License allows use "only for your own internal business purposes or for non-commercial or personal use". Read it before an agency hosts n8n for you on its own server. We avoid the question by keeping the instance, the licence and the cloud account in your name.
- **Failure handling.** Retried or duplicated webhooks create duplicate records unless workflows are idempotent. See [webhook reliability, idempotency and retries](/blogs/webhook-reliability-idempotency-retries).

> **Tip:** Count executions from your real trigger logs, not from the number of workflows. A single noisy webhook can use more of the quota than ten scheduled jobs.

## Which option fits? Five rules

1. **Under about 10,000 executions a month, no residency requirement:** Cloud Starter or Pro. The licence costs less than the hour you would spend on upkeep.
2. **A contract or sector rule needs data in India or the UAE:** self-host in that region and budget the upkeep hours. Add Business if several people build and need SSO, environments or Git.
3. **Above 10,000 executions a month:** price Pro's 50,000 tier (about $145) against a server plus upkeep at your own labour rate. Past 50,000, batch first, then self-host Community for one builder or team, Business for several, and ask n8n for an Enterprise quote only if you need Cloud hosting at that scale.
4. **Many steps per run and real volume:** n8n counts runs, so it gets cheaper per step than per-task tools. Under about 750 tasks a month, Zapier's entry plan is fine.
5. **Nobody on staff can own a server:** pay for Cloud, or pay for managed upkeep. An unpatched public n8n instance is the expensive outcome.

## How Algon sizes and runs n8n for clients

We build workflow automations in n8n where it fits, in a small custom service where it does not, and sometimes with a setting in software you already own. Before we size a plan we count executions the way n8n bills them: schedules, one run per event, chat turns, and whether batching would cut the number. Then we price Cloud, self-hosted and a different tool side by side, with your own upkeep hours in the sum.

The instance, the licence key and the cloud account stay in your name, so you can leave without a migration project. Every run is logged, and a named person on your side is alerted when one fails. Our [admissions follow-up automation](/work/admissions-follow-up-automation) replaced about four hours a day of manual chasing with event-driven follow-ups. If you want your own workload sized, start with our [workflow automation](/ai-development/workflow-automation) service, or ask us to take over the upkeep through [managed engineering services](/product-engineering/managed-engineering-services).

## What to do next

1. List your workflows and count last month's production executions for each, using the counting rules above.
2. Batch anything that can wait a few minutes, then recount.
3. Check whether any contract or sector rule needs data in India or the UAE. n8n Cloud keeps data in Frankfurt.
4. Fill the three-workload table with your own server quote and your own upkeep hours.
5. Re-read n8n's pricing page on the day you buy. These numbers were checked on 1 December 2026.`,
    faq: [
      {
        q: "How much does n8n cost per month (Cloud vs self-hosted)?",
        a: "On n8n Cloud, Starter is €20 a month and Pro is €50 a month on annual billing (€24 and €60 on monthly billing), for 2,500 and 10,000 executions. Self-hosted Community is free, so you pay for a server and upkeep: in our worked example $77.70 to $257.70 a month at 9,000 executions, depending on labour rates. Business, self-hosted only, is €667 a month on annual billing for 40,000 executions.",
      },
      {
        q: "Is n8n free to use for a business?",
        a: "The Community edition is free to self-host under the Sustainable Use License, which allows use for your own internal business purposes. It leaves out SSO, environments, Git version control, shared projects and external secrets. You also pay for the server and for the hours that keep it patched, backed up and monitored.",
      },
      {
        q: "What counts as one execution on n8n Cloud, and do test runs and retries count?",
        a: "One execution is one run of the whole workflow, whatever its length. Per n8n's docs, manual test runs, sub-workflow runs (only the parent counts), error-workflow runs, empty polls and malformed webhook calls rejected before the workflow starts do not count. The docs do not say how automatic retries are counted, so confirm with n8n if you rely on them.",
      },
      {
        q: "At what volume is self-hosting n8n cheaper than n8n Cloud?",
        a: "Not at 9,000 executions a month in our worked example: Cloud Pro at about $60 beats a server plus even three hours of upkeep. At 15,000 a month, Pro's 50,000 tier is about $145, so self-hosting wins at India and UAE labour rates ($77.70 and $137.70) but not at US rates ($257.70). Past 50,000 a month it is the only self-serve route, and a residency rule can force it earlier. Batching events can keep you on Cloud for longer.",
      },
      {
        q: "What are the hidden costs of self-hosting n8n?",
        a: "Upkeep hours for upgrades, backups with a tested restore and monitoring; Redis and PostgreSQL if you need queue mode; and the features Community omits, such as SSO, environments, Git version control and credential sharing. There is also a licence question if an agency hosts n8n for you on its own server. Keep the instance and licence in your name.",
      },
      {
        q: "Is n8n cheaper than Zapier or Make for high-volume workflows?",
        a: "Against Zapier, yes once volume is meaningful: n8n counts one execution per run, Zapier counts each successful action step. A four-step workflow at 9,000 runs a month is 36,000 Zapier tasks, about $289 a month on annual billing, against about $60 for n8n Cloud Pro. We could not read Make's plan prices on the day, so price Make on its own page.",
      },
      {
        q: "Where does n8n Cloud store my data?",
        a: "n8n's pricing FAQ says hosted plans store data on servers in Frankfurt, Germany. If you need India or UAE residency for a client or sector rule, self-host in the region you need.",
      },
    ],
    cta: {
      title: "Get your n8n workload sized and priced",
      text: "Send us your workflows and monthly volumes. We will count executions the way n8n bills them and tell you whether Cloud, self-hosted or a different tool is cheaper.",
      href: "/ai-development/workflow-automation",
    },
  },

  // PURPOSE: Buyers holding an AI automation quote (India/UAE/US) who find only agency-side price blogs that disagree tenfold: this gives a buyer-side quote anatomy, a labelled rate-band sanity check, run costs computed from Meta/Anthropic/n8n price lists for three scenarios, and a line-by-line quote comparison with red flags.
  {
    slug: "ai-automation-agency-pricing",
    title: "AI Automation Agency Pricing: How to Read a Quote (India, UAE, US)",
    metaTitle: "AI Automation Agency Pricing: Models and Quote Check",
    description:
      "AI automation agency pricing explained for buyers: per-workflow, retainer and outcome models, what is billed separately, and how to compare two quotes.",
    excerpt:
      "How AI automation agencies charge, what is billed on top, and how to check a quote line by line, with run costs worked out from vendor price lists.",
    category: "AI & Automation",
    tags: ["AI Automation", "Pricing", "Agencies", "Procurement"],
    keywords: [
      "ai automation agency pricing",
      "ai automation agency cost",
      "ai automation services price",
      "ai automation retainer",
      "ai automation agency in india",
      "how much does an ai automation agency charge",
      "ai automation pricing models",
      "ai automation quote",
    ],
    date: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80",
    imageAlt: "Person signing a document on a desk, representing reviewing and agreeing an AI automation quote",
    content: `An AI automation agency usually charges in one of four shapes: a fixed fee to build each workflow, time and materials, a monthly retainer to run and change it, or a fee tied to an outcome such as a booked call. Platform licences, model usage, WhatsApp or telephony fees and hosting are normally billed on top. Published prices for these shapes vary by up to ten times between sources, and most are written by agencies for agencies.

This guide is for the person receiving the quote. It shows what a quote should contain, works out the run costs from the vendors' own price lists, and ends with a table for comparing two quotes. We state no Algon prices here, because we price after scoping. The section near the end explains how.

## The four pricing models and when each fits

| Model | You pay for | Fits when | Main risk | Ask for |
|---|---|---|---|---|
| Fixed fee per workflow | A defined build against written acceptance tests | Scope is clear and the systems have APIs | Scope gaps become paid change requests | A list of what is in scope, and acceptance tests by metric |
| Time and materials | Hours at an agreed rate, usually capped | Scope is uncertain or the data needs exploring first | Open-ended spend | A cap per phase and a weekly hours report |
| Monthly retainer | Monitoring, fixes, small changes, review of failures | Automations touch customers or money every day | Paying for hours you do not use | Hours included, response time, who is alerted |
| Outcome or usage-linked | A price per booked call, qualified lead or resolved ticket | The outcome is countable and hard to game | Disputes over definitions; the agency optimises the metric | A written definition, tracking you can audit, a cap |

A common hybrid is a build fee, a small retainer and running costs paid straight from your own accounts. Treat any quote that shows only one number as unfinished. Our guide to [fixed price vs time and material](/blogs/fixed-price-vs-time-and-material) goes deeper on the first two rows.

> **Key takeaway:** The pricing shape matters less than whether the quote names what is in scope, how it is accepted and who watches the automation after launch.

## What published ranges say, and why not to anchor on them

Two agency-side guides that appear for this search show how wide the numbers are:

| Source (date) | Single workflow or project | Monthly retainer | Basis given |
|---|---|---|---|
| [Digital Agency Network](https://digitalagencynetwork.com/ai-automation-pricing/) (updated Aug 2025) | Project-based $5,000 to $50,000 | From about $2,500, can pass $20,000 | Project range cites a 2024 marketing benchmark report; retainer range gives no source |
| [Taskip](https://taskip.net/ai-automation-agency-pricing/) (updated 23 Nov 2026) | $1,500 to $5,000 for one workflow; $5,000 to $20,000 multi-system | $500 to $1,500 for one workflow; $1,500 to $4,000 mid-market | Says its ranges "track closely" with unnamed 2026 guides |

Both are vendor-reported and written mainly for agencies setting their own prices. One puts a single workflow at up to $5,000, the other starts projects at $5,000. Neither names a survey you can check. Use them to learn that quotes vary widely, not to judge yours.

## Build a quote from parts: a sanity check

A fixed build fee is hours times a blended hourly rate, plus testing and handover. Hours depend more on how many systems must be connected, and how messy they are, than on how many steps the workflow has. Digital Agency Network makes the same point: off-the-shelf connectors lower cost, and custom APIs and security requirements raise it.

For rates, a vendor guide citing Clutch ([IndiaNIC](https://www.indianic.com/resources/cost-to-hire-a-dev-agency-2026), updated June 2026) gives agency bill rates of about $100 to $150 an hour or more in the US, Canada and Australia, $50 to $99 in Eastern Europe, and $25 to $49 in India. We could not check Clutch's own page and found no 2026 band for the UAE, so treat these as indicative. A hypothetical single workflow of 80 build hours (two person-weeks, not a benchmark) then looks like this:

| Where the agency is based | Hourly band | 80 build hours |
|---|---|---|
| India | $25 to $49 | $2,000 to $3,920 |
| Eastern Europe | $50 to $99 | $4,000 to $7,920 |
| US, Canada, Australia | $100 to $150 | $8,000 to $12,000 |

Use it two ways. A fixed quote far below the band for its stated hours usually has something missing: testing, failure alerts or handover. A quote far above it deserves a request for the hours behind it. If an agency will not say how many hours it assumed, that is information too.

An India-based team costs less per hour. What you trade is time-zone overlap (workable with the UAE, narrower with the US) and on-site days, which should be planned and priced. A UAE or US agency gives local presence and contracts at a higher rate, so ask who actually builds the work. More on that in our guide to [outsourcing software development to India](/blogs/outsourcing-software-development-to-india).

## What gets billed separately, with real prices

Check that each line below sits in your own accounts instead of being resold inside a fee. Prices are the vendors' own, checked on 1 December 2026.

| Line | Example from the vendor's price list |
|---|---|
| Workflow platform | n8n Cloud Pro €50 a month for 10,000 executions, Starter €20 for 2,500 (see our [n8n pricing breakdown](/blogs/n8n-pricing-cloud-vs-self-hosted)); Zapier Professional from $19.99 a month for 750 tasks |
| Model usage | [Anthropic list prices](https://platform.claude.com/docs/en/about-claude/pricing) per million tokens: Claude Sonnet 5.5 $2 in, $10 out; Claude Haiku 5.5 $0.10 in, $0.50 out |
| WhatsApp messages | [Meta's rate card](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) from 1 October 2026, per delivered message before tax and provider fees: India marketing Rs 0.8631, utility Rs 0.115; UAE marketing AED 0.2115, utility AED 0.0576. Service replies are free for the first 1,000 a month per number |
| Hosting | AWS Mumbai t3.medium (2 vCPU, 4 GiB): $0.0448 an hour, about $32.70 a month, on-demand list price |
| Your own time | A reviewer for the first weeks, data clean-up, test cases |

## Three scenarios: what running them costs

Run costs are small and calculable, so an agency fee that is mostly "AI usage" deserves questions. This is our arithmetic, with tokens per item as our assumptions:

| Scenario | Volume | What drives the build quote | Run cost per month |
|---|---|---|---|
| Lead follow-up: form to CRM to WhatsApp and email sequence | 400 enquiries | CRM write access, template approval, de-duplication, escalation timers | n8n Pro $60 (about 2,400 runs, 6 per lead) + WhatsApp Rs 736 (about $7.83) for one utility and two marketing messages per lead + model $2.40 (1,500 in, 300 out per lead on Sonnet 5.5) = about $70. In the UAE the same messages cost AED 192 (about $52), so about $115 |
| Invoice capture into Tally or Zoho Books | 400 invoices | Posting API, GST field checks, exception queue | n8n Starter $24 + model $7.20 (6,000 in, 600 out per invoice) = about $31. On Haiku 5.5 the model line is $0.36 |
| Support triage and draft replies | 600 tickets | Helpdesk API, grounding in your knowledge base, escalation rules | n8n Pro $60 + model $6.00 (3,000 in, 400 out per ticket) = about $66 |

Model usage is a rounding error in all three. What an agency fee pays for is design, integration, testing and the person who sees failures first. Ask for platform, model and messaging costs itemised, in your accounts, at the vendor's price. To choose which workflow comes first, use our guide to [finding what to automate first](/blogs/process-mining-what-to-automate-first).

> **Watch out:** WhatsApp costs differ a lot by country. The same three-message sequence costs several times more per lead in the UAE than in India at Meta's list rates, before provider fees. See our [WhatsApp AI agent guide](/blogs/whatsapp-ai-agent-for-business-india).

## Compare two quotes line by line

| Line | Good sign | Red flag |
|---|---|---|
| Scope | Workflows, systems, channels and monthly volumes listed | "AI automation" with no list |
| Acceptance | Metric-based tests agreed before the build, for example correct routing on 100 real cases | Acceptance means a demo |
| Integrations | Named per system, with the access you must provide | One lump called "integrations" |
| Run costs | Platform, model, messaging and hosting itemised, in your accounts | Bundled into the fee and resold at a markup |
| Maintenance | Retainer hours, response time, who is alerted on failure | No line, or "support available" |
| Error handling | Logs, retries and failure alerts to a named owner | Not mentioned |
| Handover | Workflows, credentials and documentation transferred; code and accounts in your name | Accounts held by the agency |
| Changes and exit | A stated rate or hours for changes; notice period; data return | "Quoted separately" with no rate |

A retainer should buy monitoring with alerts to a named owner, fixes when an API, a message template or a model changes, a set number of change hours, and a monthly report of runs, failures and cost.

To compare two quotes on the same basis, work out the first-year cost: build fee, plus 12 months of retainer, platform, model, messaging and hosting, plus change requests at their rate, plus your own reviewer hours. A cheaper build with no maintenance line often becomes the dearer first year once a changed API, template or model needs fixing at an unquoted rate. If you are choosing between firms, our guide to [choosing an AI development company](/blogs/how-to-choose-an-ai-development-company) covers the wider checklist.

## How Algon scopes and prices automation work

We do not publish a rate card, because the price depends on the systems, volumes and rules involved. What we can show is how we get to a number. A bottleneck review looks at the process and the data first. We then agree the use case, the named reviewer, the data involved and the cost, and you approve before anything is built.

We build in short cycles you see early, run the automation alongside your manual process until your team trusts it, and hand over with a named owner on your side who is alerted when a run fails. Platform, model and messaging accounts and the code are in your name, so running costs go to the vendors directly at their prices. Our [admissions follow-up automation](/work/admissions-follow-up-automation) replaced about four hours a day of manual chasing. If an automation will not pay for itself we say so, and our [ROI worked example](/blogs/ai-automation-roi-payback-calculation) shows the arithmetic. Start with our [workflow automation](/ai-development/workflow-automation) service.

## What to do next

1. Write a one-page scope before asking for quotes: systems, monthly volumes, what "done correctly" means and who reviews.
2. Ask two or three agencies for itemised quotes using the table above, and ask each how many hours it assumed.
3. Work out the run costs yourself from the vendors' price lists, as in the scenarios.
4. Insist on platform, model and messaging accounts, and the code, in your name.
5. Start with one workflow as a paid pilot with written pass or fail tests.`,
    faq: [
      {
        q: "How much does an AI automation agency charge per workflow?",
        a: "Published ranges are vendor-reported and inconsistent: one guide puts a single workflow at $1,500 to $5,000, another starts projects at $5,000. Check a quote by multiplying its stated hours by a rate band for the agency's base (about $25 to $49 an hour in India and $100 to $150 or more in the US, per a vendor guide citing Clutch), then add testing and handover.",
      },
      {
        q: "What is a typical monthly retainer for maintaining automations?",
        a: "Vendor-reported figures run from $500 to $1,500 a month for a single workflow to $2,500 and above for larger estates, with no audited source behind them. Judge a retainer by what it buys: monitoring with alerts to a named owner, fixes when APIs, templates or models change, a set number of change hours and a monthly report.",
      },
      {
        q: "Fixed price, retainer or outcome-based: which should I choose?",
        a: "Use a fixed fee when scope and systems are clear, time and materials with a cap when they are not, and a retainer once automations touch customers or money daily. Outcome-based pricing only works when the outcome is countable, defined in writing and tracked in a way you can audit.",
      },
      {
        q: "What is usually billed separately from the agency fee?",
        a: "Workflow platform licences, model usage, WhatsApp or telephony messaging, and hosting. These should sit in your own accounts at the vendors' prices. In our three scenarios they came to about $31 to $115 a month, so model usage is rarely the big line.",
      },
      {
        q: "Are Indian AI automation agencies cheaper, and what do you trade off?",
        a: "Hourly bands are lower in India, about $25 to $49 against $100 to $150 or more in the US, per a vendor guide citing Clutch. You trade time-zone overlap, which works well with the UAE and less so with the US, and on-site days, which should be planned and priced. Ask who builds the work wherever the agency sits.",
      },
      {
        q: "How do I compare two AI automation quotes?",
        a: "Put both through the same lines: scope, acceptance tests, integrations, itemised run costs, maintenance, error handling, handover and exit. Then compute the first-year cost for each: build, plus 12 months of retainer and running costs, plus change requests at their rate, plus your own reviewer hours.",
      },
    ],
    cta: {
      title: "Get a scoped quote you can check line by line",
      text: "Tell us the workflow, the systems it touches and the monthly volume. We will scope it, name the reviewer and itemise the cost before anything is built.",
      href: "/ai-development/workflow-automation",
    },
  },

  // PURPOSE: Owners deciding whether an AI automation pays back who only find vendor calculators: one end-to-end 600-tickets-a-month example with baseline, net hours, rework, review time, run costs and payback at India, UAE and US labour rates, a sensitivity table, and the honest result that labour savings alone fail at low wage rates and small volume.
  {
    slug: "ai-automation-roi-payback-calculation",
    title: "AI Automation ROI: A Worked Payback Calculation (INR, AED, USD)",
    metaTitle: "AI Automation ROI: Worked Payback Calculation",
    description:
      "AI automation ROI worked step by step for 600 tickets a month: hard vs soft savings, run and error costs, and payback at India, UAE and US labour rates.",
    excerpt:
      "A full payback calculation for one AI workflow, with the costs vendor calculators leave out, a stress test and what changes the answer in India, the UAE and the US.",
    category: "AI & Automation",
    tags: ["AI ROI", "Payback", "AI Automation", "Cost Modelling"],
    keywords: [
      "ai automation roi",
      "ai roi calculator",
      "ai payback period",
      "how to calculate roi on ai automation",
      "cost per resolved task",
      "ai agent roi calculator",
      "hard vs soft savings ai",
      "ai automation payback",
    ],
    date: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1600&q=80",
    imageAlt: "A green seedling growing from a pile of coins, representing the return on an AI automation investment",
    content: `AI automation ROI comes down to two numbers, the net monthly benefit and the upfront cost, and payback in months is the upfront cost divided by the net monthly benefit. The net monthly benefit is the value of hours that genuinely leave the process, minus everything it costs to keep the automation running: platform, model usage, review time, rework on its mistakes and maintenance. In the worked example below, one support workflow pays back in about 6 months at US labour cost, about 17 months at UAE cost, and never at Rs 250 an hour with 600 tickets a month.

The hourly costs are illustrative; the method is the same everywhere. It matters because ROI is where many AI projects fall short. IBM's 2025 study of 2,000 CEOs found that only 25% of AI initiatives had delivered the expected ROI over the last few years and only 16% had scaled enterprise-wide ([IBM, May 2025](https://newsroom.ibm.com/2025-05-06-ibm-study-ceos-double-down-on-ai-while-navigating-enterprise-hurdles)). Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027, citing escalating costs, unclear business value and inadequate risk controls ([Gartner, June 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)).

## The formula, in five lines

1. **Baseline.** Cases per month times minutes per case, measured over 4 to 8 weeks, not guessed.
2. **Hours saved.** Volume times (minutes before minus minutes after) divided by 60. "After" includes the human review that stays.
3. **Subtract what the automation creates.** Monitoring and evaluation upkeep, and rework on its errors.
4. **Value the net hours** at your loaded hourly cost, then subtract non-labour running costs: platform, model usage, maintenance.
5. **Payback in months** equals upfront cost (build plus your own one-off hours) divided by net monthly benefit.

## Worked example: 600 support tickets a month

The inputs, all illustrative placeholders for your own numbers:

- **Before:** 6 minutes per ticket to read, classify, route and draft a reply. **After:** 2 minutes to approve or edit the AI's draft.
- **Errors:** the AI misroutes 3% of tickets, and each costs 15 minutes of rework.
- **Upkeep:** 4 hours a month to review failures, update the test set and adjust prompts.
- **Build:** $4,250 (about Rs 4 lakh, AED 15,600), a placeholder for your own quote, plus 15 hours of your team's time for baselining, labelling 100 test tickets and training reviewers.
- **Platform:** n8n Cloud Pro, €50 or about $60 a month (see [n8n pricing](/blogs/n8n-pricing-cloud-vs-self-hosted)).
- **Model usage:** 3,000 tokens in and 400 out per ticket on Claude Sonnet 5.5 at $2 and $10 per million ([Anthropic's price list](https://platform.claude.com/docs/en/about-claude/pricing)): $0.010 a ticket, $6 a month.
- **Maintenance:** 15% of the build a year, $53.13 a month, a planning assumption.
- **Loaded cost per hour:** Rs 250 in India, AED 45 in the UAE, $30 in the US. Converted at about Rs 94 and AED 3.67 to the dollar.

| Line | India | UAE | US |
|---|---|---|---|
| Hours saved (600 x 4 minutes / 60) | 40 | 40 | 40 |
| Less upkeep | 4 h | 4 h | 4 h |
| Less rework (600 x 3% x 15 minutes) | 4.5 h | 4.5 h | 4.5 h |
| Net hours saved a month | 31.5 | 31.5 | 31.5 |
| Loaded cost per hour | Rs 250 ($2.66) | AED 45 ($12.26) | $30 |
| Value of net hours a month | $83.78 | $386.24 | $945.00 |
| Non-labour running cost (60 + 6 + 53.13) | $119.13 | $119.13 | $119.13 |
| Net benefit a month | -$35.35 | $267.11 | $825.87 |
| Upfront (build + 15 h of your time) | $4,289.89 | $4,433.92 | $4,700.00 |
| Payback | Never | 16.6 months | 5.7 months |

At Rs 250 an hour, 31.5 hours is worth $83.78 and the platform alone costs more. Change only the volume and the picture moves: running costs are covered at about 840 tickets a month, a 25-month payback arrives at 2,000, and a 7-month payback at about 5,000.

> **Key takeaway:** Where labour is cheap, hours saved rarely justify a small automation by themselves. Look for value that is not labour, such as faster lead response or errors avoided, or lower the cost with a simpler build.

## Hard savings and soft savings

**Hard savings** leave a budget line: a hire you no longer make, overtime or contractor hours you stop paying, refunds or credits you stop issuing. **Soft savings** are hours freed but not removed from any budget, plus faster replies and calmer teams.

Count soft savings at zero first. If the payback holds, they are upside. The test is simple: would these hours leave a budget line within six months? Forty hours spread across three people as 13 hours each does not reduce a salary. It is capacity, and capacity only has a cash value if you have a backlog or growth you would otherwise hire for.

## The costs vendor calculators leave out

- **Review and upkeep time.** The 4 hours a month above. Evaluation sets need new cases as products and policies change.
- **Rework on errors.** The 4.5 hours above. Errors that reach customers cost more than rework, so put a number on those too.
- **Maintenance.** APIs, message templates and models change. We assume 15% of the build a year; your own history may differ.
- **Your own one-off time.** Baselining, labelling test cases and training reviewers: 15 hours in the example.
- **Plan jumps.** Volume that outgrows a platform tier moves the bill in steps. n8n's 10,000-execution Pro plan and its 50,000 tier are priced differently.

For the build side of the bill, see [AI agent development cost](/blogs/ai-agent-development-cost), and for model spend, [LLM cost optimization](/blogs/llm-cost-optimization-caching-routing).

## Stress-test it before you commit

Same example, one change at a time. Payback in months:

| What changes | UAE | US |
|---|---|---|
| Base case | 16.6 | 5.7 |
| Volume 30% lower (420 tickets) | 32.1 | 9.2 |
| Error rate doubles to 6% | 20.9 | 6.8 |
| Build overruns by 50% ($6,375) | 27.3 | 8.5 |
| Reviewers only save half the time (4 minutes after, not 2) | Over 200 | 20.8 |
| n8n Starter ($24) instead of Pro | 14.6 | 5.5 |
| Volume doubles (1,200 tickets) | 6.4 | 2.5 |

Adoption is the biggest swing. If reviewers still spend 4 minutes per draft, the UAE case never pays back and the US case takes 21 months. Measure "minutes after" on real tickets during a pilot, before you sign for the full build.

> **Watch out:** A payback that only works in the base case is not a plan. Ask the vendor or your team to show it surviving volume down 30%, errors doubled and the build up 50%.

## Track cost per ticket after launch

Payback is a one-off decision. Cost per ticket is the number to watch every month. In the UAE column, a ticket cost 6 minutes of staff time before: 6 x $12.26 / 60 = $1.23. After the automation it costs $0.78: review time $0.41, platform, model and maintenance $0.20 (119.13 / 600), upkeep $0.08 and rework $0.09. Spread the $4,433.92 upfront over 36 months and it is $0.99.

The gap, about $0.45 a ticket across 600 tickets, is the $267 net benefit in the table. If next quarter's cost per ticket drifts up, the cause will be one of five things: review minutes, error rate, volume, model price or platform tier. That is why each is a line in the model.

## Measure the baseline before you build

Log four things for 4 to 8 weeks: volume, minutes per case, rework rate and first-response time. Use system timestamps where they exist. Otherwise time 20 cases with a stopwatch. Without a baseline you will be arguing from memory when the automation goes live. Our guides to [finding what to automate first](/blogs/process-mining-what-to-automate-first) and [support automation metrics](/blogs/ai-customer-support-automation-metrics) cover what to log and which numbers to watch.

## How Algon works out payback before anything is built

Our bottleneck review starts with these numbers: volume, minutes per case, who does the work and how often it goes wrong. We then agree the use case, the named reviewer, the data involved and the cost, and you approve before a build starts. The automation runs alongside your manual process, so its logs give measured minutes instead of promises.

If the arithmetic does not work, we tell you, and sometimes the right answer is a simpler rule or no automation at all. Our [admissions follow-up automation](/work/admissions-follow-up-automation) began with a clear problem: the director was spending about four hours a day chasing enquiries by hand, and event-driven follow-ups replaced that. To have your own workflow modelled, start with our [workflow automation](/ai-development/workflow-automation) service, and read how agencies price the build in [AI automation agency pricing](/blogs/ai-automation-agency-pricing).

## What to do next

1. Pick one workflow and measure its baseline for four weeks.
2. Fill the table above with your own volume, minutes, loaded hourly cost and a real quote.
3. Run the stress test. If the base case fails any row you cannot live with, change the scope, not the assumptions.
4. Count soft savings at zero, and name the budget line any hard saving will come from.
5. Pilot on real cases and re-measure "minutes after" before you commit to the full build.`,
    faq: [
      {
        q: "How do I calculate ROI on an AI automation?",
        a: "Divide upfront cost by net monthly benefit to get payback in months. Net monthly benefit is the value of hours that genuinely leave the process, at loaded hourly cost, minus platform, model usage, review time, rework on errors and maintenance. Upfront cost is the build plus your own one-off hours.",
      },
      {
        q: "What is a good payback period for AI automation?",
        a: "There is no sourced benchmark we trust, so set your own hurdle and check that the base case survives a stress test: volume down 30%, error rate doubled and build cost up 50%. In our example the base case pays back in 5.7 months at US labour cost and 16.6 months at UAE cost, and the UAE case stretches to 32 months if volume falls 30%.",
      },
      {
        q: "Which costs do vendor ROI calculators leave out?",
        a: "Monitoring and evaluation upkeep, rework on the AI's mistakes, maintenance when APIs, templates or models change, your own one-off hours for baselining and test cases, and plan-tier jumps as volume grows. In our example that is 4 hours of upkeep, 4.5 hours of rework, about $53 a month of maintenance and 15 hours of internal time.",
      },
      {
        q: "How do I measure a baseline before automating?",
        a: "Log volume, minutes per case, rework rate and first-response time for 4 to 8 weeks, from system timestamps where you can. If none exist, time 20 cases with a stopwatch. Do this before the build; otherwise you will compare the automation with a memory of how long things took.",
      },
      {
        q: "What is the difference between hard and soft savings?",
        a: "Hard savings leave a budget line: a hire avoided, overtime or contractor hours cut, refunds reduced. Soft savings are freed hours that stay on payroll, plus faster replies and better morale. Count soft savings at zero in the payback calculation and treat them as upside.",
      },
      {
        q: "How does the error rate change the ROI?",
        a: "Every error costs rework time, so a higher rate shrinks net hours. Doubling the example's rate from 3% to 6% adds 4.5 hours of rework a month and moves UAE payback from 16.6 to 20.9 months and US payback from 5.7 to 6.8 months. Errors that reach customers cost more than internal rework.",
      },
    ],
    cta: {
      title: "Model the payback on your own workflow",
      text: "Share one workflow, its monthly volume and who does it today. We will help you build the baseline and tell you honestly whether automation pays back.",
      href: "/ai-development/workflow-automation",
    },
  },

  // PURPOSE: A 50-person company choosing between an AI SaaS, a low-code build and custom code, who finds only number-free enterprise essays: this gives a 3-year cost model with a break-even volume and formula (buy side from a published per-outcome price, build side as labelled placeholders), five decision rules, the Menlo buy/build split with its sample caveat, and a six-question lock-in exit test.
  {
    slug: "build-vs-buy-ai-decision-framework",
    title: "Build vs Buy AI: A 3-Year Cost Model and Decision Rules",
    metaTitle: "Build vs Buy AI: 3-Year Cost Model and Decision Rules",
    description:
      "Build vs buy AI for a 50-person company: a 3-year cost model with a break-even volume, five decision rules and a six-question lock-in test, with sources.",
    excerpt:
      "When to buy an AI tool, when to build, and when to do both: a worked 3-year cost model with a break-even volume, plus a lock-in exit test.",
    category: "AI & Automation",
    tags: ["Build vs Buy", "AI Strategy", "TCO", "Vendor Lock-in"],
    keywords: [
      "build vs buy ai",
      "custom ai vs off the shelf",
      "build vs buy agentic ai",
      "ai tco",
      "buy or build ai tool",
      "ai build vs buy cost comparison",
      "ai vendor lock-in",
      "build vs buy ai small business",
    ],
    date: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80",
    imageAlt: "Three colleagues discussing around a table with laptops, representing a team deciding whether to build or buy AI",
    content: `Buy when the job is a commodity, your data may leave the building and the vendor's per-use price stays below what you would spend building and running your own. Build when the workflow is your edge, needs write-back into your own systems, or must stay in a region. Buy the model and build the integration when you are in between. The maths decides the middle case, so this post builds a three-year cost model with a break-even volume you can re-run with your own numbers.

Most buyers buy. Menlo Ventures' survey of 495 US enterprise AI decision-makers (7 to 25 November 2025) found that 76% of AI use cases were purchased rather than built internally, up from 53% purchased in 2024 ([Menlo Ventures, 2025](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/)). That sample is US enterprise decision-makers. A 50-person company in India or the UAE usually has few engineers to spare, which pushes the same way. Pricing decides when buying stops being the right answer.

## Build vs buy for AI: five decision rules

| Question | Points to buy | Points to build |
|---|---|---|
| Is the job a commodity (support chat, meeting notes, e-signature)? | Yes, many vendors do it | No, it is part of how you win |
| May the data leave your systems and region? | Yes, with a data processing agreement | A contract, sector rule or residency limit says no |
| Does it need to write back into your own systems (ERP, hospital system, Tally)? | Read-only or a standard connector exists | Custom write-back and approvals are the point |
| What is the volume pattern? | Low or spiky, so per-use pricing is cheap | High and steady, so a fixed run cost wins |
| Who will maintain it? | No engineer on staff | A named owner and a few hours a week |

If most answers sit in one column, the choice is easy. If they split, buy the model through an API and build the integration around it: your data model, hand-offs, logs and approvals. That hybrid is what most firms land on, and the next section prices it.

## A three-year cost model for a support agent

The use case: a 50-person company whose support inbox sees 300 to 1,500 AI-handled conversations a month. Three options, priced over 36 months:

- **Buy, per outcome.** Fin from Intercom is one published example. It lists $0.99 per outcome, with a $49 monthly minimum that includes 50 outcomes ([fin.ai pricing](https://fin.ai/pricing), checked 1 December 2026). Intercom's own helpdesk seats are an extra $19 a month; there is no seat cost on other helpdesks.
- **Build on low-code.** n8n plus an LLM plus your helpdesk API. Hypothetical build: $12,000. Run: n8n Cloud Pro about $60 a month ([n8n pricing](/blogs/n8n-pricing-cloud-vs-self-hosted)), model usage $0.066 a conversation, maintenance at 15% of the build a year ($150 a month).
- **Build in custom code.** Hypothetical build: $30,000. Run: a server at $65.41 a month (AWS Mumbai t3.large, on-demand list price), model usage, maintenance at 15% of the build a year ($375 a month).

The model line uses 6 model calls of 4,000 tokens in and 300 out per conversation on Claude Sonnet 5.5 at $2 and $10 per million tokens ([Anthropic's price list](https://platform.claude.com/docs/en/about-claude/pricing)): 24,000 x $2 / 1,000,000 + 1,800 x $10 / 1,000,000 = $0.066. The build costs are placeholders, not quotes. Replace them with yours.

| Outcomes a month | Buy (flat price) | Buy, price rises 10% a year | Low-code build | Custom build |
|---|---|---|---|---|
| 300 | $10,692 | $11,797 | $20,273 | $46,568 |
| 600 | $21,384 | $23,594 | $20,986 | $47,280 |
| 1,500 | $53,460 | $58,984 | $23,124 | $49,419 |

Break-even volume is where buying and building cost the same over three years:

Break-even outcomes a month = (build + 36 x fixed monthly run cost) / (36 x (price per outcome - model cost per outcome))

Fixed monthly run cost here means platform or server plus maintenance. For the low-code build that is (12,000 + 36 x 210) / (36 x 0.924) = about 588 outcomes a month, or about 530 if the vendor raises its price 10% a year. For custom code it is about 1,380. Below those volumes, buying is cheaper. Above them, building is cheaper, provided the build resolves as many conversations as the product does.

> **Watch out:** A built agent that resolves fewer conversations than the product costs more per resolution than this table shows. Test both on the same 100 real conversations before you trust any break-even.

## What changes in India and the UAE

Two inputs move the answer: what the build costs, and where the data may go.

**Build cost.** The break-even is very sensitive to it, and team location is one of the biggest levers on build cost. Holding the other inputs fixed (n8n Pro at $60 a month, maintenance at 15% of the build a year, model cost $0.066 a conversation):

| Low-code build cost | Maintenance a month | Break-even against $0.99 an outcome |
|---|---|---|
| $8,000 | $100 | About 414 outcomes a month |
| $12,000 | $150 | About 588 outcomes a month |
| $20,000 | $250 | About 937 outcomes a month |

In the rate bands we found, India-based agency hours cost roughly a quarter to a third of US ones (about $25 to $49 against $100 to $150 or more an hour), so the same scope can land in the top row for one buyer and the bottom row for another. We give those bands, with their limits, in our guide to [AI automation agency pricing](/blogs/ai-automation-agency-pricing).

**Data location.** A vendor's processing region can remove the buy option before price is compared. n8n Cloud, for example, stores data in Frankfurt. Anthropic's price list shows its first-party API routing globally by default, with a US-only option at 1.1 times the price, and lists no India or UAE option. Cloud-platform endpoints can differ, so check the region terms of every vendor in the chain, including the model provider, before you shortlist.

> **Key takeaway:** Break-even is not a fixed number. It moves with build cost, volume and the vendor's price, so re-run it whenever one of those changes.

## What the table leaves out

- **Features you would otherwise build or buy.** A product price typically bundles a chat widget, hand-off inbox, analytics, access control and security reviews. A build has to supply or skip them.
- **Quality parity.** The build only wins if it matches the product's resolution quality on your conversations. Our [guide to proofs of concept, prototypes and MVPs](/blogs/poc-vs-prototype-vs-mvp) explains how to test that cheaply.
- **Knowledge-base upkeep.** The same in every option, so it is excluded. Someone still has to keep answers current.
- **Time to value.** Buying can be live in days. A build takes weeks or months.
- **Price changes.** The 10% rise column is a sensitivity test, not a forecast. Vendors can change per-use prices, and we checked this one on 1 December 2026.

Our guides to [AI agent development cost](/blogs/ai-agent-development-cost) and [low-code and AI app builders](/blogs/low-code-ai-app-builders-limits) cover the build side in more detail. For clinics weighing a specific case, see [build vs buy for an AI medical scribe](/blogs/build-vs-buy-ai-medical-scribe).

## Lock-in: a six-question exit test

Ask these of any vendor before you sign, and of your own build before you depend on it:

1. Can you export your knowledge base, conversation logs and configuration in a usable format?
2. Who owns the prompts, evaluation sets and any fine-tuned models?
3. What is the notice period, and does the contract renew automatically?
4. What happens to your data on exit: how fast is it deleted, and can you get written confirmation?
5. If the vendor doubles its per-use price, what is your switch cost in weeks and money?
6. If the model behind the product changes or is retired, who retests and who pays?

If you cannot answer two or more, add a switch cost to the three-year number. If leaving would mean rebuilding the knowledge base and the integrations, that rebuild is a real line in the model.

## The hybrid most firms land on

Buy the model through an API and pay per token. Build the part that is yours: the connection to your systems, the approvals, the logs and the rules about what the AI may never do alone. You can swap the model when prices or quality change, and your prompts, test sets and workflows stay yours. This is the low-code row in the table, and it is where [LLM cost optimization](/blogs/llm-cost-optimization-caching-routing) pays off.

## How Algon helps you decide, and builds the integration

We tell you honestly when the right answer is a product you can buy. If one does the job at your volume, you should use it. Where the workflow needs write-back into your systems, approved content, or data kept in a region, we build the integration layer on proven building blocks from earlier deployments instead of starting from zero. Code and accounts are in your name, so you can leave.

We work around a named owner for every step and build in short cycles you see early. Our [admissions AI assistant](/work/admissions-ai-assistant) is an LLM assistant for a study-abroad firm that answers from approved content and turns conversations into qualified enquiries. To compare your own options with real numbers, start with our [AI development services](/ai-development/ai-development-services).

## What to do next

1. Pick one use case and write down its monthly volume.
2. Get the vendor's per-use price in writing, and a quote for a build.
3. Run the break-even formula with your numbers, plus a 10% price-rise case.
4. Test the vendor's trial and a prototype on the same 100 real cases.
5. Run the six-question exit test and add any switch cost to the three-year figure.`,
    faq: [
      {
        q: "Should a small business build or buy AI?",
        a: "Buy first for commodity jobs where your data may leave and the per-use price is low. Menlo Ventures found 76% of AI use cases at surveyed US enterprises were purchased in 2025. Build when the workflow is your edge, needs write-back into your own systems or has residency limits.",
      },
      {
        q: "What are the hidden costs of building AI in-house?",
        a: "Evaluation-set upkeep, maintenance when APIs, templates or models change (we assume 15% of the build a year), monitoring, and the product features you would otherwise buy, such as a hand-off inbox, analytics and access control. Staff time to own it is usually the largest one.",
      },
      {
        q: "When does custom AI beat an off-the-shelf tool?",
        a: "When volume is high and steady, when you need write-back into your own systems, or when a residency or contract rule keeps data away from the vendor. In our model the break-even is about 590 outcomes a month for a low-code build and about 1,380 for custom code, using placeholder build costs.",
      },
      {
        q: "What is a hybrid build-and-buy approach?",
        a: "You buy the model through an API and build the integration around it: your data model, hand-offs, logs and approvals. You pay per token, such as $2 in and $10 out per million on Claude Sonnet 5.5, and can swap models without losing your prompts, tests or workflows.",
      },
      {
        q: "How do I calculate the 3-year total cost of ownership of an AI tool?",
        a: "Add the build or setup cost to 36 months of run cost: licence or per-use fees, platform, model usage, hosting, maintenance, review time and any price rises. Then divide by outcomes handled to get cost per outcome, and compare options at your real volume.",
      },
      {
        q: "How do I avoid vendor lock-in with AI SaaS?",
        a: "Keep your knowledge base, logs and configuration exportable, own your prompts and evaluation sets, and keep accounts in your name. Run the six-question exit test before signing, and price any switch cost into the three-year model.",
      },
    ],
    cta: {
      title: "Compare build and buy with your own numbers",
      text: "Tell us the use case and monthly volume. We will tell you honestly whether to buy, build or do both, and what each would cost over three years.",
      href: "/ai-development/ai-development-services",
    },
  },

  // PURPOSE: Mid-size companies without a data team asking "are we ready for AI?" who only find consultancy surveys: this is a 20-question scored checklist with an evidence prompt per question, a 40-point score mapped to four outcomes (fix first / automate rules / pilot an agent / build), a weakest-link rule, a scored example and the Indian data-estate reality (Tally, Zoho, WhatsApp, Excel).
  {
    slug: "ai-readiness-checklist-for-sme",
    title: "AI Readiness Checklist for a Mid-Size Company: 20 Scored Questions",
    metaTitle: "AI Readiness Checklist: 20 Questions, a Score, a Next Step",
    description:
      "An AI readiness checklist for mid-size companies: 20 evidence-based questions, a 40-point score and four outcomes, from fixing data first to building.",
    excerpt:
      "Score one process on 20 questions across five areas in about 30 minutes, then get one of four outcomes: fix data first, automate rules first, pilot an agent, or build.",
    category: "AI & Automation",
    tags: ["AI Readiness", "Checklist", "AI Strategy", "Data Quality"],
    keywords: [
      "ai readiness checklist",
      "ai readiness assessment",
      "business ai readiness checklist",
      "ai readiness for small business",
      "ai maturity assessment",
      "is my company ready for ai",
      "ai data readiness checklist",
      "ai readiness india",
    ],
    date: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1600&q=80",
    imageAlt: "A hand ticking items on a handwritten checklist in a notebook, representing an AI readiness checklist",
    content: `Your company is ready for AI when one named person can describe a process, last month's cases can be exported with their outcomes in a day, the systems involved can be reached by an API or webhook, someone owns the result, and you know what data may leave. This checklist turns those into 20 questions scored 0 to 2, a 40-point total and one of four outcomes: fix data first, automate rules first, pilot an agent on one task, or build. It takes about 30 minutes, and every question asks for evidence, not opinion.

The data question is not a formality. Gartner predicted in February 2025 that through 2026 organizations will abandon 60% of AI projects unsupported by AI-ready data ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)). A scored checklist tells you which side of that line you are on before you spend anything.

## How to score

Answer for one process, such as enquiry follow-up, invoice entry or ticket triage, not for "the company". Sit with the person who runs the process and whoever knows the systems. One hour with both beats a day alone.

- **0:** no, or you do not know.
- **1:** partly. Some cases, some systems, or it is true but you cannot show it.
- **2:** yes, and you can show the evidence in the right-hand column.

## The 20 questions

### 1. Process clarity

| # | Question | Evidence that earns a 2 |
|---|---|---|
| P1 | Can one named person explain the process, with exceptions, in 10 minutes? | They do it live and a second person agrees with the steps |
| P2 | Do you know last month's volume? | A count from a system, not an estimate |
| P3 | Do you know the time per case? | Measured on 20 cases, by stopwatch or timestamps |
| P4 | Is "done correctly" written down? | A one-page standard with 5 to 10 example cases, good and bad |

### 2. Data

| # | Question | Evidence that earns a 2 |
|---|---|---|
| D1 | Can you export last month's cases with outcomes in under a day? | Done during the review: one row per case |
| D2 | Do the records live in one or two places, with a case ID in each? | Tally, Zoho, WhatsApp, Excel and email each count as a place; the ID appears in every export |
| D3 | Do 20 random records pass a spot check? | At most 2 of 20 have missing or wrong key fields |
| D4 | Is the knowledge the AI must answer from current and single-version? | One approved price list, policy or FAQ, with an owner and a date |

### 3. Systems and access

| # | Question | Evidence that earns a 2 |
|---|---|---|
| S1 | Do the systems involved offer an API, export or webhook? | You can name the feature and confirm it is on your plan |
| S2 | Can an admin create an API key or service account within a day? | A named admin; no vendor ticket needed |
| S3 | Is there a safe way to test without touching live records? | A sandbox, test account or copy |
| S4 | Is the message channel approved? | WhatsApp Business account verified, or sending domain set up |

### 4. People and ownership

| # | Question | Evidence that earns a 2 |
|---|---|---|
| O1 | Is there a named business owner who will use the output daily? | A name, a role and about 2 hours a week |
| O2 | Is there a named reviewer for the first 60 days? | A person with the time in their calendar |
| O3 | Is the budget approved, or is the approver known? | A range and a name |
| O4 | Has the team been told what will change? | The conversation has happened and concerns are written down |

### 5. Risk and rules

| # | Question | Evidence that earns a 2 |
|---|---|---|
| R1 | Do you know which personal or sensitive data the process touches? | A list of fields: names, phone numbers, health, payment |
| R2 | Do you know where that data may be processed? | Contracts and rules checked: India's DPDP Act, UAE federal data protection law, sector rules, client contracts |
| R3 | Is there a list of actions the AI may never take alone? | Money movement, medical advice, price promises, deletions |
| R4 | Does a manual fallback exist if the AI is wrong or down? | Written down and tested once |

> **Tip:** Do not round up. A "1" you can show is worth more than a "2" you believe. The point is a map of where to work, not a good score.

## Score it

Add the five area scores (each out of 8) for a total out of 40.

| Total | Outcome | What to do in the next 4 to 6 weeks |
|---|---|---|
| 0 to 15 | Fix first | Map the process, clean the data and name owners. Do not build yet. |
| 16 to 25 | Automate rules first | Build rules-based workflow: triggers, routing, reminders. No AI step yet. |
| 26 to 33 | Pilot an agent on one bounded task | Run a 4-week pilot with a 20 to 100 case test set and pass or fail thresholds agreed in advance. |
| 34 to 40 | Build | Plan the integration, evaluation and run costs, and widen scope in stages. |

**Weakest-link rule.** If any one area scores 3 or less out of 8, the total does not count. A low Process or Data score means Fix first. A low score in any other area drops you one level.

What each outcome looks like in practice:

- **Fix first:** one case or customer record, one export you trust, written steps and named owners. No AI vendor is involved yet.
- **Automate rules first:** triggers, reminders, routing and approvals, usually on a workflow platform. This is the [workflow automation](/ai-development/workflow-automation) layer, and it produces the clean records an AI step needs.
- **Pilot an agent:** one bounded task, a test set of real cases, a named reviewer and thresholds written before the build. Our [AI agent development](/ai-development/ai-agent-development) service is built around bounded, checkable jobs like this.
- **Build:** several workflows, shared components, monitoring and a run budget, added in stages as each one earns its place.

> **Key takeaway:** The outcome is capped by your weakest area. Money spent on a model does not fix a missing owner or a messy customer list.

## A scored example

A hypothetical 120-person distributor in Kerala wants an AI assistant to chase order confirmations. It scores Process 6, Data 3, Systems 5, People 7 and Risk 4, a total of 25. On the total alone that is "automate rules first". But Data scores 3, so the weakest-link rule applies: the outcome is Fix first.

The reason is in the D answers: orders live in Tally, customer details in Zoho, and confirmations in WhatsApp chats nobody saves against the order. Four weeks building one customer record and saving WhatsApp confirmations to the order lifts Data to 6 and the total to 28. Now the outcome is a pilot, on one bounded task, with a test set built from the saved confirmations.

## The real data estate behind the checklist

For most Indian mid-size companies the data is in Tally, Zoho, WhatsApp, Excel and email, not in a warehouse. That is workable. Pick one system of record for the process, export it weekly, and treat a WhatsApp conversation as data only once it is saved against a case. Our guide to [integrating AI into existing software](/blogs/how-to-integrate-ai-into-your-software) covers connecting to what you already run.

For the Risk area, personal data in chats triggers consent, retention and transfer questions under India's DPDP Act. See [DPDP Act and AI chatbots](/blogs/dpdp-act-ai-chatbots-llm-compliance). In the UAE, check the federal data protection law and any sector or client contract terms. The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) is a useful neutral reference for the R questions.

## How Algon runs an AI readiness review

We call it a bottleneck review. It finds the task that costs the most time and checks whether the process and the data are ready for AI. We fix the process and the data first, because AI on a broken process produces faster, more confident versions of the same mistakes. Then we agree the use case, the named reviewer, the data involved and the cost. You approve before any build starts.

Two of our case studies sit at different points on the scale above. For a study-abroad consultancy, [event-driven follow-ups](/work/admissions-follow-up-automation) replaced about four hours a day of manual chasing, which is rules-based work. For a campus platform we built [one AI teaching assistant per department](/work/campus-ai-teacher-agents), grounded in each department's own material, which is the situation question D4 tests for. We name an owner for every step and tell you if the right answer is not AI. Start with our [AI development services](/ai-development/ai-development-services).

## What to do next

1. Score one process this week, with the process owner in the room.
2. Work on your lowest-scoring area first, and re-score after four weeks.
3. At 26 or above, write the pilot's pass or fail test before choosing a tool. See [POC vs prototype vs MVP](/blogs/poc-vs-prototype-vs-mvp).
4. Do not buy tools until the business owner and the reviewer are named.
5. Use [process mining](/blogs/process-mining-what-to-automate-first) to pick the next process to score.`,
    faq: [
      {
        q: "What is an AI readiness assessment?",
        a: "A structured check of whether a specific process, its data, its systems and its people can support an AI or automation project. Ours scores 20 evidence-based questions across process, data, systems, ownership and risk, and ends in one of four outcomes: fix first, automate rules first, pilot an agent or build.",
      },
      {
        q: "How do I know if my company is ready for AI?",
        a: "Check five things for one process: a named person can describe it, last month's cases can be exported with outcomes in a day, the systems have an API or webhook, an owner and reviewer are named, and you know what data may leave. If any area scores 3 or less out of 8 in our checklist, fix that first.",
      },
      {
        q: "What should an AI readiness checklist include?",
        a: "Process clarity, data location and quality, systems and access, ownership and budget, and risk and rules. Each question should ask for evidence you can show, such as an export done during the review, rather than a self-rating.",
      },
      {
        q: "How long does an AI readiness assessment take and what does it cost?",
        a: "This checklist takes about 30 minutes per process. A consultant-led assessment varies with scope, so ask for a fixed-scope review with named deliverables: scores per area, the outcome and a 4 to 6 week plan. We price our bottleneck review after scoping.",
      },
      {
        q: "Is data quality the main blocker to AI adoption?",
        a: "It is a common one. Gartner predicted that through 2026 organizations will abandon 60% of AI projects unsupported by AI-ready data. In our checklist Data and Process act as gates, but unnamed owners and reviewers stall projects just as often.",
      },
      {
        q: "What should I automate first if my readiness score is low?",
        a: "Start with rules-based work that has a clear trigger and outcome: reminders, routing, hand-offs and data copied between systems. It needs less data quality than AI, and it builds the clean records and named owners an AI step needs later.",
      },
    ],
    cta: {
      title: "Score a process with us",
      text: "Pick one process that costs your team the most time. We will review its data, systems and ownership with you and tell you whether to fix, automate or pilot.",
      href: "/ai-development/ai-development-services",
    },
  },
]
export default posts
