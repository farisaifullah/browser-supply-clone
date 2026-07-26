import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <div className="flex flex-col items-center text-center">
        <span className="font-display text-7xl font-bold tracking-tighter text-primary/90">
          404
        </span>
        <p className="mt-4 max-w-sm text-muted">
          This page is still being crafted. The templates catalog is live — the
          rest lands next.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-base transition-transform duration-300 ease-out-expo hover:-translate-y-0.5"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
