import ServicesPage from "@/views/ServicesPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Services — Hospital Management Systems, AI Automation, Engineering Teams",
  description:
    "Hospital management systems and clinic automation, AI and workflow automation, managed engineering teams, and web and SaaS development, plus dashboards, internal tools and secure-by-design engineering from Algon Solutions.",
  path: "/services",
});

export default function Page() {
  return <ServicesPage />;
}
