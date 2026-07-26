/*
  TrendingMovieCard — Individual movie card for the trending section.

  Hover effects (all active):
    - Scale (1.03x)
    - Lift (y: -10px)
    - Poster zoom (110%)
    - Dark overlay fades in over poster
    - Radial gold glow behind the card

  Enter animation:
    - Staggered fade-up based on card index

  Props:
    title           — Movie title
    year            — Release year
    poster          — Poster image URL
    genre           — Primary genre label
    rating          — IMDb rating (displayed as ★ badge on poster)
    communityRating — Community rating (1-5 scale) shown in info area
    index           — Position in the grid (determines animation delay)
*/

"use client";
import { motion } from "framer-motion";

interface Props {
  title: string;
  year: string;
  poster: string;
  genre: string;
  rating: number;
  communityRating: number;
  index: number;
}

export default function TrendingMovieCard({
  title,
  year,
  poster,
  genre,
  rating,
  communityRating,
  index,
}: Props) {
  return (
    <motion.div
      /* Staggered scroll-in animation */
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true, margin: "-50px" }}
      /* Lift + scale on hover */
      whileHover={{ y: -10, scale: 1.03 }}
      className="group relative rounded-xl overflow-hidden bg-[#111] border border-gray-800 cursor-pointer"
    >
      {/* Poster container */}
      <div className="relative overflow-hidden aspect-[2/3]">
        <img
          src={poster !== "N/A" ? poster : ""}
          alt={title}
          /* Poster zoom on hover */
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Hover overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* IMDb rating badge (animated entrance) */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.08 + 0.2 }}
          viewport={{ once: true }}
          className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1"
        >
          <span className="text-yellow-400 text-xs">★</span>
          <span className="text-white text-xs font-bold">
            {rating.toFixed(1)}
          </span>
        </motion.div>
      </div>

      {/* Card info section */}
      <div className="p-3 space-y-1.5">
        <h3 className="font-semibold text-sm text-white truncate">{title}</h3>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">{year}</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
            {genre}
          </span>
        </div>
        <div className="flex items-center gap-1.5 pt-1">
          <div className="flex items-center gap-0.5">
            <span className="text-yellow-400 text-[10px]">★</span>
            <span className="text-[11px] font-medium text-gray-300">
              {communityRating.toFixed(1)}
            </span>
          </div>
          <span className="text-[10px] text-gray-500">Community</span>
        </div>
      </div>

      {/* Hover glow effect using a radial gradient */}
      <div
        className="absolute -inset-0.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(234,179,8,0.1), transparent 70%)",
        }}
      />
    </motion.div>
  );
}
