import ContactPage from "@/views/ContactPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Talk to Algon Solutions about a hospital management system, clinic automation, AI and workflow automation, a dedicated engineering team, or a web or SaaS build. Tell us the bottleneck and we'll tell you what it needs.",
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
