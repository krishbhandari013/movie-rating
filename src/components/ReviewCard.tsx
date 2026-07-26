"use client";

import { motion } from "framer-motion";
import StarRating from "./StarRating";

interface Props {
  username: string;
  rating: number;
  comment: string;
  createdAt: string;
  index: number;
}

export default function ReviewCard({
  username,
  rating,
  comment,
  createdAt,
  index,
}: Props) {
  const initials = username.slice(0, 2).toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-sm font-bold text-black shrink-0">
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-semibold text-white">{username}</span>
            <span className="text-xs text-gray-500">
              {new Date(createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>

          <div className="mt-1">
            <StarRating rating={rating} size={16} />
          </div>

          <p className="mt-2 text-gray-300 text-sm leading-relaxed">
            {comment}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
