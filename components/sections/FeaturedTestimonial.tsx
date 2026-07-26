"use client";

import { useState } from "react";
import { motion } from "motion/react";
import StarRating from "@/components/ui/StarRating";
import Avatar from "@/components/ui/Avatar";
import data from "@/data/content/featuredTestimonial.json";

type Quote = { quote: string; name: string; avatar: string };

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const LINEAR: [number, number, number, number] = [0, 0, 1, 1];

// transparent atas cuma 14% → dinding blur fade-in cepat dari jembatan hitam (nyatu sama masonry)
const WALL_MASK =
  "linear-gradient(to bottom, transparent 0%, #000 14%, #000 82%, transparent 100%)";
const QUOTE_MASK =
  "linear-gradient(to bottom, transparent, #000 28%, #000 72%, transparent)";

const WALL: { id: string; g: string }[] = [
  {
    id: "photo-1460925895917-afdab827c52f",
    g: "linear-gradient(135deg,#1b2433,#0c1018)",
  },
  {
    id: "photo-1522071820081-009f0129c71c",
    g: "linear-gradient(135deg,#2a2018,#120d09)",
  },
  {
    id: "photo-1551288049-bebda4e38f71",
    g: "linear-gradient(135deg,#102027,#08110f)",
  },
  {
    id: "photo-1542744173-8e7e53415bb0",
    g: "linear-gradient(135deg,#241a26,#100b12)",
  },
  {
    id: "photo-1486312338219-ce68d2c6f44d",
    g: "linear-gradient(135deg,#20242b,#0d0f12)",
  },
  {
    id: "photo-1559028012-481c04fa702d",
    g: "linear-gradient(135deg,#2a1c22,#120b0e)",
  },
  {
    id: "photo-1531403009284-440f080d1e12",
    g: "linear-gradient(135deg,#1c2230,#0b0e14)",
  },
  {
    id: "photo-1556761175-5973dc0f32e7",
    g: "linear-gradient(135deg,#26201a,#110d0a)",
  },
  {
    id: "photo-1498050108023-c5249f4df085",
    g: "linear-gradient(135deg,#16202a,#0a0f13)",
  },
  {
    id: "photo-1517245386807-bb43f82c33c4",
    g: "linear-gradient(135deg,#221a28,#0f0b12)",
  },
  {
    id: "photo-1504384308090-c894fdcc538d",
    g: "linear-gradient(135deg,#1e2622,#0c100e)",
  },
  {
    id: "photo-1553877522-43269d4ea984",
    g: "linear-gradient(135deg,#281e1e,#120b0b)",
  },
];
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=60`;

function buildTicker(count: number, hold: number, move: number) {
  const step = hold + move;
  const T = count * step;
  const pct = (k: number) => `-${(k / (count * 2)) * 100}%`;
  const values: string[] = [pct(0)];
  const times: number[] = [0];
  const easings: [number, number, number, number][] = [];
  for (let k = 0; k < count; k++) {
    values.push(pct(k), pct(k + 1));
    times.push((k * step + hold) / T, ((k + 1) * step) / T);
    easings.push(LINEAR, EASE);
  }
  return { values, times, easings, T };
}

function Tile({ id, g }: { id: string; g: string }) {
  const [err, setErr] = useState(false);
  return (
    <div
      className="relative aspect-[4/3] overflow-hidden rounded-xl"
      style={{ background: g }}
    >
      {!err && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={img(id)}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setErr(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}

function WallGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 px-3 md:grid-cols-4">
      {WALL.map((t) => (
        <Tile key={t.id} id={t.id} g={t.g} />
      ))}
    </div>
  );
}

function QuoteItem({ q }: { q: Quote }) {
  return (
    <div className="flex h-[440px] flex-col items-center justify-center px-6 text-center md:h-[560px]">
      <StarRating className="h-5 w-5" />
      <p className="mt-7 max-w-3xl font-display text-2xl font-semibold leading-tight tracking-tight md:text-[2.6rem]">
        {q.quote}
      </p>
      <div className="mt-9 flex items-center gap-3">
        <Avatar src={q.avatar} name={q.name} size={42} />
        <span className="text-sm font-medium text-muted">{q.name}</span>
      </div>
    </div>
  );
}

export default function FeaturedTestimonial() {
  const loop = [...data.items, ...data.items];
  const ticker = buildTicker(data.items.length, 1, 0.7);

  return (
    <section className="relative z-10 overflow-hidden bg-base">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ WebkitMaskImage: WALL_MASK, maskImage: WALL_MASK }}
      >
        <div className="h-full w-full opacity-55 blur-md">
          <motion.div
            animate={{ y: ["0%", "-50%"] }}
            transition={{ duration: 95, repeat: Infinity, ease: "linear" }}
          >
            <WallGrid />
            <WallGrid />
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-base/10 via-base/55 to-base/10" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 50%, transparent 35%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      <div
        className="relative h-[440px] overflow-hidden md:h-[560px]"
        style={{ WebkitMaskImage: QUOTE_MASK, maskImage: QUOTE_MASK }}
      >
        <motion.div
          animate={{ y: ticker.values }}
          transition={{
            duration: ticker.T,
            times: ticker.times,
            ease: ticker.easings,
            repeat: Infinity,
          }}
        >
          {loop.map((q, i) => (
            <QuoteItem key={i} q={q as Quote} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
