import { SITE_URL } from "@/lib/site"

// /robots.txt — everything is crawlable except the chatbot's API endpoint.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
