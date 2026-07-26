"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import { Star, FramerMark } from "@/components/ui/icons";
import data from "@/data/content/hero.json";

const vp = { once: true, margin: "0px" } as const;

export default function Hero() {
  return (
    <section className="relative px-5 pb-12 pt-32 md:px-8 md:pt-44">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.div initial="hidden" animate="show" variants={fadeUp}>
              <Badge icon={<FramerMark />}>{data.badge}</Badge>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={1}
              className="mt-7 font-display text-5xl font-bold leading-[0.95] tracking-tighter md:text-7xl lg:text-[5.5rem]"
            >
              <span className="block">{data.titleLines[0]}</span>
              <span className="block">{data.titleLines[1]}</span>
            </motion.h1>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={2}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button variant="light">{data.primaryCta}</Button>
              <Button variant="dark">{data.secondaryCta}</Button>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={3}
            className="flex items-center gap-3"
          >
            <div className="flex -space-x-2">
              {data.rating.avatars.map((src, i) => (
                <Avatar key={i} src={src} name={`user-${i}`} size={34} />
              ))}
            </div>
            <Star className="h-4 w-4 text-primary" />
            <span className="text-sm font-bold tracking-tight">
              RATED {data.rating.value}/5
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
