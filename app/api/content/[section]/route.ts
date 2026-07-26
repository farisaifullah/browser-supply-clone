import { NextResponse } from "next/server";
import nav from "@/data/content/nav.json";
import hero from "@/data/content/hero.json";
import showcase from "@/data/content/showcase.json";
import premiumTemplates from "@/data/content/premiumTemplates.json";
import featuredTestimonial from "@/data/content/featuredTestimonial.json";
import testimonials from "@/data/content/testimonials.json";
import templatesCatalog from "@/data/content/templatesCatalog.json";
import pricing from "@/data/content/pricing.json";
import quiz from "@/data/content/quiz.json";
import liveExamples from "@/data/content/liveExamples.json";
import howItWorks from "@/data/content/howItWorks.json";
import supportFaq from "@/data/content/supportFaq.json";
import contact from "@/data/content/contact.json";
import blog from "@/data/content/blog.json";

const CONTENT: Record<string, unknown> = {
  nav,
  hero,
  showcase,
  premiumTemplates,
  featuredTestimonial,
  testimonials,
  templatesCatalog,
  pricing,
  quiz,
  liveExamples,
  howItWorks,
  supportFaq,
  contact,
  blog,
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ section: string }> },
) {
  const { section } = await params;
  const data = CONTENT[section];
  if (!data)
    return NextResponse.json({ error: "Section not found" }, { status: 404 });
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
