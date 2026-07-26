/*
  FeatureCard — Single "Why Choose Us" feature.

  Includes:
    - Emoji icon with spring bounce on hover
    - Title & description
    - Animated underline that grows from left on hover

  Props:
    icon        — Emoji icon string
    title       — Feature heading
    description — Feature detail text
    index       — Position for staggered scroll-in delay
*/

"use client";
import { motion } from "framer-motion";

interface Props {
  icon: string;
  title: string;
  description: string;
  index: number;
}

export default function FeatureCard({
  icon,
  title,
  description,
  index,
}: Props) {
  return (
    <motion.div
      /* Staggered fade-up on scroll */
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      viewport={{ once: true, margin: "-50px" }}
      /* Subtle lift + scale on hover */
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-gradient-to-br from-gray-900 to-gray-800/30 rounded-2xl p-8 border border-gray-800 group"
    >
      {/* Animated icon */}
      <motion.div
        className="text-4xl mb-5"
        whileHover={{ scale: 1.2, rotate: 5 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {icon}
      </motion.div>

      {/* Feature title */}
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>

      {/* Feature description */}
      <p className="text-gray-400 leading-relaxed">{description}</p>

      {/* Animated underline accent (grows rightward on hover) */}
      <div className="mt-6 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-yellow-500 to-transparent transition-all duration-500" />
    </motion.div>
  );
}
