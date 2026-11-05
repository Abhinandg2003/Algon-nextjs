import SolutionsPage from "@/views/SolutionsPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Solutions — Hospital Systems, AI, Engineering Teams & SaaS",
  description:
    "How Algon Solutions builds the operational layer of a business: hospital and clinic systems, AI and workflow automation, dedicated engineering teams, and web and SaaS platforms, from MVP to scale.",
  path: "/solutions",
});

export default function Page() {
  return <SolutionsPage />;
}
