import type { Metadata } from "next";
import TemplatesCatalog from "@/components/sections/TemplatesCatalog";
import Pricing from "@/components/sections/Pricing";
import QuizCta from "@/components/sections/QuizCta";

export const metadata: Metadata = {
  title: "Templates",
  description:
    "Browse 21 premium Framer templates — AI SaaS, agency, portfolio, course and more. Pick, edit, publish.",
};

export default function TemplatesPage() {
  return (
    <main>
      <TemplatesCatalog />
      <Pricing />
      <QuizCta />
    </main>
  );
}
