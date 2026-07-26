"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import CoverImage from "@/components/ui/CoverImage";
import data from "@/data/content/premiumTemplates.json";

type Item = {
  name: string;
  category: string;
  price: string;
  variant: string;
  isNew: boolean;
};

function Card({ t, i }: { t: Item; i: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      custom={i}
      className="group"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]">
        <CoverImage name={t.name} variant={t.variant} />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <h3 className="font-display text-xl font-semibold tracking-tight">
          {t.name}
        </h3>
        {t.isNew && (
          <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-success">
            New
          </span>
        )}
      </div>
      <div className="mt-1 flex items-center gap-2 text-xs">
        <span className="uppercase tracking-wider text-faint">
          {t.category}
        </span>
        <span className="h-1 w-1 rounded-full bg-faint" />
        <span className="font-medium text-muted">{t.price}</span>
      </div>
    </motion.div>
  );
}

export default function PremiumTemplates() {
  return (
    <section id="templates" className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <Badge>{data.badge}</Badge>
            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-tighter md:text-6xl">
              <span className="block">{data.titleLines[0]}</span>
              <span className="block">{data.titleLines[1]}</span>
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={1}
          >
            <Button variant="light" href="/templates">
              {data.cta}
            </Button>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {(data.items as Item[]).map((t, i) => (
            <Card key={t.name} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
