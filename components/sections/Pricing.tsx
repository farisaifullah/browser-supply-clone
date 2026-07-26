"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import data from "@/data/content/pricing.json";

type Option = { label: string; addOn?: string; on?: boolean };
type Plan = {
  tag: string;
  name: string;
  price: string;
  struck?: string;
  desc: string;
  options?: Option[];
  included: string[];
  cta: string;
  ctaVariant: "light" | "dark";
};

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0 text-muted"
      aria-hidden
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function Toggle({ on }: { on?: boolean }) {
  return (
    <span
      className={`relative h-5 w-9 rounded-full transition-colors ${on ? "bg-primary" : "border border-line bg-elevated"}`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full transition-all ${on ? "left-[18px] bg-base" : "left-0.5 bg-faint"}`}
      />
    </span>
  );
}

function PlanCard({ p, i }: { p: Plan; i: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      custom={i}
      className="flex flex-col rounded-[28px] border border-line bg-card p-7 transition-colors duration-500 ease-out-expo hover:border-line-strong"
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-faint">
        {p.tag}
      </span>

      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold tracking-tight">
          {p.name}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-bold tracking-tight">
            {p.price}
          </span>
          {p.struck && (
            <span className="text-sm text-faint line-through">{p.struck}</span>
          )}
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted">{p.desc}</p>

      {p.options && (
        <div className="mt-6 flex flex-col gap-2">
          {p.options.map((o) => (
            <div
              key={o.label}
              className="flex items-center justify-between rounded-xl border border-line bg-elevated px-4 py-3"
            >
              <span className="flex items-center gap-2.5 text-sm text-primary/90">
                <span className="grid h-4 w-4 place-items-center rounded-[5px] border border-line">
                  <span className="h-1.5 w-1.5 rounded-[2px] bg-muted" />
                </span>
                {o.label}
                {o.addOn && (
                  <span className="font-semibold text-warn">{o.addOn}</span>
                )}
              </span>
              <Toggle on={o.on} />
            </div>
          ))}
        </div>
      )}

      <span className="mt-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-faint">
        Included:
      </span>
      <ul className="mt-3 flex flex-col gap-3">
        {p.included.map((f) => (
          <li
            key={f}
            className="flex items-center gap-3 text-sm text-primary/85"
          >
            <Check />
            {f}
          </li>
        ))}
      </ul>

      <a
        href="#"
        className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-500 ease-out-expo hover:-translate-y-0.5 ${
          p.ctaVariant === "light"
            ? "bg-primary text-base"
            : "border border-line bg-elevated text-primary hover:border-line-strong"
        }`}
      >
        {p.cta}
      </a>
    </motion.div>
  );
}

export default function Pricing() {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-[1280px]">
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

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {(data.plans as Plan[]).map((p, i) => (
            <PlanCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
