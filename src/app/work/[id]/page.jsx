import CaseStudyDetailPage from "@/views/CaseStudyDetailPage";
import { CASE_STUDIES } from "@/data/caseStudiesData";
import { SITE_NAME, absoluteUrl, pageMeta } from "@/lib/site";

export function generateStaticParams() {
  return CASE_STUDIES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const study = CASE_STUDIES.find((s) => s.id === id);
  if (!study) return { title: "Case study" };
  return pageMeta({
    title: study.title,
    description: study.tagline,
    path: `/work/${study.id}`,
    image: study.heroImage || study.thumbnail,
    type: "article",
  });
}

// Structured data: the case study as an Article published by Algon
function caseStudyJsonLd(study) {
  const url = absoluteUrl(`/work/${study.id}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.tagline,
    url,
    mainEntityOfPage: url,
    ...(study.heroImage ? { image: absoluteUrl(study.heroImage) } : {}),
    ...(study.year ? { datePublished: String(study.year) } : {}),
    ...(study.category ? { articleSection: study.category } : {}),
    ...(study.tags?.length ? { keywords: study.tags.join(", ") } : {}),
    author: { "@id": absoluteUrl("/#organization") },
    publisher: { "@id": absoluteUrl("/#organization"), name: SITE_NAME },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const study = CASE_STUDIES.find((s) => s.id === id);
  return (
    <>
      {study && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd(study)) }} />
      )}
      <CaseStudyDetailPage />
    </>
  );
}
