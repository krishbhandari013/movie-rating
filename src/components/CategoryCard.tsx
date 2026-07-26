/*
  CategoryCard — Rounded genre card with gradient background & icon.

  Each genre has a unique gradient and lucide-react SVG icon.
  On hover:
    - Card scales up (1.05x) & lifts (y: -6px)
    - Icon bounces (spring animation)
    - White overlay fades in
    - A blurred orb at the bottom expands

  Props:
    name  — Genre name (e.g. "Action", "Sci-Fi")
    index — Position for staggered scroll animation
*/

"use client";
import { motion } from "framer-motion";
import {
  Flame,
  Smile,
  Clapperboard,
  Rocket,
  Eye,
  Sparkles,
  Heart,
  Wand,
} from "lucide-react";

/* Gradient pairs mapped to each genre */
const gradients: Record<string, string> = {
  Action: "from-red-600/80 to-orange-600/80",
  Comedy: "from-yellow-500/80 to-orange-500/80",
  Drama: "from-purple-600/80 to-pink-600/80",
  "Sci-Fi": "from-cyan-500/80 to-blue-600/80",
  Thriller: "from-slate-600/80 to-slate-800/80",
  Animation: "from-teal-400/80 to-cyan-500/80",
  Romance: "from-pink-500/80 to-rose-500/80",
  Fantasy: "from-indigo-500/80 to-purple-600/80",
};

/* SVG icons paired to each genre */
const icons: Record<string, React.ReactNode> = {
  Action: <Flame size={40} />,
  Comedy: <Smile size={40} />,
  Drama: <Clapperboard size={40} />,
  "Sci-Fi": <Rocket size={40} />,
  Thriller: <Eye size={40} />,
  Animation: <Sparkles size={40} />,
  Romance: <Heart size={40} />,
  Fantasy: <Wand size={40} />,
};

interface Props {
  name: string;
  index: number;
}

export default function CategoryCard({ name, index }: Props) {
  return (
    <motion.div
      /* Staggered fade-up on scroll into view */
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true, margin: "-50px" }}
      /* Hover: scale + lift */
      whileHover={{ scale: 1.05, y: -6 }}
      whileTap={{ scale: 0.97 }}
      className={`relative bg-gradient-to-br ${gradients[name] || "from-gray-600/80 to-gray-800/80"} rounded-2xl p-8 text-center cursor-pointer overflow-hidden group border border-white/5`}
    >
      {/* Genre icon with spring bounce on hover */}
      <motion.div
        className="mb-4 flex justify-center text-white"
        whileHover={{ scale: 1.2, rotate: 10 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {icons[name] || <Clapperboard size={40} />}
      </motion.div>

      {/* Genre label */}
      <h3 className="text-white font-bold text-lg">{name}</h3>

      {/* White overlay on hover */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300 rounded-2xl pointer-events-none" />

      {/* Decorative blurred orb that expands on hover */}
      <motion.div
        className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-white/5 rounded-full blur-xl pointer-events-none"
        whileHover={{ scale: 3 }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}
