/*
  HeroSection — Full-screen hero banner.

  Features:
    - Ken Burns cinematic background zoom (20s loop)
    - Dark gradient overlays for readability
    - Staggered Framer Motion entrance animations
    - Two CTA buttons (Explore Movies / Trending Reviews)
    - Animated scroll-down indicator at the bottom

  Uses Framer Motion's `variants` system to orchestrate
  a staggered reveal of the heading, subtitle, and buttons.
*/

"use client";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

/* Parent container: staggers its children by 0.2s each */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

/* Individual child: slides up 40px & fades in */
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Ken Burns background — slow infinite zoom */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&q=80)",
        }}
        animate={{ scale: [1, 1.1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Three-layer gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

      {/* Animated hero content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        {/* Main heading: Discover. Review. Share. */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-tight"
        >
          Discover.
          <br />
          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Review.
          </span>
          <br />
          Share.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Find thousands of movies, read honest reviews, and share your own
          opinions with movie lovers around the world.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="/movies"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold rounded-xl text-lg shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40 transition-shadow"
          >
            Explore Movies
          </motion.a>
          <motion.a
            href="#trending"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 bg-white/10 text-white font-bold rounded-xl text-lg border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            Trending Reviews
          </motion.a>
        </motion.div>

        {/* Scroll-down indicator (appears after 2.5s delay) */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-3 bg-white/60 rounded-full mt-2"
            />
          </motion.div>
        </motion.div> */}
      </motion.div>
    </section>
  );
}
