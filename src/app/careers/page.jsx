import CareersPage from "@/views/CareersPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Careers",
  description:
    "Join Algon Solutions in Kochi, building hospital management systems, AI automation, and software for clients in the USA, India and the UAE. Explore open roles and how we work.",
  path: "/careers",
});

export default function Page() {
  return <CareersPage />;
}
