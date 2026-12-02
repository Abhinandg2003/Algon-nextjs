// Blog posts (batch 4): Product Engineering buyer guides: headless CMS vs WordPress, fractional CTO vs agency vs co-founder, software development agreement and IP ownership, software maintenance cost
const posts = [
  // PURPOSE: A business owner or marketing head choosing between WordPress and a headless CMS for a roughly 25-page company site gets a 3-year cost table where every input is shown (build hours and a $30 rate labelled as illustrative; hosting and CMS fees read from Kinsta, Vercel, AWS Lightsail, Storyblok, Sanity and Contentful pricing pages on 1 Dec 2026), a break-even per month, a five-condition rule for when headless is worth it, the editor-side failures (preview, publish delay, plugin upkeep) and the questions to put to an agency; the top results are CMS vendors quoting their own enterprise savings with no inputs.
  {
    slug: "headless-cms-vs-wordpress-business-website",
    title: "Headless CMS vs WordPress: 3-Year Cost and a Decision Rule",
    metaTitle: "Headless CMS vs WordPress: 3-Year Cost and Decision Rule",
    description: "Headless CMS vs WordPress for a 25-page business website: a 3-year cost table with every input shown, vendor prices read on 1 December 2026 and a decision rule.",
    excerpt: "For a typical 25-page business site, WordPress is usually cheaper. Here is a three-year cost model with every input shown, and the five conditions that make a headless CMS worth the extra money.",
    category: "Product Engineering",
    tags: ["Headless CMS", "WordPress", "Next.js", "Website Cost", "CMS"],
    keywords: ["headless cms vs wordpress", "headless cms vs traditional cms", "when to use headless cms", "is headless cms good for seo", "can wordpress be a headless cms", "headless cms cost", "best headless cms for next.js", "wordpress vs headless cms for business website"],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1600&q=80",
    imageAlt: "A desk with a laptop and a monitor showing a website, representing a business website and the content system behind it",
    content: `For a 25-page business website edited by one or two people, WordPress on decent hosting is usually the cheaper and faster choice. A headless CMS earns its extra cost when the same content must feed more than one channel, when you have measured a performance problem that WordPress cannot fix, or when you have developers to own a separate front end for years. In the three-year model below, every headless build costs 35 to 46% more than WordPress, and almost all of that gap is build and upkeep hours, not licence fees.

Most comparisons are written by CMS vendors and quote their own savings. This one shows every input, dates every price (read from the providers' public pricing pages on 1 December 2026) and labels every hour count as an illustrative assumption of ours, not a quote from anyone. Replace our numbers with your developer's and the formula still works.

## What "headless" changes, in one paragraph

A **headless CMS** stores content and delivers it through an API, but does not build the web pages. A separate front end, such as a Next.js site, fetches the content and renders the pages. WordPress is a **traditional CMS**: it stores the content and also renders the site through themes and plugins. A third route keeps WordPress for editing and uses its REST API to feed a separate front end; WordPress's own developer handbook describes the API as a way to bring your content into completely separate applications.

WordPress is the incumbent. The 2025 [Web Almanac CMS chapter](https://almanac.httparchive.org/en/2025/cms) puts it at roughly 64% of CMS-driven sites, so the real question is usually "is WordPress still good enough for us?", not "which CMS?".

## The three-year cost of four builds, with every input shown

The site: 25 pages, one language, a blog of about two posts a month, a contact form, two editors and around 35,000 visits a month. Content writing, design changes and new features cost the same on any platform, so they are left out. Only costs that depend on the platform are counted.

The rate is an illustrative $30 an hour (about ₹2,820), inside the $24 to $41 range Accelerance reported for Asian development partners in November 2025; our guide to [developer rates by country](/blogs/software-developer-rates-by-country) explains where such figures come from. Editor training is 8 hours in every option ($240). Rupee and dirham figures use about ₹94 and AED 3.67 per dollar and are approximate.

| Option | Build (hours) | Upkeep (hours a month) | Monthly fees and where they come from |
|---|---|---|---|
| A. WordPress on managed hosting | 200 | 3 | $35 (Kinsta Single plan, list price, billed monthly), plus $300 a year as a placeholder for premium plugin or theme licences |
| B. WordPress for editing, Next.js front end | 320 | 4 | $55 ($35 WordPress host plus $20 for one Vercel Pro seat), same licence placeholder |
| C. SaaS headless CMS plus Next.js | 300 | 2 | $119 (Storyblok Growth plan $99 plus $20 Vercel Pro) |
| D. Self-hosted Strapi Community plus Next.js | 340 | 4 | $48 (AWS Lightsail 4 GB server $24, one 80 GB snapshot at $0.05 per GB-month = $4, Vercel Pro $20) |

Strapi's deployment documentation recommends at least two CPU cores and 4 GB of memory, which is why option D uses the 4 GB server. Strapi Community is free under the MIT licence.

**3-year total = (build hours + training hours) × rate + 36 × monthly fees + 3 × yearly licences + upkeep hours a month × 36 × rate.**

| Option | Build and training | Fees, 36 months | Upkeep, 36 months | 3-year total | In rupees and dirhams |
|---|---|---|---|---|---|
| A. WordPress, managed hosting | $6,240 | $2,160 | $3,240 | **$11,640** | ₹10.9 lakh, AED 42,700 |
| B. WordPress plus Next.js | $9,840 | $2,880 | $4,320 | **$17,040** | ₹16.0 lakh, AED 62,500 |
| C. SaaS headless plus Next.js | $9,240 | $4,284 | $2,160 | **$15,684** | ₹14.7 lakh, AED 57,600 |
| D. Self-hosted headless plus Next.js | $10,440 | $1,728 | $4,320 | **$16,488** | ₹15.5 lakh, AED 60,500 |

Three things stand out. Build hours are 52 to 62% of every total, so a vendor's licence page is the wrong place to look for savings. The headless builds cost $4,044 to $5,400 more over three years, about $112 to $150 a month, so headless has to be worth that much to you each month: editor hours saved by reusing content, a second channel you would otherwise build separately, or a measured gain in enquiries from a faster site. And the ranking is sensitive to one input: ten build hours move any total by $300.

The SaaS fee is the input that varies most. Option C assumed [Storyblok's Growth plan](https://www.storyblok.com/pricing) at $99 a month. [Sanity's free plan](https://www.sanity.io/pricing) ($0, up to 20 seats and 10,000 documents, no scheduled drafts) would bring C down to $12,120; its Growth plan at $15 per seat with three editors gives $13,740. [Contentful's Lite plan](https://www.contentful.com/pricing/) at $300 a month, with a 10,000-record starter space, lifts C to $22,920. The paid plans of all three price usage above their caps.

> **Watch out:** Prices and free-tier limits change often. We read them on 1 December 2026. Check the vendor page before you budget, and ask what happens to your site when you pass a cap.

## Is a headless CMS better for SEO and speed?

Not by itself. Search engines need your content in HTML they can read, and that depends on how the front end renders, not on where the content is stored. [Google's JavaScript SEO documentation](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) says server-side or pre-rendering "is still a great idea because it makes your website faster for users and crawlers", and notes that not all bots can run JavaScript. A Next.js site that serves pre-rendered HTML meets that advice. A headless front end built as a client-rendered shell does not.

On speed, the evidence cuts both ways. The Web Almanac found 45% of WordPress sites passing Core Web Vitals on mobile, among the lowest of the ten platforms it charted. That is an average over every theme, plugin stack and cheap host; a lean theme with page caching on good hosting is a different site. A headless build gives you control over what reaches the browser, and that control works against you too, because a heavy JavaScript bundle is just as easy to ship. The targets are the same either way: LCP 2.5 seconds or less, INP 200 milliseconds or less and CLS 0.1 or less, measured at the 75th percentile of real visits.

If your WordPress site fails those thresholds in field data, fix the cheap causes first: hosting, image sizes, caching and third-party scripts. Move to a headless build only if the problem survives that.

> **Key takeaway:** Headless does not rank better or load faster by default. It gives you more control over both, which is worth paying for only if you have a measured problem and the people to fix it.

## Where headless projects disappoint editors

The people who live in the CMS every week notice these before the developers do.

- **Preview.** WordPress shows a draft out of the box. On a Next.js site, preview needs Draft Mode wired to the CMS. The Next.js documentation assumes the CMS supports configurable preview URLs and says that, if it does not, you must build and open the draft address yourself. Ask to see preview working with your own content before you sign.
- **Publishing delay.** A pre-rendered page shows new content only after it is revalidated, either on a timer or when the CMS calls the site on publish. Next.js documents both, and notes that a fully static export cannot use revalidation. If editors click Publish and nothing changes, they will assume the system is broken.
- **Structured fields.** Headless forces content into fields. That suits a product catalogue and frustrates an editor who wants to drag blocks around a landing page. WordPress's block editor gives more layout freedom, and more ways to break a layout.
- **Plugin upkeep, the WordPress side of the ledger.** Patchstack's 2026 report (vendor-reported, from a company that sells WordPress security) counted 11,334 new vulnerabilities in the WordPress ecosystem in 2025: 91% in plugins, 9% in themes and six in WordPress core. That is why the upkeep hours exist. Headless does not remove maintenance; it moves it to front-end dependencies and, if you self-host, to the CMS server.

Whatever you choose, budget upkeep hours from day one. Our guide to [software maintenance cost](/blogs/software-maintenance-cost-support-plan) shows how to size them.

## A decision rule: stay on WordPress unless two of five conditions hold

This is our rule of thumb, not a sourced study. Count how many of these are true for your site, and write the evidence beside each.

| Condition | How to test it | Why it favours headless |
|---|---|---|
| 1. One content, several channels | The same content must appear on the website and in at least one other place, such as an app, a kiosk or a partner feed | One API serves every channel; WordPress would mean copying content |
| 2. A measured performance gap | Field data still fails Core Web Vitals after hosting, caching, image and script fixes | Full control of what the browser receives |
| 3. Governance across markets | Several teams edit different languages or regions with approval steps | Roles and locale workflows that you would otherwise build from plugins |
| 4. Developers on hand | You, or a vendor under a long contract, can own a Next.js front end and a CMS for years | Headless moves upkeep to engineers; with no developer, there is no headless |
| 5. A complex content model | Linked records and many attributes, such as a 50-product catalogue with material, finish, size and application | Structured fields and relationships beat page-builder layouts |

Zero or one condition: stay on WordPress. Two or three: consider the middle option, WordPress as the editing screen with a separate front end, or a headless CMS. Four or five: headless is likely to pay back.

> **Watch out:** Condition 4 is permission, not a reason. Having developers means you can run headless, not that you should. If condition 4 is your only second condition, stay on WordPress.

## What to ask an agency that proposes a headless build

Use these as selection criteria. A vendor that answers all six plainly is easier to trust than one that leads with technology.

1. Who owns the CMS, hosting and repository accounts? They should be in your name from the first day, with the agency as a member.
2. Can I see preview and scheduled publishing working with my own content before sign-off?
3. Can you give me the three-year cost with hours, fees and who pays each one?
4. What can my editors change without a developer, and what still needs development? New page types usually do.
5. Where is the content model? It should exist, and be agreed, before the design.
6. What do I receive when you leave: documentation, access and a way to run the site without you?

Two of our own builds fit condition 5. A [product catalogue site](/work/product-catalogue-cms) models 50+ surfaces and fittings as structured content, with attributes such as material, finish, size and application held as controlled values, so one edit updates every listing and filter and the client's team edits products without a developer. A [campus platform](/work/campus-cms-seo-platform) gives each department a typed content model and role-based editing. If your site is a handful of fixed pages, neither pattern applies.

## How Algon builds CMS-driven websites

We build on a headless CMS with a Next.js front end when a large catalogue, several languages or several channels justify it, and on a traditional CMS when a simpler setup fits. We recommend one only after a content audit and a conversation with the people who will do the editing, which is the same test as the table above.

The sequence is the one we follow on every [CMS development](/product-engineering/cms-development) project. We audit the content and who owns each part, agree the content model before any design, build the CMS and the site together with SEO foundations in place (metadata, sitemaps, analytics and tag manager), migrate and clean the existing content with your team, train each editor on the content they own, and keep a named contact for fixes and new content types. The repository and hosting accounts are set up in your name.

The catalogue build took four weeks; a [second case study](/work/catalogue-content-ops-analytics) covers its editor workflow with draft, preview and publish, event tracking and technical SEO. The campus platform took eight. We build the front ends in [Next.js](/product-engineering/next-js) when speed and search matter, and our comparison of [Next.js and React for business websites](/blogs/nextjs-vs-react-for-business-websites) explains that choice.

## What to do next

1. Count the five conditions for your site and write the evidence beside each.
2. Ask two vendors to price options A and C (or B) with build hours, upkeep hours and every monthly fee, and put their numbers into the formula.
3. Check the Core Web Vitals report in Google Search Console for your current site before blaming WordPress.
4. If you stay on WordPress, spend part of the saving on a lean theme, decent hosting and a monthly update routine.
5. If you go headless, require working preview, scheduled publishing and accounts in your name before sign-off.`,
    faq: [
      {
        q: "Is a headless CMS better than WordPress?",
        a: "Not for most business sites. In our three-year model for a 25-page site, the headless builds cost 35 to 46% more than WordPress, mainly because they need more build and upkeep hours. Headless is better when at least two of five conditions hold: content shared across channels, a measured performance gap, multi-market governance, developers on hand, or a complex content model.",
      },
      {
        q: "When should you use a headless CMS?",
        a: "Use one when the same content must feed a website and at least one other channel, when you have measured a performance problem that hosting and caching fixes did not solve, or when your content model has many linked records, as a product catalogue does. Make sure you also have engineers to own the front end for years, because headless moves upkeep from plugins to code.",
      },
      {
        q: "Is a headless CMS good for SEO?",
        a: "It can be, but the CMS is not what decides it. Search engines need content in HTML they can read, so what matters is whether the front end serves pre-rendered or server-rendered pages. Google says server-side or pre-rendering is still a great idea for users and crawlers, and a Next.js front end can do that. A client-rendered shell cannot.",
      },
      {
        q: "Can WordPress be used as a headless CMS?",
        a: "Yes. WordPress's REST API lets a separate front end read its content, so editors keep familiar screens while a Next.js site renders the pages. In our model this middle option cost the most ($17,040 over three years) because you run two systems, and you must build preview and publish-triggered updates yourself.",
      },
      {
        q: "How much does a headless CMS cost?",
        a: "The subscription ranged from $0 to $300 a month across the public plans we read on 1 December 2026: Sanity's free plan, Storyblok Growth at $99 and Contentful Lite at $300. Self-hosted Strapi Community is free to license but needs a server and upkeep. The licence is rarely the biggest cost; build hours were 52 to 62% of every total in our model.",
      },
      {
        q: "Which headless CMS is best for Next.js?",
        a: "There is no single best one, and we have not benchmarked them all. Compare them on how well their content model handles your relationships and languages, whether they support configurable preview URLs, editor roles and workflow, pricing at your usage caps, whether you need to self-host for data residency, and whether you can export your content. Sanity, Storyblok, Contentful and Strapi all expose APIs that a Next.js front end can call.",
      },
    ],
    cta: {
      title: "Not sure whether your site needs a headless CMS?",
      text: "Tell us what your team needs to update and how often. We will propose a content model and the right CMS for it.",
      href: "/product-engineering/cms-development",
    },
  },

  // PURPOSE: A founder or product owner with no technical leader, or an operations head about to hire an agency, asking "do I need a fractional CTO, a technical co-founder or just an agency?" gets a decision by biggest risk (not a feature list), cost formulas with the published ranges shown as vendor-reported and disagreeing (Go Fractional, A.Team, Fractionus, a Bengaluru firm quoted by YourStory), full-time salary anchors (BLS, ITJobsWatch), vesting terms from Stripe Atlas with no invented equity percentages, a 90-day plan and contract red flags, plus a fourth option (managed engineering) described honestly including when Algon is the wrong choice; the top results are each sold by a firm offering one option.
  {
    slug: "fractional-cto-vs-agency-vs-cofounder",
    title: "Fractional CTO vs Agency vs Technical Co-Founder: How to Choose",
    metaTitle: "Fractional CTO vs Agency vs Co-Founder: How to Choose",
    description: "Fractional CTO vs agency vs technical co-founder: choose by your biggest risk. Cost formulas, a 90-day plan, contract red flags and a fourth option.",
    excerpt: "Choose by your biggest risk: deciding what to build, or building it. Four options compared with cost formulas, a 90-day plan and the contract terms to demand.",
    category: "Product Engineering",
    tags: ["Fractional CTO", "Startups", "Technical Co-Founder", "Managed Engineering", "Software Agency"],
    keywords: ["fractional cto", "fractional cto vs technical cofounder", "fractional cto cost", "fractional cto services", "cto as a service", "technical cofounder alternative", "hire a cto for a startup", "fractional cto india"],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&q=80",
    imageAlt: "A small team in a planning session around a table, with sticky notes on the wall behind them",
    content: `Choose by your biggest risk. If nobody on your side can decide what to build, judge an engineer's work or answer an investor's questions about technology, you need technical leadership: a technical co-founder if you can find one who will commit for years, or a fractional CTO if you cannot or would rather not give equity. If those decisions are made and you need the thing built, you need execution: an agency or a managed engineering team. Most early-stage companies end up with both a few hours a week of independent leadership and a team that builds.

This post compares four options with cost formulas rather than invented prices. It includes the one most guides leave out: a vendor that supplies the lead and the team and is accountable for a defined outcome. That is what Algon's managed engineering offers, and there are clear cases where it is the wrong choice.

## The four options side by side

| Option | What you get | What it costs | Who owns technical decisions | Fails when |
|---|---|---|---|---|
| Technical co-founder | A full-time owner of the technology with a stake in the outcome | Equity, usually with little or no salary early; no cash retainer | The co-founder | The match is wrong, or they leave early |
| Fractional CTO | Senior judgement for a fixed number of hours a week: architecture, hiring, vendor oversight, investor questions | Hours × rate (formula below); usually cash, sometimes part-paid in equity | The fractional CTO, advising you | Hours are too few to matter, or the person cannot work with your team |
| Software agency | A team that builds a defined scope | Fixed price or time and material, see below | You, unless the agency lead quietly takes the role, which is a conflict | The scope is unclear and nobody on your side can judge quality |
| Managed engineering team | A dedicated team for a defined project and period, with a named project lead accountable for an agreed outcome | Monthly, based on team composition; agreed after a scoping conversation | You keep priorities and architecture; the team brings options, costs and risks | You cannot choose between the options, or you need a permanent technology leader |

## Decide by your biggest risk

| Your situation | Biggest risk | Best first move |
|---|---|---|
| Non-technical founder, idea not yet scoped | Building the wrong thing | A fractional CTO or technical adviser for a 4 to 8 week scoping phase, then choose a build partner |
| Scoped idea, budget agreed, no technical team | Execution | An agency or managed team, plus a few hours a month of independent review if you cannot judge the work yourself |
| Live product, two to four developers, no senior lead | Direction and quality | A fractional CTO to set architecture, process and a hiring plan |
| A defined project with a deadline, and you can decide trade-offs | Delivery | A managed engineering team |
| The technology is the moat, such as a novel model or system | Long-term commitment | A technical co-founder, with a fractional CTO while you search |
| An agency is building and you cannot tell if it is going well | Not knowing | An independent review of code, accounts and plan |

## What a fractional CTO costs: a formula, not a price list

Published prices disagree by a factor of two or three, and none we found explains its method. Marketplace [Go Fractional](https://www.gofractional.com/insights/rates/cto) reports an average of about $200 an hour from live postings, and a typical $9,000 to $15,000 a month at 15 hours a week. A.Team's guide puts advisory work (10 to 15 hours a month) at $4,000 to $10,000 and states no source. Fractionus says US retainers run $9,000 to $22,000 a month. All three are vendors, so treat them as vendor-reported.

For India, [YourStory reported in January 2026](https://yourstory.com/2026/01/profound-iq-fractional-cto-subscription-startup-leadership) that at one Bengaluru firm engagements run around ₹3 lakh a month (about $3,200 or AED 11,700), with each fractional CTO handling about two clients. A co-founder of that firm described the role as "strategic technical leadership and roadmapping, not writing code".

So compute your own: **monthly cost = hours per week × 4 × hourly rate.** Six hours a week at $150 is $3,600 a month. Ten hours at $150 is $6,000. Fifteen hours at $250 is $15,000. Ask each candidate for the hours, the rate and what is included, then collect three quotes.

For comparison, a full-time hire. The US [Bureau of Labor Statistics](https://www.bls.gov/ooh/management/computer-and-information-systems-managers.htm) reports a median of $175,140 a year (May 2025) for computer and information systems managers, a group that includes CTOs, before equity and benefits. [ITJobsWatch](https://www.itjobswatch.co.uk/jobs/uk/chief%20technology%20officer.do) shows a median UK CTO salary of £100,000 over the six months to 1 December 2026, from 51 quoted salaries. Neither includes recruitment fees or the time it takes to find the person.

## The technical co-founder route, and the paperwork people skip

Equity splits vary widely and we found no primary survey we would trust, so we quote no percentages. What is standard is vesting. [Stripe Atlas](https://docs.stripe.com/atlas/equity-terms) states that most founders set a four-year vesting period with a one-year cliff: nothing vests until a full year is complete, then 25% vests at once and the rest monthly. That protects the company if a co-founder leaves early. It does not give back the months lost.

Two practical steps before anyone writes code. First, run a paid trial project of four to eight weeks before you hand over equity. Second, get a written IP assignment from every founder to the company. Under the default rules we cover in our guide, code written before the company exists belongs to its author until it is assigned in writing; our guide to [software development agreements and IP ownership](/blogs/software-development-agreement-ip-ownership) explains why, and it is not legal advice.

## An agency, and the conflict you have to manage

An agency builds what you specify. It is not set up to tell you the specification is wrong, and it has a commercial interest in how big the scope is. That does not make agencies a poor choice. It means someone independent of the agency should check the scope and the architecture, even if only for a few hours a month.

To choose one, use our [25-point checklist for choosing a software development company](/blogs/how-to-choose-a-software-development-company). To pick the contract shape, read [fixed price vs time and material](/blogs/fixed-price-vs-time-and-material). For budgets, see [MVP development cost in India](/blogs/mvp-development-cost-in-india).

> **Tip:** Ask any adviser whether they receive referral fees or other payments from the agencies they recommend. A fractional CTO paid by the agency is not independent, whatever the title says.

## Managed engineering: the fourth option, and when it is the wrong choice

Our [managed engineering services](/product-engineering/managed-engineering-services) give you a dedicated team for a defined project and period. A named project lead owns the plan, reports progress against it rather than hours logged, and raises risks early. The team works in your tools and repositories. You keep priorities and architecture decisions; we bring options with their costs and risks. At the end the work is handed over with documentation, or extended if the next phase is clear. A short, fixed engagement called a bottleneck review also exists, for when something is stuck and the cause is unclear.

It fits when you have a clear project but not the people, when you can make product and architecture decisions once you are given options, and when you need a team for months rather than for ever. It is the wrong choice in four cases:

- Nobody on your side can choose between options. We will bring the options; someone still has to decide, and that is a co-founder, a CTO or an adviser, not us.
- You want a vendor to make the product decisions for you.
- You need a permanent technology leader who hires the team, answers to your board and owns security and compliance for years.
- You need advice on one problem only. An adviser or a bottleneck review costs less than a team.

A project lead is accountable for delivery. They are not a substitute for the person who answers to your investors about technology.

> **Key takeaway:** The cleanest set-up for many founders is two separate parties: an independent adviser who decides what to build and checks the work, and a team that builds it. One party should not be both.

## A 90-day plan with a fractional CTO or adviser

1. Days 1 to 10, ownership audit. List every account (code, cloud, domains, app stores, analytics) and confirm each is in the company's name, with you holding the keys.
2. Days 10 to 30, a one-page technical plan: the smallest scope that tests the idea, the architecture in plain words, the three biggest risks and a budget range.
3. Days 30 to 45, shortlist two or three build partners. Ask each for hours by module and named assumptions, and have the adviser read the proposals.
4. Days 45 to 90, set the oversight rhythm: a weekly 30-minute demo review, a monthly architecture check and a risk log.
5. Day 90, decide: keep the adviser at fewer hours, hire a full-time lead, or bring in a co-founder.

## Contract terms to demand, and red flags

Ask for: a fixed term of about three months with 30 days' notice; weekly hours and inclusions written down; IP in everything they create assigned to your company; written disclosure of any payment from vendors they recommend; and a handover note at the end listing decisions, risks and open items.

Walk away from: an adviser who will not state hours; one who is paid by the agency they recommend and does not say so; one who wants to build the product while "advising"; and one who cannot name clients at your stage.

## Working with Algon as the build team

Algon is a Kochi-based engineering team working with clients in India, the UAE and the USA, with time-zone overlap for UAE and US clients. For founders who have decided what to build, we offer [dedicated teams](/product-engineering/hire-dedicated-teams) that you review person by person before they start, or managed engineering for a defined project and period.

We work in short cycles you can see early, set up code and accounts in your name, and document as we build, so a future co-founder, CTO or in-house team can pick the work up. Every engagement has a named lead.

We will not pretend to be your CTO. If your first problem is deciding what to build, start with an independent adviser or our bottleneck review, and bring us in when the scope is clear. When it is, our [managed engineering services](/product-engineering/managed-engineering-services) are built for exactly that hand-off. Our guide to [staff augmentation vs managed services](/blogs/staff-augmentation-vs-managed-services) explains how the models differ.

## What to do next

1. Write down your biggest risk in one sentence: deciding, building, or both.
2. If it is deciding, get quotes from three fractional CTOs or advisers for 4 to 8 hours a week and compare them with the formula above.
3. If it is building, get hours by module from two or three partners, and make the adviser or a trusted engineer review them.
4. Before any work starts, move every account and repository into your company's name.`,
    faq: [
      {
        q: "What does a fractional CTO do?",
        a: "A fractional CTO provides senior technical leadership for a set number of hours a week. Typical work includes choosing the architecture, writing a technical roadmap, hiring and managing developers, overseeing agencies and answering investors' technical questions. One Bengaluru firm describes the role as strategic technical leadership and roadmapping, not writing code.",
      },
      {
        q: "How much does a fractional CTO cost?",
        a: "Published figures are vendor-reported and disagree: about $9,000 to $15,000 a month at 15 hours a week (Go Fractional), $4,000 to $10,000 for 10 to 15 advisory hours a month (A.Team), and around ₹3 lakh a month from one Bengaluru firm. Compute your own: hours per week × 4 × hourly rate, then collect three quotes.",
      },
      {
        q: "Fractional CTO vs technical co-founder: which is better for a startup?",
        a: "A technical co-founder is better when technology is your moat and you find someone who will commit for years. A fractional CTO is better when you cannot find that person, are not ready to give up equity, or need direction now. Vendor guides describe starting with a fractional CTO and adding a co-founder later as a common path. Either way, vest any founder equity and assign IP to the company in writing.",
      },
      {
        q: "Do I need a CTO if an agency builds my MVP?",
        a: "You need someone on your side who can judge the scope, architecture and quality, because the agency earns more when the scope grows. That does not have to be a full-time CTO. A few hours a month from an independent adviser, with every account in your company's name, covers most early projects.",
      },
      {
        q: "How many hours a week does a fractional CTO work?",
        a: "The guides we read use about 15 hours a week as a typical engagement, and A.Team's advisory tier is 10 to 15 hours a month. Early scoping needs fewer hours; supervising a build and a hiring plan needs more. Write the weekly hours and what they cover into the contract.",
      },
      {
        q: "Can a software company act as my CTO?",
        a: "A software company can supply a project lead and a team, which covers delivery. It should not be the only judge of its own scope, so pair it with someone independent for architecture and vendor oversight. Algon's managed engineering is delivery with accountability for an agreed outcome; the product and architecture decisions stay with you.",
      },
    ],
    cta: {
      title: "Have a project and a deadline, but not the team?",
      text: "Tell us the outcome you need and the period. We will propose a team and a plan, and tell you plainly if an adviser should come first.",
      href: "/product-engineering/managed-engineering-services",
    },
  },

  // PURPOSE: A founder, operations head or CTO about to sign (or already holding) a software development contract with an Indian or other offshore vendor, asking "who owns the code and what should the agreement say?", gets the statute-level answer checked against the Copyright Act 1957 text on copyright.gov.in (sections 17, 18 and 19, including the five-year and India-only defaults), the UK and US defaults from GOV.UK and the US Copyright Office, DPDP Act section 8(2), a 12-row clause table (what to ask for, the red flag), an honest escrow section, and the engineering controls that make ownership real; it is explicitly not legal advice, and the top results are either law-firm PDFs or templates with no engineering side.
  {
    slug: "software-development-agreement-ip-ownership",
    title: "Software Development Agreement: IP Ownership, Escrow and Exit",
    metaTitle: "Software Development Agreement: IP, Escrow and Exit",
    description: "Who owns the code you commission? Software development agreement checklist: Indian IP assignment rules, 12 clauses with red flags and escrow. Not legal advice.",
    excerpt: "Who owns the code you commission? Not you, unless the contract says so in writing. A clause table of what to ask for and the red flag, plus when escrow helps. Not legal advice.",
    category: "Product Engineering",
    tags: ["Software Development Agreement", "IP Ownership", "Source Code Escrow", "Outsourcing", "Contracts"],
    keywords: ["software development agreement", "software development agreement ip ownership", "source code ownership outsourcing", "software escrow", "software development contract india", "ip ownership software development outsourcing", "work for hire india", "software development agreement template"],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?w=1600&q=80",
    imageAlt: "A hand signing a document with a pen on a wooden desk, representing signing a software development agreement",
    content: `**This is not legal advice.** It is an engineering-side checklist to take to your own lawyer. Who owns the code you commission? Not you, unless the contract says so in writing. Under India's Copyright Act, 1957, the author is the first owner (section 17), and an assignment is valid only if it is in writing, signed, and states the work, the rights, the duration and the territory (section 19). A contract that is silent on duration and territory defaults to five years and India only. The UK and US defaults for contractors point the same way. So an agreement has to do twelve jobs, and the clause table below lists each with what to ask for and the red flag.

We have not reviewed UAE copyright law for this post. If the work will be used or disputed in the UAE, ask UAE counsel before relying on any default below.

## Who owns the code if the contract says nothing?

| Country | Default for code written by a contractor | What you need |
|---|---|---|
| India | The author is the first owner (Copyright Act 1957, section 17). Employers own employees' work, not contractors' | A signed, written assignment naming the work, rights, duration and territory (section 19) |
| United Kingdom | A freelancer "will usually retain copyright" in what they produce, per [GOV.UK guidance](https://www.gov.uk/ownership-of-copyright-works) | An assignment in writing signed by the assignor (Copyright, Designs and Patents Act 1988, section 90(3)) |
| United States | Commissioned work is "made for hire" only if it fits one of nine listed categories and both sides sign a written agreement saying so; software is not named among the nine ([US Copyright Office Circular 30](https://www.copyright.gov/circs/circ30.pdf)) | A written assignment signed by the owner (17 U.S.C. section 204(a)) |
| UAE | Not covered here | UAE counsel |

> **Watch out:** "Work for hire" wording copied from a US template does not do the job under Indian law. Section 17 gives a commissioning party first ownership only for photographs, paintings, portraits, engravings and films. Software is not on that list, so use an assignment and treat work-for-hire wording as an extra, if at all.

## Seven details of Indian copyright law that shape the assignment

These come from the text of Chapter IV of the [Copyright Act, 1957](https://copyright.gov.in/Copyright_Act_1957/chapter_iv.html) as published by the Copyright Office. Ask your lawyer how each applies to your deal.

1. **Writing and signature.** No assignment is valid unless it is in writing and signed by the assignor or their authorised agent (section 19(1)).
2. **Specificity.** The assignment must identify the work, the rights assigned, and the duration and territory (section 19(2)). Attach a schedule that lists the deliverables and says "and everything created under this agreement".
3. **The defaults bite.** If no period is stated it is deemed five years; if no territory is stated it is presumed India only (section 19(5) and (6)). Write "worldwide, for the full term of copyright".
4. **Consideration.** Section 19(3) expects the assignment to state the royalty and any other consideration payable. For commissioned software, state the fees as the consideration.
5. **Lapse for non-exercise.** If the assignee does not exercise the rights within one year, the assignment is deemed to lapse unless the assignment specifies otherwise (section 19(4)). Say otherwise, in terms.
6. **Future work and new media.** An assignment of future work takes effect only when the work comes into existence, and an assignment does not extend to a medium or mode of exploitation that did not exist or was not in commercial use at the time unless it refers to it (section 18). Word the clause as assigning each deliverable as it is created, in all media and modes, including ones not yet in commercial use.
7. **The chain of authors.** Section 17(c) makes an employer the first owner of work made "in the course of the author's employment under a contract of service". An agency's salaried developers' code starts with the agency. A freelancer is not under a contract of service, so the freelancer is the first owner and must assign to the agency before the agency can assign to you.

## The clause table: what to ask for and the red flag

Take this table to your lawyer, not to the signing table. It lists the engineering-relevant clauses, not every clause a lawyer will add.

| Clause | What to ask for | Red flag |
|---|---|---|
| 1. Assignment of deliverables | A signed assignment of all rights in everything created under the agreement, effective as each item is created, worldwide, for the full term, with fees stated as consideration and no lapse for non-exercise | Ownership "on final payment"; a licence instead of ownership; work-for-hire wording only |
| 2. Vendor's background IP | A list of the vendor's pre-existing tools and libraries, with a perpetual, irrevocable, worldwide licence to use and modify them inside your product and to let a later vendor do so | No list; a licence that ends when the contract ends |
| 3. Chain of authorship | A warranty that every employee, freelancer and subcontractor has assigned rights to the vendor in writing; subcontracting only with your consent, on the same terms | Freelancers with no written assignment; unnamed subcontractors |
| 4. Open-source inventory | Every open-source component listed with its licence, at each milestone and at handover, in a standard format such as SPDX; written approval before any copyleft licence enters the product | "We use some open source" with no list |
| 5. AI-assisted code | Disclosure of the AI coding tools used; no confidential code or data sent to tools that train on inputs; a warranty that deliverables do not knowingly infringe third-party rights | Silence. India's Act names the person who causes a computer-generated work to be created as its author (section 2(d)(vi)), but commentary we read says courts have not settled generative AI, so get disclosure and take advice |
| 6. Accounts and repositories | Source repository, cloud account, domain, app-store and analytics accounts created in your name from day one, with the vendor as a member on limited roles | Code in the vendor's repository; deployed from the vendor's cloud account; "we will transfer everything at the end" |
| 7. Acceptance and warranty | Written acceptance criteria for each milestone, and a stated warranty period in which defects are fixed at no charge | Acceptance deemed on delivery; no warranty period |
| 8. Data protection and security | A data processing agreement. India's DPDP Act allows a processor only under a valid contract (section 8(2)), and you stay responsible for its processing (section 8(1)); breach notice within stated hours; return or deletion of your data at exit | No data terms; production data on personal laptops |
| 9. Exit and transition | A handover pack (documentation, runbooks, credentials, infrastructure as code), transition support for a stated number of weeks at agreed rates, and vendor access removed on exit day | Handover "on request, at then-current rates" |
| 10. Escrow | Only when you depend on software the vendor owns or hosts: a three-party agreement with deposit contents, release events and build verification | Escrow offered in place of ownership; a deposit nobody has test-built |
| 11. Indemnity and liability | The vendor indemnifies you against third-party IP claims over the deliverables; a stated liability cap, with IP infringement and confidentiality breaches treated separately | No indemnity; a cap so low it is meaningless |
| 12. Governing law and disputes | A named governing law and forum and, for cross-border work, an arbitration seat both sides accept | Silence, or a forum that cannot enforce against the party that breaches |

The data protection point in clause 8 comes from section 8 of the [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf).

> **Key takeaway:** Ownership has two halves: the legal right (an assignment) and the practical control (accounts, repositories, documentation). Clauses 1 to 3 give you the first; clauses 6 and 9 give you the second. Neither works alone.

## Source code escrow: do you need it?

For code you own and hold in your own repository, no. Escrow solves a different problem: you rely on software someone else owns or hosts, and you want a fallback if they fail. It is a three-party arrangement in which the vendor deposits code and materials with a neutral agent, who releases them to you only on agreed events.

A [techUK guest article by escrow provider Escrow London](https://www.techuk.org/insights/guest-insights/what-are-the-release-events-and-clauses-in-software-escrow-agreements) (vendor-written) lists release events such as failure to support the product not cured within ten business days of notice, inability to pay debts, insolvency proceedings not dismissed within sixty days, ceasing business, and transfer of the IP to a third party without equivalent protection. It also says an agreement may include verification that the deposit is complete, up to date and usable.

If you buy escrow, specify four things: the deposit contents (source, build scripts, infrastructure as code, documentation and where the keys are held), how often it is refreshed, the release events, and verification. A deposit that has never been built is a hope, not a fallback, so ask for a test build by the agent or by an engineer you trust. Fees vary by provider and verification level, and we have no verified price to quote, so get quotes.

For software you commission, the stronger protection is ownership plus accounts plus handover. Your own repository is your escrow.

## Engineering controls that make ownership real

A signed assignment does little if the only copy of the code is on someone else's laptop. On our own engagements the repository, hosting and third-party accounts are set up in the client's name from the start, and we document as we build. Beyond that, these are the controls we recommend you require of any vendor, including an open-source inventory:

- **Day one:** repository organisation, cloud account, domain registrar and app-store accounts in your name; secrets in your own vault; the build pipeline running in your account; the vendor on limited roles.
- **During the build:** the open-source inventory updated at each milestone, and architecture notes, setup and deployment guides written as the system is built, not afterwards.
- **Exit day, the cold-start test:** someone who has never seen the system builds it from the repository and documentation into a fresh environment, deploys it and restores a backup. Then vendor access is removed and every secret is rotated. If the cold start fails, you do not yet own a working system.

## How the pricing model changes the clauses

Fixed price makes acceptance criteria and change control the clauses that matter. Time and material and dedicated teams make assignment on creation matter more, because the relationship can end mid-project and a "transfer on final payment" clause would leave you owning nothing. Our guides to [fixed price vs time and material](/blogs/fixed-price-vs-time-and-material) and [staff augmentation vs managed services](/blogs/staff-augmentation-vs-managed-services) cover the models, and our guide to [outsourcing software development to India](/blogs/outsourcing-software-development-to-india) covers the wider contract picture. If you are still choosing a vendor, use our [checklist for choosing a software development company](/blogs/how-to-choose-a-software-development-company).

## Working with Algon on ownership and handover

We are a Kochi-based engineering team working with clients in India, the UAE and the USA. On our engagements the repository, hosting and third-party accounts are set up in your name from the start, and you own the code, data and documentation per your contract terms. We document decisions, setup and architecture as we build, so a future in-house team or another vendor can take over. Whoever you hire, clause 4 above says what to ask for on open-source components.

With a [dedicated team](/product-engineering/hire-dedicated-teams), you review the people before they start and the work runs in your repositories. With [managed engineering](/product-engineering/managed-engineering-services), every engagement has a defined period and ends in a documented handover or an extension. We are engineers, not lawyers: we work with your counsel, and we do not give legal advice. For a long-running offshore team rather than a defined-period project, see our guide to the [offshore development center model](/blogs/offshore-development-center).

## What to do next

1. Send your draft agreement and the clause table to a lawyer in the jurisdiction whose law will govern it.
2. Ask the vendor for its background IP list and a sample open-source inventory from a past project.
3. Create the repository, cloud and domain accounts in your name before work starts.
4. Put a cold-start test at the final milestone, and make the final payment conditional on it passing.`,
    faq: [
      {
        q: "Who owns the code when you outsource software development?",
        a: "In India, the author is the first owner of the copyright (Copyright Act 1957, section 17), and employers own only their employees' work. So a vendor or its freelancers own what they write until they assign it to you in a signed written assignment. The UK and US defaults for contractors work the same way. Put the assignment in the contract.",
      },
      {
        q: "Do I need source code escrow for custom software?",
        a: "Usually not. If you own the code and hold it in your own repository, with accounts and documentation in your name, you already have what escrow tries to provide. Escrow is for software you depend on but do not own or host, such as a vendor's platform. Verify that any deposit actually builds.",
      },
      {
        q: "What should a software development agreement include?",
        a: "At minimum: an assignment of deliverables effective on creation, the vendor's background IP and licence, a chain of authorship, an open-source inventory, accounts and repositories in your name, acceptance criteria and a defect warranty, data protection terms, exit and transition support, an IP indemnity, and governing law and dispute terms. The clause table above lists each with its red flag.",
      },
      {
        q: "Is a work-for-hire clause enough under Indian law?",
        a: "No. Section 17 of the Copyright Act gives a commissioning party first ownership only for photographs, paintings, portraits, engravings and films, not software. For software you need a signed written assignment that states the work, the rights, the duration and the territory (section 19), because the defaults are five years and India only.",
      },
      {
        q: "Who should own the GitHub and cloud accounts?",
        a: "You should. Create the repository organisation, cloud account, domain and app-store accounts in your company's name before work starts, and give the vendor limited roles as members. Moving them at the end is slow, and a vendor that holds the keys has the upper hand.",
      },
      {
        q: "What happens to my code if the vendor shuts down?",
        a: "If you own the code and hold the repository, cloud accounts and documentation, you hire another team and carry on. If the vendor holds them, you depend on what the contract says and on whether the vendor's liquidator cooperates. Escrow helps only for software you do not own, and only if the release events and a test build were agreed in advance.",
      },
    ],
    cta: {
      title: "Know what you need to build, but not who should own what?",
      text: "Tell us about the work and how you want to hold the code and accounts. We will propose a team you can review and set everything up in your name.",
      href: "/product-engineering/hire-dedicated-teams",
    },
  },

  // PURPOSE: An owner or CTO budgeting the yearly cost of a live custom app or website, who keeps reading "15-25% of build cost" with no source, gets that rule traced (no study found; the only dataset located is five website projects at 6% to 40%, average 19.6%), the real driver (share of code changed, per the COCOMO II manual), the four ISO/IEC 14764 maintenance types, a formula with three worked examples whose arithmetic is shown ($30 an hour, illustrative), the Node.js and Python end-of-support dates checked on 1 Dec 2026, a Next.js CVE as a patch-window example, and three support tiers described by scope and response time (no Algon prices); the top results repeat the percentage from vendor blogs.
  {
    slug: "software-maintenance-cost-support-plan",
    title: "Software Maintenance Cost: What 15-25% a Year Really Buys",
    metaTitle: "Software Maintenance Cost: What 15-25% a Year Buys",
    description: "Software maintenance cost: where the 15-25% a year rule comes from, a formula with three worked examples, the upgrade calendar and a fair support plan.",
    excerpt: "The 15-25% a year rule has no study behind it. Here is a formula you can fill in, three worked examples, the dates your stack goes out of support and what a fair support plan includes.",
    category: "Product Engineering",
    tags: ["Software Maintenance", "Support Plans", "Cost Estimation", "SLA", "Technical Upkeep"],
    keywords: ["software maintenance cost", "software maintenance cost per year", "software maintenance cost percentage", "software maintenance and support", "application maintenance", "software maintenance contract", "annual maintenance cost of custom software", "types of software maintenance"],
    date: "2026-12-01",
    author: "engineering",
    image: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=1600&q=80",
    imageAlt: "An overhead view of a developer at a desk with a laptop and two monitors showing code, representing ongoing software maintenance",
    content: `Budget about 15 to 25% of the build cost every year, and treat that as a placeholder, not a law. We could not trace the rule to any study; guide after guide repeats it without a source. The one dataset we found measured five website projects and got annual maintenance between 6% and 40% of the build cost, averaging 19.6%. What really drives the figure is how much of the code changes each year, plus a fixed cost for patching, monitoring and upgrades.

This post replaces the percentage with a formula you can fill in, explains what the money buys, gives the dates your runtime stops being supported, and describes three support tiers by scope and response time. We do not publish Algon prices. The examples use an illustrative $30 an hour, inside the $24 to $41 range Accelerance reported for Asian development partners in November 2025.

## Where the 15-25% rule comes from, and where it fails

We looked for the origin and did not find one. Our own cost guides for [custom software](/blogs/custom-software-development-cost) and [apps](/blogs/app-development-cost) quote 15 to 20% as a common rule of thumb, and this post is the method behind replacing that placeholder.

The nearest thing to data is a [Blue Acorn write-up](https://www.blueacornici.com/blog/how-many-hours-will-you-spend-maintaining-your-site) of five client websites launched in 2014 and 2015, using actual hours. Annual maintenance came to 6%, 12%, roughly 15 to 20%, 23% and 40% of the build, an average of 19.6%. The author calls the average "a terrible way to estimate cost" because of that spread. It is one agency's small sample, and a decade old.

The better-founded idea comes from software cost models. The [COCOMO II manual](https://www.cs.montana.edu/courses/spring2004/352/public/cocomo/modelman.pdf) defines a Maintenance Change Factor, the size of code added plus modified divided by the base code size, and says it is similar to the Annual Change Traffic in the original COCOMO. Maintenance effort follows how much of the code changes, not what it cost to build. A system whose roadmap touches 5% of the code a year and one that touches 25% do not have the same bill.

> **Key takeaway:** The percentage is an output, not an input. It falls out of how much changes, how many integrations you run and how much upkeep the stack needs.

## The four types of maintenance and what each buys

ISO/IEC 14764 classifies software maintenance into four types. Knowing which one you are paying for tells you what you can defer.

| Type | What it covers | Example | Can you defer it? |
|---|---|---|---|
| Corrective | Fixing defects | A booking form that fails on one phone model | Rarely; users hit defects |
| Adaptive | Keeping up with a changed environment | A payment provider changes its API; a new browser or OS version; a regulation changes an invoice format | No; someone else sets the deadline |
| Preventive | Reducing risk before it bites | Upgrading the runtime before end of support; adding tests; tidying fragile code | For a while; the cost compounds |
| Perfective | Improving what works and adding to it | Faster search, a new report, a redesigned screen | Yes; this is the discretionary part |

One often-repeated estimate, which we could not trace to a primary source, puts non-corrective work (adaptive, perfective and preventive) at over 80% of maintenance effort. If that is even roughly right, the lever you control is how many changes you ask for, not how many bugs you have.

## A formula and three worked examples

**Annual maintenance hours = build hours × yearly change share + monthly upkeep hours × 12 + integration hours + compliance hours.** Multiply by your rate. Hosting and third-party licences are billed separately by the provider. The inputs below are illustrative assumptions of ours, not Algon data.

| | A. Internal tool | B. Customer web app | C. Integration-heavy, regulated |
|---|---|---|---|
| Build (hours) | 800 | 2,000 | 3,000 |
| Yearly change share (assumed) | 10% | 15% | 20% |
| Change hours | 80 | 300 | 600 |
| Upkeep, hours a month × 12 | 4 × 12 = 48 | 8 × 12 = 96 | 16 × 12 = 192 |
| Integration changes (hours) | 0 | 40 | 120 |
| Security and compliance reviews (hours) | 0 | 0 | 60 |
| **Annual hours** | **128** | **436** | **972** |
| **Annual cost at $30 an hour** | **$3,840 (₹3.6 lakh)** | **$13,080 (₹12.3 lakh)** | **$29,160 (₹27.4 lakh)** |
| Build cost at the same rate | $24,000 | $60,000 | $90,000 |
| Maintenance as a share of build | 16% | 21.8% | 32.4% |

In dirhams the annual costs are about AED 14,100, AED 48,000 and AED 107,000 (rupee and dirham figures use ₹94 and AED 3.67 per dollar, approximate). A and B land inside the rule; C does not. The rule is not wrong; it is an average over systems unlike yours. If your build was priced differently, compare hours, not dollars.

> **Tip:** Rerun the table with your own numbers. The two inputs that move the answer most are the yearly change share and the number of integrations, so ask your vendor to state both.

## The upgrade calendar: when your stack stops being supported

A runtime that has passed end of support gets no security fixes, so upgrading is a scheduled cost, not an option. These dates come from the [Node.js release schedule](https://github.com/nodejs/Release/blob/main/schedule.json) and the [Python developer guide](https://devguide.python.org/versions/), checked on 1 December 2026.

| Runtime | Version | Support ends | Status on 1 December 2026 |
|---|---|---|---|
| Node.js | 20 | 30 April 2026 | Past end of life |
| Node.js | 22 | 30 April 2027 | Maintenance phase, about five months left |
| Node.js | 24 | 30 April 2028 | Maintenance phase since 20 October 2026 |
| Node.js | 26 | 30 April 2029 | Active LTS since 28 October 2026 |
| Python | 3.10 | 1 October 2026 | Past end of life |
| Python | 3.11 | October 2027 | Security fixes only |
| Python | 3.12 | October 2028 | Security fixes only |
| Python | 3.13 | October 2029 | Security fixes only |

Python's guide says support ends five years after a release, and marks its future dates as scheduled and adjustable. Node.js has said that from version 27 its release cycle becomes annual, with every major version moving to LTS after a six-month Current phase. Frameworks add their own limits: Strapi's documentation, for example, supports only Active or Maintenance LTS versions of Node.js, so a CMS can force your upgrade date.

Patches cannot wait for a calendar either. The Next.js middleware authorisation bypass [CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927), published on 21 March 2025 and rated 9.1 critical in the NVD record, was fixed in versions 12.3.5, 13.5.9, 14.2.25 and 15.2.3. A plan that applies patches quarterly would leave such a hole open for weeks. A good plan names a patch window for critical fixes.

> **Watch out:** An application on an unsupported runtime is the commonest cause of an "urgent" upgrade project. Put each end-of-support date in the plan as a dated line item, with a budget.

## What a fair support plan looks like: three tiers

Describe a plan by scope and response time, then price it. The shapes below are what to ask any vendor for; the response times are illustrative targets, not Algon prices or service levels.

| | Essentials | Standard | Extended |
|---|---|---|---|
| Best for | Internal tools with little change | Customer-facing apps | Revenue-critical or regulated systems |
| Scope | Uptime and error monitoring; security patches and dependency updates on a stated schedule; verified backups; a small pool of bug-fix hours | Essentials plus a monthly pool of change hours, a monthly release and a quarterly upgrade review against end-of-support dates | Standard plus out-of-hours cover for critical issues, restore drills, a quarterly security review and a named team |
| Response (illustrative) | Acknowledge within 1 business day | Critical: 4 business hours. Major: 1 business day. Minor: 3 business days | Critical: 1 hour, around the clock. Major: 4 business hours. Minor: 1 business day |
| Hours | Fixed upkeep only | Fixed upkeep plus a change pool sized with the formula | Fixed upkeep plus change pool plus compliance and security hours |
| Reporting | Quarterly summary | Monthly: hours used, tickets, patches applied | Monthly report and a quarterly review meeting |

## SLA terms in plain words

- **Response time:** when a person acknowledges the issue and starts work. It is not the fix time.
- **Resolution or restore time:** when service is back. Usually a target, so ask what happens when it is missed.
- **Severity levels:** write them down with examples. "Critical" should mean users cannot do the core task.
- **Support hours:** business hours in a named time zone, or around the clock. Our Kochi team plans overlap hours with clients in the UAE and the USA.
- **Uptime:** 99.9% allows about 43 minutes of downtime in a 30-day month; 99.5% allows 3.6 hours; 99% allows 7.2 hours.
- **Recovery targets:** how much data you can lose (recovery point) and how long a restore takes (recovery time). Ask for a restore test, not a promise.
- **Exclusions:** third-party outages and changes you make yourself are normally outside the SLA. Read that clause.

## The first year, defects and inherited systems

Expect the first months after launch to carry more fixes, because real users find what testing did not. The way to control that is a **defect warranty**: a stated period after go-live in which defects are fixed at no charge, with a clear line between a defect (the software does not do what was agreed) and a change (you want something new). Without that line, every fix becomes a billing argument.

If you bought a system from someone else, or inherited an AI-built prototype, start with a review of the code, infrastructure and documentation before agreeing a plan; the review tells you which tier fits and whether the system is maintainable at all. For old systems, see our guide to [legacy application modernization](/blogs/legacy-application-modernization-guide). For the debt that preventive maintenance pays down, see [how to measure technical debt](/blogs/technical-debt-cost-how-to-measure).

## How Algon handles software support and maintenance

Support at Algon starts where the build starts: with a named person accountable for it. After launch you have a named support contact, and the code, hosting and third-party accounts are already in your name, so the plan is something you choose to keep, not a lock-in.

When a build ends, we can reduce a [dedicated team](/product-engineering/hire-dedicated-teams) to the roles needed to support and improve the system, or run a defined period as [managed engineering](/product-engineering/managed-engineering-services), reporting against the plan rather than hours logged. For a system we did not build, we begin with a review of the code, infrastructure and documentation through our [product development](/product-engineering/product-development) work, tell you what we found, and only then propose a plan.

We write the plan's assumptions down so you can challenge them. We do not publish prices because they depend on the system; we agree them with you before work starts. Our guide to [staff augmentation vs managed services](/blogs/staff-augmentation-vs-managed-services) explains the models in more detail.

## What to do next

1. Fill in the formula for your system with your build hours, your yearly change share and your integration count.
2. List the runtime and framework versions you run and put their end-of-support dates in the budget.
3. Ask your vendor for the plan as scope, response times and an hours pool, not as a single monthly number.
4. Agree a defect warranty and a patch window for critical security fixes before you sign.`,
    faq: [
      {
        q: "How much does software maintenance cost per year?",
        a: "Guides usually quote 15 to 25% of the build cost, but we could not trace that to a study, and the one dataset we found ranged from 6% to 40%. Use the formula: build hours × yearly change share, plus monthly upkeep hours × 12, plus integration and compliance hours. Our three worked examples came to 16%, 21.8% and 32.4% of build cost.",
      },
      {
        q: "Is 15-20% of build cost a fair maintenance budget?",
        a: "As a first placeholder for a customer-facing app with a few integrations, yes. As a contract price, no. It under-budgets integration-heavy or regulated systems and over-budgets stable internal tools. Ask the vendor for hours by activity and for the yearly change share they assumed.",
      },
      {
        q: "What is included in a software maintenance and support plan?",
        a: "A good plan lists monitoring, security patches and dependency updates on a stated schedule, verified backups, a pool of bug-fix hours, response times by severity and a regular report. Higher tiers add a pool of change hours, out-of-hours cover and restore drills. Check what is excluded: new features beyond the pool, third-party outages and hosting fees.",
      },
      {
        q: "How much does website maintenance cost?",
        a: "It depends on plugins, integrations and how often the structure changes. Our illustration for a 25-page business site in the headless CMS vs WordPress post assumed 2 to 4 upkeep hours a month, which is $60 to $120 a month at $30 an hour. Get the hours and what they cover in writing.",
      },
      {
        q: "What are the four types of software maintenance?",
        a: "Corrective maintenance fixes defects. Adaptive maintenance keeps the software working as its environment changes, such as a new browser, API or regulation. Preventive maintenance reduces future risk, for example by upgrading a runtime before it goes out of support. Perfective maintenance improves or extends what already works. ISO/IEC 14764 defines these four types.",
      },
      {
        q: "Is GST charged on software maintenance in India?",
        a: "Maintenance is a service, so it takes a services accounting code (SAC), not an HSN goods code. The secondary sources we checked place IT support under group 9983, with SAC 998313 or 998319 depending on how the work is described, at 18% GST. We could not confirm the code on a CBIC page, so ask your chartered accountant before invoicing.",
      },
    ],
    cta: {
      title: "Have a project and a deadline, but not the team?",
      text: "Tell us the outcome you need and the period. We will propose a team and a plan, including what support looks like after launch.",
      href: "/product-engineering/managed-engineering-services",
    },
  },
]
export default posts
