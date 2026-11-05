import TermsOfService from "@/views/TermsPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms of Service",
  description:
    "The terms that govern use of the Algon Solutions website and our services.",
  path: "/terms",
});

export default function Page() {
  return <TermsOfService />;
}
