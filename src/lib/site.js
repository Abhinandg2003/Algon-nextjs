// ─────────────────────────────────────────────────────────────────────────────
// Site-wide SEO settings + a helper for per-page metadata.
//
// SITE_URL is the address the site is actually served from: the bare domain
// (algonsolutions.com) permanently redirects to www, so canonicals, the
// sitemap and structured data all use www to avoid pointing at a redirect.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE_URL = "https://www.algonsolutions.com"
export const SITE_NAME = "Algon Solutions"
export const DEFAULT_OG_IMAGE = "/og-image.webp"

// Full URL for a site path ("/about-us" → "https://www.algonsolutions.com/about-us")
export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).toString()

// Metadata for one page: title, description, canonical, and matching Open
// Graph + Twitter tags (so a shared link shows this page, not the home page).
//   title: short page title — the layout's template adds " | Algon Solutions"
//   path:  the page's own path, e.g. "/about-us"
//   image: share image (path or URL); defaults to the site OG image
//   type:  Open Graph type ("website", or "article" for posts/case studies)
export function pageMeta({ title, description, path, image = DEFAULT_OG_IMAGE, type = "website", keywords }) {
  const fullTitle = `${title} | ${SITE_NAME}`
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  }
}
