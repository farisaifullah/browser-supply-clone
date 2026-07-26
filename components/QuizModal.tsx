"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { EASE } from "@/lib/motion";
import CoverImage from "@/components/ui/CoverImage";
import { ArrowRight } from "@/components/ui/icons";
import data from "@/data/content/quiz.json";

// Kolase screenshot tilted di belakang modal (hidup, bukan gambar diam)
const TILES = [
  { name: "Traction", rot: -8 },
  { name: "Meraas", rot: 6 },
  { name: "Cora", rot: 7 },
  { name: "Reformr", rot: -6 },
];

export default function QuizModal() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const m = data.modal;

  // Trigger tiap route-change & remount (refresh). TIDAK ADA guard close/session —
  // sesuai request: meskipun diclose, modal tetap nongol lagi saat berpindah/refresh.
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), m.delayMs ?? 1000);
    return () => clearTimeout(t);
  }, [pathname, m.delayMs]);

  // ESC + scroll-lock saat terbuka
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] grid place-items-center bg-base/85 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex min-h-[440px] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-line md:min-h-[520px]"
          >
            {/* kolase screenshot tilted */}
            <div className="absolute inset-0">
              <div className="absolute inset-[-15%] grid rotate-[-4deg] scale-110 grid-cols-2 gap-5">
                {TILES.map((t) => (
                  <div
                    key={t.name}
                    style={{ transform: `rotate(${t.rot}deg)` }}
                    className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/5 shadow-2xl"
                  >
                    <CoverImage name={t.name} />
                  </div>
                ))}
              </div>
            </div>

            {/* dim terfokus — kiri (teks) gelap, kanan kolase kebaca */}
            <div className="pointer-events-none absolute inset-0 bg-base/45" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-base via-base/80 to-base/10" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/70 via-transparent to-base/40" />

            {/* close */}
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full text-white/40 transition-colors duration-300 hover:bg-white/10 hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-4 w-4"
                aria-hidden
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {/* konten kiri-aligned */}
            <div className="relative z-10 flex h-full flex-col justify-between p-7 md:p-12">
              <div className="max-w-xl">
                <span className="inline-flex items-center rounded-full border border-line bg-base/60 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary/90">
                  {m.badge}
                </span>
                <h2 className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-tighter text-primary md:text-5xl">
                  {m.title}
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
                  {m.body}
                </p>
              </div>

              <a
                href="/templates"
                onClick={() => setOpen(false)}
                className="group mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-base transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,255,255,0.12)]"
              >
                {m.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
