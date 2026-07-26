import { ArrowRight } from "./icons";

type Props = {
  children: React.ReactNode;
  variant?: "light" | "dark";
  withArrow?: boolean;
  href?: string;
};

export default function Button({ children, variant = "light", withArrow = false, href = "#" }: Props) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-500 ease-out-expo";
  const styles =
    variant === "light"
      ? "bg-primary text-base hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,255,255,0.12)]"
      : "border border-line bg-elevated text-primary hover:border-line-strong hover:bg-[#1a1a1a]";

  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
      )}
    </a>
  );
}