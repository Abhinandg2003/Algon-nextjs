import { notFound } from "next/navigation"
import { NAV_MENUS } from "@/data/navMenus"
import { getServicePage, serviceParams } from "@/data/servicePages"
import { HUB_COPY } from "./ServiceHub"
import { bannerImage } from "@/lib/serviceImages"
import { pageMeta } from "@/lib/site"

// Shared route logic for app/<type>/[slug]/page.jsx and app/<type>/page.jsx,
// so each route file is a few lines.

export const serviceStaticParams = (type) => () => serviceParams(type)

export const serviceMetadata = (type) => async ({ params }) => {
  const { slug } = await params
  const data = getServicePage(type, slug)
  if (!data) return { title: "Page not found" }
  const { seo } = data.page
  return pageMeta({
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    path: data.item.href,
    // Share image: the page's own banner (falls back to the category banner)
    image: bannerImage(type, slug) || undefined,
  })
}

export async function resolveServiceSlug(type, params) {
  const { slug } = await params
  if (!getServicePage(type, slug)) notFound()
  return slug
}

export const hubMetadata = (type) => {
  const menu = NAV_MENUS.find((m) => m.type === type)
  const copy = HUB_COPY[type]
  return pageMeta({
    title: `${menu.label} Services`,
    description: copy.subtitle,
    path: `/${type}`,
    image: bannerImage(type) || undefined,
  })
}
