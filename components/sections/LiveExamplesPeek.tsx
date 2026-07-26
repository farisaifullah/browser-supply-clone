"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import CoverImage from "@/components/ui/CoverImage";
import data from "@/data/content/liveExamples.json";

type Entry = { person: string; template: string };
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function PeekCard({ e, i }: { e: Entry; i: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      custom={i}
      className="group"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]">
        <CoverImage name={e.template} />
      </div>
      <div className="mt-5 flex items-center gap-3">
        <Avatar
          src={`https://i.pravatar.cc/80?u=${slug(e.person)}`}
          name={e.person}
          size={36}
        />
        <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
          {e.person}
        </h3>
      </div>
      <div className="mt-2.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
          Template used: {e.template}
        </span>
      </div>
    </motion.div>
  );
}

export default function LiveExamplesPeek() {
  const peek = (data.items as Entry[]).slice(0, 3);

  return (
    <section className="px-5 py-20 md:px-8">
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
              <span className="block">Real websites,</span>
              <span className="block">built by real people.</span>
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={1}
          >
            <Button variant="light" withArrow href="/live-examples">
              See all live examples
            </Button>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {peek.map((e, i) => (
            <PeekCard key={`${e.person}-${i}`} e={e} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
