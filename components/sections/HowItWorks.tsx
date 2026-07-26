"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import PreviewMock from "@/components/ui/PreviewMock";
import data from "@/data/content/howItWorks.json";

type Step = {
  step: string;
  title: string;
  desc: string;
  imagePosition: "top" | "bottom";
  badgeOn: "image" | "text";
  visual: string;
};

function Bar({ w, h }: { w: string; h: number }) {
  return (
    <span
      className="block rounded-[2px] bg-line"
      style={{ width: w, height: h }}
    />
  );
}

function StepVisual({ variant }: { variant: string }) {
  if (variant === "collage") {
    return (
      <div className="relative h-full w-full bg-elevated">
        <div className="absolute left-3 top-4 h-24 w-32 -rotate-6 overflow-hidden rounded-lg border border-line">
          <PreviewMock variant="insight" />
        </div>
        <div className="absolute right-4 top-2 h-24 w-32 rotate-6 overflow-hidden rounded-lg border border-line">
          <PreviewMock variant="smma" />
        </div>
        <div className="absolute bottom-3 left-1/2 h-24 w-32 -translate-x-1/2 rotate-2 overflow-hidden rounded-lg border border-line">
          <PreviewMock variant="yoga" />
        </div>
      </div>
    );
  }
  if (variant === "publish") {
    return (
      <div className="flex h-full w-full bg-card">
        <div className="flex w-9 flex-col gap-1.5 border-r border-line p-2">
          <Bar w="100%" h={3} />
          <Bar w="70%" h={3} />
          <Bar w="85%" h={3} />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-1 p-1.5">
          <div className="relative">
            <PreviewMock variant="smma" />
          </div>
          <div className="relative">
            <PreviewMock variant="convert" />
          </div>
        </div>
        <div className="flex w-12 flex-col gap-2 border-l border-line p-2">
          <Bar w="100%" h={3} />
          <Bar w="60%" h={3} />
          <span className="h-3 w-3 rounded-full bg-line" />
          <Bar w="100%" h={3} />
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full w-full bg-card">
      <div className="flex w-9 flex-col gap-1.5 border-r border-line p-2">
        <Bar w="100%" h={3} />
        <Bar w="70%" h={3} />
        <Bar w="85%" h={3} />
        <Bar w="60%" h={3} />
      </div>
      <div className="relative flex-1">
        <PreviewMock variant="smma" />
      </div>
      <div className="flex w-12 flex-col gap-2 border-l border-line p-2">
        <span
          className="h-6 w-6 rounded-full"
          style={{
            background:
              "conic-gradient(#f97316,#f59e0b,#ef4444,#ec4899,#f97316)",
          }}
        />
        <Bar w="100%" h={3} />
        <Bar w="80%" h={3} />
        <Bar w="100%" h={3} />
      </div>
    </div>
  );
}

function StepBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex w-fit items-center rounded-full border border-warn/30 bg-warn/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-warn">
      {children}
    </span>
  );
}

function StepCell({ s }: { s: Step }) {
  const visual = (
    <div className="relative h-44 overflow-hidden rounded-2xl border border-line md:h-56">
      <StepVisual variant={s.visual} />
      {s.badgeOn === "image" && (
        <div className="absolute left-3 top-3">
          <StepBadge>{s.step}</StepBadge>
        </div>
      )}
    </div>
  );
  const text = (
    <div className="flex flex-col gap-3">
      {s.badgeOn === "text" && <StepBadge>{s.step}</StepBadge>}
      <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
        {s.title}
      </h3>
      <p className="text-sm leading-relaxed text-muted">{s.desc}</p>
    </div>
  );
  return (
    <div className="flex flex-col gap-6 bg-card p-6 md:p-8">
      {s.imagePosition === "top" ? (
        <>
          {visual}
          {text}
        </>
      ) : (
        <>
          {text}
          {visual}
        </>
      )}
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-2xl"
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
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={1}
          className="mt-12 grid gap-px overflow-hidden rounded-[32px] border border-line bg-line md:grid-cols-3"
        >
          {(data.steps as Step[]).map((s) => (
            <StepCell key={s.step} s={s} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
