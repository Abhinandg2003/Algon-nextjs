import BlogsPage from "@/views/BlogsPage";
import { BLOG_CATEGORIES, POSTS, toSummary } from "@/data/blogPosts";
import { SITE_NAME, absoluteUrl, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Blog: Hospital Management Software, Healthcare AI & Engineering",
  description:
    "Guides on hospital management systems, clinic software, NABH, ABDM, healthcare AI and product engineering, from Algon Solutions in Kochi, Kerala.",
  path: "/blogs",
  keywords: [
    "hospital management system blog",
    "best hospital management system in kochi",
    "hospital management software india",
    "clinic management software",
    "healthcare software kerala",
    "healthcare AI",
  ],
});

// Structured data: the blog and its posts
function blogJsonLd(posts) {
  const url = absoluteUrl("/blogs");
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    name: `${SITE_NAME} Blog`,
    url,
    publisher: { "@id": absoluteUrl("/#organization") },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(`/blogs/${p.slug}`),
      datePublished: p.date,
      image: p.image,
    })),
  };
}

export default function Page() {
  const posts = POSTS.map(toSummary);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd(posts)) }} />
      <BlogsPage posts={posts} categories={BLOG_CATEGORIES} />
    </>
  );
}
