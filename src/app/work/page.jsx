import CaseStudiesPage from "@/views/CaseStudiesPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Our Work",
  description:
    "Case studies from Algon Solutions: the problems, solutions and results behind our projects.",
  path: "/work",
});

export default function Page() {
  return <CaseStudiesPage />;
}
