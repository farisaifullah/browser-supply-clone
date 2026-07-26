"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import StarRating from "@/components/ui/StarRating";
import Avatar from "@/components/ui/Avatar";
import data from "@/data/content/testimonials.json";

type Item = { quote: string; name: string; avatar: string };

export default function TrustedCustomers() {
  return (
    <section id="support" className="px-5 py-20 md:px-8">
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
            <Button variant="light" withArrow>
              {data.cta}
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={2}
          className="mt-12 overflow-hidden rounded-[32px] border border-line bg-line"
        >
          <div className="grid grid-cols-1 gap-px md:grid-cols-3">
            {data.items.map((t) => (
              <div key={t.name} className="bg-card p-8 md:p-10">
                <StarRating className="h-4 w-4" />
                <p className="mt-5 text-lg font-medium leading-relaxed text-primary">
                  {t.quote}
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <Avatar
                    src={(t as Item).avatar}
                    name={(t as Item).name}
                    size={36}
                  />
                  <span className="text-sm font-medium text-primary/80">
                    {(t as Item).name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
