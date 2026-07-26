"use client";

import { motion } from "motion/react";
import { getTheme, type Theme } from "@/lib/covers";

function Bar({
  w,
  h,
  c,
  r = 99,
}: {
  w: string;
  h: number;
  c: string;
  r?: number;
}) {
  return (
    <span
      className="block"
      style={{ width: w, height: h, background: c, borderRadius: r }}
    />
  );
}

function Stars({ c }: { c: string }) {
  return (
    <div className="flex gap-[2px]">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          fill={c}
          className="h-2 w-2"
          aria-hidden
        >
          <path d="M12 2l2.9 6.26 6.85.62-5.18 4.52 1.55 6.7L12 17.77 5.88 20.6l1.55-6.7L2.25 8.88l6.85-.62z" />
        </svg>
      ))}
    </div>
  );
}

function Eyebrow({ c, children }: { c: string; children: React.ReactNode }) {
  return (
    <span
      className="text-[6px] font-bold uppercase tracking-[0.18em]"
      style={{ color: c }}
    >
      {children}
    </span>
  );
}

function Page({ theme }: { theme: Theme }) {
  const p = theme.palette;
  const c = theme.copy;
  const line = `${p.muted}40`;

  return (
    <div className="w-full select-none" style={{ background: p.bg }}>
      {/* announcement bar */}
      <div
        className="px-3.5 py-1.5 text-center text-[6px] font-semibold"
        style={{ background: p.accent, color: p.bg }}
      >
        ✦ Limited launch offer — 30% off this week
      </div>

      {/* nav */}
      <div
        className="flex items-center justify-between px-3.5 py-2.5"
        style={{ borderBottom: `1px solid ${line}` }}
      >
        <div className="flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 rounded-[3px]"
            style={{ background: p.accent }}
          />
          <Bar w="34px" h={5} c={p.fg} />
        </div>
        <div className="flex gap-2">
          <Bar w="14px" h={4} c={p.muted} />
          <Bar w="14px" h={4} c={p.muted} />
          <Bar w="14px" h={4} c={p.muted} />
        </div>
        <Bar w="30px" h={11} c={p.fg} r={6} />
      </div>

      {/* hero */}
      <div className="px-3.5 pb-4 pt-5">
        <Eyebrow c={p.accent}>{c.eyebrow}</Eyebrow>
        <h3
          className="mt-1.5 font-display text-[13px] font-extrabold leading-[1.08] tracking-tight"
          style={{ color: p.fg }}
        >
          {c.h1[0]}
          <br />
          {c.h1[1]}
        </h3>
        <div className="mt-2">
          <Bar w="78%" h={4} c={p.muted} />
          <div className="mt-1">
            <Bar w="54%" h={4} c={p.muted} />
          </div>
        </div>
        <div className="mt-3 flex gap-1.5">
          <span
            className="rounded-[5px] px-2 py-1 text-[6px] font-bold"
            style={{ background: p.accent, color: p.bg }}
          >
            {c.cta1}
          </span>
          <span
            className="rounded-[5px] border px-2 py-1 text-[6px] font-bold"
            style={{ borderColor: line, color: p.fg }}
          >
            {c.cta2}
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5">
          <Stars c={p.accent} />
          <span className="text-[6px]" style={{ color: p.muted }}>
            Loved by 2,000+ builders
          </span>
        </div>

        {/* mini product dashboard */}
        <div
          className="mt-3 overflow-hidden rounded-lg"
          style={{ background: p.surface, border: `1px solid ${line}` }}
        >
          <div
            className="flex items-center gap-1 px-2 py-1.5"
            style={{ borderBottom: `1px solid ${line}` }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: `${p.muted}80` }}
            />
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: `${p.muted}80` }}
            />
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: `${p.muted}80` }}
            />
          </div>
          <div className="flex">
            <div
              className="flex w-1/4 flex-col gap-1.5 p-2"
              style={{ borderRight: `1px solid ${line}` }}
            >
              <Bar w="100%" h={4} c={p.accent} r={2} />
              <Bar w="80%" h={3} c={p.muted} r={2} />
              <Bar w="90%" h={3} c={p.muted} r={2} />
              <Bar w="70%" h={3} c={p.muted} r={2} />
            </div>
            <div className="flex-1 p-2">
              <div className="grid grid-cols-2 gap-1.5">
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    className="rounded-[5px] p-1.5"
                    style={{ background: p.bg, border: `1px solid ${line}` }}
                  >
                    <Bar w="50%" h={3} c={p.muted} r={2} />
                    <div
                      className="mt-1 font-display text-[9px] font-extrabold"
                      style={{ color: p.fg }}
                    >
                      {c.stats[i][0]}
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="mt-1.5 flex items-end gap-1"
                style={{ height: 26 }}
              >
                {[40, 70, 55, 90, 65, 100, 80].map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t-[2px]"
                    style={{
                      height: `${h}%`,
                      background: i === 5 ? p.accent : `${p.accent}44`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* trusted by */}
      <div
        className="px-3.5 py-2.5"
        style={{
          borderTop: `1px solid ${line}`,
          borderBottom: `1px solid ${line}`,
        }}
      >
        <div className="mb-1.5 text-center">
          <Eyebrow c={p.muted}>Trusted by teams at</Eyebrow>
        </div>
        <div className="flex items-center justify-between">
          {[0, 1, 2, 3, 4].map((i) => (
            <Bar key={i} w="16px" h={5} c={p.muted} r={2} />
          ))}
        </div>
      </div>

      {/* features */}
      <div className="px-3.5 py-4">
        <Eyebrow c={p.accent}>Features</Eyebrow>
        <div className="mt-1">
          <Bar w="60%" h={6} c={p.fg} r={3} />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-lg p-2"
              style={{ background: p.surface, border: `1px solid ${line}` }}
            >
              <span
                className="grid h-4 w-4 place-items-center rounded-[4px]"
                style={{ background: `${p.accent}22` }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-[1px]"
                  style={{ background: p.accent }}
                />
              </span>
              <div className="mt-1.5">
                <Bar w="80%" h={3.5} c={p.fg} r={2} />
              </div>
              <div className="mt-1">
                <Bar w="100%" h={3} c={p.muted} r={2} />
              </div>
              <div className="mt-0.5">
                <Bar w="70%" h={3} c={p.muted} r={2} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* stats */}
      <div
        className="grid grid-cols-3 gap-1.5 px-3.5 py-3.5"
        style={{ background: p.surface }}
      >
        {c.stats.map(([n, l]) => (
          <div key={l}>
            <div
              className="font-display text-[12px] font-extrabold tracking-tight"
              style={{ color: p.accent }}
            >
              {n}
            </div>
            <div
              className="mt-0.5 text-[6px] uppercase tracking-wider"
              style={{ color: p.muted }}
            >
              {l}
            </div>
          </div>
        ))}
      </div>

      {/* testimonial */}
      <div className="px-3.5 py-4">
        <Eyebrow c={p.accent}>Testimonial</Eyebrow>
        <div
          className="mt-1.5 rounded-lg p-3"
          style={{ background: p.surface, border: `1px solid ${line}` }}
        >
          <p
            className="text-[8px] font-medium leading-snug"
            style={{ color: p.fg }}
          >
            {c.quote}
          </p>
          <div className="mt-2 flex items-center gap-1.5">
            <span
              className="h-3.5 w-3.5 rounded-full"
              style={{
                background: `linear-gradient(135deg, ${p.accent}, ${p.accent2})`,
              }}
            />
            <Bar w="40px" h={3.5} c={p.muted} r={2} />
          </div>
        </div>
      </div>

      {/* cta band */}
      <div className="px-3.5 pb-4">
        <div
          className="rounded-lg px-3 py-3.5"
          style={{
            background: `linear-gradient(135deg, ${p.accent}, ${p.accent2})`,
          }}
        >
          <div
            className="font-display text-[10px] font-bold tracking-tight"
            style={{ color: p.bg }}
          >
            {c.ctaH}
          </div>
          <span
            className="mt-2 inline-block rounded-[5px] px-2 py-1 text-[6px] font-bold"
            style={{ background: p.bg, color: p.accent }}
          >
            {c.cta1}
          </span>
        </div>
      </div>

      {/* footer */}
      <div
        className="grid grid-cols-3 gap-2 px-3.5 py-3.5"
        style={{ borderTop: `1px solid ${line}` }}
      >
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-1">
            <Bar w="60%" h={3.5} c={p.fg} r={2} />
            <Bar w="90%" h={3} c={p.muted} r={2} />
            <Bar w="75%" h={3} c={p.muted} r={2} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CoverImage({
  name,
  variant,
}: {
  name?: string;
  variant?: string;
}) {
  const theme = getTheme(name, variant);
  return (
    <motion.div
      className="absolute inset-x-0 top-0"
      animate={{ y: ["0%", "-50%"] }}
      transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
    >
      <Page theme={theme} />
      <Page theme={theme} />
    </motion.div>
  );
}
