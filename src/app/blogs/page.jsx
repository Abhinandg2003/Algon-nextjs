import BlogsPage from "@/views/BlogsPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Blog",
  description:
    "Perspectives, research and stories from the frontlines of digital innovation.",
  path: "/blogs",
});

export default function Page() {
  return <BlogsPage />;
}
