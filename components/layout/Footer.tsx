import Link from "next/link";
import { LogoMark } from "@/components/ui/icons";
import data from "@/data/content/nav.json";

type Nav = { label: string; route: string };

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-12 md:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 md:flex-row">
        <Link
          href="/"
          aria-label="Browser.supply — back to home"
          className="group flex items-center gap-2.5"
        >
          <LogoMark className="h-[18px] w-[18px] text-primary transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="font-display text-sm font-bold tracking-tight transition-opacity duration-300 group-hover:opacity-70">
            Browser.supply
          </span>
        </Link>
        <p className="text-xs text-faint">
          © 2026 Browser.supply — Premium Framer templates, crafted for
          builders.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {(data.links as Nav[]).map((l) => (
            <Link
              key={l.label}
              href={l.route}
              className="text-xs text-muted transition-colors hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
