// Batch 4 clinic software posts: e-Sushrut@Clinic decision, clinic software price, custom clinic software cost, patient onboarding, patient engagement
const posts = [
  // PURPOSE: A solo or small-clinic doctor in India who just read the 29 June 2026 news and is stuck on "do I switch to the Rs 299 government product or stay on paid software?"; this gives a decision rule, three-year arithmetic from the PIB release and public price pages, a listed-vs-not-listed feature table and the questions to ask NHA/C-DAC, none of which the news-only top results provide.
  {
    slug: "e-sushrut-clinic-vs-paid-clinic-software",
    title: "e-Sushrut@Clinic at ₹299 a Month: Who Should Use It and Who Should Not",
    metaTitle: "e-Sushrut@Clinic: Price, Features and Who It Suits",
    description: "e-Sushrut@Clinic costs an estimated ₹299 a month for five users. See what the PIB release lists, what it leaves out and when a clinic still needs paid software.",
    excerpt: "The government's clinic software is the right pick for a small OPD that needs registration, billing and ABDM, and the wrong one if you need WhatsApp reminders, booking, pharmacy or lab. Here is the arithmetic and the checklist.",
    category: "Clinic Software",
    tags: ["e-Sushrut", "Clinic Software", "ABDM", "Pricing"],
    keywords: ["e-sushrut clinic", "e-sushrut@clinic price", "e sushrut hmis", "government clinic management software", "NHA clinic software", "free clinic software india", "e-sushrut clinic registration", "e-sushrut clinic vs paid clinic software"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=1600&q=80",
    imageAlt: "A doctor checking a patient's blood pressure during a consultation in a small clinic",
    content: `e-Sushrut@Clinic is the Indian government's low-cost clinic software, and it is the right choice for a solo or small outpatient clinic that needs registration, billing and ABDM features and nothing more. The launch release prices it at an estimated ₹499 a month for five users, less a ₹200 subsidy (so ₹299), with the first three months free. It is the wrong choice if you need WhatsApp reminders, online booking, pharmacy or lab modules, or branch reporting, because the release lists none of them.

Every e-Sushrut@Clinic figure below comes from the Press Information Bureau (PIB) release of 29 June 2026, with the gaps called out, and the paid-product prices come from each vendor's public price page, so you can decide before you move a single patient record.

## What e-Sushrut@Clinic is

e-Sushrut@Clinic is a lightweight, cloud-based hospital management information system (HMIS) for outpatient clinics, developed by C-DAC with financial and operational support from the National Health Authority (NHA). The Union Health Minister launched it on 29 June 2026. It covers patient registration, billing, MIS reporting, a speech-to-text workflow and a clinical decision support system, and it carries ABDM features such as Find ABHA and Scan & Share.

It is a smaller sibling of the e-Sushrut HMIS that C-DAC is installing in more than 15 AIIMS and several state hospitals. The government proposes to open it to government PHCs, health and wellness centres, sub-centres and private clinics. At launch, 800+ facilities were onboarded and over 680 health records had been generated, so treat it as a product in its first months, not a mature platform. The [PIB release](https://pib.gov.in/PressReleasePage.aspx?PRID=2278996) is the most detailed official source we found.

| Item | What the launch release states | What it leaves open |
|---|---|---|
| Price | Estimated ₹499 a month for 5 users | The word is "estimated"; no final list price found elsewhere |
| Subsidy | ₹200 discount under the NHA MoU, so ₹299 a month | How long the discount lasts |
| Trial | No cost for the initial 3 months | Whether extra users are also free in that period |
| Extra users | ₹50 per user beyond 5 | The billing period (news coverage reads it as monthly) |
| Who can use it | HPR and HFR are part of onboarding; doctors not in HPR cannot use it | How other practitioners are handled |
| Hosting and support | NHA's proposed financial support to C-DAC covers cloud hosting and ABDM-related SMS; an NHA call centre gives first-level support | Uptime, response times and data location |
| Tax | Not mentioned | Whether GST is included in ₹299 |

## What it costs over three years

Here is the arithmetic for two clinics, using each vendor's public price page on 1 December 2026. Solo means one doctor and two staff; three-doctor means three doctors and three staff. Paid figures are list prices before 18% GST, with no discounts or price rises.

| Option | Basis | Solo, 3 years | 3 doctors, 3 years |
|---|---|---|---|
| e-Sushrut@Clinic | ₹299 a month for 5 users after 3 free months; ₹50 per extra user | ₹9,867 | ₹11,517 |
| [Eka Care](https://eka.care/practice-management/plan-pricing) | ₹16,999 a year (Doc Plus, annual billing), extra seats priced on the page | ₹50,997 | ₹1,76,991 |
| [Clinicea](https://www.clinicea.com/pricing) Starter | ₹1,999 per practitioner per month | ₹71,964 | ₹2,15,892 |

For a solo doctor, the gap between e-Sushrut@Clinic and Eka Care is ₹41,130 over three years, about ₹1,143 a month. For the three-doctor clinic it is about ₹1.65 lakh. Whether that gap is worth paying depends on what the paid product does that the government one does not.

Add 18% GST to the paid options: Eka's page says its prices exclude it, and Clinicea's page does not say. The release does not say whether ₹299 includes GST. A clinic that provides only exempt healthcare services usually cannot claim GST on its purchases back, so treat it as a real cost. We work through the tax treatment in [clinic management software price in India](/blogs/clinic-management-software-price-india).

## What the release lists, and what it does not

The table compares the release with the two paid price pages we opened. "Not listed" means the release does not mention it, not that the product lacks it.

| Need | e-Sushrut@Clinic launch release | Paid pages we opened |
|---|---|---|
| Registration, billing, MIS reports | Listed | Listed on both |
| ABDM features (Find ABHA, Scan & Share) | Listed | Eka lists DHIS government incentives; Clinicea's page does not mention ABDM |
| Speech-to-text, clinical decision support | Listed | Not listed on either page |
| Reminders and WhatsApp | Not listed; NHA's proposed support covers ABDM-related SMS only | Eka lists follow-up reminders and digital prescriptions, with WhatsApp messages at one credit each |
| Online booking and packages | Not listed | Clinicea Pro lists both |
| Pharmacy and stock | Not in the June release; an August 2025 report on the MoU mentioned pharmacy and nursing modules | Clinicea lists inventory and a pharmacy add-on; Eka lists a pharmacy add-on |
| Lab | Not listed | Clinicea lists a lab add-on |
| Several doctors or branches | Extra users allowed at ₹50 each; branch reporting not listed | Eka Clinic Pro (5 doctors, 15 staff); Clinicea prices per practitioner and lists API access on Enterprise |

The August 2025 pharmacy and nursing mention comes from [Digital Health News](https://www.digitalhealthnews.com/new-e-sushrut-clinic-to-drive-abdm-adoption-across-healthcare), which attributes it to the Health Ministry. Confirm what is live in your account before you rely on it. For what Find ABHA and Scan & Share involve at the front desk, see our [ABDM integration guide](/blogs/abdm-integration-hospital-software).

> **Key takeaway:** The government product's strengths (price, ABDM, speech-to-text) and its gaps (reminders, booking, pharmacy, lab) are both visible in the release. Decide on the gaps, not the price.

## Who should use it

Use e-Sushrut@Clinic if you can say yes to all five of these:

1. You run outpatients only, with no pharmacy counter, lab or beds.
2. You work from one location and five or fewer people need logins.
3. Every clinician who will use it is, or will become, registered in HPR.
4. Your no-show rate is already low, or you will send reminders some other way.
5. You can live with a product launched five months ago, and you have asked how to export your records before you leave.

That describes many solo GPs, small specialist clinics and practices that want ABDM at the lowest cost, and for them ₹299 a month is hard to beat. Use the three free months as a trial: run one doctor's OPD on it beside your current system and time registration and billing.

## Who should not use it, and the numbers behind that

Reminders are the clearest dividing line. A Cochrane review (2013 update, trials to August 2012) reported [attendance of 67.8% without reminders and 78.6% with mobile text-message reminders](https://www.cochrane.org/evidence/CD007458_mobile-phone-messaging-reminders-attendance-healthcare-appointments). The trials are old and mostly outside India, so read the gap as a direction, not a forecast.

Apply it to a solo clinic with 390 visits a month. Matching that gap would regain about 42 visits. The solo premium over e-Sushrut@Clinic (about ₹1,143 a month) equals roughly two consultations a month at an assumed fee of ₹500, so even a tenth of the trial effect would cover it.

Choose paid software, or add automation beside the government product, if any of these apply:

- You sell treatment packages or multi-session plans that need session tracking.
- You run a pharmacy counter or collect lab samples.
- You have several doctors with payout rules, or more than one branch.
- Patients expect booking and reminders on WhatsApp in their own language.

> **Watch out:** The ₹499 figure is described as an estimate and the subsidy has no stated end date. Ask for the price and the subsidy terms in writing before you plan a three-year budget around ₹299.

## Questions to put to NHA and C-DAC before you move

As of 1 December 2026 we could not find a public product page, API documentation, service-level terms or data-export policy for e-Sushrut@Clinic. The PIB release and news coverage are the only sources, so ask for these in writing:

1. How long does the ₹200 subsidy last, and what is the price after it ends?
2. Is GST included in ₹299, and do we get a GST invoice?
3. Can we export every record (visits, prescriptions, bills) in a usable format, and how long does it take?
4. What uptime and support response times does the NHA call centre commit to?
5. Where is the data hosted, and who is responsible for a private clinic's records under the DPDP Act?
6. Is there an API or any supported way to connect reminders, booking or accounting tools?
7. Which modules are live today, and what is on the roadmap?

## How Algon builds clinic automation around the system you use

A starter system covers registration and billing. The phone keeps ringing because of everything around the consultation: reminders sent by hand, follow-up visits nobody books, reports patients chase and complaints with no owner. That gap is what we build for in our [clinic automation](/healthcare/clinic-automation) work: event-driven reminders, follow-up booking, report delivery and complaint tracking, each with a named owner on the clinic's side.

We are a Kochi-based team delivering for clients in India, the UAE and the USA. We fix the process and the data first, so automation does not repeat a bad workflow, and we build in short cycles you see early. Code and accounts stay in the clinic's name.

One honest limit: whether anything can plug into e-Sushrut@Clinic depends on interfaces NHA and C-DAC have not published, as far as we can find. If a solo clinic asks us, our honest first answer may well be to start on the government product and add automation later, rather than sell a system you do not need. For clinics that have outgrown a starter product, our guide to [WhatsApp automation for hospitals and clinics](/blogs/whatsapp-automation-for-hospitals-and-clinics) shows what to add first.

## What to do next

1. Check that every clinician who will use it has an HPR registration.
2. Send the seven questions above to NHA and C-DAC and keep the written answers.
3. Run the free three months on one doctor's OPD beside your current system, and time registration and billing.
4. Count your no-shows for four weeks. If they are above a few per day, price paid software with the checklist in [clinic management software price in India](/blogs/clinic-management-software-price-india).
5. If you want a wider comparison, read the [best clinic management software in India](/blogs/best-clinic-management-software-in-india) guide, or the [Kochi clinic software](/blogs/clinic-management-software-in-kochi) guide if you practise in Kerala.`,
    faq: [
      { q: "What is e-Sushrut@Clinic and who launched it?", a: "It is a lightweight, cloud-based HMIS for small outpatient clinics, developed by C-DAC with support from the National Health Authority. Union Health Minister J P Nadda launched it on 29 June 2026, according to the PIB release." },
      { q: "How much does e-Sushrut@Clinic cost per month?", a: "The release gives an estimate of ₹499 a month for five users, with a ₹200 discount under the NHA MoU, making ₹299 a month. The first three months are free, and each extra user is ₹50. The release does not say whether GST is included or how long the discount lasts." },
      { q: "Is e-Sushrut@Clinic free for private clinics?", a: "Not beyond the trial. The first three months carry no charge, and after that the estimated price is ₹299 a month for five users. The release says the government proposes to open it to private clinics as well as public facilities." },
      { q: "Who can use e-Sushrut@Clinic?", a: "Onboarding runs through the Health Professionals Registry (HPR) and Health Facility Registry (HFR), and the release says doctors not in HPR cannot use it. Providers who are not yet registered can register as part of onboarding, according to news reports of the MoU." },
      { q: "Does e-Sushrut@Clinic support WhatsApp reminders, pharmacy and lab?", a: "The 29 June release lists registration, billing, MIS reporting, speech-to-text and clinical decision support, plus ABDM features. It does not list WhatsApp reminders, online booking, pharmacy or lab. An August 2025 report mentioned pharmacy and nursing modules, so confirm what is live." },
      { q: "Can I move my data from my current clinic software to e-Sushrut@Clinic?", a: "The release does not describe data import or export. Ask NHA and C-DAC in writing how records can be imported, and how you can export everything if you leave, before you migrate any patient data." },
      { q: "Is e-Sushrut@Clinic a replacement for paid clinic software?", a: "For a solo or small outpatient clinic with standard needs, it can be. For clinics that need reminders, online booking, packages, pharmacy, lab or multi-branch reporting, the release does not cover those needs, so paid software or added automation is still required." },
    ],
    cta: { title: "Need more than registration and billing?", text: "We build reminders, follow-up booking and report delivery around the system your clinic already uses, each with a named owner.", href: "/healthcare/clinic-automation" },
  },

  // PURPOSE: A clinic owner searching "clinic management software price in india" who gets unsourced Rs 999 to Rs 18 lakh ranges; this gives list prices read from four public price pages on 1 Dec 2026, three-year totals for 1, 3 and 10 doctor clinics with stated assumptions, the correct GST treatment, the line items that never appear in headline prices, and a quote-comparison checklist.
  {
    slug: "clinic-management-software-price-india",
    title: "Clinic Management Software Price in India: 1, 3 and 10 Doctors",
    metaTitle: "Clinic Management Software Price in India (2026)",
    description: "Clinic management software price in India from public price pages: three-year totals for 1, 3 and 10 doctors, GST, WhatsApp fees and costs missing from quotes.",
    excerpt: "Public price pages put clinic software between ₹499 and ₹3,999 per user a month. Here are the three-year totals for 1, 3 and 10 doctors, the GST treatment and the line items quotes leave out.",
    category: "Clinic Software",
    tags: ["Clinic Software", "Pricing", "India", "GST"],
    keywords: ["clinic management software price in india", "clinic software cost per doctor", "clinic management system cost", "clinic software hidden costs", "clinic software price kerala", "clinic management software pricing per month", "gst on clinic software", "cheapest clinic software india"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1600&q=80",
    imageAlt: "A laptop on a desk showing a table of figures, representing a comparison of clinic software subscription prices",
    content: `Public price pages checked on 1 December 2026 put clinic management software between ₹499 and ₹3,999 per user a month, depending on the vendor and on what counts as a user. Over three years a solo doctor pays about ₹51,000 to ₹1.08 lakh, and a three-doctor clinic about ₹1.77 lakh to ₹3.24 lakh, before 18% GST, WhatsApp message fees, extra seats and add-ons. The government's e-Sushrut@Clinic, at an estimated ₹299 a month for five users, sets the floor.

This post shows the published prices, the three-year arithmetic for 1, 3 and 10 doctor clinics, the costs that never appear in a headline price, and how to compare two quotes line by line. Every figure comes from a page we opened ourselves. Vendors that do not publish prices are left out rather than guessed.

## What four public price sources say

| Product | Pricing basis | Entry prices | Tax on the page | Notable extras |
|---|---|---|---|---|
| e-Sushrut@Clinic | Per clinic, 5 users | ₹299 a month after a ₹200 subsidy (₹499 estimated list); 3 months free | Not stated | ₹50 per extra user |
| [Healthray](https://healthray.com/pricing/) Clinical Management | Per user per month, billed annually; also per care centre per year | ₹499 (Starter) or ₹699 (Professional) per user; ₹30,000 or ₹36,000 per care centre a year for up to 10 users | "Taxes applicable as per the Local Laws" | Extra providers and the patient app cost more; yearly revision for inflation |
| [Eka Care](https://eka.care/practice-management/plan-pricing) | Per doctor-seat per year | Doc Plus ₹16,999 (list ₹19,999); Doc Pro ₹18,749; Clinic Pro ₹1,00,000 for 5 doctors and 15 staff | Exclusive of 18% GST | WhatsApp at one credit per message, one rupee per credit |
| [Clinicea](https://www.clinicea.com/pricing) | Per practitioner per month | ₹1,999 (Starter), ₹2,999 (Pro), ₹3,999 (Enterprise) | Not mentioned | Lab, pharmacy, patient portal and self-registration are paid add-ons |

These products are not like for like. Healthray's entry plan covers appointments, advance billing and reminders, and adds EMR, prescriptions and pharmacy in the ₹699 plan. Eka bundles two staff seats with each Doc plan. Clinicea prices the practitioner and lists modules separately. The e-Sushrut@Clinic figures come from the 29 June 2026 PIB release, covered in [our decision guide](/blogs/e-sushrut-clinic-vs-paid-clinic-software).

## Three clinics, three years

We use three archetypes. Solo is 1 doctor, 2 staff and 390 visits a month. The three-doctor clinic has 3 doctors, 3 staff and 1,200 visits. The polyclinic has 10 doctors, 12 staff and 3,900 visits. All prices are list prices on annual billing, for 36 months, with no discount, no price rise and no GST.

| Clinic | e-Sushrut@Clinic | Eka Care | Clinicea Starter | Clinicea Pro |
|---|---|---|---|---|
| Solo | ₹9,867 | ₹50,997 | ₹71,964 | ₹1,07,964 |
| 3 doctors | ₹11,517 | ₹1,76,991 | ₹2,15,892 | ₹3,23,892 |
| 10 doctors | ₹37,917 | ₹5,81,235 | ₹7,19,640 | ₹10,79,640 |

How the Eka figures are built: Doc Plus for the solo clinic; Doc Plus plus two premium seats and one basic seat for three doctors; Clinic Pro plus five premium seats for ten doctors. e-Sushrut@Clinic is designed for small outpatient clinics, so its ten-doctor figure is arithmetic, not advice.

We left Healthray out of the totals on purpose. Its page lists ₹499 per user a month and ₹30,000 per care centre a year for up to 10 users. For three users the first gives ₹17,964 a year and the second ₹30,000, and the page does not say which applies. Ask the vendor.

> **Key takeaway:** The same three-doctor clinic can be quoted from about ₹30,000 a year to ₹1,07,964 a year, a 3.6 times spread, because the products count users and modules differently.

### WhatsApp reminders are a separate bill

We assume three WhatsApp utility messages per visit (confirmation, reminder, prescription or bill). Meta's rate card, effective 1 October 2026, lists ₹0.115 per delivered utility message to India. Your provider adds its own margin.

| Clinic | Messages a month | At Meta's list rate (₹0.115) | At ₹1 a message (Eka's stated credit price) |
|---|---|---|---|
| Solo | 1,170 | ₹4,844 over 3 years | ₹42,120 over 3 years |
| 3 doctors | 3,600 | ₹14,904 | ₹1,29,600 |
| 10 doctors | 11,700 | ₹48,438 | ₹4,21,200 |

For a solo clinic on Eka Doc Plus, three WhatsApp messages a visit at ₹1 would cost nearly as much over three years (₹42,120) as the subscription (₹50,997). The price may include platform and support costs, so ask each vendor what one message costs and what is inside that price. Clinicea's page does not publish a message price. The Meta figure is on [Meta's pricing page](https://developers.facebook.com/docs/whatsapp/pricing); we explain the full model in [WhatsApp automation for hospitals and clinics](/blogs/whatsapp-automation-for-hospitals-and-clinics).

## GST: what a clinic actually pays

Eka Care states that its prices exclude 18% GST. Healthray says taxes apply "as per the Local Laws", and Clinicea's page does not mention tax. Assume 18% on top unless the quote says otherwise. On the solo Eka figure, 18% adds ₹9,179 over three years.

Healthcare services by a clinical establishment or an authorised medical practitioner are exempt, under entry 74 of [Notification 12/2017-Central Tax (Rate)](https://gstcouncil.gov.in/sites/default/files/2024-05/download_6_0.pdf). Because the clinic charges no GST on consultations, input tax credit on purchases used for those exempt services is generally blocked under section 17(2) of the CGST Act. In practice, GST on software is usually a cost, not something you claim back.

There is one exception worth checking. The notification's definition of health care services excludes cosmetic and plastic surgery (other than reconstructive) and hair transplant. A clinic that also does taxable work may claim credit in proportion. Confirm the split with your chartered accountant.

> **Watch out:** Compare quotes after GST, not before. A ₹1,999 plan is ₹2,359 a month with 18% GST added, and you usually cannot recover it.

## Costs that are missing from the headline price

These are published figures, not estimates. Each is a line your quote should answer.

| Item | Published figure | Vendor |
|---|---|---|
| Extra staff seat | ₹8,000 a year per basic seat | Eka Care |
| Extra doctor seat | ₹16,999 to ₹18,749 a year | Eka Care |
| Storage beyond the free allowance | ₹1,200 per 20 GB | Eka Care |
| Pharmacy module | ₹10,999 a year (Eka); ₹499 per pharmacist per month (Clinicea) | Eka Care, Clinicea |
| Lab module | ₹499 per technician per month | Clinicea |
| Patient portal | ₹3,999 per clinic per month, 100 active users | Clinicea |
| Remote self-registration | ₹14,999 one-time; hosting ₹4,999 a year from year two | Clinicea |
| Digitising paper forms | ₹12,500 for 4 forms (Clinicea); ₹1,500 per form (Healthray) | Clinicea, Healthray |
| On-site training | ₹15,000 a day plus travel | Healthray |
| Customisation | ₹5.25 lakh for 350 hours, which is ₹1,500 an hour | Healthray |
| Annual price revision | Subscription charges subject to revision "to cover inflation cost" | Healthray |

No vendor we opened publishes a data-migration price. Budget for staff time and ask for it as a line.

## Why two quotes for the same clinic differ by three times

- **Different units.** Per doctor, per user, per care centre and per clinic are four different meters. Healthray lists two of them on one page.
- **Different seat rules.** Eka includes two staff with each Doc plan. Clinicea prices the practitioner. A clinic with many front-desk users pays differently on each.
- **Different bundles.** Pharmacy, lab and a patient portal are inside some plans and paid add-ons in others.
- **Message pass-through.** Some vendors pass Meta's fee through, some sell messages at their own rate, and some do not say.
- **Term and revision.** Annual prepayment lowers the monthly figure, and a yearly inflation revision raises year two.

## How to compare quotes line by line

Ask every vendor for the same seven lines, in writing:

1. Price per doctor per year with every seat your staff need.
2. Whether GST is included, and whether you receive a GST invoice.
3. The price of one WhatsApp message and one SMS, and whether Meta's fee is passed through.
4. The price in year two, and any cap on revision.
5. Storage, backups and the modules you will need within a year.
6. Migration and training: who does it, how many days and at what price.
7. Exit: a full export in an open format, and what it costs.

## When a price page stops being useful

Public pages cover standard clinics. Groups with several branches, clinics that will resell their software, and practices with an unusual workflow need a different question: what would it cost to build, and at what size does that beat renting? Our [custom clinic software development cost](/blogs/custom-clinic-software-development-cost) model gives the break-even in doctors. For inpatient scale, see [hospital management software price in India](/blogs/hospital-management-software-price-in-india). UAE clinics face a different question, because regulated integration, not the licence, moves the quote; our [EMR software in the UAE](/blogs/emr-software-uae) guide lists those lines.

## How Algon scopes clinic software work

We do not publish prices, because a clinic's price depends on its workflow. What we publish is the method, so you can check us against the list above. We map the workflow first and name an owner for every step. We agree modules, priorities, timeline and cost with you in writing before any build starts, so you can drop a module and see the effect. We build in short cycles you see early, reuse proven building blocks from earlier deployments, and keep code and accounts in your name.

We are a Kochi-based team working with clinics and hospitals in India, the UAE and the USA. If an off-the-shelf product fits, we will say so; our [clinic automation](/healthcare/clinic-automation) work is for the gaps a product leaves around the consultation, such as reminders, follow-ups and report delivery.

## What to do next

1. Count your doctors, staff logins and monthly visits. Those three numbers drive every quote.
2. Ask two or three vendors for the seven lines above, including GST and the price of one message.
3. Total the three-year cost with GST for each, using the tables here as a template.
4. Decide whether a product with a lower price but add-ons, or a higher price with modules bundled, matches your day. Our [best clinic management software in India](/blogs/best-clinic-management-software-in-india) guide lists what to test in a demo.
5. If none fits, read the [custom vs off-the-shelf comparison](/blogs/custom-vs-off-the-shelf-hospital-software) before you commission anything.`,
    faq: [
      { q: "How much does clinic management software cost in India per month?", a: "Public price pages show ₹499 per user (Healthray, billed annually), about ₹1,417 per doctor on Eka Care's annual Doc Plus plan, and ₹1,999 to ₹3,999 per practitioner at Clinicea. The government's e-Sushrut@Clinic is an estimated ₹299 for five users. Most prices exclude 18% GST." },
      { q: "What is the cheapest clinic management software in India?", a: "e-Sushrut@Clinic is the cheapest listed option at an estimated ₹299 a month for five users after a ₹200 subsidy, but it lists no reminders, booking, pharmacy or lab. Among private vendors we opened, Healthray lists ₹499 per user a month, though the plans are not like for like." },
      { q: "Why do clinic software quotes differ so much?", a: "Vendors count different things: per doctor, per user, per care centre or per clinic. Seats, modules, WhatsApp messages and yearly revisions are bundled differently. Ask every vendor for the same seven lines and total the three-year cost with GST." },
      { q: "What hidden costs come with clinic software?", a: "Extra seats, storage, pharmacy and lab modules, a patient portal, form digitisation, training, customisation, WhatsApp message fees, GST and a yearly price revision. Published examples are in the table above. Data migration is rarely priced publicly, so ask for it as a line." },
      { q: "Is GST charged on clinic software?", a: "Yes. Vendors such as Eka Care state their prices exclude 18% GST. Because healthcare services by clinics are exempt, a clinic usually cannot claim input credit on that GST, so it is a real cost. A clinic with taxable services, such as cosmetic procedures, may claim part. Check with your accountant." },
      { q: "Is clinic software in the UAE priced differently?", a: "We did not find public AED price pages for clinic software to quote. What changes a UAE quote is regulated integration: Abu Dhabi's DoH Standard 1 requires an Emirates ID card reader integrated into the EMR and lab system, and facilities connect to Malaffi (Abu Dhabi) or NABIDH (Dubai). Ask for those as separate lines, and see our UAE EMR guide." },
      { q: "Which clinic software is best for a small clinic?", a: "For one doctor with a standard outpatient workflow, e-Sushrut@Clinic or an entry plan from a private vendor is usually enough. Choose by the gaps: reminders, booking, pharmacy, lab or several doctors. Our best clinic management software guide lists what to test in a demo." },
    ],
    cta: { title: "Want a line-item quote for your clinic?", text: "Tell us your doctors, branches and what your front desk still does by hand, and we will scope clinic automation module by module.", href: "/healthcare/clinic-automation" },
  },

  // PURPOSE: A small-clinic owner or founder asking "who can build affordable custom software for a small clinic and what will it cost?"; this gives a module-hours cost model priced at Clutch's India rate band, a break-even in doctor seats against public SaaS prices, five triggers that justify custom, what to rent, the cheapest compliant path in India/UAE/US, and criteria for choosing a builder.
  {
    slug: "custom-clinic-software-development-cost",
    title: "Custom Clinic Software Development Cost: A Break-Even Model",
    metaTitle: "Custom Clinic Software Development Cost (2026)",
    description: "Custom clinic software development cost modelled in hours: ₹21-70 lakh for a focused build, the break-even against SaaS, five triggers and what to rent.",
    excerpt: "A focused custom clinic system is roughly 880 to 1,520 hours of work, and it beats public SaaS prices on cost only above about 23 to 159 doctors. Here is the model, the triggers that justify custom and what to rent.",
    category: "Clinic Software",
    tags: ["Custom Software", "Clinic Software", "Cost", "Build vs Buy"],
    keywords: ["custom clinic software development cost", "who can build affordable custom software for a small clinic", "custom clinic management software", "clinic software build vs buy", "clinic app development cost", "custom medical software development", "clinic software development india", "build clinic management software"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1600&q=80",
    imageAlt: "Two software developers looking at code on a monitor in an office, representing a custom clinic software build",
    content: `A focused custom clinic system covering registration, appointments, consultation notes, prescriptions, billing, roles, an audit log and WhatsApp reminders is roughly 880 to 1,520 build hours. At the $25 to $49 an hour that Clutch lists for most Indian firms, that is about $22,000 to $74,000, or ₹21 lakh to ₹70 lakh at about ₹94 to the dollar, before 18% GST. A thin custom layer around an existing product is 200 to 400 hours, about ₹4.7 lakh to ₹18 lakh.

On subscription cost alone, a custom build beats public SaaS prices only above roughly 23 to 159 doctors, depending on the build case and which public plan you compare with. For a clinic of one to ten doctors, custom is justified by fit, not price: a workflow no product supports, many branches on one record, software you will resell, integrations you cannot buy, or data you must control.

The hours below are illustrative planning assumptions, not a quote and not an Algon price list. The post shows the formula so you can replace every number with your own.

## The cost model: hours times rate, plus running costs

Build cost = module hours × blended hourly rate × (1 + GST). Running cost per year = maintenance + hosting + messaging.

For the rate, [Clutch's 2026 pricing page](https://clutch.co/developers/pricing) lists $25 to $49 an hour for India, the same band as the Philippines, Ukraine and Mexico. [Accelerance's November 2025 update](https://www.accelerance.com/blog/2026-outsourcing-rate-trends-asia-europe-latam) puts Asian junior developers at $24 to $31 and seniors at $31 to $41. We use $25 for the low case and $49 for the high case.

| Module | Low hours | High hours | What is inside |
|---|---|---|---|
| Patient registry | 90 | 150 | Record, duplicate check, ABHA create and link |
| Appointments and tokens | 80 | 140 | Slots, walk-ins, queue display |
| Consultation | 100 | 180 | History, vitals, notes, templates |
| E-prescription | 70 | 120 | Drug master, templates, print and WhatsApp |
| Billing | 120 | 200 | Fees, packages, discount approval, GST-ready invoice, UPI links |
| Reports | 60 | 100 | Daily collection, doctor-wise revenue, no-shows |
| Users and audit | 60 | 100 | Roles, audit log, consent records |
| Messaging | 50 | 90 | WhatsApp and SMS events, opt-in records |
| Masters and configuration | 40 | 60 | Doctors, fee lists, schedules |
| Design, QA and go-live | 130 | 240 | Acceptance tests, deployment, training, data import |
| Total with 10% project management | 880 | 1,518 | |

At $25 an hour, 880 hours is $22,000, or ₹20.68 lakh. At $49 an hour, 1,518 hours is $74,382, or ₹69.92 lakh. Adding 18% GST makes ₹24.40 lakh and ₹82.50 lakh.

For running costs we assume maintenance of 15% of the build a year (fixes, security patches, small changes) and ₹1 lakh to ₹2.5 lakh a year for hosting, backups and monitoring of one site. Both are assumptions. Check hosting against your cloud provider's calculator.

> **Tip:** Cut the scope before you cut the rate. Registration, scheduling, consultation, prescriptions and billing are about 57% of the module hours above, and everything else can follow in a second release.

## Rent, wrap or build

| Path | What it is | Cost basis | When it fits |
|---|---|---|---|
| Rent | A SaaS clinic product configured to your fee list | Public prices of ₹17,000 to ₹36,000 per doctor per year before GST | Standard outpatient work, up to about ten doctors |
| Wrap | A product or e-Sushrut@Clinic as the record, plus a custom layer for reminders, booking, reports or integrations | 200 to 400 hours, about ₹4.7 lakh to ₹18.4 lakh before GST, plus the subscription | A standard record with one or two gaps |
| Build | A system designed around your workflow | 880 to 1,518 hours, about ₹20.7 lakh to ₹69.9 lakh before GST, plus about 15% a year and hosting | One of the five triggers below applies |

The SaaS range is Eka Doc Plus at ₹16,999 a year and Clinicea Pro at ₹35,988 a year, both from public price pages; the price comparison is in [clinic management software price in India](/blogs/clinic-management-software-price-india). The government option is covered in [e-Sushrut@Clinic vs paid clinic software](/blogs/e-sushrut-clinic-vs-paid-clinic-software).

> **Watch out:** A wrap only works if the product has an API or a supported export. Ask before you sign, and get the answer in writing.

## When does custom beat renting on cost?

Take the five-year cost of each build case, including GST on the build, maintenance and hosting, and divide by five. Compare that with what the same number of doctors would pay on public SaaS prices including 18% GST.

| Case | Build incl. GST | Maintenance and hosting a year | 5-year total | Per year | Break-even vs Clinicea Pro | Break-even vs Eka Doc Plus |
|---|---|---|---|---|---|---|
| Low (880 hours at $25) | ₹24.40 lakh | ₹4.84 lakh | ₹48.60 lakh | ₹9.72 lakh | 23 doctors | 48 doctors |
| High (1,518 hours at $49) | ₹82.50 lakh | ₹15.33 lakh | ₹159.13 lakh | ₹31.83 lakh | 75 doctors | 159 doctors |

Clinicea Pro is ₹35,988 per doctor a year and Eka Doc Plus is ₹16,999, or ₹42,466 and ₹20,059 with GST. A ten-doctor clinic on Clinicea Pro pays about ₹4.25 lakh a year including GST, while the cheapest custom case costs ₹9.72 lakh a year. Large groups negotiate SaaS discounts and custom builds get cheaper with reuse, so treat the break-even as a range, not a line.

> **Key takeaway:** Below about 23 doctors, custom never wins on subscription cost alone. It wins, when it wins, on fit.

## Five triggers that justify custom

1. **A workflow no product models.** Multi-session treatment plans, dialysis schedules or cycle-based care that a template cannot represent.
2. **Many branches on one patient record.** One patient, one price list and one ledger across sites.
3. **A product you will resell.** Software you white-label to other clinics needs your own code base.
4. **Integrations you cannot buy.** Lab analysers, local accounting, a hospital system or payer portals.
5. **Data rules a vendor cloud cannot meet.** Ownership, residency or audit requirements that the vendor will not sign.

If none applies, rent or wrap.

## What to rent even when you build

| Component | Rent or build | Reason |
|---|---|---|
| WhatsApp messages | Rent | Meta sets the price: India ₹0.115 per utility and ₹0.8631 per marketing message, UAE $0.0157 and $0.0576 (rate card effective 1 October 2026, on [Meta's pricing page](https://developers.facebook.com/docs/whatsapp/pricing)) |
| SMS gateway | Rent | Indian telecom rules require registered headers and templates; see [patient engagement platform for hospitals](/blogs/patient-engagement-platform-for-hospitals) |
| Payments (UPI, cards) | Rent | Regulated, and the risk sits with the gateway |
| Video consultations | Rent | Bandwidth and codecs are a product of their own |
| Hosting and backups | Rent | Managed cloud beats a server in a cupboard |
| Scheduling rules, billing quirks, reports, local lab links | Build | This is your edge and what a product does not model |

## The cheapest compliant path in each market

**India.** ABDM milestone work is engineering hours inside the build, not a licence fee. Start with ABHA create and verify at registration. For costs and steps see [ABDM integration cost in India](/blogs/abdm-integration-cost-india). If ABDM readiness is the only reason you are considering custom, use a product that already has it.

**UAE.** The Abu Dhabi Department of Health's [Standard 1](https://www.doh.gov.ae/-/media/Feature/Resources/Health-Information-Exchange-standards/Standard-1---Patient-Identifier---Emirates-ID-and-Passport.ashx) requires facilities to capture the Emirates ID with a card reader integrated into the EMR and lab system, with passports for visitors. A custom system for Abu Dhabi must include this from day one. Malaffi (Abu Dhabi) or NABIDH (Dubai) connections are separate line items; see [NABIDH integration for Dubai clinics](/blogs/nabidh-integration-dubai-clinic-software).

**US.** CMS requires MIPS clinicians who report Promoting Interoperability to use certified EHR technology to earn a [Promoting Interoperability score](https://qpp.cms.gov/mips/promoting-interoperability); small practices are usually reweighted out of the category. A custom, uncertified EHR cannot satisfy that, so US clinics usually buy a certified EHR and build around it.

## Who can build it: eight criteria

If you are asking who can build affordable custom software for a small clinic, use criteria rather than a ranked list.

| Criterion | Why it matters | Ask for |
|---|---|---|
| Quote in hours by module | You can compare, and drop a module | A table like the one above |
| A named owner for every step | Decisions do not stall | A one-page owner list |
| Short cycles | You see registration and billing working in weeks | A demo every two weeks |
| Reusable building blocks | You do not pay to start from zero | Components from earlier deployments |
| Healthcare delivery proof | Records, billing and consent differ from generic apps | A [hospital records and OPD case study](/work/hospital-os-patient-records-opd) |
| Code and accounts in your name | You can leave | Repository and cloud account in your name at kickoff |
| Process and data fixed before AI | Automation on bad data repeats the mess | A workflow map and data dictionary |
| Time-zone overlap and support | UAE and US clinics need same-day answers | Support hours and response times in the contract |

## How Algon builds small-clinic systems

We start by mapping the clinic's day and naming an owner for each step: who books, who registers, who bills, who follows up. Then we build in short cycles, so you see registration and billing working early and can change course before the money is spent. We reuse proven building blocks from earlier deployments, so a clinic does not pay to start from zero, and we fix the process and the data before adding automation or AI.

We are a Kochi-based team delivering for clients in India, the UAE and the USA. Our hospital work includes a system of 50+ modules built in three months for a specialty mental-health hospital in Kerala. For a small clinic the scope is far smaller, and we will say so when renting or wrapping serves you better. Code and cloud accounts are in your name from day one. See our [clinic automation](/healthcare/clinic-automation) and [healthcare software development](/healthcare/healthcare-software-development) services, or our [MVP development](/product-engineering/mvp-development) approach for a first release.

## What to do next

1. Write down your clinic's day: who books, registers, treats, bills and follows up, and where paper still lives.
2. Check each of the five triggers. If none applies, price rent and wrap using [clinic management software price in India](/blogs/clinic-management-software-price-india).
3. If a trigger applies, ask each builder for a module-hours table and compare it with the one above.
4. Fix the first release at registration, scheduling, notes, prescriptions and billing, and put the rest in a second release.
5. Put code ownership, data export and acceptance tests per module into the contract before work starts.`,
    faq: [
      { q: "Who can build affordable custom software for a small clinic?", a: "Choose a team that quotes in hours by module, names an owner for every step, builds in short cycles and keeps code and accounts in your name. For a clinic of one to ten doctors, ask them to price renting and wrapping a product first, and to tell you plainly if custom is not worth it." },
      { q: "How much does custom clinic management software cost?", a: "Our planning model puts a focused build at 880 to 1,518 hours. At Clutch's $25 to $49 an hour for India, that is about ₹21 lakh to ₹70 lakh before 18% GST, plus about 15% a year for maintenance and hosting. A thin custom layer around an existing product is 200 to 400 hours." },
      { q: "When is custom software better than SaaS for a clinic?", a: "When a workflow no product models, many branches on one record, a product you will resell, integrations you cannot buy or data rules a vendor cloud cannot meet apply. On subscription cost alone, custom beats public SaaS prices only above roughly 23 to 159 doctors, depending on the build case and the SaaS plan." },
      { q: "How long does it take to build clinic software?", a: "At 880 to 1,518 hours, a team of three working 35 productive hours a week each would take about 8 to 15 weeks, plus a few weeks of parallel running with your old system. The estimate depends on scope, so cut the first release to registration, scheduling, notes, prescriptions and billing." },
      { q: "Can a custom clinic system be ABDM-ready?", a: "Yes. ABHA create and verify at registration is the first milestone and is engineering work inside the build. Costs and sandbox steps are covered in our ABDM integration cost guide. If ABDM is your only reason to go custom, a product that already has it is cheaper." },
      { q: "Who owns the code and data in a custom build?", a: "You should. Put it in the contract: the repository and cloud accounts are in your name from kickoff, and you can export all data in an open format at any time. Ask for acceptance tests per module so you can verify each delivery." },
    ],
    cta: { title: "Want your clinic's workflow priced in hours?", text: "Share your workflow and we will break it into modules and give you an honest first answer on whether to rent, wrap or build.", href: "/healthcare/clinic-automation" },
  },

  // PURPOSE: A clinic or hospital operations head whose registration queue is slow and whose records are full of duplicates; this gives a timed step-by-step intake budget, identity capture by market (ABHA, Emirates ID per DoH Standard 1, US eligibility), a DPDP consent table with the official phasing dates, a duplicate-detection procedure and five concrete failure modes, which the vendor-led top results (NexHealth, Phreesia-type, Moxo) do not give.
  {
    slug: "patient-onboarding-digital-intake-workflow",
    title: "Patient Onboarding: A Digital Intake Workflow With a 3-Minute Budget",
    metaTitle: "Patient Onboarding Workflow: Digital Intake Steps",
    description: "A patient onboarding workflow with a time budget per step: identity capture for India, the UAE and the US, DPDP consent, and duplicate checks before a new UHID.",
    excerpt: "Register a new outpatient in under three minutes by moving the long steps to a pre-visit link. Includes identity capture by market, consent under the DPDP Act and duplicate checks.",
    category: "Clinic Software",
    tags: ["Patient Onboarding", "Clinic Software", "ABHA", "DPDP"],
    keywords: ["patient onboarding", "patient onboarding process", "patient onboarding software", "patient registration software", "digital patient intake", "patient onboarding automation", "best patient onboarding platform", "abha registration at hospital"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1599045118108-bf9954418b76?w=1600&q=80",
    imageAlt: "A healthcare worker in scrubs at a computer workstation with patient records on screen, representing registration and intake",
    content: `A new outpatient can be registered in about two minutes, and always in under three, when the long parts (name, date of birth, phone, ID photo, consent) move to a link the patient completes before arrival and the front desk only confirms. This post gives the time budget for each step, the identity route for India, the UAE and the US, what to record for consent under India's DPDP Act, and the checks that stop a duplicate record before a new UHID is issued.

The budget below is a design target, not a measured benchmark. Time fifty real registrations at your own desk before you set yours.

## What patient onboarding covers

Patient onboarding is everything between a patient's first contact and the moment the clinical team can see them as one identified person with consent on file: identity, contact details, payer, consent and a single record number (UHID). Digital onboarding captures as much of that as possible before the visit and checks the rest at arrival.

Looking for physician or staff onboarding? That is credentialing, a different process. In India it starts with the doctor's HPR registration.

## The three-minute budget, step by step

| Step | Who | Target time | Can it move before the visit? |
|---|---|---|---|
| 1. Pre-visit link: name, date of birth, phone, ID photo, consent tick | Patient | 0 s at the desk | Yes, this is the main saving |
| 2. Find an existing record (ABHA, Emirates ID, or phone plus date of birth) | System and desk | 15 s | Partly: the match can run when the link is submitted |
| 3. Capture identity (ABHA scan, Emirates ID reader, or photo ID and insurance card) | Desk | 10 to 45 s | Partly |
| 4. Confirm the minimum fields against the ID | Desk | 10 s with a link, 30 s without | Yes |
| 5. Record consent | Patient and desk | 0 s with a link, 15 s without | Yes |
| 6. Payer or TPA check | System | 0 to 30 s | Yes, at booking |
| 7. Issue the token and tell the patient where to go | Desk | 10 s | No |
| New patient total | | 45 to 110 s with a link; 80 to 145 s without | |
| Returning patient total | | About 30 s | |

Steps 4 and 5 shrink the most. Without a link, the desk spends 30 and 15 seconds on them. With one, the patient has already done them and staff confirm. Returning patients should never see a form: find, confirm the phone number, issue the token.

> **Tip:** Run the link for returning patients first. They are the largest group, the match is easiest, and a mistake costs the least.

## Identity capture by market

| Market | Primary identifier | How to capture it | Fallback |
|---|---|---|---|
| India | ABHA number or address (14 digits); your UHID stays the local ID | Scan & Share QR at the desk, or Find ABHA by number or mobile; create one only if the patient wants it | Local UHID from name, date of birth and phone; link ABHA later |
| UAE | Emirates ID | Card reader integrated into the EMR and lab system, which fills the ID number, names and date of birth | Passport for tourists, visitors and residents whose Emirates ID is in process |
| US | Insurance member ID with a photo ID | Card scan plus a real-time eligibility check (X12 270/271) at booking | Self-pay registration |

**India.** The PIB's [ABHA explainer](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2017129&reg=48&lang=2) describes a 14-digit number, consent-based sharing of records and a QR scan that generates OPD tokens. A PIB backgrounder of July 2026 reported more than 93 crore ABHA accounts, so many arriving patients already have one: offer a lookup before a creation. Make ABHA a convenience, never a condition of seeing the doctor. Our [ABDM integration guide](/blogs/abdm-integration-hospital-software) covers how ABHA creation and linking work.

**UAE.** Abu Dhabi's Department of Health [Standard 1](https://www.doh.gov.ae/-/media/Feature/Resources/Health-Information-Exchange-standards/Standard-1---Patient-Identifier---Emirates-ID-and-Passport.ashx) says poor capture of demographic information is affecting patient matching in Malaffi and raising the chance of duplicate records. It requires facilities and reference labs to capture the Emirates ID and patient information with the card reader integrated into their EMRs and lab systems. The standard sets a six-month timeline from the circular's issue date, so check the date on your own circular.

**US.** The CAQH CORE [eligibility rule](https://www.caqh.org/hubfs/drupal/core/phase-i/policy-rules/156-v5010.pdf) sets a real-time response of 20 seconds or less for a 270 inquiry. That is fast enough to check at booking and again on arrival for appointments made weeks earlier.

## Consent: what to record, and when the DPDP dates bite

| Purpose | Basis under the DPDP Act 2023 | What to store |
|---|---|---|
| Registration details for this visit | Section 7(a): data a person voluntarily provides for a specified purpose | The purpose text shown, and a timestamp |
| ABHA linking and record sharing | The patient's consent in the ABDM flow | The consent request and artefact reference |
| Reminders and follow-ups for the booked visit | In our reading, inside the visit's purpose; WhatsApp requires opt-in either way | Channel, date, source and language |
| Recall and promotional messages | Separate consent, with a separate opt-in per category | A separate tick, never pre-ticked |
| A child's data | Section 9: verifiable consent of a parent or guardian | Guardian name, relation and ID type |
| Emergency care | Section 7(f): a medical emergency | Register first, complete consent afterwards |

The sections are from the [Act's official text](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf). The Rules were notified in November 2025 (the notification is dated 13 November) with an 18-month phased timetable. PIB says the consent-manager framework (Rule 4) took effect on 13 November 2026, and a government [phasing table](https://it.delhi.gov.in/sites/default/files/IT/generic_multiple_files/annexure-i.pdf) puts the core duties, including notice and consent, security safeguards and children's data, in mid-May 2027 (it prints 14 May; 18 months from 13 November is 13 May).

So a clinic building onboarding now has about five months before consent records become enforceable. Adding a consent field to a live registration database later is slower than building it now. Our reading of Section 7(a) is not legal advice; confirm it with your counsel, and see [DPDP Act for hospitals](/blogs/hospital-data-security-dpdp-act) for the wider checklist.

> **Watch out:** Never bundle a marketing opt-in inside the treatment consent. A single tick for everything is the pattern the Act is designed to stop.

## Duplicate detection before a new UHID is issued

1. **Exact identifiers first.** ABHA number, Emirates ID, insurance member ID. A hit ends the search.
2. **Normalise before comparing.** Last ten digits of the phone, date of birth as a date, names lower-cased with titles removed and common spelling variants mapped.
3. **Query for candidates.** Same date of birth and phone; same phone and a similar name; same name and a date of birth within a year.
4. **Show the top three.** Include age, gender, last visit and doctor, and hide full details until staff confirm the match.
5. **Make "new patient" a choice.** To create a record, staff pick "none of these" and a reason, and the choice is logged.
6. **Review weekly.** List near-matches created that week, with merge and unmerge both audited. For the merge rules, see [master patient index, UHID and ABHA](/blogs/master-patient-index-uhid-abha).

## Five failure modes at the front desk

| Failure | What goes wrong | Prevention |
|---|---|---|
| One phone number for a whole family | A search by phone returns a father, mother and two children, and the desk opens the wrong chart | Require date of birth with the phone, show age and gender in results, flag shared numbers |
| Spelling variants and initials | "Mohammed", "Muhammad" and "Mohd" become three records, and initials move around | Store the name as on the ID plus a phonetic key, and match on date of birth and phone before name |
| Estimated date of birth | A walk-in aged 70 is entered as 1 January of a guessed year, and the match fails next visit | Add an "age estimated" flag and search within a year window |
| Walk-in with no ID or ABHA | Registration stalls, or a throwaway record is created and never linked | Allow a provisional record with minimum fields, and add the ID within a set time |
| Cash patient becomes an insurance patient | The bill is raised under the wrong payer and rejected later | Capture the payer at registration and re-check before billing |

## The numbers to track

- **Median registration time**, new and returning separately, from the timestamp the desk opens the record to the token.
- **Share of new patients who used the pre-visit link.**
- **Duplicate rate**, measured on a random sample of 200 recent records reviewed by hand, not on a system report.
- **Consent coverage**, the share of active patients with a consent record for each purpose.
- **ABHA linked share**, where you offer it.

Set baselines before you change anything, and review them monthly. A registration time that falls while the duplicate rate rises means the desk is skipping step 2.

## How Algon builds patient onboarding

We build onboarding as part of the hospital or clinic system, not as a separate form tool. Patients register by link, QR code or kiosk before arrival, and staff confirm instead of typing. We read ID and insurance details into the record, flag what is missing before the visit, and store signed consent against the patient with a version number.

The order is always the same. We map the front desk first and name who owns each piece of information, then fix the patient record and its duplicate rules, then add the digital steps. We build in short cycles you see early, on proven building blocks from earlier deployments, and code and accounts stay in your name. We are a Kochi-based team delivering for clients in India, the UAE and the USA, so we scope identity capture for your market with you during planning.

See our [patient onboarding](/healthcare/patient-onboarding) service, our [records and OPD case study](/work/hospital-os-patient-records-opd), and the [patient queue management](/blogs/patient-queue-management-system) guide for what happens after the token is issued.

## What to do next

1. Time fifty registrations this week, new and returning, and write down the median.
2. Pull 200 recent records at random and count the duplicates by hand.
3. Add date of birth to your phone search, and show age and gender in the results.
4. Write down every purpose you use patient data for, and give each its own consent line.
5. Launch a pre-visit link for returning patients, then extend it to new ones.`,
    faq: [
      { q: "What is patient onboarding in healthcare?", a: "It is everything between a patient's first contact and the point where the clinical team sees one identified person with consent on file: identity, contact details, payer, consent and a single record number. Digital onboarding moves most of it before the visit." },
      { q: "What information should registration collect, and what can wait?", a: "Collect only what you need to identify the patient and bill: name as on ID, date of birth, sex, mobile number, an ID such as ABHA or Emirates ID, payer and consent. History, allergies and detailed addresses can wait until the pre-visit form or the consultation." },
      { q: "How do you stop duplicate patient records at registration?", a: "Search on exact identifiers first, then on normalised date of birth and phone, then on name similarity. Show the top three candidates, require a reason to create a new record, and review near-matches weekly with audited merges." },
      { q: "Is ABHA mandatory at registration?", a: "ABDM's FAQ describes ABHA enrolment as optional for patients and consent-based, so treat it as a convenience you offer, not a condition of care. Offer a lookup first, because many patients already have one, and let the patient decline without delay." },
      { q: "Do we need patient consent under the DPDP Act just to register someone?", a: "Section 7(a) allows processing of data a person voluntarily provides for a specified purpose, which in our reading covers registration for the visit. Marketing, recall and sharing beyond that purpose need separate consent. The core duties are enforceable from mid-May 2027 (13 or 14 May, depending on the source); take legal advice on your case." },
      { q: "What is the best patient onboarding platform for a small clinic?", a: "For most small clinics, the registration screen in your clinic software plus a pre-visit link and WhatsApp is enough. Check that it handles ABHA lookup, duplicate checks, per-purpose consent and exports to your record system before you buy a separate platform." },
    ],
    cta: { title: "Want registration done before the patient reaches the desk?", text: "We build self-registration, ID and insurance capture and digital consent into the system your front desk already uses.", href: "/healthcare/patient-onboarding" },
  },

  // PURPOSE: A hospital or clinic head choosing a patient engagement platform and unsure what messaging really costs; this gives a seven-touchpoint journey, Meta's WhatsApp rate card effective 1 Oct 2026 for India, UAE, UK and the US, a per-visit and per-month cost model with SMS/DLT comparison, consent and opt-out rules by channel, and a build-or-buy rule, where Phreesia-type vendor pages give no prices or policies.
  {
    slug: "patient-engagement-platform-for-hospitals",
    title: "Patient Engagement Platform for Hospitals: Journey, Costs and Consent",
    metaTitle: "Patient Engagement Platform: Costs and Consent",
    description: "Patient engagement platform for hospitals: a seven-touchpoint journey, WhatsApp and SMS costs per patient from Meta's 2026 rate card, and consent rules.",
    excerpt: "WhatsApp utility messages cost ₹0.115 each in India, so one outpatient visit costs about ₹0.46 in message fees. The platform fee, the integration and consent decide the rest.",
    category: "Clinic Software",
    tags: ["Patient Engagement", "WhatsApp", "Clinic Software", "Pricing"],
    keywords: ["patient engagement platform", "patient engagement software", "patient engagement for hospitals", "patient engagement whatsapp", "patient communication platform", "patient recall system", "whatsapp business api cost india", "patient engagement platform cost"],
    date: "2026-12-01",
    author: "healthcare",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1600&q=80",
    imageAlt: "A caregiver holding a patient's hands, representing ongoing patient relationships beyond the consultation",
    content: `For an Indian hospital, the messages are cheap and everything around them is not. Meta's rate card effective 1 October 2026 charges ₹0.115 per delivered utility message in India, so four reminders and documents for one outpatient visit cost ₹0.46, or about ₹0.54 if 18% GST is added to your invoice. Marketing messages cost ₹0.8631 each, 7.5 times as much. What decides a platform is the provider's fee, the integration with your hospital system and the person who answers replies.

This post maps the journey, prices each message, models the monthly bill for a 100-bed hospital, sets out the consent rules by channel and ends with a build-or-buy rule.

## What a patient engagement platform does

A patient engagement platform is the software layer that sends and receives patient communications across the care journey (reminders, instructions, reports, follow-ups, recalls and feedback), triggered by events in the hospital system, with consent and opt-outs recorded against the patient.

It does three jobs. It starts messages from events (a booking, a discharge, a signed report), not from a marketing calendar. It routes replies to a named person instead of a shared phone. And it records what each patient agreed to, so the next message is allowed.

## The care journey in seven touchpoints

| Touchpoint | Trigger in the hospital system | Channel | Meta category | Messages |
|---|---|---|---|---|
| Booking confirmation | Appointment created | WhatsApp, SMS fallback | Utility | 1 |
| Reminder the day before | Scheduler | WhatsApp | Utility | 1 |
| Arrival and queue update | Check-in | WhatsApp | Utility | 1 |
| Prescription and bill | Consultation closed | WhatsApp document | Utility | 1 |
| Report ready | Result signed | WhatsApp | Utility | 1 |
| Discharge follow-up, days 3 and 7 | Discharge | WhatsApp and a call | Utility | 2 |
| Recall or preventive check | Rule on last visit date | WhatsApp | Marketing | 1 |

Count what your hospital sends today. Most of it is utility. A review visit the doctor prescribed is a reminder; a health-check promotion is marketing. Meta makes the final call on category when it reviews a template, so write templates that state the transaction.

## What Meta charges per message

Meta bills per delivered message, by category and by the recipient's country. These are list rates from [Meta's rate cards](https://developers.facebook.com/docs/whatsapp/pricing), effective 1 October 2026, before any tax your provider adds.

| Market | Marketing | Utility | Authentication | Service |
|---|---|---|---|---|
| India (INR) | ₹0.8631 | ₹0.115 | ₹0.115 | ₹0.115 |
| UAE (AED) | 0.2115 | 0.0576 | 0.0576 | 0.0576 |
| UAE (USD) | $0.0576 | $0.0157 | $0.0157 | $0.0157 |
| UK (USD) | $0.0635 | $0.022 | $0.022 | $0.022 |
| US and Canada (USD) | $0.025 | $0.0034 | $0.0034 | $0.0034 |

Four rules changed in the last 18 months, and they affect your budget:

- Since 1 July 2025 Meta charges per delivered message instead of per conversation.
- Since 1 October 2026, service messages beyond 1,000 per business phone number per month are charged, and utility messages inside an open customer-service window are charged too. They were free from 1 July 2025.
- Utility volume tiers start far above hospital volumes: India's list rate applies up to 25 million messages a month.
- Eligible Indian customers must migrate their messaging accounts to INR by 31 December 2026. From 1 January 2027 Meta stops delivering messages from their non-INR accounts, and a currency cannot be changed once an account is created.

> **Watch out:** Ask your provider this week whether your WhatsApp account is billed in INR. If it is not, you have until 31 December 2026 to migrate it.

## A per-visit and per-month cost model

Per outpatient visit, four utility messages (confirmation, reminder, prescription and bill, follow-up) cost:

| Channel | Rate per message | Four messages |
|---|---|---|
| WhatsApp at Meta's list rate, India | ₹0.115 | ₹0.46 |
| WhatsApp through an Indian provider (Interakt Growth plan, utility rate) | ₹0.150 | ₹0.60 |
| SMS on a small recharge (Fast2SMS) | ₹0.25 | ₹1.00 |
| SMS on a ₹1.3 lakh recharge | ₹0.13 | ₹0.52 |
| WhatsApp at Meta's list rate, UAE | AED 0.0576 ($0.0157) | AED 0.23 ($0.063) |

The provider rates are from Interakt's and Fast2SMS's public price pages on 1 December 2026, and show how much a provider's margin can add to Meta's list rate. Now a 100-bed hospital for one month, with these assumptions: 400 outpatient visits a day for 26 days, four utility messages per visit, 3,000 report-ready alerts, 300 admissions with four follow-ups each, a recall campaign to 5,000 patients, and 9,000 patient-initiated service replies on one number.

| Line | Messages billed | Rate | Cost a month |
|---|---|---|---|
| Outpatient reminders and documents | 41,600 | ₹0.115 | ₹4,784 |
| Report-ready alerts | 3,000 | ₹0.115 | ₹345 |
| Admission and discharge follow-ups | 1,200 | ₹0.115 | ₹138 |
| Recall campaign (marketing) | 5,000 | ₹0.8631 | ₹4,316 |
| Patient replies beyond the free 1,000 | 8,000 | ₹0.115 | ₹920 |
| Meta fees | 58,800 | | ₹10,503 |
| Provider plan fee and message margin (Interakt Growth published prices) | | | ₹4,980 |
| Total before GST | | | ₹15,483 |

That is about ₹1.86 lakh a year, or ₹1.49 per outpatient visit including every other message. Two findings matter. Meta's fees are 68% of the total, so a cheaper provider saves little. And the 5,000 recall messages are about 8% of the volume but 41% of Meta's fees, because marketing costs 7.5 times utility.

At clinic scale the fixed fee dominates. A three-doctor clinic with 1,200 visits a month and four messages a visit pays ₹552 in Meta fees against a ₹2,799 plan fee, so the plan costs five times the messages.

> **Key takeaway:** Control marketing sends and the platform fee, not utility messages. Utility is the cheap part of the bill.

## SMS in India: DLT, and when it still earns its place

SMS has two jobs left: reaching patients without WhatsApp, and carrying one-time passwords. [TRAI's guidance to senders](https://trai.gov.in/advice-to-senders) requires every business that sends bulk messages to register as a principal entity, get a header and register each content template before sending, and to acquire consent through a registered consent template where it applies. TRAI defines service messages as those whose main purpose is to facilitate, complete or confirm a transaction the recipient agreed to.

[Fast2SMS's price page](https://fast2sms.com/pricing) lists ₹0.25 down to ₹0.11 per SMS by recharge size, before 18% GST, and says entity registration costs ₹5,900 a year including GST, charged by the telecom operator. Those are vendor-reported figures; check them with your operator.

At ₹0.25, four SMS per visit cost 2.2 times WhatsApp utility at Meta's list rate. At the ₹0.11 tier they cost about the same. So choose by reach and features, not price: WhatsApp carries documents and buttons, and SMS reaches every handset.

## Consent and opt-out rules by channel

| Channel | Rule | What to store |
|---|---|---|
| WhatsApp | Contact only people who opted in; the business decides the method; separate opt-in by message category is recommended; opt-outs must be honoured on or off WhatsApp (policy updated 23 September 2026) | Opt-in wording, date, source and category; opt-out date |
| WhatsApp, health information | The [policy](https://whatsappbusiness.com/policy/) says not to use WhatsApp for telemedicine or to send or request health information where regulations bar sending it to systems that lack heightened handling | Send "your report is ready" with a secure link, not the diagnosis |
| SMS in India | Registered entity, header and template; consent acquired through a registered consent template for commercial messages | Template ID per message; consent record |
| DPDP Act | Data given for a specified purpose may be used for it (Section 7(a)); anything else needs consent; core duties enforceable from mid-May 2027 | Purpose and consent per message type |

For the US, HIPAA governs what you may say and separate federal telephone-consumer rules govern how you may text; we have not covered them here, so take counsel before launching text campaigns. For the DPDP detail, see [DPDP Act for AI chatbots and LLMs](/blogs/dpdp-act-ai-chatbots-llm-compliance) and our [hospital DPDP checklist](/blogs/hospital-data-security-dpdp-act).

## Do reminders pay for themselves?

A Cochrane review (2013 update, trials to August 2012) reported [attendance of 67.8% without reminders and 78.6% with mobile text-message reminders](https://www.cochrane.org/evidence/CD007458_mobile-phone-messaging-reminders-attendance-healthcare-appointments). Per 1,000 booked appointments, that is 678 visits against 786, or 108 more.

At an assumed ₹500 per visit, 108 visits are ₹54,000. Four messages per appointment cost ₹460 at Meta's list rate, or ₹543 with GST. Even a quarter of the effect (27 visits, ₹13,500) is about 25 times the message fees. Provider fees and staff time come on top, and the trials are old and mostly outside India, so measure your own no-show rate for four weeks before and after.

## Build, buy or integrate

| Situation | Choose | Why |
|---|---|---|
| Clinic of up to three doctors with a standard clinic product | Use that product's reminders or a provider inbox | The plan fee outweighs the messages, and you need no integration |
| Hospital whose system exposes events or an API | Integrate WhatsApp's API, directly or through a provider, and build event flows | Your system's events are the triggers; the provider choice changes only a few thousand rupees a month |
| Hospital on a system you control | Build the engagement layer inside it | Patient identity and consent already live there |
| Plans for AI answers to patient questions | Keep a human hand-off | The policy allows automation inside the 24-hour window if there is a clear escalation path |
| India and UAE operations | Separate accounts per market | Currency is fixed at account creation |

On the model above, going direct to Meta's API would save the ₹2,799 plan fee and ₹2,181 of monthly margin, ₹4,980 in all, or about ₹59,760 a year. A direct integration costing ₹3 lakh (illustrative) would take five years to repay from that saving alone. The integration with your hospital system is needed either way, so decide the provider on inbox features and support, not on the margin. Our guide to [WhatsApp automation for hospitals and clinics](/blogs/whatsapp-automation-for-hospitals-and-clinics), the [healthcare CRM](/blogs/healthcare-crm-software) guide and [WhatsApp AI agents](/blogs/whatsapp-ai-agent-for-business-india) cover each option in more depth.

## How Algon builds patient engagement

We build patient engagement so that every message has a reason and an owner. A message starts from something that happened in the hospital system, goes out on the channel the patient uses, and lands with a named person if the patient replies or does not. A discharge triggers a follow-up. A signed report triggers an update. A missed review visit triggers a call from a coordinator.

We fix the process and the data first, because a reminder built on wrong phone numbers or duplicate records only reaches the wrong person faster. We build in short cycles, reuse proven building blocks from earlier deployments, and keep code and accounts in your name, including the WhatsApp and SMS accounts. We are a Kochi-based team delivering for clients in India, the UAE and the USA.

Our [hospital patient portal case study](/work/hospital-os-patient-portal-ai) describes a 24/7 booking portal wired into the hospital system, plus AI. See our [patient engagement](/healthcare/patient-engagement) service, and for clinics, our [clinic automation](/healthcare/clinic-automation) work.

## What to do next

1. List every message your hospital sends today, with its trigger, channel and owner, and mark each as utility or marketing.
2. Check whether your WhatsApp account is billed in INR, and migrate before 31 December 2026 if it is not.
3. Price your volumes with the rate table and the monthly model above, and ask each provider for its margin per category.
4. Write the consent wording for each message type, and store it against the patient.
5. Measure no-shows for four weeks before and after you switch on reminders.`,
    faq: [
      { q: "What is a patient engagement platform?", a: "It is the software layer that sends and receives patient communications across the care journey (reminders, instructions, reports, follow-ups and recalls), triggered by events in the hospital system, with consent and opt-outs recorded and replies routed to a named person." },
      { q: "How much does a WhatsApp message cost for a hospital in India?", a: "Meta's rate card effective 1 October 2026 lists ₹0.115 per delivered utility message and ₹0.8631 per marketing message to India, before tax. Your provider adds its own margin and plan fee. Four utility messages for one outpatient visit cost ₹0.46 at the list rate." },
      { q: "Do patients have to opt in to WhatsApp messages from a hospital?", a: "Yes. WhatsApp's business messaging policy allows you to contact only people who have opted in, leaves the method to you, recommends separate opt-ins by message category and requires you to honour opt-out requests. Record the wording, date and source of every opt-in." },
      { q: "Is SMS still needed if we use WhatsApp?", a: "Yes, as a fallback for patients without WhatsApp and for one-time passwords. In India, SMS needs a registered entity, header and templates under TRAI's rules. Fast2SMS lists ₹0.25 down to ₹0.11 per SMS before GST, so SMS costs about the same as WhatsApp only at large volumes." },
      { q: "Should a hospital build or buy a patient engagement platform?", a: "Clinics of up to three doctors should use their clinic software's reminders or a provider inbox. Hospitals whose systems expose events should integrate WhatsApp's API and build event flows, because the integration is needed either way. Choose the provider on inbox features and support, not on margin." },
      { q: "What has changed in WhatsApp Business pricing in 2026?", a: "From 1 October 2026, service messages beyond 1,000 per phone number a month and utility messages inside an open customer-service window are charged. India marketing rates rose on 1 January 2026, and eligible Indian customers must migrate to INR accounts by 31 December 2026." },
      { q: "Can we send reports and prescriptions on WhatsApp?", a: "WhatsApp's policy says not to use it to send or request health information where regulations bar sending it to systems without heightened handling. Send a notification that the report is ready with a secure link, keep clinical detail out of the message, and take advice on your obligations." },
    ],
    cta: { title: "Want patient messages that have an event and an owner?", text: "We build reminders, follow-ups and report alerts that start from your hospital system and end with a named person.", href: "/healthcare/patient-engagement" },
  },
]
export default posts
