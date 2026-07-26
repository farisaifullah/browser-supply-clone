"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import PreviewMock, { type MockSpec } from "@/components/ui/PreviewMock";
import { FramerMark } from "@/components/ui/icons";
import data from "@/data/content/blog.json";

type CoverSpec = {
  kind: "versus" | "editor" | "collage" | "tilted" | "label";
  accent?: string;
  left?: string;
  right?: string;
  mock?: MockSpec;
  label?: string;
  mark?: boolean;
};
type Post = { title: string; category: string; date: string; cover: CoverSpec };

const CELLS = [
  "#e58aa6",
  "#d8a23f",
  "#e0a07a",
  "#d05a86",
  "#caa0c0",
  "#e07a5a",
];

function BrandGlyph({ name }: { name?: string }) {
  if (name === "framer") return <FramerMark className="h-6 w-6 text-white" />;
  if (name === "sqsp")
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="h-6 w-6 text-white"
        aria-hidden
      >
        <path d="M4 9c2.5-3 5.5-3 8 0s5.5 3 8 0" />
        <path d="M4 15c2.5-3 5.5-3 8 0s5.5 3 8 0" />
      </svg>
    );
  return (
    <span className="font-display text-2xl font-bold text-white">{name}</span>
  );
}

function BlogCover({ c }: { c: CoverSpec }) {
  if (c.kind === "versus")
    return (
      <>
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(120% 120% at 30% 35%, ${c.accent}, #0b0b0c 72%)`,
          }}
        />
        <div className="relative flex h-full items-center justify-center gap-5">
          <BrandGlyph name={c.left} />
          <span className="text-[11px] font-semibold tracking-[0.2em] text-white/70">
            VS
          </span>
          <BrandGlyph name={c.right} />
        </div>
      </>
    );

  if (c.kind === "editor")
    return (
      <>
        <div className="absolute inset-0">
          <PreviewMock mock={c.mock} />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(60% 80% at 82% 12%, ${c.accent}66, transparent 60%), radial-gradient(50% 70% at 12% 92%, ${c.accent}33, transparent 60%)`,
          }}
        />
      </>
    );

  if (c.kind === "collage")
    return (
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-1 bg-[#0c0c0d] p-1">
        {CELLS.map((col, i) => (
          <div
            key={i}
            className="rounded-[3px]"
            style={{
              background: `linear-gradient(135deg, ${col}, rgba(0,0,0,0.35))`,
            }}
          />
        ))}
      </div>
    );

  if (c.kind === "tilted")
    return (
      <div className="absolute inset-0 grid place-items-center bg-[#0c0c0d]">
        <div className="relative h-[78%] w-[82%]">
          <div className="absolute left-0 top-0 h-full w-[58%] -rotate-6 overflow-hidden rounded-lg border border-line">
            <PreviewMock variant="insight" />
          </div>
          <div className="absolute right-0 top-0 h-full w-[58%] rotate-6 overflow-hidden rounded-lg border border-line">
            <PreviewMock variant="tech" />
          </div>
        </div>
      </div>
    );

  const [first, ...rest] = (c.label ?? "").split(" ");
  return (
    <>
      <div className="absolute inset-0 bg-[#121212]" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(50% 70% at 35% 40%, ${c.accent}88, transparent 60%), radial-gradient(40% 60% at 72% 62%, rgba(255,255,255,0.14), transparent 60%)`,
        }}
      />
      <div className="relative grid h-full place-items-center px-6 text-center">
        <p className="font-display text-xl font-semibold leading-tight tracking-tight text-white md:text-2xl">
          {first}
          {c.mark && (
            <span className="mx-1.5 inline-grid h-5 w-5 translate-y-0.5 place-items-center rounded-[5px] bg-white align-middle">
              <FramerMark className="h-3 w-3 text-base" />
            </span>
          )}
          {rest.join(" ")}
        </p>
      </div>
    </>
  );
}

function Card({ p, i }: { p: Post; i: number }) {
  return (
    <motion.a
      href="#"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      custom={i % 3}
      className="group block"
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line transition-colors duration-500 ease-out-expo group-hover:border-line-strong">
        <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]">
          <BlogCover c={p.cover} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
        <span className="text-muted">{p.category}</span>
        <span className="h-1 w-1 rounded-full bg-faint" />
        <span className="text-faint">{p.date}</span>
      </div>

      <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-primary transition-opacity duration-300 group-hover:opacity-70 md:text-xl">
        {p.title}
      </h3>
    </motion.a>
  );
}

export default function BlogList() {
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
          {(data.posts as Post[]).map((p, i) => (
            <Card key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
