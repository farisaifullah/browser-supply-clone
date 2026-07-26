"use client";

import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import CoverImage from "@/components/ui/CoverImage";
import data from "@/data/content/showcase.json";

type Tile = { id: string; variant: string; height: number };

const BLUR_MASK = "linear-gradient(to bottom, transparent, #000 75%)";
const DARK_MASK = "linear-gradient(to bottom, transparent, #000 85%)";

function MasonryCard({ it, i }: { it: Tile; i: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      custom={i % 4}
      style={{ height: it.height }}
      className="group relative mb-4 break-inside-avoid overflow-hidden rounded-xl bg-card"
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]">
        <CoverImage variant={it.variant} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

export default function TemplateShowcase() {
  return (
    <section id="examples" className="relative px-5 pt-4 md:px-8">
      <div className="mx-auto max-w-[1280px] columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
        {(data.items as Tile[]).map((it, i) => (
          <MasonryCard key={it.id} it={it} i={i} />
        ))}
      </div>

      {/* L-blur: tile masonry bawah ke-blur gradual → nyatu ke dinding blur testimonial */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96 backdrop-blur-2xl"
        style={{ WebkitMaskImage: BLUR_MASK, maskImage: BLUR_MASK }}
      />
      {/* L-dark: darken tile bawah + telan void (void hitam = gelap transisi → menyatu, no bolong) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-gradient-to-b from-transparent via-base/30 to-base"
        style={{ WebkitMaskImage: DARK_MASK, maskImage: DARK_MASK }}
      />
    </section>
  );
}
