"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { fadeUp, EASE } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import data from "@/data/content/supportFaq.json";

type Item = { q: string; a: string };

function Plus({ open }: { open: boolean }) {
  return (
    <span className="relative grid h-5 w-5 shrink-0 place-items-center text-muted transition-colors duration-300 group-hover:text-primary">
      <span className="absolute h-[1.5px] w-3.5 bg-current" />
      <span
        className="absolute h-3.5 w-[1.5px] bg-current transition-transform duration-500 ease-out-expo"
        style={{
          transform: open ? "rotate(90deg) scale(0)" : "rotate(0deg) scale(1)",
        }}
      />
    </span>
  );
}

function Row({
  item,
  open,
  onToggle,
}: {
  item: Item;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-t border-line first:border-t-0">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-6 px-6 py-5 text-left md:px-8 md:py-6"
      >
        <span className="font-display text-base font-medium tracking-tight text-primary md:text-lg">
          {item.q}
        </span>
        <Plus open={open} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl px-6 pb-6 text-sm leading-relaxed text-muted md:px-8 md:pb-7 md:text-[15px]">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SupportFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="px-5 pb-20 pt-32 md:px-8 md:pt-44">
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

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={1}
          className="mt-12 overflow-hidden rounded-[32px] border border-line bg-card"
        >
          {(data.items as Item[]).map((it, i) => (
            <Row
              key={it.q}
              item={it}
              open={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
