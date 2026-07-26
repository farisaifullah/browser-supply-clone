"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { EASE } from "@/lib/motion";
import { LogoMark, XLogo, YouTube } from "@/components/ui/icons";
import data from "@/data/content/nav.json";

type Nav = { label: string; route: string };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // tutup menu saat route berubah — render-time sync (bukan effect, biar gak kena larangan React 19)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  // PORTAL ke body: keluar dari <header> yang ber-backdrop-blur,
  // biar fixed inset-0 = full viewport & backdrop-blur nutup seluruh halaman.
  const menuOverlay =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-40 flex flex-col bg-base/60 px-5 pb-8 pt-24 backdrop-blur-2xl backdrop-saturate-150 md:hidden"
              >
                <nav className="flex flex-1 flex-col justify-center gap-3">
                  {(data.links as Nav[]).map((l, i) => (
                    <motion.div
                      key={l.label}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.08 + i * 0.06,
                        duration: 0.5,
                        ease: EASE,
                      }}
                    >
                      <Link
                        href={l.route}
                        onClick={() => setOpen(false)}
                        className={`font-display text-4xl font-bold tracking-tighter transition-colors ${pathname === l.route ? "text-primary" : "text-primary/80 hover:text-primary"}`}
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.5, ease: EASE }}
                  className="flex items-center justify-between border-t border-line pt-6"
                >
                  <div className="flex items-center gap-4">
                    <a
                      href="#"
                      aria-label="X"
                      className="text-muted transition-colors hover:text-primary"
                    >
                      <XLogo />
                    </a>
                    <a
                      href="#"
                      aria-label="YouTube"
                      className="text-muted transition-colors hover:text-primary"
                    >
                      <YouTube />
                    </a>
                  </div>
                  <Link
                    href="/templates"
                    onClick={() => setOpen(false)}
                    className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-base"
                  >
                    Bundle
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo ${
        solid
          ? "border-b border-line bg-base/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          aria-label="Browser.supply — back to home"
          className="group flex items-center gap-2.5"
        >
          <LogoMark className="h-[22px] w-[22px] text-primary transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="font-display text-[17px] font-bold tracking-tight transition-opacity duration-300 group-hover:opacity-70">
            Browser.supply
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {(data.links as Nav[]).map((l) => {
            const active = pathname === l.route;
            return (
              <Link
                key={l.label}
                href={l.route}
                className={`text-sm font-medium transition-colors duration-300 ${active ? "text-primary" : "text-muted hover:text-primary"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#"
            aria-label="X"
            className="text-muted transition-colors duration-300 hover:text-primary"
          >
            <XLogo />
          </a>
          <a
            href="#"
            aria-label="YouTube"
            className="text-muted transition-colors duration-300 hover:text-primary"
          >
            <YouTube />
          </a>
          <Link
            href="/templates"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-base transition-transform duration-300 ease-out-expo hover:-translate-y-0.5"
          >
            Bundle
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative z-50 grid h-10 w-10 place-items-center md:hidden"
        >
          <span
            className={`absolute h-[1.5px] w-6 bg-primary transition-all duration-300 ease-out-expo ${open ? "rotate-45" : "-translate-y-[5px]"}`}
          />
          <span
            className={`absolute h-[1.5px] w-6 bg-primary transition-all duration-300 ease-out-expo ${open ? "-rotate-45" : "translate-y-[5px]"}`}
          />
        </button>
      </nav>

      {menuOverlay}
    </header>
  );
}
