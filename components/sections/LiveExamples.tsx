"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import CoverImage from "@/components/ui/CoverImage";
import { getTheme } from "@/lib/covers";
import data from "@/data/content/liveExamples.json";

type Entry = { person: string; template: string };
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function MiniChip({ template }: { template: string }) {
  const p = getTheme(template).palette;
  return (
    <span
      className="relative h-5 w-7 overflow-hidden rounded-[4px] border border-line"
      style={{ background: p.bg }}
    >
      <span
        className="absolute left-1 top-1 h-1 w-3 rounded-[1px]"
        style={{ background: p.accent }}
      />
      <span
        className="absolute left-1 top-2.5 h-0.5 w-4 rounded-[1px]"
        style={{ background: p.muted }}
      />
      <span
        className="absolute left-1 top-3.5 h-0.5 w-2.5 rounded-[1px]"
        style={{ background: p.muted }}
      />
    </span>
  );
}

function Card({ e, i }: { e: Entry; i: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      custom={i % 3}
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

      <div className="mt-2.5 flex items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
          Template used: {e.template}
        </span>
        <MiniChip template={e.template} />
      </div>
    </motion.div>
  );
}

export default function LiveExamples() {
  return (
    <section className="px-5 pb-24 pt-32 md:px-8 md:pt-44">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <Badge>{data.badge}</Badge>
          <h1 className="mt-7 font-display text-5xl font-bold leading-[0.95] tracking-tighter md:text-7xl">
            <span className="block">{data.titleLines[0]}</span>
            <span className="block">{data.titleLines[1]}</span>
          </h1>
        </motion.div>

        <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {(data.items as Entry[]).map((e, i) => (
            <Card key={`${e.person}-${i}`} e={e} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
