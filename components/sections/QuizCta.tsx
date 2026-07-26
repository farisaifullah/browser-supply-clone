"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PreviewMock, { type MockSpec } from "@/components/ui/PreviewMock";
import defaultData from "@/data/content/quiz.json";
import catalog from "@/data/content/templatesCatalog.json";

type QuizContent = typeof defaultData;
const EDGE =
  "[mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]";

function Wall() {
  return (
    <div className="columns-2 gap-4 px-4 md:columns-4">
      {(catalog.items as { mock: MockSpec }[]).slice(0, 12).map((it, i) => (
        <div
          key={i}
          style={{ height: 240 + (i % 3) * 60 }}
          className="relative mb-4 break-inside-avoid overflow-hidden rounded-card border border-line"
        >
          <PreviewMock mock={it.mock} />
        </div>
      ))}
    </div>
  );
}

export default function QuizCta({
  content,
}: { content?: Partial<QuizContent> } = {}) {
  const data = { ...defaultData, ...content } as QuizContent;

  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-8 md:py-40">
      <div className={`pointer-events-none absolute inset-0 ${EDGE}`}>
        <div className="h-full w-full scale-105 opacity-40 blur-md">
          <motion.div
            animate={{ y: ["0%", "-50%"] }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          >
            <Wall />
            <Wall />
          </motion.div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-base/60 via-base/85 to-base" />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="relative mx-auto flex max-w-[1280px] flex-col gap-10 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-xl">
          <Badge>{data.badge}</Badge>
          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-tighter md:text-6xl">
            <span className="block">{data.titleLines[0]}</span>
            <span className="block">{data.titleLines[1]}</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted">
            Answer a few short questions and get matched with a website template
            perfect for your business,{" "}
            <span className="font-semibold text-primary">with 30% off.</span>
          </p>
        </div>
        <Button variant="light" withArrow>
          {data.cta}
        </Button>
      </motion.div>
    </section>
  );
}
