import { SERVICE_PAGES, serviceParams } from "@/data/servicePages"
import { CASE_STUDIES } from "@/data/caseStudiesData"
import { POSTS } from "@/data/blogPosts"
import { SITE_URL } from "@/lib/site"

// /sitemap.xml — generated from the site's own data, so every service page,
// case study and blog post is listed automatically (nothing to edit by hand).
export default function sitemap() {
  const pages = ["", "about-us", "services", "solutions", "portfolio", "work", "blogs", "careers", "contact", "privacy", "terms"]

  // Each service hub (/healthcare …) and its pages (/healthcare/<slug>)
  const services = Object.keys(SERVICE_PAGES).flatMap((type) => [
    type,
    ...serviceParams(type).map(({ slug }) => `${type}/${slug}`),
  ])

  const lastModified = new Date()
  return [
    ...[...pages, ...services, ...CASE_STUDIES.map((c) => `work/${c.id}`)].map((path) => ({
      url: `${SITE_URL}/${path}`,
      lastModified,
    })),
    // Posts carry their own date: the last substantial update, else the publish date
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blogs/${p.slug}`, lastModified: new Date(p.updated || p.date) })),
  ]
}
