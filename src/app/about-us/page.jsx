import AboutPage from "@/views/AboutPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "Algon Solutions is a systems and engineering firm founded in 2023 in Kochi, India, building hospital management systems, AI automation and dedicated engineering teams for clients in the USA, India and the UAE.",
  path: "/about-us",
});

export default function Page() {
  return <AboutPage />;
}
