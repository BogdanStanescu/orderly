import { range } from "lodash-es";
import { Star } from "lucide-react";
import { MAXIMUM_RATING } from "@/constants/store";
import type { RatingProps } from "./rating.types";

export const Rating = ({ rating }: RatingProps) => (
  <div
    className="flex gap-0.5"
    role="img"
    aria-label={`Rated ${rating} out of ${MAXIMUM_RATING}`}
  >
    {range(MAXIMUM_RATING).map((position) => (
      <Star
        key={position}
        aria-hidden
        className={
          position < rating
            ? "size-4 fill-amber-400 text-amber-400"
            : "size-4 text-line"
        }
      />
    ))}
  </div>
);
