import type { Metadata } from "next";
import LiveExamples from "@/components/sections/LiveExamples";
import HowItWorks from "@/components/sections/HowItWorks";
import TrustedCustomers from "@/components/sections/TrustedCustomers";

export const metadata: Metadata = {
  title: "Live examples",
  description:
    "Real websites built from Browser.supply templates by real people — see what a template can become.",
};

export default function LiveExamplesPage() {
  return (
    <main>
      <LiveExamples />
      <HowItWorks />
      <TrustedCustomers />
    </main>
  );
}
