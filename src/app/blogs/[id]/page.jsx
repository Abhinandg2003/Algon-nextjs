import BlogDetailPage from "@/views/BlogDetailPage";
import { POSTS } from "@/data/blogPosts";
import { SITE_NAME, absoluteUrl, pageMeta } from "@/lib/site";

export function generateStaticParams() {
  return POSTS.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = POSTS.find((p) => p.id === Number(id));
  if (!post) return { title: "Post not found" };
  return pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blogs/${post.id}`,
    image: post.image,
    type: "article",
  });
}

// "Apr 28, 2025" → "2025-04-28" (left out if it can't be read)
function isoDate(date) {
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}

// Structured data: the post as a BlogPosting
function postJsonLd(post) {
  const url = absoluteUrl(`/blogs/${post.id}`);
  const published = isoDate(post.date);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: url,
    ...(post.image ? { image: post.image.startsWith("http") ? post.image : absoluteUrl(post.image) } : {}),
    ...(published ? { datePublished: published } : {}),
    ...(post.category ? { articleSection: post.category } : {}),
    author: post.author?.name
      ? { "@type": "Person", name: post.author.name, ...(post.author.role ? { jobTitle: post.author.role } : {}) }
      : { "@id": absoluteUrl("/#organization") },
    publisher: { "@id": absoluteUrl("/#organization"), name: SITE_NAME },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const post = POSTS.find((p) => p.id === Number(id));
  return (
    <>
      {post && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd(post)) }} />}
      <BlogDetailPage />
    </>
  );
}
