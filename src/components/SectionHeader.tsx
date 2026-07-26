/*
  SectionHeader — Reusable animated title + optional subtitle.

  Used across TrendingSection, CategoriesSection, and WhyChooseUsSection.
  Includes a yellow underline accent bar that animates in via Framer Motion.

  Props:
    title    — Section heading text
    subtitle — Optional description shown below the title
*/

"use client";
import { motion } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-50px" }}
      className="text-center mb-12"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-white inline-block relative">
        {title}
        {/* Yellow accent underline */}
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-yellow-500 rounded-full" />
      </h2>
      {subtitle && (
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
