import PrivacyPolicy from "@/views/Privacypage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Algon Solutions collects, uses and protects personal information shared through this website and our services.",
  path: "/privacy",
});

export default function Page() {
  return <PrivacyPolicy />;
}
