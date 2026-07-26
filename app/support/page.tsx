import type { Metadata } from "next";
import SupportFaq from "@/components/sections/SupportFaq";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Answers to common questions about Browser.supply templates, plus a direct line if you still need help.",
};

export default function SupportPage() {
  return (
    <main>
      <SupportFaq />
      <ContactForm />
    </main>
  );
}
