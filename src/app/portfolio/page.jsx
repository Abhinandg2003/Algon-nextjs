import WorksPage from "@/views/WorksPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Portfolio",
  description:
    "Selected websites, platforms and digital products built by Algon Solutions.",
  path: "/portfolio",
});

export default function Page() {
  return <WorksPage />;
}
