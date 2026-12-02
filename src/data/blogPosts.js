// ─────────────────────────────────────────────────────────────────────────────
// BLOG POSTS
//
// Posts live in src/data/blog/*.js, one file per group. Each post:
//   { slug, title, metaTitle, description, excerpt, category, tags: [],
//     keywords: [], date: "YYYY-MM-DD", author: "healthcare" | "ai" | "engineering",
//     image, imageAlt, content: `markdown`, faq: [{ q, a }], cta: { title, text, href },
//     featured?, updated?: "YYYY-MM-DD" }
// `updated` marks a substantial rewrite: it becomes the sitemap's lastmod and the
// structured data's dateModified (so Google re-crawls), and shows on the page.
// The URL is /blogs/<slug>; the sitemap, metadata and structured data are all
// generated from these fields. Markdown subset: see src/lib/blogMarkdown.js.
//
// Server-side only: views receive summaries (no content) as props, so the
// full text never ends up in the client bundle.
// ─────────────────────────────────────────────────────────────────────────────

import { countWords } from "@/lib/blogMarkdown"
import hmsGuides from "./blog/hms-guides"
import hmsModules from "./blog/hms-modules"
import hmsStrategy from "./blog/hms-strategy"
import clinicAndHealthAi from "./blog/clinic-and-health-ai"
import engineeringAndAi from "./blog/engineering-and-ai"
import innovationClinicalAi from "./blog/innovation-clinical-ai"
import innovationHospitalOps from "./blog/innovation-hospital-ops"
import innovationDigitalHealth from "./blog/innovation-digital-health"
import innovationAiAgents from "./blog/innovation-ai-agents"
import innovationAutomation from "./blog/innovation-automation"
import demandHealthcareSoftware from "./blog/demand-healthcare-software"
import demandHealthcareAiAndApps from "./blog/demand-healthcare-ai-and-apps"
import demandAiFundamentals from "./blog/demand-ai-fundamentals"
import demandAiServices from "./blog/demand-ai-services"
import demandProductDevelopment from "./blog/demand-product-development"
import batch4IndiaCompliance from "./blog/batch4-india-compliance"
import batch4UaeHospitalMoney from "./blog/batch4-uae-hospital-money"
import batch4ClinicSoftware from "./blog/batch4-clinic-software"
import batch4HospitalDepth from "./blog/batch4-hospital-depth"
import batch4HealthInfra from "./blog/batch4-health-infra"
import batch4HealthAiPayer from "./blog/batch4-health-ai-payer"
import batch4AiCosts from "./blog/batch4-ai-costs"
import batch4AiOps from "./blog/batch4-ai-ops"
import batch4ProductCore from "./blog/batch4-product-core"
import batch4ProductBusiness from "./blog/batch4-product-business"
import batch4ProductOps from "./blog/batch4-product-ops"

export const BLOG_CATEGORIES = [
  "Hospital Management",
  "Clinic Software",
  "Healthcare AI",
  "Healthcare IT",
  "AI & Automation",
  "Product Engineering",
]

const AUTHORS = {
  healthcare: { name: "Algon Healthcare Team", role: "Hospital systems & HMS" },
  ai: { name: "Algon AI Team", role: "AI & automation" },
  engineering: { name: "Algon Engineering Team", role: "Product engineering" },
}

// "2026-11-03" → "Nov 3, 2026" (UTC, so server and browser agree)
const dateLabel = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

function normalize(post) {
  const words = countWords(post.content)
  return {
    ...post,
    author: AUTHORS[post.author] || AUTHORS.engineering,
    words,
    readTime: `${Math.max(1, Math.round(words / 220))} min read`,
    dateLabel: dateLabel(post.date),
    ...(post.updated ? { updatedLabel: dateLabel(post.updated) } : {}),
  }
}

// Posts are published in batches, and each batch is listed after the ones
// before it (newest first within a batch), so adding a batch never reshuffles
// posts that are already live. Add new batches to the end.
const BATCHES = [
  [...hmsGuides, ...hmsModules, ...hmsStrategy, ...clinicAndHealthAi, ...engineeringAndAi],
  [...innovationClinicalAi, ...innovationHospitalOps, ...innovationDigitalHealth, ...innovationAiAgents, ...innovationAutomation],
  [...demandHealthcareSoftware, ...demandHealthcareAiAndApps, ...demandAiFundamentals, ...demandAiServices, ...demandProductDevelopment],
  [
    ...batch4IndiaCompliance, ...batch4UaeHospitalMoney, ...batch4ClinicSoftware, ...batch4HospitalDepth,
    ...batch4HealthInfra, ...batch4HealthAiPayer, ...batch4AiCosts, ...batch4AiOps,
    ...batch4ProductCore, ...batch4ProductBusiness, ...batch4ProductOps,
  ],
]

export const POSTS = BATCHES.flatMap((batch) =>
  batch.map(normalize).sort((a, b) => b.date.localeCompare(a.date))
)

// Two posts on one URL would silently hide one of them
const seen = new Set()
for (const p of POSTS) {
  if (seen.has(p.slug)) throw new Error(`Duplicate blog slug: ${p.slug}`)
  seen.add(p.slug)
}

export const getPost = (slug) => POSTS.find((p) => p.slug === slug)

// What cards and lists need: everything except the article body
export function toSummary(p) {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    tags: p.tags,
    date: p.date,
    dateLabel: p.dateLabel,
    updated: p.updated,
    updatedLabel: p.updatedLabel,
    readTime: p.readTime,
    image: p.image,
    imageAlt: p.imageAlt || p.title,
    author: p.author,
    featured: !!p.featured,
  }
}

// Closest posts first: same category, then shared tags, then newest
export function relatedPosts(post, count = 5, exclude = []) {
  const skip = new Set([post.slug, ...exclude])
  const tags = new Set(post.tags.map((t) => t.toLowerCase()))
  const score = (p) =>
    (p.category === post.category ? 10 : 0) + p.tags.filter((t) => tags.has(t.toLowerCase())).length * 3
  return POSTS.filter((p) => !skip.has(p.slug))
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || b.p.date.localeCompare(a.p.date))
    .slice(0, count)
    .map(({ p }) => toSummary(p))
}
