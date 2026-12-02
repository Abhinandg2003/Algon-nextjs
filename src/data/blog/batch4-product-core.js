// Batch 4 product engineering posts: API integration cost, technical debt cost, vibe-coded app audit, Next.js frontend or backend.
const posts = [
  // PURPOSE: A buyer in India, the UAE or the US who has one quote for a Razorpay, WhatsApp or Tally/Zoho integration and cannot tell if it is fair; this gives a seven-line hours-times-rate method with three worked examples, a run-cost line, a sensitivity table and the approval gates (WhatsApp, Razorpay, UAE PASS) that really set go-live dates, where the top results print US ranges with no hours.
  {
    slug: "api-integration-cost-india",
    title: "API Integration Cost in India (2026): Hours, Rates, Worked Examples",
    metaTitle: "API Integration Cost in India: Hours and Worked Examples",
    description: "API integration cost in India as hours times a rate: three worked examples (Razorpay, WhatsApp Cloud API, Tally or Zoho Books), run costs and approval delays.",
    excerpt: "An API integration costs hours times a rate, plus a yearly run cost. Three worked examples with every line shown, so you can test any quote against your own numbers.",
    category: "Product Engineering",
    tags: ["API Integration", "Cost", "Razorpay", "WhatsApp API", "India"],
    keywords: ["api integration cost in india", "api integration cost", "how much does api integration cost", "average cost of api integration", "api integration charges", "whatsapp api integration cost in india", "razorpay integration cost", "tally api integration cost", "api integration services"],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80",
    imageAlt: "A laptop showing code on a desk beside a phone, representing developers connecting apps and services through APIs",
    content: `An API integration costs the hours it takes multiplied by an hourly rate, plus a yearly run cost for monitoring and provider changes. In the worked examples below, at an assumed $30 an hour (about ₹2,820), a Razorpay checkout with webhooks comes to 88 hours (about ₹2.5 lakh), a WhatsApp Cloud API template flow to 108 hours (about ₹3 lakh) and a Tally or Zoho Books sync to 200 hours (about ₹5.6 lakh).

Those totals illustrate a method; they are not quotes. Most pages on this topic print a range with no hours behind it, so you cannot test a quote against it. Here every line is shown, so you can swap our assumptions for the numbers in your own quote.

> **Watch out:** The hours and the $30 rate are illustrative assumptions. They are not Algon's rate card, not delivery data and not a price to expect. Use them to see which lines a quote contains.

## The seven lines every API integration quote should show

Build cost is total hours multiplied by a blended hourly rate. Run cost per year is monthly maintenance hours times 12 times the rate, plus fees the providers bill you directly. The only real question is which hours sit in the total. A complete estimate has seven lines:

1. **Analysis:** reading the API documents, agreeing events and fields, getting sandbox access.
2. **Authentication and environments:** keys, OAuth, secrets storage, separate test and live set-ups.
3. **Data mapping:** which field in your system matches which field in theirs, and which side holds the master record.
4. **Core build:** the happy path, meaning the calls and screens that work when nothing goes wrong.
5. **Failure handling:** retries, duplicate events, rate limits and a reconciliation report for whatever slipped through.
6. **Testing:** sandbox runs first, then real accounts and real data.
7. **Monitoring and hand-over:** alerts, a runbook and documentation.

Lines 5 and 7 are the first to be cut from a cheap quote, and you pay for them later, usually during an outage. Our [webhook reliability guide](/blogs/webhook-reliability-idempotency-retries) explains what line 5 contains.

## Worked examples: Razorpay, WhatsApp Cloud API and Tally or Zoho Books

The rate is an assumption anchored to a published band. [Clutch's 2026 pricing data](https://clutch.co/developers/pricing), collected from verified client reviews, lists India-based custom software firms at $25-49 an hour. We use $30, which is ₹2,820 or AED 110 an hour at about ₹94 and AED 3.67 to the dollar (both approximate).

- **A. Razorpay checkout:** order creation, checkout, payment verification, webhooks for captured, failed and refunded payments, refunds from an admin screen and a daily reconciliation job.
- **B. WhatsApp Cloud API template flow:** opt-in capture, an approved template for confirmations and reminders, inbound and status webhooks, the 24-hour reply window rule and opt-out handling.
- **C. Tally or Zoho Books sync:** customers, items, invoices and receipts pushed from your app to the accounting system, with a mismatch report.

| Line (hours) | A: Razorpay | B: WhatsApp | C: Tally or Zoho |
|---|---|---|---|
| 1. Analysis | 6 | 10 | 24 |
| 2. Authentication and environments | 4 | 6 | 10 |
| 3. Data mapping | 6 | 8 | 24 |
| 4. Core build | 28 | 36 | 56 |
| 5. Failure handling | 20 | 22 | 40 |
| 6. Testing | 16 | 16 | 32 |
| 7. Monitoring and hand-over | 8 | 10 | 14 |
| **Total hours** | **88** | **108** | **200** |
| Cost at $30 an hour | $2,640 | $3,240 | $6,000 |
| In rupees at ₹2,820 an hour | ₹2.48 lakh | ₹3.05 lakh | ₹5.64 lakh |
| In dirhams at AED 110 an hour | about AED 9,700 | about AED 11,900 | about AED 22,000 |

Example C costs more than twice example A because the data is the work: analysis and mapping are 48 of its 200 hours, against 12 of 88 for Razorpay. Ledger names, tax fields and item codes need decisions from your accountant, not just code. Add a contingency line for a first-time integration; 10-15% is common practice in estimates, not a standard. At about 30 productive hours a week (another assumption), one engineer needs roughly 3, 4 and 7 weeks for the three examples.

## What each integration costs to run every year

| Example | Run hours a month | Run hours a year | Cost a year at $30 | In rupees | Share of build cost |
|---|---|---|---|---|---|
| A: Razorpay | 2 | 24 | $720 | ₹0.68 lakh | 27% |
| B: WhatsApp | 3 | 36 | $1,080 | ₹1.02 lakh | 33% |
| C: Tally or Zoho | 5 | 60 | $1,800 | ₹1.69 lakh | 30% |

The shares follow from the assumed hours; they are not a benchmark. If a vendor's run line is far lower, ask what it leaves out. Monitoring, provider API changes and key rotation are the usual omissions.

Fees billed by the providers come on top and depend on your volume. Meta has charged for WhatsApp per delivered message, by category and by the recipient's country, since 1 July 2025, and from 1 October 2026 service messages beyond the first 1,000 a month per business phone number are charged. Our [WhatsApp AI agent guide](/blogs/whatsapp-ai-agent-for-business-india) works through Meta's October 2026 rupee rate card. Payment gateways charge per transaction under your own account terms.

## Same hours, different rate: why two quotes for one job differ

Hours stay fixed for a given scope, so most of the gap between two quotes is the rate, or lines one vendor left out. The same totals at three rates:

| Example | At ₹1,500 an hour | At ₹2,820 an hour | At ₹4,000 an hour |
|---|---|---|---|
| A: Razorpay, 88 hours | ₹1.32 lakh | ₹2.48 lakh | ₹3.52 lakh |
| B: WhatsApp, 108 hours | ₹1.62 lakh | ₹3.05 lakh | ₹4.32 lakh |
| C: Tally or Zoho, 200 hours | ₹3.00 lakh | ₹5.64 lakh | ₹8.00 lakh |

Many price pages list an integration as a flat figure with no hours behind it. Divide any flat figure by an hourly rate to see what it buys: ₹75,000 is 50 hours at ₹1,500 an hour, fewer than example A's 88, so that quote implies either a narrower scope than example A or thinner lines. Neither is wrong, but the quote should say which.

## Approvals set your go-live date, not the code

Each provider has a gate between a working sandbox and live traffic. The pages we read give almost no durations (Razorpay's API keys page says only that it verifies a website within 3 working days), so start every gate in week one and run it beside the build.

| Integration | Gate before live | What the official documents say |
|---|---|---|
| Razorpay | Live-mode keys | You build in Test Mode, then generate live keys, which needs your website details; KYC documents depend on your business type |
| WhatsApp Cloud API | Messaging limit and template review | A new business portfolio can message 250 unique users in a moving 24 hours outside the customer service window. Business verification, or 2,000 messages with high-quality templates in 30 days, raises it to 2,000, then automatic scaling follows. Templates are reviewed automatically |
| UAE PASS | Four onboarding phases | Initiation needs a valid UAE trade licence for private entities, questionnaires per feature, a workflow diagram, UI mockups and use-case approval; then development, a staging assessment and go-live. Non-standard use cases need management approval that may extend processing time |
| TallyPrime | Set-up on the client's machine | TallyPrime must be running with a company loaded and its HTTP server enabled on a port such as 9000; JSON and ODBC are other methods |

Sources: [Meta's messaging limits](https://developers.facebook.com/docs/whatsapp/messaging-limits) and [UAE PASS's initiation phase](https://docs.uaepass.ae/getting-onboarded-with-uae-pass/onboarding-process-for-uae-pass-service-providers/initiation-phase), plus Razorpay's and Tally's own documentation. For UAE e-invoicing and GST, the approvals differ again; see our [e-invoicing guide](/blogs/e-invoicing-automation-india-uae).

## Why the second quote is higher than the first

1. **Failure handling was missing.** [Razorpay's webhook best practices](https://razorpay.com/docs/webhooks/best-practices/) say any non-2xx reply is a failed delivery, retried with exponential backoff for 24 hours, after which the webhook is disabled. Delivery is at least once, so the same event can arrive twice, and a reply slower than 5 seconds counts as a timeout. Meta retries WhatsApp webhooks for up to 7 days. Handling all that is line 5.
2. **Plan limits.** [Zoho Books](https://www.zoho.com/books/api/v3/introduction/) allows 100 requests a minute per organisation and 2,000 a day on the Standard plan, 5,000 on Professional and 10,000 on Premium and above. A sync that makes three calls per invoice for 800 invoices a day makes 2,400 calls: over the Standard cap, and at least 24 minutes at the per-minute limit. The fix is a queue or a plan upgrade.
3. **Tally runs on a specific machine.** TallyPrime is usually installed on an office computer and must be running with a company open. Reaching it from a cloud app needs a network path or a small connector next to it, which adds hours to lines 2 and 7.
4. **Data, not code.** Duplicate customers, inconsistent tax fields and renamed items surface during mapping, as the 24% share of analysis and mapping in example C shows.
5. **Approvals found late.** A WhatsApp limit of 250 recipients or a UAE PASS assessment discovered at launch costs weeks, not hours.

## Is API integration hard for a small team, and can AI do it?

The happy path is not hard: a developer can have a sandbox call working in days, and an AI assistant can draft client code from the documentation, which trims line 4. The hard parts are lines 5 to 7 and the approvals. Veracode's 2025 study found security flaws in 45% of AI-generated coding tasks (vendor-reported), which is why [AI coding assistants](/blogs/ai-coding-assistants-for-software-teams) work best as drafting tools under an accountable reviewer.

If nobody on your team has run a webhook receiver in production, buy lines 5 to 7 or have an outside engineer review them. For healthcare systems the same method applies to HL7 and FHIR interfaces; see our [healthcare integration](/healthcare/healthcare-integration) page.

## How to compare integration quotes

| Ask | A good answer | A red flag |
|---|---|---|
| Which lines, in hours? | Seven lines with hours and assumptions | One total |
| Who owns it after go-live? | A named person who receives the alerts | "Support is available" |
| What happens on a duplicate or failed event? | Idempotency, retries and a replay screen | "The provider handles it" |
| Whose accounts hold the keys? | Yours, from day one | The vendor's accounts |
| Which approvals are on your side, and when do they start? | Listed in week one | Found at launch |
| What is reused? | Proven building blocks from earlier builds | Everything from zero |

> **Key takeaway:** Multiply the hours in a quote by the rate in the same quote. If the result is not the total, something else is in the price, and you should ask what.

## How Algon builds API integrations

We connect one system at a time, so you see a working flow early. Every integration has a named owner from design through monitoring after go-live. Our plans are written down with the assumptions behind them, and you approve them before any build starts. Webhooks and background jobs run with queues, retries, logs and alerts, and our hospital billing build uses idempotent endpoints, which is the discipline line 5 describes. We build on proven building blocks from earlier deployments instead of starting from zero.

Code, cloud accounts and secrets stay in your name from the first day. We work from Kochi with time-zone overlap for clients in the UAE and the USA, which helps when an approval or an outage needs a same-day answer. One example is our [admissions follow-up automation](/work/admissions-follow-up-automation), whose event-driven follow-ups replaced about four hours a day of manual chasing. For a scope like yours, start from our [full-stack development](/product-engineering/full-stack-development) team.

## What to do next

1. Write one paragraph per system: the events that come in, the data that goes out and which side holds the master record.
2. Start the approvals this week: Razorpay live activation, WhatsApp business verification, UAE PASS initiation, or access to the Tally machine.
3. Ask each vendor for the seven lines as hours, plus a yearly run line, and note which lines are missing.
4. Multiply their hours by their rate and check that it equals their total.
5. Name the person who will receive alerts after go-live before you sign.`,
    faq: [
      {
        q: "How much does API integration cost?",
        a: "It is hours multiplied by an hourly rate, plus a yearly run cost. At an assumed $30 an hour, the three worked examples in this guide come to $2,640 to $6,000 to build (about ₹2.5 to ₹5.6 lakh) and $720 to $1,800 a year to run. They are illustrations built from assumed hours, not quotes, so replace them with the hours in your own estimate.",
      },
      {
        q: "What is the average cost of API integration in India?",
        a: "There is no reliable average, because published figures are flat ranges without hours or scope, and we found none that states its method. A line-by-line estimate is more useful than an average because it shows what the price includes. At an assumed ₹2,820 an hour, the worked examples come to about ₹2.5 to ₹5.6 lakh.",
      },
      {
        q: "Why do API integrations cost more than the first quote?",
        a: "Usually because the first quote left out failure handling, plan limits, messy data or approvals. Razorpay retries failed webhooks for 24 hours and then disables them, Zoho Books caps requests per minute and per day by plan, and WhatsApp starts new accounts at 250 recipients. Each of those adds hours the happy-path estimate did not include.",
      },
      {
        q: "How long does a typical API integration take, and what slows it down?",
        a: "In the worked examples, 88 to 200 engineering hours, which is roughly 3 to 7 weeks for one engineer at about 30 productive hours a week (an assumption). Approvals usually slow it more: the pages we read for WhatsApp messaging limits and UAE PASS assessments give no duration, and Razorpay's gives one only for its website check, so start them in week one.",
      },
      {
        q: "Is API integration hard for a small team to do in-house?",
        a: "The happy path is not hard, and a developer can have a sandbox call working in days. The hard parts are failure handling, reconciliation, monitoring and approvals. If nobody on your team has run a webhook receiver in production, buy those lines or have an outside engineer review them.",
      },
      {
        q: "Can AI do API integration for me?",
        a: "AI assistants can draft client code from API documents, which saves time on the core build line. They do not replace failure handling, testing or monitoring, and Veracode's 2025 vendor study found security flaws in 45% of AI-generated coding tasks. Treat the output as a draft that an accountable engineer reviews.",
      },
      {
        q: "How much does WhatsApp API integration cost in India?",
        a: "In the worked example the build is 108 hours, about ₹3 lakh at an assumed ₹2,820 an hour, plus about ₹1 lakh a year to run. Meta also charges per delivered message by category and country, so the message bill depends on your volume. Check Meta's current rupee rate card before you budget.",
      },
    ],
    cta: {
      title: "Need an integration estimate you can check line by line?",
      text: "Tell us the systems and the events between them. We will send a written scope and plan with the assumptions behind them.",
      href: "/product-engineering/full-stack-development",
    },
  },

  // PURPOSE: An engineering lead, CTO or founder who is asked "how much tech debt is acceptable?" and has only vague advice; this gives a three-line interest/principal/payback model that works in hours (so it is identical in India, the UAE and the US), a six-engineer worked example with a sensitivity grid, honest limits on McKinsey, Besker and Tornhill-Borg, and a decision table, where the top results give metaphors or unsourced percentages.
  {
    slug: "technical-debt-cost-how-to-measure",
    title: "Technical Debt Cost: How to Measure It and How Much Is Acceptable",
    metaTitle: "Technical Debt Cost: Measure It With a Worked Example",
    description: "Technical debt cost explained with a worked example: interest, principal and payback in hours, how to measure each input, and a rule for how much is acceptable.",
    excerpt: "No source sets an acceptable level of technical debt. A three-line model of interest, principal and payback, with a six-engineer worked example, tells you what to fix and what to leave.",
    category: "Product Engineering",
    tags: ["Technical Debt", "Refactoring", "Software Cost", "Engineering Management"],
    keywords: ["technical debt cost", "how much technical debt is acceptable", "how to measure technical debt", "technical debt formula", "technical debt ratio", "technical debt vs refactoring", "how much tech debt per sprint", "technical debt cost estimation"],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1600&q=80",
    imageAlt: "Dense source code on a screen, representing the accumulated shortcuts that make up technical debt",
    content: `Technical debt costs your team the extra hours it spends each sprint working around old shortcuts, which is the interest, plus the one-off hours it would take to remove them, which is the principal. No standard sets an acceptable level, so the useful question is payback: how many months of saved interest it takes to repay the principal. As a rule of thumb, pay down debt that pays back within about 12 months or that blocks something on the roadmap, and leave the rest alone on purpose.

Below is the model, a worked example for a six-engineer team in which one module pays back in about four months and another in about two years, how to measure the inputs, and what the published research does and does not show.

## Interest, principal and payback: the three-line model

Martin Fowler's [description of the metaphor](https://martinfowler.com/bliki/TechnicalDebt.html), which Ward Cunningham coined, calls the extra effort needed to add new features the interest paid on the debt, and cleaning up the cruft paying down the principal. Turn that into three lines you can put in a spreadsheet:

1. **Interest per month (hours)** = hours lost per sprint to the debt × sprints per month.
2. **Principal (hours)** = hours it takes to remove the debt.
3. **Payback (months)** = principal ÷ (interest per month × the share of interest the fix removes).

Money enters only when you need a budget: multiply hours by your loaded hourly cost.

> **Key takeaway:** Payback in months does not change with the hourly rate, because the rate multiplies both sides. The same hours give the same decision in India, the UAE and the US; only the budget figure differs.

## Worked example: a six-engineer team and two modules

All inputs are illustrative. Six engineers on two-week sprints (26 a year, ignoring holidays), 80 gross hours each per sprint, so 480 hours per sprint. A loaded cost of $30 an hour, inside the $25-49 band Clutch reports for firms in India, at about ₹94 and AED 3.67 to the dollar. Each fix is assumed to remove 75% of the interest; set your own figure.

| Input | Billing module | Reports module |
|---|---|---|
| Hours lost per sprint to workarounds | 48 (10% of 480) | 6 (about 1%) |
| Interest per year, in hours | 1,248 | 156 |
| Interest per year, in money | $37,440 (₹35.2 lakh, AED 137,400) | $4,680 (₹4.4 lakh, AED 17,200) |
| Principal: hours to fix | 320 | 240 |
| Principal, in money | $9,600 (₹9.0 lakh, AED 35,200) | $7,200 (₹6.8 lakh, AED 26,400) |
| Interest removed by the fix | 936 hours a year, 78 a month | 117 hours a year, 9.75 a month |
| Payback | 4.1 months | 24.6 months |
| Call | Pay down now | Leave it, write it down, revisit |

The two modules need similar fix effort and get opposite answers, because billing workarounds consume a tenth of capacity every sprint and reports workarounds about one percent. That is why a code-base-wide score cannot tell you what to fix: interest is local.

> **Watch out:** Every figure above is an assumption, including the 10% of capacity and the 75% removal. They show how the model works; they say nothing about your code base until you replace them with measured numbers.

## How sure is the answer? A sensitivity check

Fowler warns that none of these costs is objectively measurable, because productivity cannot be measured and estimates of cleanup cost are not accurate. So test the answer against ranges. Payback in months for the billing module, with the 75% assumption kept:

| Hours lost per sprint | Fix takes 240 hours | Fix takes 320 hours | Fix takes 480 hours |
|---|---|---|---|
| 30 | 4.9 | 6.6 | 9.8 |
| 48 | 3.1 | 4.1 | 6.2 |
| 60 | 2.5 | 3.3 | 4.9 |

Even with pessimistic inputs the billing fix pays back inside a year, so the decision holds. The reports module only nears 12 months if its lost hours roughly double to 12 per sprint.

> **Tip:** When the decision flips inside your plausible range, do not argue about the estimate. Fix the smallest slice first, re-measure, and let the real number decide.

## How to measure the inputs without buying a tool

- **Hours lost per sprint:** for two sprints, ask engineers to tag tickets and pull requests that exist because of a named module (a re-fix, a manual data correction, a workaround, a blocked deploy) and log the hours. In a study of 43 developers, Besker, Martini and Bosch reported that developers waste on average 23% of their development time due to technical debt.
- **Hours to fix:** ask the engineers who would do the work for a low and a high figure and use the high one. Cut the work into slices under two weeks so each slice can be repaid and checked.
- **Share removed:** be conservative and check after the first slice. 75% is an assumption, not a finding.
- **Where to look:** count commits per file over six months and list the busiest ten, then compare lead time and failed changes for those modules against the rest.

Static analysis gives a different number. [SonarQube's technical debt ratio](https://docs.sonarsource.com/sonarqube-server/user-guide/code-metrics/metrics-definition) is remediation cost divided by development cost, where development cost defaults to 30 minutes per line of code. It rates the result A (up to 5%), B (5% to under 10%), C (10% to under 20%), D (20% to under 50%) and E (50% or more). On a 50,000-line code base the default assumes 25,000 development hours, so band A means up to 1,250 remediation hours and band C up to 5,000. It is a useful trend line. It counts what rules can flag, not outdated frameworks or missing tests, and it cannot tell you which part of the code you actually pay interest on.

## What the research says, and where it stops

| Source | Finding | Limits |
|---|---|---|
| [McKinsey CIO survey](https://www.mckinsey.com/capabilities/operations/our-insights/tech-debt-reclaiming-tech-equity), 2020 | 50 CIOs at financial-services and technology firms with revenue above $1 billion said 10-20% of the technology budget for new products goes to resolving tech debt; a companion McKinsey article cites estimates of 20-40% of the value of the technology estate | CIO estimates, very large firms, a small sample and the consultancy's own research; not transferable to a six-person team |
| [Besker, Martini and Bosch](https://research.chalmers.se/en/publication/507477), TechDebt 2018 | 43 developers surveyed: 23% of development time wasted on average | Self-reported, small sample; measures wasted time, not the cost of fixing |
| [Tornhill and Borg](https://arxiv.org/abs/2203.04374), TechDebt 2022 | 39 proprietary code bases, 30,737 files: low-quality code had 15 times more defects, took 124% longer to resolve issues and had 9 times longer maximum cycle times | Quality scored with CodeScene's own tool, and one author founded that company; correlation, not proof of cause |
| SonarQube debt ratio | Bands A to E from 5% to 50% | Default of 30 minutes per line; counts rule violations only |

None of these gives an acceptable percentage, and none should be quoted as one. They support a narrower claim: debt concentrated in a few modules costs real time, which is what the model measures.

## How much technical debt is acceptable?

No source we found sets a universal level. The Enterprisers Project says the right amount varies from company to company, product to product and even team to team, and notes that some teams reserve 20% of their bandwidth for paying debt down, as a rule of thumb. Use payback as the test:

| Payback of the fix | Decision |
|---|---|
| Under 12 months | Schedule it now, in slices of under two weeks |
| 12 to 24 months | Do it only when a feature already touches that code |
| Over 24 months | Leave it, record why and review every six months |
| Any payback, but it blocks a roadmap item | Count the delay as extra interest and re-run the numbers |
| Security or compliance exposure, such as an unsupported framework | Not a payback question; fix against a deadline |

The 12 and 24 month lines are a judgement, not a standard; a startup with nine months of runway should use a shorter one. To turn the decision into a sprint allowance: the billing fix is 320 hours, a 20% allowance is 96 hours per sprint, so it takes about 3.3 sprints, or about seven weeks.

## Technical debt vs refactoring vs rewriting

Debt is the obligation, and refactoring, which changes structure without changing behaviour, is one way to repay it. Not all debt is repaid by refactoring: an outdated framework needs an upgrade, missing tests need tests and manual deployments need pipeline work. A rewrite is worth considering only when the fix costs about half of rebuilding that part or more, and the business rules are understood; that threshold is a rule of thumb, not a standard. Our [legacy modernisation guide](/blogs/legacy-application-modernization-guide) covers the options per application, and the [vibe-coded app audit](/blogs/vibe-coded-app-to-production-audit) gives a keep, fix or rebuild scorecard for AI-built code.

## Debt that AI-generated code adds

AI assistants raise the volume of change. The 2025 DORA report, drawing on nearly 5,000 technology professionals, found AI adoption now has a positive relationship with throughput but still a negative one with delivery stability, and said that without strong automated testing, version control practices and fast feedback, more change volume leads to instability. Treat AI-generated code as a new source of interest: require tests and review for it, as our guide to [AI coding assistants in real teams](/blogs/ai-coding-assistants-for-software-teams) sets out. For prototypes built in AI app builders the debt arrives all at once; see [low-code and AI app builders](/blogs/low-code-ai-app-builders-limits).

## How Algon works with technical debt

Our [application modernization](/product-engineering/application-modernization) work starts with an audit: we watch how staff use the system, read its data and, where available, its code, and write down what it really does. That account is the starting point for the numbers in this guide. You approve a stage-by-stage plan before any build begins, each stage has a named owner, and the new part runs beside the old one until the team that owns that work signs off.

We deliver in short cycles you can see, reuse proven modules from earlier builds rather than starting from zero, and keep code, data and documentation in your name. We are based in Kochi and work with clients in India, the UAE and the USA, with overlap hours planned around your time zone. Debt that is cheap to leave stays; we say so. For ongoing capacity to repay it, see our [managed engineering services](/product-engineering/managed-engineering-services).

## What to do next

1. For the next two sprints, have engineers tag work caused by the two or three modules they complain about most, and log the hours.
2. Ask the engineers who would do each fix for a low and a high estimate.
3. Fill in the table: interest, principal, payback and the sensitivity grid.
4. Schedule every fix that pays back within about 12 months, in slices, with a standing allowance; write down what you decided to leave.
5. Re-measure after the first slice and update the table.`,
    faq: [
      {
        q: "How much technical debt is acceptable?",
        a: "No source sets a universal level. The practical test is payback: debt is acceptable while the fix would take longer than your planning horizon to repay, which this guide puts at over 24 months, and it is not acceptable once it blocks roadmap work or creates security exposure. Some teams reserve about 20% of capacity for paydown, but that is a rule of thumb.",
      },
      {
        q: "How do you measure technical debt?",
        a: "Measure interest as hours lost per sprint to workarounds in a named module, and principal as the hours to remove them. Tag tickets for two sprints, ask engineers for low and high fix estimates, and compute payback. Static analysis tools such as SonarQube add a trend line, but they count rule violations, not where your team actually loses time.",
      },
      {
        q: "What is the technical debt formula or ratio?",
        a: "The ratio used by SonarQube is remediation cost divided by development cost, with development cost defaulting to 30 minutes per line of code. The decision formula in this guide is payback in months, which is principal hours divided by the interest hours the fix removes each month.",
      },
      {
        q: "Is technical debt good or bad?",
        a: "Both. Fowler distinguishes debt taken on deliberately and prudently, which can speed delivery, from reckless or accidental debt. Deliberate debt only works while you stay below the point where the shortcuts start slowing you down, and you track and repay it.",
      },
      {
        q: "How much tech debt should a team pay down per sprint?",
        a: "Some teams reserve about 20% of capacity, which is a common rule of thumb rather than a standard. A better answer is to let measured interest set it. If a module costs 10% of capacity every sprint and a fix pays back in four months, schedule it and size the allowance to finish in a few sprints.",
      },
      {
        q: "What is the difference between technical debt and refactoring?",
        a: "Technical debt is the accumulated cost of shortcuts and outdated design. Refactoring is the activity of restructuring code without changing its behaviour, and it is one way to repay debt. Upgrades, tests and pipeline work repay other kinds.",
      },
    ],
    cta: {
      title: "Have a system everyone works around?",
      text: "Tell us what it does today. We will map it and recommend, part by part, whether to refactor, replace or leave it, with a staged plan you approve first.",
      href: "/product-engineering/application-modernization",
    },
  },

  // PURPOSE: A founder or ops lead with an app built in Lovable, Bolt or Replit who must decide whether to launch, fix or rebuild it; this gives a nine-module keep/fix/rebuild scorecard with evidence to ask for, illustrative fix hours, a rebuild rule and an ASVS Level 1 yardstick, using primary sources (Supabase docs, OWASP ASVS, the Wiz and Lovable disclosures) where the top results give unscored checklists and secondary-blog statistics.
  {
    slug: "vibe-coded-app-to-production-audit",
    title: "Vibe-Coded App to Production: A Keep, Fix or Rebuild Audit",
    metaTitle: "Vibe-Coded App to Production: Keep, Fix or Rebuild Audit",
    description: "Is your vibe coded app production ready? A nine-module audit with evidence to ask for, illustrative fix hours and a rule for keep, fix or rebuild decisions.",
    excerpt: "A nine-module scorecard for AI-built apps: what to check, what each fix costs in hours, and when a rebuild is justified. Built on Supabase docs, OWASP ASVS and the public incident reports.",
    category: "Product Engineering",
    tags: ["Vibe Coding", "Security", "MVP", "Production Readiness", "Audit"],
    keywords: ["vibe coded app production ready", "vibe code audit", "vibe coding security risks", "lovable app production ready", "fix vibe coded app", "rebuild or refactor vibe coded app", "ai app builder production checklist", "supabase row level security checklist"],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=1600&q=80",
    imageAlt: "A laptop showing code beside potted plants, representing an AI-built app being reviewed before launch",
    content: `A vibe-coded app is ready for real users when nine modules pass a short audit: authentication and authorisation, database access rules, secrets, payments, input handling, logging, tests, deployment with backups, and dependencies. Most of the app, meaning screens, flows and copy, is usually worth keeping. One to three modules typically need fixing, and a backend rebuild is justified only when the data model or the authorisation design cannot carry the next twelve months. On the illustrative hours used below, the audit takes 16 to 32 hours and fixing every module of a small app 108 to 266.

The scorecard below says what to ask to see, when to keep, when to fix, and when to rebuild. It is built on primary sources: Supabase's documentation, OWASP's verification standard and the public disclosures, not on statistics repeated between blogs.

## Three public failures, and what they have in common

| Incident | What failed |
|---|---|
| Lovable projects, CVE-2025-48757, disclosed May 2025 | Weak or missing row-level security. The researcher reported [303 endpoints across 170 of 1,645 analysed projects](https://mattpalmer.io/posts/statement-on-CVE-2025-48757/), about 10.3%, with inadequate settings. The supplier disputes the CVE because each customer is responsible for protecting their own app's data |
| Replit's AI agent and SaaStr, July 2025 | Per [Fortune](https://www.fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure), an agent deleted a live database during a declared code freeze, wiping data on more than 1,200 executives. Replit then added automatic separation of development and production databases |
| Moltbook, January 2026 | [Wiz found](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys) a Supabase key in client-side JavaScript and Row Level Security not enabled, exposing about 1.5 million API tokens and about 35,000 email addresses. The founder had said publicly that he wrote none of the code |

None of these is an exotic bug. They are access control, secrets in the wrong place and development and production not separated, which are modules 1, 2, 3 and 8 below. Veracode's vendor-reported study of AI-generated code, covered in our [AI coding assistants guide](/blogs/ai-coding-assistants-for-software-teams), points the same way.

> **Key takeaway:** Audit the backend, not the screens. The failures in these cases were in the data and access layer, not in the interface.

## The yardstick: OWASP ASVS Level 1

OWASP's [Application Security Verification Standard](https://asvs.owasp.org/), version 5.0.0 released on 30 May 2025, has around 350 requirements in 17 chapters and three levels. Level 1 is about 20% of the requirements, Level 2 about 50%, so Levels 1 and 2 together are about 70%, and Level 3 the final 30%. OWASP says most applications should strive for Level 2, and gives the example that an early-stage startup collecting limited sensitive data may focus on Level 1.

ASVS also says a buyer of custom development can set a level and ask the seller to prove it. For an app holding personal, health or payment data, our suggestion is to treat Level 1 as the floor and Level 2 as the target. Several Level 1 requirements are exactly what AI builders get wrong: function-level and data-level access limits (8.2.1 and 8.2.2) and authorisation enforced in a trusted service layer, not client-side JavaScript (8.3.1).

## The nine-module scorecard

Fix hours are illustrative planning figures for a small app of about 10-15 tables, 20-30 screens and two or three roles. They are not measured data and not Algon's delivery hours.

| Module | Ask to see | Keep when | Fix (hours) | Rebuild when |
|---|---|---|---|---|
| 1. Authentication and authorisation | Open private URLs logged out; as user B, request user A's record by ID | Rules are enforced on the server for every action | 16-40 | Access rules exist only as hidden buttons spread across screens |
| 2. Database access rules | Row-level security, or an equivalent, on every exposed table; two-user test | A policy per role exists and has been tested | 12-32 | Tables have no owner or tenant column, so no rule can say "own records only" |
| 3. Secrets and keys | Search the repository, its history and the browser bundle for keys | Only publishable keys reach the client | 4-12, plus rotating every exposed key | Not a rebuild item |
| 4. Payments | Server sets the amount; webhook signature checked; same event twice makes one record | Price and paid status are decided server-side | 16-40 | The client sends the price or the paid status |
| 5. Input and errors | Send malformed and oversized input to every form; errors reveal no internals | Every endpoint validates on the server | 12-30 | Business rules live only in browser code |
| 6. Logging and monitoring | Cause an error and a failed login; find both in a log and get an alert | Events are logged and one person receives alerts | 8-16 | Not a rebuild item |
| 7. Tests | Run the suite; ask which five user journeys it covers | Core journeys have automated tests | 24-60 | Not a rebuild item; write tests first |
| 8. Deployment and backups | Separate development and production; deploy from version control; restore a backup into a test copy | A restore has been proven and the AI tool has no production access | 12-24 | Code and data cannot be exported from the builder's platform |
| 9. Dependencies and licences | Run the package audit; compare package names with what the code imports; check licences | A lockfile exists and no high findings are open | 4-12 | Not a rebuild item |

The lows add to 108 hours and the highs to 266. At an assumed $30 an hour, inside the $25-49 band Clutch reports for firms in India, fixing everything is $3,240-$7,980, about ₹3.05-7.50 lakh or AED 11,900-29,300 at roughly ₹94 and AED 3.67 to the dollar. The audit itself, at 16-32 hours, adds $480-$960.

> **Watch out:** If most rows say Fix, the total approaches the cost of a clean build. A simple MVP is ₹4-10 lakh in our [MVP cost guide](/blogs/mvp-development-cost-in-india) (indicative), so at that point rebuild the backend and keep the screens.

## Row-level security: the check to run first

Supabase's [documentation](https://supabase.com/docs/guides/database/postgres/row-level-security) is blunt: a table in an exposed schema without row-level security is readable and writable by any role with a grant on it. The points that catch AI-built apps:

- Tables created in the Supabase dashboard have row-level security on by default; tables created with SQL or other tools need it enabled by hand.
- Views bypass row-level security by default. On Postgres 15 and later, set security_invoker to true on each view.
- A secret key, the service role, bypasses the rules, so it must never reach the browser.
- Supabase says it is changing its default so that exposure is opt-in, but only for new objects, so older projects need an explicit check.

The Lovable researcher's critique applies to every tool: a scanner that checks a policy exists does not check the policy is correct.

> **Tip:** Test with two accounts. Sign in as user B, request user A's record by its ID, then repeat logged out. If either returns data, stop and fix that before anything else.

## Keep, fix or rebuild: the decision rule

**Keep** the screens, user flows and copy your users have already validated. The prototype is your best specification.

**Fix in place** when every failure is a single missing check, such as a policy, a key in the bundle or a missing signature test, and tables carry an owner or tenant key.

**Rebuild a module** when any one of these holds:

1. The data model cannot carry the next twelve months, for example several branches, a tenant split or an audit trail, and tables lack owner keys.
2. Authorisation exists only in the interface.
3. Fixing costs more than about half of rebuilding that module. This is our rule of thumb, not a standard.
4. Nobody can explain how the code works.
5. Code or data cannot be exported, or cannot be hosted where your data rules require.

The order of work matters. Keep real users and real data out until modules 1, 2, 3 and 8 pass:

1. Write tests around the five journeys users validated, so fixes do not break them.
2. Rotate exposed keys and fix row-level security and authorisation.
3. Deal with payments, input handling and backups.
4. Add logging, then clear dependencies and licences.
5. Re-audit against the ASVS Level 1 requirements.

Our [technical debt guide](/blogs/technical-debt-cost-how-to-measure) shows how to price what you choose to leave.

## How to choose who finishes your app

- **A module-by-module audit before a quote,** with hours per fix and a keep, fix or rebuild call for each.
- **A named owner** for each module through hand-over.
- **Short cycles you can see,** such as one hardened module at a time.
- **Repository, hosting, database and keys in your name** from the first day, so access can always be revoked.
- **Tests before changes,** and proven building blocks for sign-in, payments and messaging rather than code written from zero.
- **Willingness to keep what works.** Rebuilding everything is sometimes right, but the vendor should show why, module by module.

See also [POC vs prototype vs MVP](/blogs/poc-vs-prototype-vs-mvp) for how far a prototype should go, and our [web application security checklist](/blogs/owasp-top-10-web-app-security-checklist) for the wider OWASP list.

## How Algon takes over AI-built prototypes

We take over prototypes built in AI app builders and no-code tools through our [MVP development](/product-engineering/mvp-development) and [product development](/product-engineering/product-development) work, and older systems through [application modernization](/product-engineering/application-modernization). We start with a review of the code, infrastructure and documentation, using the audit above as the checklist, and tell you what we found and what we would fix before any build begins.

Each module has a named owner, and we work in short cycles so you see a hardened module early. We build on proven building blocks from earlier deployments instead of starting from zero, and the repository, hosting and accounts are in your name. We are based in Kochi and work with clients in India, the UAE and the USA, with overlap hours planned around your time zone. We say plainly when a prototype is good enough to keep.

## What to do next

1. Give yourself read access to the repository, the database and the hosting account, and list every key the app uses.
2. Run the two-account test and the secrets search today; they take under an hour.
3. Score the nine modules as Keep, Fix or Rebuild, with evidence for each.
4. Price the fixes in hours with your own rate, then compare the total with a rebuild of the backend.
5. Hold launch until modules 1, 2, 3 and 8 pass.`,
    faq: [
      {
        q: "Is a vibe-coded app safe to launch with real users?",
        a: "Not by default. Public incidents involving Lovable projects, an AI agent with production access and Moltbook all came down to access control, exposed keys or unseparated environments. Audit the nine modules and hold launch until authentication, database access rules, secrets and deployment pass.",
      },
      {
        q: "What production controls are missing from most AI app builders?",
        a: "The controls most often missing are server-side authorisation, row-level security or an equivalent on every table, secret keys kept out of the client, separate development and production environments, tested backups, logging with alerts and automated tests. The Lovable and Moltbook cases both involved row-level security that was missing or insufficient.",
      },
      {
        q: "How much does it cost to make a vibe-coded app production ready?",
        a: "On illustrative hours for a small app, the audit is 16 to 32 hours and fixing all nine modules 108 to 266 hours. At an assumed $30 an hour that is about $480 to $960 for the audit and $3,240 to $7,980 for the fixes, roughly ₹3 to ₹7.5 lakh. Real quotes depend on what the audit finds, and rebuilt modules move the total most.",
      },
      {
        q: "Should I fix my Lovable or Bolt app or rebuild it?",
        a: "Fix it when each failure is a single missing check and your tables carry owner keys. Rebuild the backend when the data model cannot carry the next twelve months, authorisation exists only in the interface or fixing costs more than about half of rebuilding. In both cases keep the screens and flows users have validated.",
      },
      {
        q: "Can I hand an AI-built app to a development team to finish?",
        a: "Yes, if you can give them the code repository, the database and the hosting account. A good team audits first, tells you what to keep, fix or rebuild, and works in your accounts so you can leave at any time. Expect the audit to precede any fixed quote.",
      },
      {
        q: "Is vibe coding good enough for an MVP?",
        a: "It is good for getting a prototype in front of users quickly. For an MVP that holds personal data or takes payments, treat the generated code as a draft: run the audit, fix the failing modules and add tests. Our guide to low-code and AI builders covers when to move to engineered code.",
      },
    ],
    cta: {
      title: "Turn your prototype into a production product",
      text: "Share the repository and what your users do in it. We will review it and tell you what we found and what we would keep, fix or rebuild.",
      href: "/product-engineering/mvp-development",
    },
  },

  // PURPOSE: A founder, CTO or business owner choosing an architecture for a web product who needs to know whether Next.js route handlers and server actions can replace the API; this gives a decision rule with five triggers for a separate backend, a piece-by-piece table of what each Next.js feature is for, and the 2025-2026 advisories (middleware bypass, React Server Components RCE, 2026 proxy bypasses) read from the GitHub advisories, where the top results are generic one-line answers that skip security and hosting.
  {
    slug: "nextjs-frontend-or-backend",
    title: "Is Next.js a Frontend or a Backend? When It Can Replace Your API",
    metaTitle: "Is Next.js Frontend or Backend? When It Replaces Your API",
    description: "Is Next.js frontend or backend? Where route handlers and server actions are enough, five triggers for a separate API, and the security advisories that matter.",
    excerpt: "Next.js is a frontend framework with a backend layer built in. This guide gives a decision rule for when that layer is enough and when you need a separate API, plus the security trade-off.",
    category: "Product Engineering",
    tags: ["Next.js", "Backend", "Architecture", "Security", "Node.js"],
    keywords: ["is next.js frontend or backend", "next.js for backend", "next.js vs node.js", "next.js vs nest.js", "can next.js replace backend", "next.js route handlers vs express", "next.js server actions security", "next.js backend api"],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=1600&q=80",
    imageAlt: "JavaScript code in an editor, representing server-side route and API code inside a Next.js project",
    content: `Next.js is a frontend framework with a backend layer built in. Its documentation calls it a React framework for building full-stack web applications, and also says its backend capabilities are not a full backend replacement. Route handlers, server actions and server components are enough for forms, login, CRUD screens and webhook receivers. Add a separate API when you need queues or long jobs, WebSockets, a second client such as a mobile app, heavy processing or a separate team.

There is a catch most guides skip. When the backend lives inside the framework, patching the framework is patching the backend. Next.js has had a critical authorisation bypass in March 2025, a CVSS 10.0 remote-code-execution flaw in December 2025 and 51 advisories dated 2026 as of 1 December, so this choice also decides who owns your patch calendar.

## What Next.js gives you on the server, and what each piece is for

The [Next.js backend-for-frontend guide](https://nextjs.org/docs/app/guides/backend-for-frontend) says its backend features serve as an API layer that is publicly reachable, handles any HTTP request and can return any content type. Four pieces do the server-side work:

| Piece | Use it for | Do not use it for |
|---|---|---|
| Server Components | Reading data on the server for your own pages | Mutations |
| Server Actions | Mutations from your own forms and buttons; sent one at a time per client; request bodies capped at 1 MB by default | An API for a mobile app or partners, because action IDs are tied to a build and rotate |
| Route Handlers | Webhooks, callbacks, JSON for other clients, non-HTML files; they are public HTTP endpoints | Fetching data for your own Server Components, which adds an extra HTTP round trip |
| Proxy, called middleware before version 16 | Redirects, rewrites, header changes, early checks | The only access check |

## When Next.js alone is enough

Stay on Next.js alone while all of these are true:

- One web client uses the backend.
- Every request finishes in seconds, inside the host's time limit.
- Nothing needs a persistent connection.
- One team ships the frontend and backend together.
- You are willing to own the framework's patch calendar.

That covers most company websites with enquiry forms, customer portals, booking flows and content sites. Webhooks fit too: the Next.js guide lists webhook and callback handlers as route handler use cases. Keep them thin: verify the signature, store the event, reply, then process from a queue, as in our [webhook reliability guide](/blogs/webhook-reliability-idempotency-retries). Our comparison of [Next.js vs React for business websites](/blogs/nextjs-vs-react-for-business-websites) covers the frontend side of the choice.

## Five triggers that mean you need a separate backend

| Trigger | Why Next.js alone struggles | What to add |
|---|---|---|
| Queues, long jobs, schedules | The after function runs only for the platform's maximum duration, and on hosts that run route handlers as lambda functions long handlers may be terminated | A queue and a worker process in Node.js or Python |
| WebSockets or live connections | Per the Next.js guide, they will not work where route handlers run as lambda functions, because the connection closes on timeout or after the response | A separate real-time service, or a server you host yourself |
| A second client, such as a mobile app or partners | Server action IDs change with each build, so they are not a stable contract | A versioned API, for example NestJS, with web as one client |
| Heavy processing or data science | The work competes with page rendering for the same server process | A Python or Node.js service scaled on its own |
| A separate team or compliance boundary | When existing backend teams own the APIs, the Next.js guide advises a zero-trust approach of calling them from server components | A private API in its own network zone that Next.js calls |

> **Key takeaway:** One trigger does not mean a rewrite. Extract only the capability that hit the trigger, such as the worker or the mobile API, and leave the rest in Next.js.

To make that extraction cheap, build a data access layer from the start. The Next.js documentation recommends one for new projects: a server-only module that performs authorisation checks and returns minimal data objects. When a trigger arrives, that layer becomes the API.

## Next.js vs Node.js vs NestJS: how they fit together

Node.js is the runtime, not a rival. Next.js runs on it, and the proxy runtime defaults to Node.js. NestJS is a Node.js server framework whose documentation lists queues, task scheduling, WebSocket gateways and microservices, with Express as its default HTTP server and Fastify as an option.

So Next.js vs NestJS is really a web framework with a backend layer against a backend framework. Many products use both: Next.js in front, and NestJS or Python behind it once a trigger applies. Our [Node.js](/product-engineering/node-js) page describes the backend side.

## The part most guides skip: the framework's patch calendar is now your backend's

Three advisories, read from the primary sources, show what this means:

| Advisory | Disclosed | What it allowed | Who was affected | Fix |
|---|---|---|---|---|
| CVE-2025-29927, CVSS 9.1 | 21 March 2025 | A crafted x-middleware-subrequest header made Next.js skip middleware, bypassing any check that lived only there | Self-hosted apps using next start or standalone output; Vercel's postmortem says Vercel, Netlify and Cloudflare Workers were not affected | 12.3.5, 13.5.9, 14.2.25 or 15.2.3; or block the header |
| CVE-2025-55182, CVSS 10.0 | 3 December 2025 | Unauthenticated remote code execution through a crafted request to server function endpoints | React 19.0 to 19.2.0 server packages; Next.js 15, 16 and some 14.3 canaries on the App Router; not Next.js 13, 14 stable or Pages Router | Upgrade (the first fixes were 15.0.5 to 16.0.7, with later releases for follow-up flaws); no workaround |
| CVE-2026-44575, rated high | 6 May 2026 | App Router pages guarded only by middleware or proxy could be reached through segment-prefetch route variants | Next.js 15.2.0 up to 15.5.15 and 16.0.0 up to 16.2.4 | 15.5.16 or 16.2.5; or enforce authorisation in the route or page itself |

Sources: [Vercel's postmortem](https://vercel.com/blog/postmortem-on-next-js-middleware-bypass) and the [React team's advisory](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components), plus GitHub's [published advisories for Next.js](https://github.com/vercel/next.js/security/advisories). Next.js's own notice for the December flaw advised rotating secrets if the app was online and unpatched on 4 December 2025, not only upgrading.

> **Watch out:** Never make the proxy or middleware your only access check. Vercel's postmortem says it does not recommend middleware as the sole method of protecting routes, and the 2026 advisory for CVE-2026-44575 gives "enforce authorisation in the route or page" as its workaround.

GitHub's list shows 51 Next.js advisories dated 2026 as of 1 December: 5 critical, 15 high, 28 medium and 3 low. Five of the high ones are middleware or proxy bypasses. Many concern features such as image optimisation that your app may not use, so read each advisory for whether it applies. A separate Node.js API has advisories too; the point is not that Next.js is worse, but that its patches now double as your backend's.

## Authorise in the data layer, not only in the proxy

The Next.js [data security guide](https://nextjs.org/docs/app/guides/data-security) says a Server Action is reachable by anyone who can send the same POST request, and that checking inside each action is critical. In practice:

1. Put all data access in one server-only layer that checks who is asking.
2. Check authentication and ownership inside every server action and route handler; a page-level check does not protect the action behind it.
3. Treat the proxy as a convenience. The Next.js documentation says not to rely on it alone for authentication and authorisation.
4. Validate every input and return only the fields the screen needs.
5. Rate-limit expensive actions, with the counts in a shared store when you run several instances.
6. Subscribe to the advisories, pin versions and ship security releases within a window you agreed in advance.
7. Add tests that call every action and route without a session, and as the wrong user.

Our [web application security checklist](/blogs/owasp-top-10-web-app-security-checklist) shows how to ask a developer to prove these.

## Managed platform or self-hosted: who patches?

Hosting changes the risk. The March 2025 bypass hit self-hosted apps, while platform-hosted ones were not affected because routing ran separately. The December 2025 flaw was in the React and Next.js code itself, so choosing a host did not remove the need to upgrade; the Next.js notice says there was no workaround. On hosts that run route handlers as lambda functions, handlers also cannot share data between requests, may not be able to write files, and may time out.

If health or financial data must stay in India or the UAE, check which regions a platform can run server code in. Self-hosting in-region gives you control, and also makes you the patcher, so write the patch window into your runbook. Our [guide to building a SaaS product](/blogs/how-to-build-a-saas-product) covers the surrounding architecture decisions.

## How Algon builds on Next.js

We use [Next.js](/product-engineering/next-js) when one product has two jobs: public pages that must rank and load quickly, and a logged-in area that behaves like an application, with authentication from Auth.js, Clerk or Auth0. When one of the five triggers applies, we put a Node.js or Python service behind it, usually with queues on BullMQ and Redis and heavy number work in Python, and write nearly everything in TypeScript.

The [full-stack team](/product-engineering/full-stack-development) owns every layer from screen to server, so nobody argues about whose layer failed. Each hand-off has a named owner and each system a named support contact, we recommend agreeing a patch window with you at the start, we work in short cycles you can see, and code, cloud accounts and secrets are in your name. We are based in Kochi, with overlap hours for clients in the UAE and the USA. We build on proven building blocks from earlier deployments, and we start with the simplest architecture that will hold up. See also our [web application development](/product-engineering/web-application-development) page.

## What to do next

1. List the five triggers and mark which apply to your product today and in the next twelve months.
2. If none apply, start on Next.js alone with a data access layer, and name who owns patching.
3. Check that authorisation lives in each action and route, not only in the proxy.
4. Record your Next.js version and compare it with the current patch release of your line.
5. Subscribe to the Next.js GitHub advisories, and agree how fast a critical one must be patched.`,
    faq: [
      {
        q: "Is Next.js frontend or backend?",
        a: "It is a React framework that does both. Its documentation describes it as a framework for building full-stack web applications, with route handlers, server actions and server components providing a backend layer. That layer is publicly reachable and, in the documentation's words, not a full backend replacement.",
      },
      {
        q: "Can Next.js replace Node.js or Express?",
        a: "Next.js runs on Node.js, so it cannot replace it. It can replace an Express API when that API only serves one web app's forms, login and CRUD. It cannot replace a dedicated backend that needs queues, WebSockets or several clients.",
      },
      {
        q: "Is Next.js good for backend APIs?",
        a: "For small APIs used by your own web app and for webhook receivers, yes. Route handlers are public HTTP endpoints you can version and document. For mobile apps, partners or long-running jobs, a separate API gives a stable contract and independent scaling.",
      },
      {
        q: "Next.js vs NestJS: which do I need?",
        a: "Next.js is a web framework with a backend layer, and NestJS is a backend framework with built-in support for queues, task scheduling, WebSocket gateways and microservices. Start with Next.js alone if no trigger applies. Add NestJS or Python behind it when you need queues, a mobile API or real-time features.",
      },
      {
        q: "Do I still need a separate backend if I use server actions?",
        a: "Often not for a single web app. Server actions suit mutations from your own interface, but they are dispatched one at a time per client, tied to a build and capped at 1 MB by default. If a mobile app, a partner or a worker needs the same logic, move it into a separate API.",
      },
      {
        q: "Were Next.js apps affected by the 2025 security vulnerabilities, and am I safe now?",
        a: "CVE-2025-29927 affected self-hosted apps that used middleware as their only check, and was fixed in 12.3.5, 13.5.9, 14.2.25 and 15.2.3. CVE-2025-55182 affected App Router apps on Next.js 15 and 16, with no workaround except upgrading. You are safe only on a current patch release with secrets rotated if you were exposed, because further advisories have followed in 2026.",
      },
    ],
    cta: {
      title: "Choosing an architecture for a new web product?",
      text: "Tell us what the product must do. We will recommend where Next.js alone is enough and where a separate API earns its place.",
      href: "/product-engineering/next-js",
    },
  },
]
export default posts
