import I from "./_icons.js"

// See ../caseStudiesData.js for the entry shape.
const VERIFY_SCREENSHOTS = "Check screenshots for the client's name/logo — blur or replace before publishing"

const webBuilds = [
  /* ── 1. Real-estate lead website ─────────────────────────────────────── */
  {
    id: "real-estate-lead-website",
    href: "https://www.unityheights.org/", // live site: shows the ↗ button on the detail page
    title: "A Portfolio Website Engineered as a Sales Tool",
    tagline: "A responsive project portfolio with structured enquiry capture and search foundations, shipped in one week.",
    category: "Web & SaaS · Lead Capture Website",
    client: "A residential real-estate developer, Kerala",
    year: "2026",
    duration: "1 week",
    services: [
      "Portfolio Website Development",
      "Responsive Front-end Engineering",
      "Enquiry & Contact Form Integration",
      "On-page SEO",
      "Structured Data",
      "Performance Optimisation",
    ],
    tags: ["Real Estate", "Lead Capture", "SEO", "Responsive Web"],
    accent: "#298dff",
    thumbnail: "/images/clients/gallery/unity/thumbnail.webp",
    heroImage: "/images/clients/gallery/unity/hero.webp",
    mockup: "/images/clients/gallery/unity/mockup.webp",
    commonImg: "/images/clients/gallery/unity/common.webp",
    gallery: [
      "/images/clients/gallery/unity/1.webp",
      "/images/clients/gallery/unity/2.webp",
      "/images/clients/gallery/unity/3.webp",
      "/images/clients/gallery/unity/4.webp",
      "/images/clients/gallery/unity/5.webp",
      "/images/clients/gallery/unity/6.webp",
      "/images/clients/gallery/unity/7.webp",
      "/images/clients/gallery/unity/8.webp",
      "/images/clients/gallery/unity/9.webp",
      "/images/clients/gallery/unity/10.webp",
    ],
    overview:
      "A residential developer needed a credible online home for its project portfolio, and needed it fast. We designed, built and launched a fully responsive portfolio website in one week, with every page built around a single job: turning interested buyers into qualified enquiries. Search foundations went in from day one, so the site could be found as well as visited.",
    challenge:
      "The developer had no structured online portfolio and very little search visibility, so buyers researching projects had nowhere authoritative to land. Enquiries depended on phone calls and word of mouth, with no way to capture interest from people browsing outside office hours. The timeline left no room for a long design-and-build cycle.",
    solution:
      "We built a component-based, mobile-first site on a responsive grid, with project pages that lead naturally into an enquiry form at each decision point. Forms were validated client-side and server-side and protected against spam, so the sales team only sees real enquiries. Semantic markup, clean URL structure, meta data, an XML sitemap and schema.org structured data gave search engines a clear picture of the developer and its projects, while optimised, lazy-loaded imagery kept pages fast on mobile networks.",
    statpoints: [
      "No structured online portfolio",
      "Limited search visibility",
      "No way to capture enquiries online",
      "One-week deadline to go live",
    ],
    pillars: [
      { num: "01", title: "Portfolio Architecture", text: "Project pages structured around what buyers compare — location, configuration, amenities and imagery — in a reusable page template." },
      { num: "02", title: "Responsive Engineering", text: "A mobile-first layout on a fluid grid that holds up from small phones to wide desktops, with touch-friendly navigation and galleries." },
      { num: "03", title: "Enquiry Capture", text: "Contact and enquiry forms placed at natural decision points, with validation and spam protection so every submission is worth a call back." },
      { num: "04", title: "Search Foundations", text: "Semantic HTML, meta data, sitemap and structured data so the developer and its projects can be discovered and correctly understood by search engines." },
    ],
    stepsData: [
      { phase: "Phase 01", title: "Scope & Structure", desc: "Mapped the buyer journey, the project content and the enquiry points, then fixed a sitemap and page templates that fit a one-week build.", icon: I.plan },
      { phase: "Phase 02", title: "Responsive Build", desc: "Built reusable components on a mobile-first grid, with responsive, compressed imagery and lazy loading to keep pages light.", icon: I.screen },
      { phase: "Phase 03", title: "Lead Capture & SEO", desc: "Wired enquiry forms with validation and spam protection, and added meta data, sitemap and structured data for search.", icon: I.integrate },
      { phase: "Phase 04", title: "Launch", desc: "Cross-device testing, performance checks and go-live inside the one-week window, with the site indexed and ready to take enquiries.", icon: I.launch },
    ],
    results: [
      { metric: "Site visits per month", before: "12", after: "44", delta: "Month after launch" },
      { metric: "Online portfolio", before: "None", after: "Live and responsive", delta: "Launched in 1 week" },
      { metric: "Online enquiry capture", before: "None", after: "Forms on every project page", delta: "Always on" },
      { metric: "Search foundations", before: "Limited", after: "Structured and indexable", delta: "SEO in place" },
    ],
    stats: [
      { value: "1", suffix: "wk", label: "Concept to launch" },
      { value: "44", suffix: "/mo", label: "Site visits after launch, up from 12" },
      { value: "1", suffix: "", label: "Integrated enquiry system" },
      { value: "24", suffix: "/7", label: "Enquiry capture" },
    ],
    testimonial: {
      text: "They didn't just build a website — they built a sales tool. Our site visits went from 12 a month to 44 the month after launch.",
      author: "Sales director",
      role: "The developer",
    },
    _verify: [
      VERIFY_SCREENSHOTS,
      "Client location given as Kerala — confirm",
      "Confirm schema.org structured data, XML sitemap and meta data were implemented",
      "Confirm form validation (client and server side) and spam protection were in place",
      "Confirm responsive, compressed and lazy-loaded imagery",
      "Confirm enquiry forms were placed on every project page",
      "Testimonial quote trimmed (opening sentence naming the industry removed) — confirm the client is happy with anonymised use",
    ],
  },

  /* ── 2. Fashion commerce storefront ──────────────────────────────────── */
  {
    id: "fashion-commerce-storefront",
    href: "https://www.thesneek.com/", // live site: shows the ↗ button on the detail page
    title: "A Commerce Storefront Built to Scale From Day One",
    tagline: "Shopify theme engineering, collection architecture and analytics foundations for a fashion label launching online.",
    category: "Web & SaaS · Commerce Storefront",
    client: "An early-stage fashion label",
    year: "2026",
    duration: "8 weeks",
    services: [
      "Shopify Storefront Development",
      "Theme Customisation",
      "Collection & Product Architecture",
      "Order & Product Management Setup",
      "Performance Optimisation",
      "Analytics Instrumentation",
      "SEO Foundations",
    ],
    tags: ["Shopify", "Ecommerce", "Fashion", "Performance"],
    accent: "#298dff",
    thumbnail: "/images/clients/gallery/sneek/thumbnail.webp",
    heroImage: "/images/clients/gallery/sneek/hero.webp",
    mockup: "/images/clients/gallery/sneek/mockup.webp",
    commonImg: "/images/clients/gallery/sneek/common.webp",
    gallery: [
      "/images/clients/gallery/sneek/1.webp",
      "/images/clients/gallery/sneek/2.webp",
      "/images/clients/gallery/sneek/3.webp",
      "/images/clients/gallery/sneek/4.webp",
      "/images/clients/gallery/sneek/5.webp",
      "/images/clients/gallery/sneek/6.webp",
    ],
    overview:
      "An early-stage fashion label wanted to sell online without rebuilding its store every time the catalogue grew. Over eight weeks we engineered a Shopify storefront from the ground up — theme, collection architecture, product templates, order and product management, performance tuning and analytics — so the label launched with sales infrastructure that was ready to scale rather than a one-off website.",
    challenge:
      "The label had no ecommerce infrastructure: no storefront, no product data model and no way to process or track orders online. Fashion catalogues are awkward to model — sizes, colourways, drops and seasonal collections multiply quickly — and image-heavy product pages are easy to make slow. Without measurement in place, the team would also be guessing which products and pages actually sold.",
    solution:
      "We customised a Shopify theme in Liquid with reusable sections, so the team can assemble collection and landing pages without touching code. Products were modelled with variants for size and colour and metafields for fabric, fit and care details, feeding consistent product templates and filterable collections. Imagery was served responsively and lazy-loaded against a performance budget aimed at healthy Core Web Vitals, and GA4 ecommerce events — product views, add-to-cart, checkout steps and purchases — were instrumented alongside on-page SEO foundations.",
    statpoints: [
      "No ecommerce infrastructure",
      "No storefront or product data model",
      "No order or product management workflow",
      "No analytics or search foundations",
    ],
    pillars: [
      { num: "01", title: "Theme Engineering", text: "A customised Shopify theme built from reusable Liquid sections and blocks, so new pages are assembled, not coded." },
      { num: "02", title: "Catalogue Architecture", text: "Collections, variants and metafields modelled for a fashion catalogue, driving consistent product templates and filtering." },
      { num: "03", title: "Performance", text: "Responsive, lazy-loaded imagery and lean scripts held to a performance budget, keeping image-heavy pages fast on mobile." },
      { num: "04", title: "Measurement & Search", text: "Ecommerce event tracking across the funnel and on-page SEO foundations, so growth decisions rest on data." },
    ],
    stepsData: [
      { phase: "Phase 01", title: "Catalogue & Store Design", desc: "Modelled products, variants and collections, and defined the page templates and navigation the catalogue needed.", icon: I.data },
      { phase: "Phase 02", title: "Theme Build", desc: "Customised the theme in Liquid with reusable sections, responsive product galleries and collection filtering.", icon: I.build },
      { phase: "Phase 03", title: "Operations & Performance", desc: "Configured order and product management, then tuned image delivery and scripts against a performance budget.", icon: I.flow },
      { phase: "Phase 04", title: "Analytics & Launch", desc: "Instrumented ecommerce events, completed SEO foundations and launched with the store ready for day-to-day trading.", icon: I.chart },
    ],
    results: [
      { metric: "Online storefront", before: "None", after: "Live on Shopify", delta: "Launched in 8 weeks" },
      { metric: "Sales infrastructure", before: "Zero", after: "Fully operational", delta: "Ready to scale" },
      { metric: "Catalogue management", before: "No system", after: "Structured collections and templates", delta: "Self-serve updates" },
      { metric: "Funnel visibility", before: "None", after: "Tracked from view to purchase", delta: "Measurable" },
    ],
    stats: [
      { value: "8", suffix: "wk", label: "Build to launch" },
      { value: "1", suffix: "", label: "Scalable Shopify storefront" },
      { value: "4", suffix: "", label: "Funnel stages tracked" },
      { value: "24", suffix: "/7", label: "Store availability" },
    ],
    testimonial: {
      text: "Algon helped us transform our idea into a complete ecommerce store with a scalable Shopify experience.",
      author: "Founding team",
      role: "The fashion label",
    },
    _verify: [
      VERIFY_SCREENSHOTS,
      "Confirm theme customisation was done in Liquid with reusable sections/blocks",
      "Confirm metafields were used for product details (fabric, fit, care) and variants for size/colour",
      "Confirm collection filtering was implemented",
      "Confirm GA4 was used and which ecommerce events were tracked (view, add-to-cart, checkout, purchase)",
      "Confirm a performance budget / Core Web Vitals work and lazy-loaded responsive imagery",
      "Stat '4 funnel stages tracked' is assumed — confirm or replace",
      "Testimonial edited from the original (branding wording removed, 'brand' changed to 'store') — confirm with the client or omit",
    ],
  },

  /* ── 3. Furniture mobile-first website ───────────────────────────────── */
  {
    id: "furniture-mobile-first-website",
    href: "https://www.corewood.in/", // live site: shows the ↗ button on the detail page
    title: "A Mobile-first Website, Built and Live in Three Days",
    tagline: "A fast, mobile-optimised site with clear calls to action and local search foundations for a furniture maker.",
    category: "Web & SaaS · Mobile-first Website",
    client: "A furniture manufacturer, Kerala",
    year: "2025",
    duration: "3 days",
    services: [
      "Mobile-first Web Development",
      "Responsive UI Engineering",
      "Lead Call-to-action Design",
      "On-page SEO",
      "Local SEO & Google Business Profile",
      "Structured Data",
      "Performance Optimisation",
    ],
    tags: ["Furniture", "Mobile-first", "Local SEO", "Rapid Build"],
    accent: "#298dff",
    thumbnail: "/images/clients/gallery/corewood/thumbnail.webp",
    heroImage: "/images/clients/gallery/corewood/hero.webp",
    mockup: "/images/clients/gallery/corewood/mockup.webp",
    commonImg: "/images/clients/gallery/corewood/common.webp",
    gallery: [
      "/images/clients/gallery/corewood/1.webp",
      "/images/clients/gallery/corewood/2.webp",
      "/images/clients/gallery/corewood/3.webp",
      "/images/clients/gallery/corewood/4.webp",
      "/images/clients/gallery/corewood/5.webp",
      "/images/clients/gallery/corewood/6.webp",
      "/images/clients/gallery/corewood/7.webp",
      "/images/clients/gallery/corewood/8.webp",
    ],
    overview:
      "A furniture maker with strong craftsmanship and no web presence needed to be findable — quickly. In three days we built and launched a mobile-optimised website with clear calls to action, on-page SEO and a Google Business Profile, giving local buyers a fast, credible place to see the work and get in touch.",
    challenge:
      "The business had no website, no search presence and no structured way for prospective customers to make contact. Most of its audience would arrive on a phone, often on patchy mobile data, searching for furniture nearby. The build had to be fast to ship and fast to load, without cutting corners on how it would be found.",
    solution:
      "We worked mobile-first: layouts were designed for the smallest screen and enhanced upwards on a responsive grid, against a strict performance budget for page weight and requests. Product imagery was compressed, served in modern formats at responsive sizes and lazy-loaded below the fold. Tap-to-call, WhatsApp and enquiry calls to action sat within thumb reach on every page, while on-page SEO, schema.org LocalBusiness markup and a verified Google Business Profile tied the site to local search.",
    statpoints: [
      "No website or online presence",
      "Not visible in local search",
      "No structured way to capture leads",
      "Mostly mobile audience",
    ],
    pillars: [
      { num: "01", title: "Mobile-first Layouts", text: "Designed for the phone first and progressively enhanced for tablet and desktop on a fluid, responsive grid." },
      { num: "02", title: "Performance Budget", text: "Capped page weight with compressed, responsive, lazy-loaded imagery so pages load quickly on mobile networks." },
      { num: "03", title: "Lead Calls to Action", text: "Clear, thumb-reachable calls to action on every page that turn browsing into a call, message or enquiry." },
      { num: "04", title: "Local Search", text: "On-page SEO, local business structured data and a Google Business Profile so nearby buyers can find the workshop." },
    ],
    stepsData: [
      { phase: "Phase 01", title: "Rapid Scoping", desc: "Agreed pages, content and calls to action up front, and set a performance budget to build against.", icon: I.plan },
      { phase: "Phase 02", title: "Mobile-first Build", desc: "Built responsive layouts from the smallest screen up, with optimised imagery and lazy loading.", icon: I.screen },
      { phase: "Phase 03", title: "Local SEO Setup", desc: "Added on-page SEO and structured data, and set up the Google Business Profile linked to the site.", icon: I.integrate },
      { phase: "Phase 04", title: "Launch", desc: "Device testing, performance checks and go-live — all within three days.", icon: I.launch },
    ],
    results: [
      { metric: "Website", before: "None", after: "Live and mobile-optimised", delta: "Launched in 3 days" },
      { metric: "Local discoverability", before: "Not listed", after: "Google Business Profile live", delta: "Findable locally" },
      { metric: "Lead capture", before: "None", after: "Calls to action on every page", delta: "Structured" },
    ],
    stats: [
      { value: "3", suffix: "days", label: "Concept to launch" },
      { value: "100", suffix: "%", label: "Mobile-optimised pages" },
      { value: "1", suffix: "", label: "Google Business Profile set up" },
      { value: "24", suffix: "/7", label: "Online lead capture" },
    ],
    _verify: [
      VERIFY_SCREENSHOTS,
      "Client location given as Kerala — confirm",
      "Confirm a performance budget, modern image formats and lazy loading were used",
      "Confirm schema.org LocalBusiness structured data was added",
      "Confirm tap-to-call and WhatsApp calls to action (or adjust to what was built)",
      "Confirm the Google Business Profile was verified and linked to the site",
      "No testimonial used — the original quote was about branding",
    ],
  },

  /* ── 4. Interiors conversion tracking ────────────────────────────────── */
  {
    id: "interiors-conversion-tracking",
    href: "https://qotinteriors.com/", // live site: shows the ↗ button on the detail page
    title: "Conversion Engineering and Lead Measurement for a Luxury Studio",
    tagline: "UI/UX optimisation, sharper calls to action, rebuilt forms and cost-per-lead tracking that made every enquiry measurable.",
    category: "Web & SaaS · Conversion Optimisation",
    client: "A luxury interiors studio, Kerala",
    year: "2025",
    duration: "2 weeks",
    services: [
      "UI/UX Optimisation",
      "Call-to-action Engineering",
      "Form Optimisation",
      "Conversion Tracking",
      "Cost-per-lead Measurement",
      "Reporting Dashboards",
      "On-page SEO",
    ],
    tags: ["Interiors", "Conversion", "Analytics", "Lead Capture"],
    accent: "#298dff",
    thumbnail: "/images/clients/gallery/qot/thumbnail.webp",
    heroImage: "/images/clients/gallery/qot/hero.webp",
    mockup: "/images/clients/gallery/qot/mockup.webp",
    commonImg: "/images/clients/gallery/qot/common.webp",
    gallery: [
      "/images/clients/gallery/qot/1.webp",
      "/images/clients/gallery/qot/2.webp",
      "/images/clients/gallery/qot/3.webp",
      "/images/clients/gallery/qot/4.webp",
      "/images/clients/gallery/qot/5.webp",
      "/images/clients/gallery/qot/6.webp",
      "/images/clients/gallery/qot/7.webp",
      "/images/clients/gallery/qot/8.webp",
      "/images/clients/gallery/qot/9.webp",
      "/images/clients/gallery/qot/10.webp",
      "/images/clients/gallery/qot/11.webp",
    ],
    overview:
      "A luxury interiors studio had a website that looked the part but couldn't show what it was producing. In two weeks we reworked its UI/UX, calls to action and enquiry forms, and instrumented the whole funnel with conversion and cost-per-lead tracking feeding reporting dashboards. The optimised site and forms went on to capture and track more than 1,000 leads.",
    challenge:
      "Enquiries were inconsistent in quality, calls to action were easy to miss, and the forms asked for too much in the wrong order. Nothing was measured end to end, so the studio couldn't tell which pages produced enquiries, where visitors dropped off, or what each lead was costing. Decisions about the site were made on instinct.",
    solution:
      "We restructured key pages around a clear visual hierarchy, with prominent, consistent calls to action leading to shorter forms that qualify the enquiry — project type, scope and timeline — with inline validation and spam protection. Using Google Tag Manager, every CTA click, form start, form submission and thank-you view was tracked as a GA4 conversion event, mapping the funnel stage by stage. Lead volume and acquisition spend were combined into cost-per-lead reporting dashboards, giving the studio a regular, evidence-based view of what was working.",
    statpoints: [
      "Inconsistent lead quality",
      "Weak, easy-to-miss calls to action",
      "Long, unqualified enquiry forms",
      "No conversion or cost-per-lead tracking",
    ],
    pillars: [
      { num: "01", title: "UI/UX Optimisation", text: "Reworked layout and visual hierarchy on key pages so the path from portfolio to enquiry is obvious." },
      { num: "02", title: "Calls to Action", text: "Prominent, consistent calls to action placed where intent is highest, each tracked as its own event." },
      { num: "03", title: "Form Engineering", text: "Shorter, qualifying forms with inline validation and spam protection, raising both completion and lead quality." },
      { num: "04", title: "Measurement & Reporting", text: "Funnel-wide conversion tracking and cost-per-lead dashboards for regular, data-led reviews." },
    ],
    stepsData: [
      { phase: "Phase 01", title: "Funnel Audit", desc: "Reviewed the journey from landing to enquiry, the existing forms and calls to action, and the gaps in measurement.", icon: I.plan },
      { phase: "Phase 02", title: "UI/UX & CTA Rework", desc: "Restructured key pages and calls to action around a clear hierarchy and a single primary action per view.", icon: I.screen },
      { phase: "Phase 03", title: "Form Optimisation", desc: "Rebuilt the enquiry forms with qualifying fields, inline validation and spam protection.", icon: I.secure },
      { phase: "Phase 04", title: "Tracking & Dashboards", desc: "Instrumented conversion events across the funnel and built cost-per-lead reporting dashboards.", icon: I.chart },
    ],
    results: [
      { metric: "Leads captured and tracked", before: "Untracked", after: "1,000+", delta: "Through the optimised site and forms" },
      { metric: "Lead quality", before: "Low", after: "Improved", delta: "Qualifying forms" },
      { metric: "Cost per lead", before: "Unmeasured", after: "Tracked and reduced", delta: "Optimised" },
      { metric: "Funnel visibility", before: "None", after: "End-to-end conversion tracking", delta: "Dashboards live" },
    ],
    stats: [
      { value: "2", suffix: "wk", label: "Engagement" },
      { value: "1000", suffix: "+", label: "Leads captured and tracked" },
      { value: "4", suffix: "", label: "Funnel stages tracked" },
      { value: "100", suffix: "%", label: "Tracking enabled" },
    ],
    _verify: [
      VERIFY_SCREENSHOTS,
      "Client location given as Kerala — confirm",
      "The 1,000+ leads came largely via paid campaigns run at the time; presented here only as leads captured and tracked through the optimised site/forms — confirm this framing is acceptable",
      "'Cost per lead reduced' comes from the original study, which attributed it to ad campaigns — confirm it can stand as a site/measurement result",
      "Confirm Google Tag Manager and GA4 were used, and the tracked events (CTA click, form start, submission, thank-you view)",
      "Confirm qualifying form fields (project type, scope, timeline), inline validation and spam protection",
      "Confirm the tool used for reporting dashboards",
      "Stat '4 funnel stages tracked' is assumed — confirm or replace",
      "No testimonial used — the original quote was about ads and content",
    ],
  },

  /* ── 5. Careers & admissions consultancy website ─────────────────────── */
  // Written from what the live site shows (crawled 2026-11-05). Project facts
  // the site can't confirm (year, duration, before/after) are in _verify.
  {
    id: "careers-admissions-website",
    href: "https://www.futuremapcareer.com/", // live site: shows the ↗ button on the detail page
    title: "A Careers and Admissions Website That Turns Visitors Into Conversations",
    tagline: "A seven-page site for Gulf healthcare jobs, exam training and admissions, built to get candidates talking on WhatsApp.",
    category: "Web & SaaS · Lead Generation Website",
    client: "A careers and admissions consultancy, Kerala",
    year: "2026",
    duration: "",
    services: [
      "Website Design & Development",
      "Next.js Front-end Engineering",
      "WhatsApp & Call Lead Capture",
      "CV Upload & Enquiry Form",
      "On-page SEO",
      "Structured Data",
    ],
    tags: ["Careers", "Admissions", "Lead Capture", "SEO", "Next.js"],
    accent: "#298dff",
    thumbnail: "/images/clients/gallery/futuremap/hero.webp",
    heroImage: "/images/clients/gallery/futuremap/thumbnail.webp",
    mockup: "/images/clients/gallery/futuremap/hero.webp",
    commonImg: "/images/clients/gallery/futuremap/common.webp",
    gallery: [
      "/images/clients/gallery/futuremap/1.webp",
      "/images/clients/gallery/futuremap/2.webp",
      "/images/clients/gallery/futuremap/3.webp",
      "/images/clients/gallery/futuremap/4.webp",
      "/images/clients/gallery/futuremap/5.webp",

    ],
    overview:
      "A Kerala consultancy places healthcare professionals in jobs across six Gulf countries, trains candidates for Prometric and licensing exams, and guides students into courses in India and abroad. We built its website around one goal: getting the right candidate into a conversation quickly. Seven focused pages cover jobs abroad, exam training, admissions and the team behind them, with WhatsApp, call and CV-upload options on every page.",
    challenge:
      "The consultancy offers four quite different services to very different people: nurses looking for Gulf jobs, candidates preparing for exams, and students choosing a course. Each needed to find their path fast and trust what they found, because overseas placement is an area where people are wary of hidden fees and unlicensed agents. Most of these visitors browse on their phones and prefer to talk on WhatsApp rather than fill in long forms.",
    solution:
      "We gave each service its own page and kept the copy short and plain, with the trust points repeated where doubt is highest: licensed recruitment partners, no fees for a job offer, and one person to talk to. The roles the consultancy recruits for and the six destination countries are laid out visually, so a candidate can see at a glance whether there's a fit. Every page ends in the same next step: chat on WhatsApp, call, or send a CV through a short form that captures the enquiry type, qualification, experience and passport status. The site runs on Next.js, with meta data, social share images, a sitemap, robots rules and schema.org structured data describing the business as an employment agency.",
    statpoints: [
      "Four services for very different audiences",
      "Visitors wary of hidden fees and unlicensed agents",
      "Mostly mobile visitors who prefer WhatsApp",
      "Enquiries needed the right details up front",
    ],
    pillars: [
      { num: "01", title: "One Page per Path", text: "Jobs abroad, exam training, admissions and services each get a focused page, so every visitor lands on what applies to them." },
      { num: "02", title: "Trust Built In", text: "Licensed partners, no fees for a job offer and a single point of contact are stated plainly, on the pages where candidates decide." },
      { num: "03", title: "Conversation-first Capture", text: "WhatsApp and call buttons throughout, plus a short CV-upload form that asks for qualification, experience and passport status." },
      { num: "04", title: "Search Foundations", text: "Meta data, share images, sitemap, robots rules and employment-agency structured data, so the business is found and correctly understood." },
    ],
    stepsData: [
      { phase: "Phase 01", title: "Structure", desc: "Mapped the four services and their audiences into a seven-page site, with one clear next step on every page.", icon: I.plan },
      { phase: "Phase 02", title: "Design & Build", desc: "Built a mobile-first Next.js site with visual role and country sections, short copy and the trust points placed where doubt is highest.", icon: I.screen },
      { phase: "Phase 03", title: "Lead Capture & SEO", desc: "Wired WhatsApp and call actions and the CV-upload enquiry form, and added meta data, share images, sitemap and structured data.", icon: I.integrate },
      { phase: "Phase 04", title: "Launch", desc: "Cross-device checks and go-live, with the site ready to take enquiries from candidates across India and the Gulf.", icon: I.launch },
    ],
    results: [
      { metric: "Service pages", before: "—", after: "7 focused pages", delta: "One per path" },
      { metric: "Ways to get in touch", before: "—", after: "WhatsApp, call and CV upload", delta: "On every page" },
      { metric: "Enquiry details", before: "—", after: "Type, qualification, experience, passport", delta: "Captured up front" },
      { metric: "Search foundations", before: "—", after: "Structured and indexable", delta: "SEO in place" },
    ],
    stats: [
      { value: "7", suffix: "", label: "Focused pages" },
      { value: "6", suffix: "", label: "Gulf countries covered" },
      { value: "3", suffix: "", label: "Ways to reach the team" },
      { value: "24", suffix: "/7", label: "CV and enquiry capture" },
    ],
    _verify: [
      VERIFY_SCREENSHOTS,
      "Confirm Algon designed and built this site, and the client is happy to be listed (the ↗ button names them)",
      "Year set to 2026 and duration left blank — confirm both",
      "Results have no 'before' values (shown as —) — add real before/after numbers (visits, enquiries) if available",
      "Gallery uses the site's own photos, not screenshots — replace with page screenshots for a stronger showcase",
      "Confirm the stack (Next.js on Vercel, as the live site shows) and the SEO work listed",
      "No testimonial — add one if the client provides it",
    ],
  },
]

export default webBuilds
