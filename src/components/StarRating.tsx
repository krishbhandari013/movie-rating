"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Props {
  rating: number;
  onChange?: (rating: number) => void;
  interactive?: boolean;
  size?: number;
}

export default function StarRating({
  rating,
  onChange,
  interactive = false,
  size = 24,
}: Props) {
  const [hoverRating, setHoverRating] = useState(0);

  const displayRating = hoverRating || rating;

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button
          key={star}
          type="button"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          disabled={!interactive}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => interactive && setHoverRating(star)}
          onMouseLeave={() => interactive && setHoverRating(0)}
          className={`${!interactive ? "cursor-default" : "cursor-pointer"} transition-colors`}
        >
          <Star
            size={size}
            className={
              star <= displayRating
                ? "fill-yellow-500 text-yellow-500"
                : "text-gray-600"
            }
          />
        </motion.button>
      ))}
    </div>
  );
}
