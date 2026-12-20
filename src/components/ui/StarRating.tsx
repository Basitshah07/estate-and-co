import { Star } from "lucide-react";

export function StarRating({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={`h-4.5 w-4.5 ${i < rating ? "fill-brass text-brass" : "text-line"}`}
        />
      ))}
    </span>
  );
}
