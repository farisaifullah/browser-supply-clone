import type { Metadata } from "next";
import BlogList from "@/components/sections/BlogList";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on websites that are actually built to convert — web design, Framer, and online business.",
};

export default function BlogPage() {
  return (
    <main>
      <BlogList />
    </main>
  );
}
