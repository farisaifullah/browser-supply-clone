import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import TemplateShowcase from "@/components/sections/TemplateShowcase";
import FeaturedTestimonial from "@/components/sections/FeaturedTestimonial";
import PremiumTemplates from "@/components/sections/PremiumTemplates";
import LiveExamplesPeek from "@/components/sections/LiveExamplesPeek";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import TrustedCustomers from "@/components/sections/TrustedCustomers";

export const metadata: Metadata = {
  description:
    "No back-and-forth with AI. Pick a premium Framer template, customize it, and publish a website built to convert.",
};

export default function Page() {
  return (
    <main>
      <Hero />
      <TemplateShowcase />
      <FeaturedTestimonial />
      <PremiumTemplates />
      <LiveExamplesPeek />
      <HowItWorks />
      <Pricing />
      <TrustedCustomers />
    </main>
  );
}
