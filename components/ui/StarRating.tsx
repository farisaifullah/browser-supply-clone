import { Star } from "./icons";

export default function StarRating({ count = 5, className = "h-4 w-4" }: { count?: number; className?: string }) {
  return (
    <div className="flex items-center gap-1 text-primary">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className={className} />
      ))}
    </div>
  );
}