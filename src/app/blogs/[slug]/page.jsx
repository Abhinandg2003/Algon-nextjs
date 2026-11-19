import { notFound } from "next/navigation";
import BlogDetailPage from "@/views/BlogDetailPage";
import BlogContent from "@/components/blog/BlogContent";
import { BlogFaq, InlineCta } from "@/components/blog/BlogExtras";
import { POSTS, getPost, relatedPosts, toSummary } from "@/data/blogPosts";
import { parseMarkdown } from "@/lib/blogMarkdown";
import { SITE_NAME, absoluteUrl, pageMeta } from "@/lib/site";

// Every post is pre-rendered at build time; unknown slugs are a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post not found" };
  const meta = pageMeta({
    title: post.metaTitle || post.title,
    description: post.description,
    path: `/blogs/${post.slug}`,
    image: post.image,
    type: "article",
    keywords: post.keywords,
  });
  return {
    ...meta,
    authors: [{ name: post.author.name }],
    openGraph: {
      ...meta.openGraph,
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      section: post.category,
      tags: post.tags,
    },
  };
}

// Structured data: the post, its breadcrumb trail and its FAQs
function postJsonLd(post) {
  const url = absoluteUrl(`/blogs/${post.slug}`);
  const graph = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      image: post.image,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      articleSection: post.category,
      keywords: post.keywords?.join(", "),
      wordCount: post.words,
      inLanguage: "en",
      author: { "@type": "Organization", name: post.author.name, url: absoluteUrl("/about-us") },
      publisher: { "@id": absoluteUrl("/#organization"), name: SITE_NAME },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blogs") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: post.faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a.replace(/\*\*|\[([^\]]+)\]\([^)]+\)/g, "$1") },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { blocks, toc } = parseMarkdown(post.content);
  const sidebar = relatedPosts(post, 5);
  const more = relatedPosts(post, 3, sidebar.map((p) => p.slug));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd(post)) }} />
      <BlogDetailPage
        post={{ ...toSummary(post), cta: post.cta }}
        toc={toc}
        related={sidebar}
        more={more}
        faq={post.faq?.length ? <BlogFaq items={post.faq} /> : null}
      >
        <BlogContent blocks={blocks} midSlot={post.cta && <InlineCta cta={post.cta} />} />
      </BlogDetailPage>
    </>
  );
}
