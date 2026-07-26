"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import CoverImage from "@/components/ui/CoverImage";
import { FramerMark } from "@/components/ui/icons";
import { getTheme } from "@/lib/covers";
import data from "@/data/content/templatesCatalog.json";

type Item = {
  name: string;
  category: string;
  price: string;
  free?: boolean;
  badge?: string;
  frame: string;
};

const BADGE_TONE: Record<string, string> = {
  New: "bg-success/15 text-success",
  Popular: "bg-popular/15 text-popular",
  "Best seller": "bg-bestseller/15 text-bestseller",
};

function Card({ t, i }: { t: Item; i: number }) {
  const accent = getTheme(t.name).palette.accent;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      custom={i % 3}
      className="group relative isolate"
    >
      {/* ambient glow — mekar samar di belakang card saat hover (crafted, bukan garis) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[32px] opacity-0 blur-2xl transition-opacity duration-500 ease-out-expo group-hover:opacity-25"
        style={{ background: accent }}
      />

      {/* preview borderless full-bleed */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-card transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
        <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]">
          <CoverImage name={t.name} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <h3 className="font-display text-xl font-semibold tracking-tight">
          {t.name}
        </h3>
        {t.badge && (
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${BADGE_TONE[t.badge] ?? "bg-line text-muted"}`}
          >
            {t.badge}
          </span>
        )}
      </div>

      <div className="mt-1 flex items-center gap-2 text-xs">
        <span className="uppercase tracking-wider text-faint">
          {t.category}
        </span>
        <span className="h-1 w-1 rounded-full bg-faint" />
        {t.free ? (
          <span className="font-semibold text-success">FREE</span>
        ) : (
          <span className="font-medium text-muted">
            ${t.price} <span className="text-faint">USD</span>
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function TemplatesCatalog() {
  return (
    <section id="templates" className="px-5 pb-24 pt-32 md:px-8 md:pt-44">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <Badge icon={<FramerMark />}>{data.badge}</Badge>
          <h1 className="mt-7 font-display text-5xl font-bold leading-[0.95] tracking-tighter md:text-7xl">
            <span className="block">{data.titleLines[0]}</span>
            <span className="block">{data.titleLines[1]}</span>
          </h1>
        </motion.div>

        <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {(data.items as Item[]).map((t, i) => (
            <Card key={t.name} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
